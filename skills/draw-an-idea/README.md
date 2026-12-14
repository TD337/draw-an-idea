# Draw an Idea

> **A tiny spark for anyone who wants to build something with AI but has no idea where to start.**

Draw four random constraint cards, keep what clicks, reroll the rest, and let one good question turn a weird combination into a project idea that feels like your own.

## Overview

Draw an Idea is a portable, model-agnostic Agent Skill that turns an AI into a card dealer and thinking partner for **step zero of a project**: finding something worth making.

When the user says "I want to make something with AI, but I don't know what", the skill does not produce a list of startup ideas, a prompt, or a build plan. Instead, it draws four unrelated constraints from a curated 120-card deck:

- **Form** — what they could make
- **Problem** — a small, real-life situation worth touching
- **Rule** — a playful boundary that forces a shape
- **Time limit** — how long to give the idea

The user decides what to lock and what to reroll. The AI asks one light question at a time, reflects the user's own words back, and stops as soon as the user can say the idea in one sentence.

Use this skill **before** a planning or brainstorming-to-spec skill. Once the project is clearly defined, hand off to a planning or implementation workflow.

## When to use it

- The user wants to build something with AI but has no project idea.
- The user feels creatively blocked and wants inspiration, not ready-made answers.
- The user has a problem, a form, or a rough constraint in mind but can't shape it into a project.
- You want a warm-up for a class, workshop, or team brainstorm.
- The user wants to explore a strange combination of constraints just to see what it triggers.

## When not to use it

- The project is already defined and the user needs requirements, architecture, milestones, code, or a design doc.
- The user wants a finished plan, market research, feasibility analysis, or an AI prompt.
- The user is looking for factual answers or technical debugging.
- The user explicitly wants ten ready-made project ideas to choose from; this skill is deliberately built to avoid that mode.

## Anti-pattern: "Just give me ten ideas"

Ideas that come too easily are rarely felt as the user's own. A list of ten suggestions gives the user plenty to judge and nothing to discover.

Every session starts with cards and the user's reaction, not with a list. The deck is drawn fairly, locked cards stay locked, and the AI's job is to keep the conversation open long enough for the user to hear themselves say something they didn't expect.

Hard rules:

- Never answer "I have no idea" with a list of project ideas, a prompt, a specification, or a finished plan.
- Never interview the user before showing the first hand of cards.
- Never change a locked card or silently reroll a card because you find it awkward.
- Never explain every card or answer your own reflection question.
- Never rewrite the user's idea into something bigger or more "impressive".
- Never shuffle endlessly; after about three rounds, change the move.

## Session checklist

1. **Anchor** — If the user brought a problem, form, or constraint, keep their words as a locked card. Otherwise, draw all four cards immediately.
2. **Draw fairly** — Use the bundled draw script or deck data. Never invent card text.
3. **Show plainly** — Present four cards in the user's language: category label plus exact card text.
4. **Hand over control** — Ask one light question, or offer "keep / reroll / all new".
5. **Respect locks** — Reroll only requested categories, excluding the current IDs of those categories.
6. **Follow their reaction** — Reflect the user's words; ask one question at a time.
7. **Stop at the spark** — When the user can say the idea in their own words, stop and let it be theirs.

## Key principles

- **The user's reaction is the source of the idea.** Ask more than you tell.
- **Constraints create surprise.** The weirder the collision, the more room there is for a new connection.
- **Random means random.** Never cherry-pick the most flattering cards. Never stealth-reroll a card because it looks odd.
- **One question at a time.** The AI is a thinking partner, not an interviewer.
- **The user owns the ending.** The goal is not the AI's clever synthesis; it is the user saying "wait, this could actually be something".
- **Stop early.** The spark is enough. Planning, prompts, and code come later, only if the user asks.

## Process at a glance

```text
User arrives with no idea (or one anchor)
        |
        v
Draw four cards (form / problem / rule / time)
        |
        v
Show exact card text  --->  User locks what clicks, rerolls the rest
        |                                      |
        |<-------------------------------------+
        v
Reflect their reaction + ask one light question
        |
        v
User finds a sentence they like in their own words
        |
        v
Stop. Let the spark belong to the user.
```

## What is inside

