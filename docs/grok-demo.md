# Grok demo

This is a small coding task you can run on this fork to show the agent working on Grok. The offline check confirms the default provider and model. The live run needs an xAI API key, which is not stored in this repo.

Model: `grok-4.7` on provider `xai` (`https://api.x.ai/v1`). That is the model xAI documents for coding and agent work.

## Offline check

From the repo root, with dependencies installed:

```sh
./scripts/grok-demo.sh
```

The script runs the unit test `sdk/packages/llms/src/providers/fork-default.test.ts`. That test checks:

- the fork default provider id is `xai`
- the fork default model id is `grok-4.7`
- the xAI provider base URL is `https://api.x.ai/v1`
- the API key environment variable is `XAI_API_KEY`
- the `grok-4.7` catalog entry includes tool use
- the Cline provider is still registered

It does not call the network. With no `XAI_API_KEY`, the script stops after this check and prints the live-run command.

You can run the same test directly:

```sh
bun -F @cline/llms test src/providers/fork-default.test.ts
```

## Live run

Get a key from the [xAI console](https://console.x.ai). Then, from the repo root:

```sh
export XAI_API_KEY="your-key"
export GROK_DEMO_LIVE=1
./scripts/grok-demo.sh
```

`GROK_DEMO_LIVE=1` is required on purpose. A key sitting in the environment is not enough to send a request.

What the script does:

1. Creates an empty temporary directory with a `package.json` (`"type": "module"`).
2. Runs this prompt through the CLI from this repo, in the default one-shot yolo mode (tools are auto-approved, then the process exits):

   > Create src/palindrome.ts that exports isPalindrome(value: string): boolean. Treat the check as case-insensitive and ignore characters that are not letters. Create src/palindrome.test.ts using bun:test. Cover an empty string, a single letter, "racecar", and "not a palindrome". Run bun test and fix failures until the tests pass.

3. The command is `bun run cli -- --cwd <temp-dir> "<prompt>"`.
4. After the agent exits, the script runs `bun test` in that directory and prints the path.

Expected files in the temp directory:

- `src/palindrome.ts` exporting `isPalindrome`
- `src/palindrome.test.ts`
- `bun test` exiting 0

Record the terminal from the `./scripts/grok-demo.sh` line through the final `bun test` result. The temp directory path is printed so you can open the files afterward.

To run the same task by hand:

```sh
demo_dir="$(mktemp -d /tmp/grok-cline-demo.XXXXXX)"
printf '%s\n' '{ "name": "grok-demo", "private": true, "type": "module" }' > "$demo_dir/package.json"
export XAI_API_KEY="your-key"
bun run cli -- --cwd "$demo_dir" "Create src/palindrome.ts that exports isPalindrome(value: string): boolean. Treat the check as case-insensitive and ignore characters that are not letters. Create src/palindrome.test.ts using bun:test. Cover an empty string, a single letter, \"racecar\", and \"not a palindrome\". Run bun test and fix failures until the tests pass."
cd "$demo_dir" && bun test
```

Pass `-P` and `-m` only if you want a provider or model other than the defaults. A fresh run with `XAI_API_KEY` set already selects `xai` and `grok-4.7`.

## What this does not show

The agent still uses Cline's upstream system prompt. There is no Grok-specific prompt, no coordinator handoff, and no saved latency log. Those are listed as next steps in the README.
