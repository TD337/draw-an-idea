#!/usr/bin/env python3
"""Draw cards for the draw-an-idea skill (Python 3 version).

Usage:
  python3 scripts/draw.py --lang zh
  python3 scripts/draw.py --lang en --categories form,time
  python3 scripts/draw.py --lang fr --categories spark --exclude vocabulary-habit
  python3 scripts/draw.py --lang zh --seed test-seed

Identical CLI and JSON shape to scripts/draw.mjs. Uses only the Python standard library.
"""
import argparse
import json
import secrets
import sys
from pathlib import Path

# Make stdout/stderr UTF-8 on every platform (Windows terminals often default to a legacy code page).
for _stream in (sys.stdout, sys.stderr):
    if hasattr(_stream, "reconfigure"):
        _stream.reconfigure(encoding="utf-8")

CATEGORY_ORDER = ["form", "spark", "constraint", "time"]
LANGS = ["zh", "en", "fr", "ru", "es"]
DATA_DIR = Path(__file__).resolve().parent.parent / "data"


def parse_args(argv):
    parser = argparse.ArgumentParser(
        prog="draw.py",
        description="Draw random cards for the draw-an-idea skill.",
        add_help=True,
    )
    parser.add_argument("--lang", default="zh", help="Card language: zh, en, fr, ru, es (default: zh)")
    parser.add_argument(
        "--categories",
        default=",".join(CATEGORY_ORDER),
        help="Comma-separated categories to draw from: form,spark,constraint,time",
    )
    parser.add_argument(
        "--exclude",
        action="append",
        default=[],
        help="Comma-separated card IDs to avoid (can be passed more than once)",
    )
    parser.add_argument(
        "--seed",
        default=None,
        help="Deterministic draw for testing; never use to cherry-pick nicer cards",
    )
    args = parser.parse_args(argv)

    if args.lang not in LANGS:
        parser.error(f"unsupported language {args.lang!r}; use one of: {', '.join(LANGS)}")

    categories = [item.strip() for item in args.categories.split(",") if item.strip()]
    unknown = [item for item in categories if item not in CATEGORY_ORDER]
    if unknown:
        parser.error(f"unknown category {', '.join(unknown)}; use: {', '.join(CATEGORY_ORDER)}")
    categories = [item for item in CATEGORY_ORDER if item in categories]
    if not categories:
        parser.error("at least one category is required")

    excluded = []
    for value in args.exclude:
        excluded.extend(item.strip() for item in value.split(",") if item.strip())
    args.categories = categories
    args.exclude = sorted(set(excluded))
    return args


def make_random(seed):
    if seed is None:
        return lambda size: secrets.randbelow(size)
    # A small deterministic PRNG for repeatable test draws.
    state = 2166136261
    for char in str(seed):
        state ^= ord(char)
        state = (state * 16777619) & 0xFFFFFFFF

    def next_value():
        nonlocal state
        state = (state + 0x6D2B79F5) & 0xFFFFFFFF
        mixed = ((state ^ (state >> 15)) * (1 | state)) & 0xFFFFFFFF
        mixed = ((mixed + (((mixed ^ (mixed >> 7)) * (61 | mixed)) & 0xFFFFFFFF)) & 0xFFFFFFFF) ^ mixed
        return ((mixed ^ (mixed >> 14)) & 0xFFFFFFFF) / 4294967296.0

    return lambda size: int(next_value() * size)


def main(argv=None):
    args = parse_args(sys.argv[1:] if argv is None else argv)
    deck_path = DATA_DIR / f"deck.{args.lang}.json"
    if not deck_path.exists():
        print(f"Deck data not found: {deck_path}", file=sys.stderr)
        return 1

    with deck_path.open("r", encoding="utf-8") as file:
        deck = json.load(file)

    random_int = make_random(args.seed)
    excluded = set(args.exclude)
    selected = []

    for category in args.categories:
        category_data = deck["categories"][category]
        pool = [card for card in category_data["cards"] if card["id"] not in excluded]
        if not pool:
            print(f'No available cards in category "{category}" after exclusions.', file=sys.stderr)
            return 1
        source = pool[random_int(len(pool))]
        card = {
            "category": category,
            "label": category_data["label"],
            "id": source["id"],
            "text": source["text"],
        }
        if category == "time":
            card["note"] = source.get("note", "")
            card["minutes"] = source.get("minutes")
        selected.append(card)

    output = {"language": args.lang, "cards": selected}
    if len(args.categories) == len(CATEGORY_ORDER):
        by_category = {card["category"]: card["id"] for card in selected}
        output["combo"] = ".".join(by_category[category] for category in CATEGORY_ORDER)

    print(json.dumps(output, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