```text
draw-an-idea/
├── SKILL.md              # Runtime instructions for the AI
├── data/
│   ├── deck.zh.json      # 120 cards, 中文
│   ├── deck.en.json      # 120 cards, English
│   ├── deck.fr.json      # 120 cards, Français
│   ├── deck.ru.json      # 120 cards, Русский
│   └── deck.es.json      # 120 cards, Español
├── scripts/
│   ├── draw.mjs          # Node.js 18+ draw script
│   └── draw.py           # Python 3 draw script (same CLI and JSON shape)
├── references/
│   └── examples.md       # Sample conversations for tone
├── README.md
├── LICENSE
└── LICENSE-CONTENT
```

## Works with any AI

This is a standard Agent Skill in the open [Agent Skills format](https://agentskills.io/specification): plain `SKILL.md` + JSON + optional standard-library scripts. It has no network calls, no API keys, no model-specific prompts, and no platform-specific tool names.

Drawing falls back gracefully:

1. Node.js 18+: `node scripts/draw.mjs --lang zh`
2. Python 3: `python3 scripts/draw.py --lang zh`
3. Neither runtime, but the AI can read files: read `data/deck.<lang>.json` and sample uniformly at random.
4. No file access at all: the AI asks the user for four random words (or four words from any nearby page), assigns them to the four categories, and runs the same conversation. It never fakes a deck card.

Bundled languages: 中文, English, Français, Русский, Español. For every other language, the AI uses English card text and translates it naturally into the user's language.

## Install and use

- Copy the `draw-an-idea` folder into your AI client's skills directory, or zip/upload it through the client's skill importer.
- If the client does not support skill folders, add `SKILL.md` to the system/custom instructions and attach `data/`, `scripts/`, and `references/` as files.
- Then just say:

> "I want to make something with AI, but I have no idea where to start."

or:

> "我没灵感，想用 AI 做点东西。"

or:

> "我想给班级做点有用的工具，但不知道做什么。"

## FAQ

**Is this just another prompt generator?**
No. It never writes prompts or hands over a finished idea by default. It deals cards and helps the user notice their own reaction.

**How is this different from a brainstorming skill?**
A brainstorming-to-design skill starts once the direction is roughly known and turns it into requirements and a spec. Draw an Idea covers the step before that: finding a direction when there is none yet. Use them together if you like: spark first, plan second.

**Does it need an API key, network, or specific model?**
No. Everything is local Markdown, JSON, and optional standard-library scripts.

**Which AI clients can use it?**
Any client that supports the open Agent Skills format, or any AI that can read the bundled files or run a command. If none of those are available, the skill still has a text-only four-random-words fallback.

**Can I use it in a classroom or workshop?**
Yes. Screen-share one draw, ask the room to pick a card that makes them pause, then let each person lock and reroll their own combination.

**Can I add my own cards or languages?**
Yes. The card source lives in the website repository's `deck.js`; regenerate the skill decks with `node scripts/sync-skill-deck.mjs`. See the repository `CONTRIBUTING.md`.

**What about cards and licensing?**
Skill instructions, examples, and scripts are MIT licensed. Card text and deck data are CC0 1.0 — copy, remix, and share freely.

## Tags

`brainstorming` · `ideation` · `creativity` · `inspiration` · `creative-block` · `idea-generation` · `project-ideas` · `ai-projects` · `agent-skills` · `multilingual`

## 中文简介

**一句话：** 给“想用 AI 做项目，但完全没灵感”的人抽四张牌，撞出第一个属于自己的项目火花。

Draw an Idea / 抽个灵感是一个不绑定模型和平台的 Agent Skill。当用户说“我想做点什么，但不知道做什么”时，它不会甩出十条点子或一篇方案，而是从 120 张卡牌里随机抽出：**做成什么 × 解决什么 × 加个限制 × 限时多久**。用户自己决定锁定哪张、重抽哪张；AI 只负责展示卡牌、接住用户的反应、一次问一个轻问题，直到用户用自己的话说出那个“哎，这个好像真能做”的想法，然后停下来。

- **适合**：完全没有方向的人、创意卡壳的人、课堂和工作坊暖场。
- **不适合**：项目已经明确，需要需求分析、设计、实现或代码的人；这类需求应该交给后续的规划类 Skill。
- **核心原则**：不直接给点子、不写提示词、不替用户拔高想法、不评判灵感是否“可行”、一次只问一个问题、用户说出自己的想法就停。
- **通用性**：标准 Agent Skills 格式；Node.js 与 Python 皆可抽牌；两者都没有时可读 JSON 卡组；连文件都读不到时可用用户提供的四个随机词继续。
