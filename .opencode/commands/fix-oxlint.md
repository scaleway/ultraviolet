---
description: Fix oxlint rules disabled in `oxlint-fix.config.ts` and open a PR. Pass rule names, or leave blank to pick the safest.
agent: build
---

## Context

We have two files for our oxlint config:

- `oxlint.config.ts` is the base config
- `oxlint-fix.config.ts` lowers the severity of some rules that would raise too many errors. Our goal is to empty this file.

## Identifying the rule(s) to fix

- if the arguments of this command provide one or more oxlint rules, use them
- if no rule is passed, find in `oxlint-fix.config.ts` the rule that would be the safest to fix: no big impact and/or few files affected

Check whether a PR already fixes it with `gh pr list --state open --label oxlint --search "<rule>"`, and exit now if one matches.

## Fixing the rule

Check the current branch. If it is `main`, create a branch `chore/oxlint-<rule-name-without-plugin-prefix>` (e.g. `typescript/unbound-method` -> `chore/oxlint-unbound-method`). If it is not `main`, ask the user whether to stay on the current branch or create a new one.

1. remove the rule(s) from the `oxlint-fix.config.ts` file. Lint must now report the rule, since the base `error` applies again
2. fix the root cause in code. If a disable comment is genuinely the only option, add it with a one-line reason. If that would take more than a few, stop and report instead of opening a PR. The fix is done when the lint, format and typecheck all pass at the root of the workspace.
3. dispatch a `general` subagent to review the diff — give it `<rule>`, that base `error` now applies, and step 2's disable-comment limit; findings only, no edits. Apply what it flags once it reports.
4. ask the user to validate the changes. Once they approve, commit with message `chore(oxlint): remove <rule> warn rule`.
5. push and open a PR against `main` using the `create-pr` skill. Title `chore(oxlint): remove <rule> warn rule`; body summarizing the rule, its violation count and briefly describe any non-trivial change. No changeset is needed. Use the "oxlint" label on the PR.

Done when: `oxlint-fix.config.ts` no longer mentions `<rule>`, `pnpm lint`, `pnpm format:check` and `pnpm typecheck` at root pass, and the PR is open against `main` with the oxlint label.
