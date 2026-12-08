---
name: implement-task
description: Implement an approved English Learning Lab GitHub Issue end to end — read spec, check CLAUDE.md, branch, implement only the approved scope, test, document, and open a PR for review. Use when asked to work on, implement or pick up an Issue.
---

# Implement an approved task

Follow every step in order. Communicate with Nathaly in plain Spanish; student-facing UI is in English; code and commits are in English.

## 0. Gate

- Fetch the Issue: `gh api repos/{owner}/{repo}/issues/<N>` and its comments (`.../issues/<N>/comments`).
- Start new work **only** if it has the label `status: approved`. To resume existing work or a requested revision, verify Nathaly's prior approval in the issue timeline, confirm it covers the current scope, and reuse the linked branch or PR. If approval is missing or revoked, report that it is waiting for review.

## 1. Read the specification

- Read the Issue body, the parent spec (if linked), any file in `tasks/`, and referenced content in `question-banks/`.
- Extract the acceptance criteria into a checklist.

## 2. Re-read CLAUDE.md

- Confirm nothing in the task requires crossing a hard limit (publishing, external services, spending, merging, scope expansion). If it does, stop and ask in the Issue.

## 3. Dependencies and risks

- List dependencies (other Issues, design tokens, content, tools).
- List risks (accessibility, performance, pedagogical ambiguity, new dependencies).
- If an ambiguity would change the result: comment the question on the Issue in Spanish, set `status: blocked`, and stop.

## 4. Branch

- Update `main`, then create `task/<N>-<short-slug>` (unless the environment mandates a branch name).
- Replace the current status label with `status: in-progress`, keeping all type, priority and area labels. If resuming, use the existing branch.

## 5. Implement only the approved scope

- Use `design-system/` tokens and components. Keep pedagogical content in `question-banks/`.
- Do not invent pedagogical content. Do not add features not in the spec — note them as proposals instead.
- Justify any new dependency in the PR.

## 6. Test

- Run the tests described in `tests/README.md` and the app's README, plus any listed in the Issue.
- Verify each acceptance criterion. Report failures honestly; never skip or disable tests to get green.

## 7. Document

- Update the app README and, if a technical decision was made, add an ADR in `docs/decisions/`.
- Write known limitations.

## 8. Pull Request

- Commit with clear English messages. Push the branch.
- Open a PR using `.github/pull_request_template.md`, with `Closes #<N>` and the "Resumen para Nathaly" section in plain Spanish.
- Set the Issue to `status: in-review`.

## 9. Wait

- Do not merge. Apply review changes on the same branch. Nathaly merges.
