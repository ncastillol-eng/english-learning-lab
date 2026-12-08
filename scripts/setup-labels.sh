#!/usr/bin/env bash
# Creates or updates the GitHub labels used by the collaboration protocol.
# Usage: bash scripts/setup-labels.sh [owner/repo]
# Requires the GitHub CLI (gh) authenticated with write access to the repository.
set -euo pipefail

REPO="${1:-ncastillol-eng/english-learning-lab}"

labels=(
  "type: spec|1d76db|Product or large feature specification"
  "type: task|0e8a16|Implementation task delivered in one pull request"
  "type: bug|d73a4a|Something does not work as specified"
  "type: docs|0075ca|Documentation only"
  "type: chore|cfd3d7|Maintenance and infrastructure"
  "status: needs-approval|fbca04|Waiting for Nathaly's review"
  "status: approved|2ea44f|Approved by Nathaly; ready to implement"
  "status: in-progress|5319e7|Being implemented"
  "status: blocked|b60205|Missing information or dependency"
  "status: in-review|006b75|Pull request open for review"
  "status: changes-requested|e99695|Review asked for changes"
  "area: pedagogy|c5def5|Learning design and pedagogical quality"
  "area: design|f9d0c4|Visual design and design system"
  "area: accessibility|bfd4f2|Accessibility (WCAG)"
  "area: performance|fef2c0|Performance"
  "area: content|d4c5f9|Question banks and educational content"
  "area: infrastructure|ededed|Repository, tooling and workflow"
  "priority: high|b60205|High priority"
  "priority: medium|fbca04|Medium priority"
  "priority: low|0e8a16|Low priority"
)

for entry in "${labels[@]}"; do
  IFS='|' read -r name color description <<< "$entry"
  encoded=$(printf '%s' "$name" | jq -sRr @uri)
  if gh api "repos/$REPO/labels/$encoded" >/dev/null 2>&1; then
    gh api -X PATCH "repos/$REPO/labels/$encoded" -f color="$color" -f description="$description" >/dev/null
    echo "updated: $name"
  else
    gh api -X POST "repos/$REPO/labels" -f name="$name" -f color="$color" -f description="$description" >/dev/null
    echo "created: $name"
  fi
done
