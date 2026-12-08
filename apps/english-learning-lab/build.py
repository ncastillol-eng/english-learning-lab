"""Build a standalone English Learning Lab HTML file."""

import argparse
import json
from pathlib import Path

APP = Path(__file__).resolve().parent
BANKS = APP.parents[1] / "question-banks"
# Units appear in the learning path in this order; the first one opens by default.
UNITS = ("around-town-a1", "meet-someone-a1")


def validate(unit):
    """Return a list of problems that would break a unit in the browser."""
    name = unit.get("id", "?")
    problems = []
    for section in ("learn", "match", "build", "quiz", "speak"):
        if section not in unit:
            problems.append(f"{name}: missing section {section!r}")
    if problems:
        return problems
    answers = [item["answer"] for item in unit["match"]["items"]]
    if len(set(answers)) != len(answers):
        problems.append(f"{name}: match answers must be unique")
    for number, item in enumerate(unit["build"]["items"], 1):
        if sorted(item["order"]) != list(range(len(item["tokens"]))):
            problems.append(f"{name}: build item {number} order must list every tile once")
        elif item["order"] == list(range(len(item["tokens"]))):
            problems.append(f"{name}: build item {number} starts already solved")
    for number, item in enumerate(unit["quiz"]["items"], 1):
        if not 0 <= item["answer"] < len(item["options"]):
            problems.append(f"{name}: quiz item {number} answer is out of range")
        if not item.get("why", "").strip():
            problems.append(f"{name}: quiz item {number} needs an explanation")
    return problems


def load_units():
    units = [json.loads((BANKS / slug / "content.json").read_text(encoding="utf-8")) for slug in UNITS]
    problems = [problem for unit in units for problem in validate(unit)]
    if problems:
        raise SystemExit("\n".join(problems))
    return units


def build(output):
    data = {"units": load_units()}
    html = (APP / "index.html").read_text(encoding="utf-8")
    replacements = {
        "/* APP_CSS */": (APP / "style.css").read_text(encoding="utf-8"),
        "/* APP_JS */": (APP / "app.js").read_text(encoding="utf-8"),
        "APP_CONTENT": json.dumps(data, ensure_ascii=False).replace("<", "\\u003c"),
    }
    for token, value in replacements.items():
        html = html.replace(token, value, 1)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
