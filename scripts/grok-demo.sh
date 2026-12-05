#!/usr/bin/env bash
# Offline check of the Grok default, plus an optional live coding task.
# The live task runs only when XAI_API_KEY is set and GROK_DEMO_LIVE=1.
# See docs/grok-demo.md.

set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

echo "Checking the xAI default (no network)..."
bun -F @cline/llms test src/providers/fork-default.test.ts

if [[ -z "${XAI_API_KEY:-}" ]]; then
	echo
	echo "No XAI_API_KEY in the environment. The offline check passed."
	echo "To record the live demo, set a key and re-run:"
	echo "  export XAI_API_KEY=...   # https://console.x.ai"
	echo "  export GROK_DEMO_LIVE=1"
	echo "  ./scripts/grok-demo.sh"
	echo "Steps are in docs/grok-demo.md."
	exit 0
fi

if [[ "${GROK_DEMO_LIVE:-}" != "1" ]]; then
	echo
	echo "XAI_API_KEY is set. The offline check passed."
	echo "Re-run with GROK_DEMO_LIVE=1 to send the palindrome task to api.x.ai."
	exit 0
fi

demo_dir="$(mktemp -d "${TMPDIR:-/tmp}/grok-cline-demo.XXXXXX")"
printf '%s\n' '{ "name": "grok-demo", "private": true, "type": "module" }' >"$demo_dir/package.json"

prompt='Create src/palindrome.ts that exports isPalindrome(value: string): boolean. Treat the check as case-insensitive and ignore characters that are not letters. Create src/palindrome.test.ts using bun:test. Cover an empty string, a single letter, "racecar", and "not a palindrome". Run bun test and fix failures until the tests pass.'

echo
echo "Live demo directory: $demo_dir"
echo "Provider xai, model grok-4.7 (CLI defaults). Sending one prompt."
echo

bun run cli -- --cwd "$demo_dir" "$prompt"

echo
echo "Agent process exited. Running bun test in $demo_dir"
(cd "$demo_dir" && bun test)
echo "Demo files are in $demo_dir"
