# Commit message

Use this shape for every commit. Full rules: [`docs/reference/commit-messages.md`](../reference/commit-messages.md).

```text
<type>(<area>): <short summary>

Optional body: why this change exists, not a file list.

Optional footer:
Fixes #<issue>
BREAKING CHANGE: <what breaks>
```

- `<type>`: `feat`, `fix`, `docs`, `chore`, or `refactor`
- `<area>`: `maps`, `routing`, `ui`, `api`, `data`, `docs`, or `ops`
- Summary: imperative, lowercase, no trailing period, about 72 characters or fewer

Examples:

```text
feat(maps): add NAC floor 4 tiles
```

```text
fix(api): return 404 for unknown room ids

Lookup treated a missing room as an empty success.

Fixes #18
```

```text
docs(docs): add gitignore for local files
```
