# Reference

Facts a reader looks up: configuration, module surfaces, data shapes, and generated API docs.

Copy [`../templates/reference.md`](../templates/reference.md) to add a page. Declare the area in the index below. Area names and the split rule: [`docs-areas.md`](docs-areas.md).

## Index

| Page | Area | What it covers |
| --- | --- | --- |
| [`branch-naming.md`](branch-naming.md) | `docs` | Branch name pattern, types, and areas |
| [`docs-areas.md`](docs-areas.md) | `docs` | How docs folders stay flat, then split by area |
| [`commit-messages.md`](commit-messages.md) | `docs` | Conventional Commit message pattern, types, and areas |
| [`pull-requests.md`](pull-requests.md) | `docs` | Pull request title, body, and merge rules |

When the HTTP API exists, the contract is [`../../openapi.yaml`](../../openapi.yaml). A reference page may link to that file and to rendered docs; it should not duplicate every path by hand.
