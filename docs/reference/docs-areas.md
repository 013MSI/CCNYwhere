# Documentation areas reference

Area: `docs`

How pages in `how-to/`, `explanation/`, `reference/`, `runbooks/`, and `diagrams/` pick up product areas as the project grows.

Area names are the same as branch areas in [`branch-naming.md`](branch-naming.md): `maps`, `routing`, `ui`, `api`, `data`, `docs`, `ops`.

## Current layout

`explanation/` is split into `maps` and `routing`:

```text
docs/explanation/<area>/<page>.md
```

Other kind-folders stay flat until their indexes list two or more areas:

```text
docs/<kind>/<page>.md
```

Examples: `docs/how-to/update-a-floor.md`, `docs/reference/branch-naming.md`, `docs/explanation/maps/product-vision.md`.

Every new page must declare one area in that folder’s `README.md` index. Do not create empty area folders ahead of time.

## When to split a folder

Split one kind-folder when its index lists pages for **two or more areas**.

After the split:

```text
docs/<kind>/<area>/<page>.md
```

Example: `docs/how-to/maps/update-a-floor.md`.

Rules for the split:

1. Move every content page in that kind-folder into the matching area folder.
2. Add a short `README.md` in each area folder that received pages.
3. Keep the kind-folder `README.md` as the index, now linking into the area folders.
4. Update links in `docs/README.md`, `AGENTS.md`, and any page that pointed at the old path.
5. Split only the kind-folder that met the rule. Other kinds can stay flat.

A folder whose pages all share one area stays flat.

## What stays unsplit

| Path | Why |
| --- | --- |
| `docs/architecture.md` | System map for the whole product |
| `docs/decisions/` | Numbered ADR records |
| `docs/templates/` | Copy-from templates |
| `docs/glossary.md` | One term list |
| `docs/README.md` | Portal |

## Adding a new area name

Add the name to [`branch-naming.md`](branch-naming.md) and to this page in the same change. Use only names from that list. If a page spans two areas, pick the area that owns most of the work.
