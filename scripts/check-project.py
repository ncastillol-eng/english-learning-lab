"""Validate the repository references shared by both agents."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / ".claude/skills"
REQUIRED = (
    "AGENTS.md",
    "CLAUDE.md",
    "docs/collaboration-protocol.md",
    "docs/quality-standards.md",
    ".github/ISSUE_TEMPLATE/bug.yml",
    ".github/ISSUE_TEMPLATE/spec.yml",
    ".github/ISSUE_TEMPLATE/task.yml",
    ".github/pull_request_template.md",
    ".claude/skills/implement-task/SKILL.md",
    ".claude/skills/esl-lesson-design/SKILL.md",
    ".claude/skills/esl-assessment/SKILL.md",
    ".claude/skills/esl-release-review/SKILL.md",
)
LINK = re.compile(r"\[[^\]\n]+\]\(([^\s)]+)\)")
FORM_LABEL = re.compile(r'"((?:type|status): [^"]+)"')
SETUP_LABEL = re.compile(r'^\s*"([^"|]+)\|', re.MULTILINE)


def main():
    failures = [f"Missing {name}" for name in REQUIRED if not (ROOT / name).is_file()]
    for path in sorted(SKILLS.glob("*/SKILL.md")):
        lines = path.read_text(encoding="utf-8").splitlines()
        try:
            end = lines.index("---", 1) if lines and lines[0] == "---" else 0
        except ValueError:
            end = 0
        metadata = dict(line.split(": ", 1) for line in lines[1:end] if ": " in line)
        if metadata.get("name") != path.parent.name or not metadata.get("description", "").strip():
            failures.append(f"Invalid skill metadata: {path.relative_to(ROOT)}")
    labels = set(SETUP_LABEL.findall((ROOT / "scripts/setup-labels.sh").read_text(encoding="utf-8")))
    for form in sorted((ROOT / ".github/ISSUE_TEMPLATE").glob("*.yml")):
        for label in FORM_LABEL.findall(form.read_text(encoding="utf-8")):
            if label not in labels:
                failures.append(f"Unknown issue label {label!r} in {form.name}")
    for path in (ROOT / "AGENTS.md", ROOT / "README.md", SKILLS / "README.md"):
        if not path.is_file():
            continue
        for target in LINK.findall(path.read_text(encoding="utf-8")):
            if target.startswith(("#", "https://", "http://", "mailto:")):
                continue
            relative_path = target.split("#", 1)[0]
            if not (path.parent / relative_path).exists():
                failures.append(f"Broken link in {path.relative_to(ROOT)}: {target}")
    if failures:
        print("\n".join(failures), file=sys.stderr)
        return 1
    print("Project files, skill metadata, issue labels and documentation links validated.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
