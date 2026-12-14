#!/usr/bin/env node
/*
 * Zero-dependency content validator.
 * Run locally with: node scripts/validate.mjs
 * GitHub Actions runs it on every push and pull request.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["zh", "en", "fr", "ru", "es"];
const CATEGORIES = ["form", "spark", "constraint", "time"];
const SENTENCE_JOINS = ["formToSpark", "sparkToConstraint", "constraintToTime", "end"];
const errors = [];

function check(condition, message) {
  if (!condition) errors.push(message);
}

function loadWindowScript(relativePath, globalName) {
  const file = path.join(root, relativePath);
  const code = fs.readFileSync(file, "utf8");
  const context = { window: {} };
  vm.runInNewContext(code, context, { filename: relativePath });
  const value = context.window[globalName];
  check(Boolean(value), `${relativePath} did not define window.${globalName}`);
  return value || {};
}

const deck = loadWindowScript("deck.js", "CREATIVE_DECK");
const text = loadWindowScript("i18n.js", "CREATIVE_TEXT");

// Required repository files
for (const file of [
  "index.html",
  "style.css",
  "app.js",
  "deck.js",
  "i18n.js",
  "favicon.svg",
  "README.md",
  "CONTRIBUTING.md",
  "LICENSE",
  "LICENSE-CONTENT",
  ".nojekyll",
  "scripts/sync-skill-deck.mjs",
  "skills/draw-an-idea/SKILL.md",
  "skills/draw-an-idea/README.md",
  "skills/draw-an-idea/LICENSE",
  "skills/draw-an-idea/LICENSE-CONTENT",
  "skills/draw-an-idea/references/examples.md",
  "skills/draw-an-idea/scripts/draw.mjs",
  "skills/draw-an-idea/scripts/draw.py",
]) {
  check(fs.existsSync(path.join(root, file)), `Missing required file: ${file}`);
}

// HTML local assets
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
for (const match of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  const ref = match[1];
  if (/^(?:https?:|data:|mailto:|#)/.test(ref)) continue;
  check(fs.existsSync(path.join(root, ref)), `index.html references missing file: ${ref}`);
}

// Language buttons in HTML should match supported languages
const buttonLanguages = [...html.matchAll(/class="lang-btn"[^>]*data-lang="([a-z]{2})"/g)].map((match) => match[1]);
check(
  buttonLanguages.join(",") === LANGS.join(","),
  `Language buttons should be ${LANGS.join(", ")}; found ${buttonLanguages.join(", ") || "none"}`
);

// Deck validation
const counts = {};
if (!deck.categories || !deck.cards) {
  errors.push("deck.js must export categories and cards");
} else {
  for (const key of CATEGORIES) {
    const labels = deck.categories[key];
    check(Boolean(labels), `Missing category labels: ${key}`);
    if (labels) {
      for (const lang of LANGS) {
        check(typeof labels[lang] === "string" && labels[lang].trim().length > 0, `Missing category label: ${key}.${lang}`);
      }
    }

    const cards = deck.cards[key];
    check(Array.isArray(cards) && cards.length > 0, `Category ${key} has no cards`);
    if (!Array.isArray(cards)) continue;
    counts[key] = cards.length;

    const ids = new Set();
    for (const card of cards) {
      const label = `${key}/${card && card.id ? card.id : "?"}`;
      check(Boolean(card && typeof card.id === "string" && card.id.length > 0), `${key} contains a card without an id`);
      if (card && card.id) {
        check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(card.id), `${label}: id must use lowercase letters, digits and hyphens`);
        check(!ids.has(card.id), `${label}: duplicate id`);
        ids.add(card.id);
      }
      for (const lang of LANGS) {
        const value = card ? card[lang] : undefined;
        if (key === "time") {
          check(
            Boolean(value && typeof value === "object" && typeof value.text === "string" && value.text.trim().length > 0),
            `${label}: missing ${lang}.text`
          );
          check(typeof (value && value.note) === "string", `${label}: ${lang}.note must be a string`);
        } else {
          check(typeof value === "string" && value.trim().length > 0, `${label}: missing ${lang} text`);
        }
      }
      if (key === "time") {
        check(
          card && (card.minutes === null || (Number.isFinite(card.minutes) && card.minutes > 0)),
          `${label}: minutes must be a positive number or null`
        );
      }
    }
  }
}

// i18n validation
if (!Array.isArray(LANGS) || !text || typeof text !== "object") {
  errors.push("i18n.js must export translations");
} else {
  const zhKeys = Object.keys(text.zh || {}).sort();
  check(zhKeys.length > 0, "Missing zh translation block");
  for (const lang of LANGS) {
    const block = text[lang];
    if (!block) {
      errors.push(`Missing translation block: ${lang}`);
      continue;
    }
    const keys = Object.keys(block).sort();
    const missing = zhKeys.filter((key) => !keys.includes(key));
    const extra = keys.filter((key) => !zhKeys.includes(key));
    check(missing.length === 0, `${lang}: missing i18n keys: ${missing.join(", ")}`);
    check(extra.length === 0, `${lang}: unexpected i18n keys: ${extra.join(", ")}`);

    for (const key of keys) {
      if (key === "sentence") continue;
      check(
        typeof block[key] === "string" && block[key].trim().length > 0,
        `i18n ${lang}.${key} must be a non-empty string`
      );
    }
    const sentence = block.sentence || {};
    for (const join of SENTENCE_JOINS) {
      check(typeof sentence[join] === "string", `i18n ${lang}.sentence.${join} is missing`);
    }
    check(typeof block.htmlLang === "string" && block.htmlLang.length > 0, `i18n ${lang}.htmlLang is missing`);
  }

  // Every data-i18n key used in HTML must exist in every language
  const htmlKeys = [
    ...new Set([
      ...[...html.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]),
      ...[...html.matchAll(/data-i18n-aria="([^"]+)"/g)].map((match) => match[1]),
    ]),
  ];
  for (const lang of LANGS) {
    const block = text[lang] || {};
    const missing = htmlKeys.filter((key) => typeof block[key] !== "string");
    check(missing.length === 0, `${lang}: missing HTML i18n keys: ${missing.join(", ")}`);
  }
}

// Skill package validation
const skillDir = path.join(root, "skills", "draw-an-idea");
const skillFile = path.join(skillDir, "SKILL.md");
if (fs.existsSync(skillFile)) {
  const skillMarkdown = fs.readFileSync(skillFile, "utf8");
  const frontmatter = skillMarkdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  check(Boolean(frontmatter), "SKILL.md must start with YAML frontmatter");
  if (frontmatter) {
    const nameMatch = frontmatter[1].match(/^name:\s*(\S+)\s*$/m);
    const descriptionMatch = frontmatter[1].match(/^description:\s*(.+)$/m);
    check(Boolean(nameMatch), "SKILL.md frontmatter name is required");
    check(Boolean(nameMatch && nameMatch[1] === path.basename(skillDir)), "SKILL.md name must match its directory name");
    check(
      Boolean(nameMatch && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(nameMatch[1]) && nameMatch[1].length <= 64),
      "SKILL.md name must use lowercase letters, digits, and hyphens (max 64 chars)"
    );
    check(
      Boolean(descriptionMatch && descriptionMatch[1].trim().length > 0 && descriptionMatch[1].length <= 1024),
      "SKILL.md description must be 1–1024 characters"
    );
  }
  check(skillMarkdown.includes("data/deck."), "SKILL.md should document the per-language deck files");
  check(skillMarkdown.includes("scripts/draw.mjs"), "SKILL.md should document the Node draw script");
  check(skillMarkdown.includes("scripts/draw.py"), "SKILL.md should document the Python fallback script");
  check(
    /does not (?:use|make) network|no network|no.{0,40}network calls/i.test(skillMarkdown),
    "SKILL.md should state that the skill needs no network access"
  );
}

if (deck.categories && deck.cards) {
  for (const lang of LANGS) {
    const expected = { language: lang, categories: {} };
    for (const category of CATEGORIES) {
      const label = deck.categories[category][lang] ?? deck.categories[category].en ?? deck.categories[category].zh;
      const cards = (deck.cards[category] || []).map((card) => {
        const value = card[lang] ?? card.en ?? card.zh;
        if (category === "time") {
          return {
            id: card.id,
            text: String(value.text),
            note: String(value.note || ""),
            minutes: card.minutes,
          };
        }
        return { id: card.id, text: String(value) };
      });
      expected.categories[category] = { label, cards };
    }

    const deckFile = path.join(skillDir, "data", `deck.${lang}.json`);
    if (!fs.existsSync(deckFile)) {
      errors.push(`Missing skill deck data: skills/draw-an-idea/data/deck.${lang}.json`);
      continue;
    }
    try {
      const actual = JSON.parse(fs.readFileSync(deckFile, "utf8"));
      check(
        JSON.stringify(actual) === JSON.stringify(expected),
        `Skill deck data for ${lang} is out of sync with deck.js; run: node scripts/sync-skill-deck.mjs`
      );
    } catch (error) {
      errors.push(`Skill deck data for ${lang} is not valid JSON: ${error.message}`);
    }
  }
}

// Smoke-test the Node draw script
try {
  const drawScript = path.join(skillDir, "scripts", "draw.mjs");
  if (fs.existsSync(drawScript)) {
    const rawOutput = execFileSync(process.execPath, [drawScript, "--lang", "zh", "--seed", "validation-check"], {
      encoding: "utf8",
    });
    const drawOutput = JSON.parse(rawOutput);
    check(
      Array.isArray(drawOutput.cards) && drawOutput.cards.length === 4 && typeof drawOutput.combo === "string",
      "draw.mjs did not return four cards and a combo"
    );
  }
} catch (error) {
  errors.push(`draw.mjs smoke test failed: ${error.message}`);
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} issue(s):\n`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log("Content validation passed.");
console.log(`Cards: ${CATEGORIES.map((key) => `${key}=${counts[key] || 0}`).join(", ")}`);
console.log(`Languages: ${LANGS.join(", ")}`);
