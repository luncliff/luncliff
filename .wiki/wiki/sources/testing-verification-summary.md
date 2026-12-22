---
type: source
title: testing-verification.md
source_path: raw/testing-verification.md
ingested: '2026-12-22'
created: '2026-12-22'
tags: []
---
# Testing Verification — Summary

This source is a collection of hard-won verification lessons centered on one principle: **a claim is only closed by evidence that exercises the claim itself**, not a weaker proxy. Several entries come from debugging GitHub Copilot `sessionStart` hooks: debug logs showed injected context was present even when the model self-reported `NONE`, so runtime logs must be trusted over model self-report, the deployed `.github/hooks/*.json` path must be exercised rather than the command alone, and paired runs of inline-command versus script hooks ruled out implementation style as a cause.

A second cluster concerns dependency and manifest verification with **APM** (Agent Package Manager). Same-name artifacts such as `sequential-thinking` required source verification (official MCP package vs. `skills.sh` skill) rather than name matching. When the `apm` CLI was absent from `PATH`, the correct outcome was a *blocked* dependency addition, not a guessed entry. A dry-run parsed the manifest but a real isolated `apm install --target copilot` integrated 418 skills from `github/awesome-copilot` and then failed on nonexistent `#v2.1` upstream refs — proving the manifest was not operational end to end. Editor diagnostics proving valid YAML were explicitly kept separate from the installability gate.

The remaining entries generalize into a **layered verification** discipline: function tools are verified across emission, execution, normalization, grounded generation, and persistence; external adapters at transport, live-contract, and workflow boundaries; examples at the contract they claim (JSON parse → schema → runtime model → render). Operational rules include treating provider quota blocks as open gates with a recorded recovery command, reporting coverage per required gate rather than as an aggregate, inspecting generated packages (spreadsheets, decks, archives) internally rather than via preview, requiring a real command run when unit tests are waived, and re-running Windows log inspection as UTF-8 before classifying a `CP949`/`UnicodeDecodeError` as a workflow failure.

## See also

- [APM](../entities/apm.md)
- [GitHub Copilot Hooks](../entities/github-copilot-hooks.md)
- [Layered Verification](../concepts/layered-verification.md)
- [Evidence Matches the Claim](../concepts/evidence-matches-the-claim.md)
- [Open Gate Handling](../concepts/open-gate-handling.md)
