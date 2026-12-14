#!/usr/bin/env node
/*
 * Regenerate the skill's per-language deck files from deck.js.
 * Run after changing cards: node scripts/sync-skill-deck.mjs
 */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["zh", "en", "fr", "ru", "es"];
const CATEGORY_ORDER = ["form", "spark", "constraint", "time"];

const code = fs.readFileSync(path.join(root, "deck.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(code, context, { filename: "deck.js" });
const deck = context.window.CREATIVE_DECK;
if (!deck) {
  console.error("deck.js did not define window.CREATIVE_DECK");
  process.exit(1);
}

const outputDir = path.join(root, "skills", "draw-an-idea", "data");
fs.mkdirSync(outputDir, { recursive: true });

for (const lang of LANGS) {
  const localized = {
    language: lang,
    categories: {},
  };

  for (const category of CATEGORY_ORDER) {
    const label = deck.categories[category][lang] ?? deck.categories[category].en ?? deck.categories[category].zh;
    const cards = deck.cards[category].map((card) => {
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
    localized.categories[category] = { label, cards };
  }

  const outputPath = path.join(outputDir, `deck.${lang}.json`);
  fs.writeFileSync(outputPath, `${JSON.stringify(localized, null, 2)}\n`, "utf8");
  console.log(`Synced ${lang} deck -> ${path.relative(root, outputPath)}`);
}
