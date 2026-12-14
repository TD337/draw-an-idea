#!/usr/bin/env node
/*
 * Draw cards for the draw-an-idea skill (Node.js version).
 *
 * Usage:
 *   node scripts/draw.mjs --lang zh
 *   node scripts/draw.mjs --lang en --categories form,time
 *   node scripts/draw.mjs --lang fr --categories spark --exclude vocabulary-habit
 *   node scripts/draw.mjs --lang zh --seed test-seed
 *
 * Identical CLI and JSON shape to scripts/draw.py.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const CATEGORY_ORDER = ["form", "spark", "constraint", "time"];
const LANGS = ["zh", "en", "fr", "ru", "es"];
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.resolve(scriptDir, "..", "data");

function usage() {
  return [
    "Usage: node scripts/draw.mjs [options]",
    "",
    "Options:",
    "  --lang <zh|en|fr|ru|es>   Card language (default: zh)",
    "  --categories <a,b>        Categories to draw from: form,spark,constraint,time (default: all four)",
    "  --exclude <id1,id2>       Card IDs to avoid (useful when rerolling)",
    "  --seed <text>             Deterministic draw for testing; never use to cherry-pick nicer cards",
    "  --help                    Show this help",
  ].join("\n");
}

function fail(message) {
  console.error(`${message}\n\n${usage()}`);
  process.exit(1);
}

function parseArgs(argv) {
  const options = {
    lang: "zh",
    categories: [...CATEGORY_ORDER],
    exclude: [],
    seed: null,
    help: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const raw = argv[index];
    const equalsIndex = raw.indexOf("=");
    const flag = equalsIndex >= 0 ? raw.slice(0, equalsIndex) : raw;
    const value = equalsIndex >= 0 ? raw.slice(equalsIndex + 1) : argv[index + 1];
    if (flag !== "--help" && flag !== "-h" && (value === undefined || value.startsWith("--"))) {
      fail(`Missing value for ${flag}`);
    }

    switch (flag) {
      case "--help":
      case "-h":
        options.help = true;
        break;
      case "--lang":
        options.lang = value;
        index += equalsIndex >= 0 ? 0 : 1;
        break;
      case "--categories":
        options.categories = value.split(",").map((item) => item.trim()).filter(Boolean);
        index += equalsIndex >= 0 ? 0 : 1;
        break;
      case "--exclude":
        options.exclude.push(...value.split(",").map((item) => item.trim()).filter(Boolean));
        index += equalsIndex >= 0 ? 0 : 1;
        break;
      case "--seed":
        options.seed = value;
        index += equalsIndex >= 0 ? 0 : 1;
        break;
      default:
        fail(`Unknown option: ${flag}`);
    }
  }

  if (options.help) return options;
  if (!LANGS.includes(options.lang)) {
    fail(`Unsupported language "${options.lang}". Use one of: ${LANGS.join(", ")}.`);
  }
  const invalid = options.categories.filter((category) => !CATEGORY_ORDER.includes(category));
  if (invalid.length > 0) {
    fail(`Unknown category: ${invalid.join(", ")}. Use: ${CATEGORY_ORDER.join(", ")}.`);
  }
  options.categories = CATEGORY_ORDER.filter((category) => options.categories.includes(category));
  if (options.categories.length === 0) fail("At least one category is required.");
  options.exclude = [...new Set(options.exclude)];
  return options;
}

function hashString(input) {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function mulberry32(seed) {
  let value = seed >>> 0;
  return () => {
    value = (value + 0x6d2b79f5) | 0;
    let mixed = Math.imul(value ^ (value >>> 15), 1 | value);
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    console.log(usage());
    return;
  }

  const deckPath = path.join(dataDir, `deck.${options.lang}.json`);
  if (!fs.existsSync(deckPath)) {
    console.error(`Deck data not found: ${deckPath}`);
    process.exit(1);
  }
  const deck = JSON.parse(fs.readFileSync(deckPath, "utf8"));

  const random = options.seed === null
    ? (max) => crypto.randomInt(0, max)
    : (() => {
        const seeded = mulberry32(hashString(String(options.seed)));
        return (max) => Math.floor(seeded() * max);
      })();

  const excluded = new Set(options.exclude);
  const selected = [];

  for (const category of options.categories) {
    const categoryData = deck.categories[category];
    const pool = categoryData.cards.filter((card) => !excluded.has(card.id));
    if (pool.length === 0) {
      console.error(`No available cards in category "${category}" after exclusions.`);
      process.exit(1);
    }
    const source = pool[random(pool.length)];
    const card = { category, label: categoryData.label, id: source.id, text: source.text };
    if (category === "time") {
      card.note = source.note;
      card.minutes = source.minutes;
    }
    selected.push(card);
  }

  const output = { language: options.lang, cards: selected };
  if (options.categories.length === CATEGORY_ORDER.length) {
    const byCategory = Object.fromEntries(selected.map((card) => [card.category, card.id]));
    output.combo = CATEGORY_ORDER.map((category) => byCategory[category]).join(".");
  }
  console.log(JSON.stringify(output, null, 2));
}

main();
