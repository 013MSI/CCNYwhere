# Pull request

Use this body for every pull request. GitHub also loads [`.github/pull_request_template.md`](../../.github/pull_request_template.md). Full rules: [`docs/reference/pull-requests.md`](../reference/pull-requests.md).

**Title:** `<type>(<area>): <short summary>`

## Summary

- {What changed and why}

## Area

{maps | routing | ui | api | data | docs | ops}

## Related

Fixes #{issue}

## Checklist

- [ ] Branch name follows [`docs/reference/branch-naming.md`](../reference/branch-naming.md)
- [ ] Commits follow [`docs/reference/commit-messages.md`](../reference/commit-messages.md)
- [ ] Living docs updated if behavior changed
- [ ] [`CHANGELOG.md`](../../CHANGELOG.md) updated if the change is notable
- [ ] [`openapi.yaml`](../../openapi.yaml) updated if a route changed
