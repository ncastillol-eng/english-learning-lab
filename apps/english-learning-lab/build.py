"""Build a standalone English Learning Lab HTML file."""

import argparse
import json
from pathlib import Path

APP = Path(__file__).resolve().parent
BANK = APP.parents[1] / "question-banks/around-town-a1/content.json"


def build(output):
    data = json.loads(BANK.read_text(encoding="utf-8"))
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
