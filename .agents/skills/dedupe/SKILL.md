---
name: dedupe
description: Use when asked to reduce duplication, redundancy, or dead code in a codebase, feature, or folder - duplicate functions, helpers, constants, magic strings, types, schemas, components, libraries, dependencies, or overlapping tests - or when new code may re-implement something that already exists. Works on Windows and Linux.
---

# Dedupe

Leave one way to do each thing, with the same behaviour. Reuse the owner that already exists. Delete the copies in the same change.

Repository instructions win: allowed checks, protected or hash-pinned files, layout rules, commit rules.

## Scope

- Default: the area the user named, plus the shared layers it should use, plus its direct callers.
- Whole repository only when the user asks for it.
- Leave alone without asking: public or external APIs, stored data shapes (database, FHIR, events), URLs, generated files.
- An existing boundary break (a feature importing another feature's internals): report it. Fix it only when moving the keeper fixes it.

## 1. Map the owners first

Before you look at the area, list what already exists:
- Shared packages and folders (`packages/*`, `lib/`, `utils/`, `components/ui`, design system). Read their exports.
- Installed dependencies (`package.json` or the language's manifest). A library may already do the job.
- Repo tools that find waste, if already configured (knip, jscpd, ts-prune, unused-code lint rules). Do not install new ones without asking.

This list is the first place you look for a keeper.

## 2. Inventory by kind

| Kind | Look for |
|---|---|
| Functions | Same name, or same body shape under a different name |
| Constants | Repeated literals, lists, magic strings, status maps |
| Types | A hand-written type beside a schema that can infer it |
| Components | Near-copies, copy-pasted markup, prop-only variants |
| Libraries | Two libraries for one job; hand-rolled code a dependency already gives |
| Dead code | Exports with no importers, aliases that only rename |
| Tests | Two tests that run the same path and assert the same result |

Search by name and by a distinctive line of the body. Prefer the agent's built-in search tool. As a fallback, `git grep -n --untracked -F 'literal text'` works in both PowerShell and bash; use single quotes and literal patterns.

Read every file you list. Mark anything unread as "not checked", never as a finding. This applies to plan-only runs too.

## 3. Classify each match

Compare the bodies, their imports, defaults and any module state (caches, singletons, mutable objects).

- **True duplicate**: same purpose, same rules, same observable effects. Merge it.
- **Coincidental**: looks alike, but changes for different reasons, or differs on purpose. Keep both.
- **Divergent copy**: same purpose, different behaviour, no clear reason. Report both behaviours. Merge only when the user picks one, or a test or spec proves the other is a bug.
- **Intentional split**: files split on purpose (size limits, client/server, lazy loading). Check `git log` and repo rules before you merge them.

Not dead until proven: an export with no importers may still be used by framework conventions (route files, default exports), config, plugins, scripts, or other packages. If you cannot prove it is unused, defer it.

## 4. Choose the keeper

First keep only candidates that fit every caller's contract and runtime (server-only vs client, app vs package, no import cycles). Then pick, in order: existing shared owner, most-used copy, best-tested copy.

Do not merge two functions when the merge needs a flag that switches logic. Two small functions beat one with modes.

## 5. Migrate, then delete

- Move every caller to the keeper. Delete the copy in the same change.
- No compatibility re-exports, aliases or wrapper files, unless something outside the repo imports them.
- Search for leftovers: imports, barrel files, test mocks and module-path strings, dynamic imports, config, docs.
- Remove a dependency with the repo's package manager, so the lockfile updates. First check scripts, config, tooling and other workspaces for uses.
- Do not change behaviour while you move code.

## 6. Prune tests

Delete a test only when you can name another test at the same level (unit, integration, end-to-end) that runs the same path and asserts the same result. "Covered in spirit" is not enough.

- Delete tests that only cover a deleted copy, after you move their unique cases to the keeper's tests.
- Keep regression tests (check `git log -S` for the bug they guard), edge cases, and contract or integration tests.
- Never delete a test because it fails.
- In tests, share fixtures and builders. Keep each assertion plain and readable.

## 7. Verify

- Before you edit, run the allowed targeted checks once, so you know which failures already existed.
- After, run them again on the touched files, the keeper's tests and the affected callers.
- Search that each deleted name has zero references left.

## Report

1. Merges: keeper, deleted copies, callers moved.
2. Tests removed, each with the test that still covers it.
3. Divergent copies and boundary breaks found, not fixed.
4. Not checked or deferred, with the reason.
5. Checks run before and after, and any failure that already existed.
