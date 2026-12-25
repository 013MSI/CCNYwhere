# Commit message reference

Area: `docs`

Commit messages for CCNYwhere follow [Conventional Commits](https://www.conventionalcommits.org/). Copy [`../templates/commit-message.md`](../templates/commit-message.md) when writing a message.

A commit message describes one snapshot. [`CHANGELOG.md`](../../CHANGELOG.md) records notable changes for people across a release. Do not paste `git log` into the changelog.

## Pattern

```text
<type>(<area>): <short summary>

[optional body]

[optional footer]
```

## Types

Use the same types as branch names in [`branch-naming.md`](branch-naming.md).

| Type | Meaning |
| --- | --- |
| `feat` | New capability |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `chore` | Tooling, dependencies, or repo maintenance |
| `refactor` | Code change with no intended behavior change |

## Area

The scope in parentheses is the product area: `maps`, `routing`, `ui`, `api`, `data`, `docs`, or `ops`. Use the area that owns most of the change.

## Summary line

- Imperative mood: `add`, `fix`, `update`, not `added` or `fixes`
- Lowercase after the colon
- No trailing period
- About 72 characters or fewer
- Say why or what changed for a reader, not `update files`

## Body and footer

Add a body when the summary is not enough. Explain why, not a dump of filenames.

Footers:

- `Fixes #12` when the commit closes a GitHub Issue
- `BREAKING CHANGE: …` when the change breaks a contract or public behavior

A breaking change may also use `feat(api)!: …`. Prefer the footer so the break is explicit.

## Examples

```text
feat(maps): add NAC floor 4 tiles
```

```text
fix(api): return 404 for unknown room ids

Lookup treated a missing room as an empty success.

Fixes #18
```

```text
docs(docs): add commit message standard
```
