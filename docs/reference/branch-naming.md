# Branch naming reference

Area: `docs`

Git branch names for CCNYwhere. Use this pattern so a multi-person team can see the kind of change and the product area from the branch list.

## Pattern

```text
<type>/<area>/<issue>-<short-description>
```

- All lowercase.
- Words in the description separated by dashes.
- `<issue>` is the GitHub Issue number when a ticket exists. Omit the number and the following dash when there is no ticket: `<type>/<area>/<short-description>`.
- `main` is the default branch. Do day-to-day work on a named branch and merge through a pull request.

Examples:

- `feat/maps/12-nac-floor-4`
- `fix/api/18-room-404`
- `docs/docs/branch-naming`
- `chore/ops/update-changelog-format`

## Types

| Name | Meaning |
| --- | --- |
| `feat` | New capability |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `chore` | Tooling, dependencies, or repo maintenance |
| `refactor` | Code change with no intended behavior change |

## Areas

| Name | Meaning |
| --- | --- |
| `maps` | Floor maps, tiles, and indoor map display |
| `routing` | Directions and pathfinding between places |
| `ui` | Screens, navigation chrome, and client interaction |
| `api` | HTTP routes and the OpenAPI contract |
| `data` | Buildings, floors, rooms, and other campus data |
| `docs` | Project documentation, ADRs, and changelog |
| `ops` | Deploy, hosting, runbooks, and repo operations |

Pick the area that owns the change. If a branch truly spans two areas, use the area that holds most of the work and mention the other in the pull request.

## Notes

- Do not put a person's name in the branch. GitHub already shows the author, and roles change.
- Do not use spaces, underscores, or uppercase.
- Link the Issue from the pull request as well as from the branch name.
