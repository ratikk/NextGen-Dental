#!/usr/bin/env bash
# The production site only answers visitors in the US, and GitHub sometimes runs
# jobs elsewhere (the 2026-10-21 release was checked from Canada, so every page
# "failed" although the release was fine). Prints us=true or us=false for
# $GITHUB_OUTPUT. If the location can't be read it prints us=true, so the checks run.
set -uo pipefail
LOC=$(curl -fsS --max-time 15 https://www.cloudflare.com/cdn-cgi/trace 2>/dev/null | sed -n 's/^loc=//p')
if [ -n "$LOC" ] && [ "$LOC" != "US" ]; then
  echo "::warning::This job is running from ${LOC}, where the live site is blocked, so the live page checks were skipped. The uploaded files were still verified. Open the site to confirm it." >&2
  echo "us=false"
else
  echo "us=true"
fi
