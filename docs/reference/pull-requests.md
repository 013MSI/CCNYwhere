# Pull request reference

Area: `docs`

Pull requests into `main` use the template in [`../templates/pull-request.md`](../templates/pull-request.md). GitHub pre-fills new PRs from [`.github/pull_request_template.md`](../../.github/pull_request_template.md).

## Title

Use the same Conventional Commits line as commit messages:

```text
<type>(<area>): <short summary>
```

Example: `docs(docs): add pull request template`

## Body

Keep the four headings from the template:

1. **Summary** — what changed and why, in a few bullets
2. **Area** — one of `maps`, `routing`, `ui`, `api`, `data`, `docs`, `ops`. If the branch spans two areas, name the second area here.
3. **Related** — `Fixes #12` when an Issue exists. Write `None` if there is no ticket.
4. **Checklist** — branch name, commits, living docs, changelog, OpenAPI

## Merge rules

- Open the PR from a branch named with [`branch-naming.md`](branch-naming.md)
- Target `main`
- Do not merge your own PR without review once more than one person is contributing
- Link the Issue in the PR body even when the branch name already includes the number
