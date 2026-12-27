# Product baseline

Area: `maps`

This page lists the locked product decisions that constraints should be written from, and the decisions that are still open.

## Context

[`product-vision.md`](product-vision.md) describes the intended student experience. This baseline turns that vision into a checklist for product constraints. Those constraints live in [`product-constraints.md`](product-constraints.md). Indoor-navigation design lives in [`../routing/navigation-design.md`](../routing/navigation-design.md). The living system map is [`architecture.md`](../../architecture.md).

Use this page when a constraint needs a product fact. If a fact is listed as open, do not invent it in a constraint or a design.

## How it works

### Locked decisions

| Topic | Decision |
| --- | --- |
| Users | CCNY students. Primary jobs: find a room, discover campus places, find club events. |
| Primary function | Indoor navigation on a Google Maps-style campus map. |
| Default view | Top-down campus and floor-plan map. |
| Walking level | Discrete 360-degree checkpoints along a route. |
| First walking-level slice | One high-confusion building; decision-point checkpoints, including escalators where present; preview plus top-down walking; fall back to the map when imagery is missing. |
| Immersive view | Stretch feature. Route playback of the same checkpoint imagery. |
| Route start | Three options: pick a start place, drop a pin, or use a building entrance as the default start. |
| Route options | Distinct routes, including shortest and accessible. Accessible routing is part of routing calculations. When a building has both an elevator and an escalator, the student can prefer elevator or escalator. |
| Between-building trips | Out of scope as a system-design driver for this phase. |
| Discovery surface | Pins and category controls on the map. |
| Place catalog | Team-created at first. Includes individual classrooms, offices, study areas, and other campus spaces. The catalog will be large. |
| Location suggestions | Later option: students can suggest a new location for the team to accept or reject. |
| Place card | Tap a pin for name, type, building, floor, room, rating, photos, Directions, and Save. Expand for overview, photos, and reviews. |
| Hidden gems | No separate pin type at first. Student reviews and photos make a place a recommendation. |
| Reviews and photos | Student contributions. Seed photos from the project. Hold for review before publish. |
| Feed | Secondary page. Club events from club-leader submissions, plus a campus calendar option. |
| Accounts | Simple CCNYwhere accounts on the platform for now. |
| Club leaders | Some accounts are tagged as club leaders and can submit club events. |
| Identity evolution | A required CCNY login may come later. Identity must stay modular so the sign-in method can be swapped without rewriting the rest of the product. |
| Personal tools | Saved places, custom tags and names, recents, search autofill from previous searches, dropped pins. |
| Platform | Mobile web first. Keep forward compatibility with a later native mobile app. |

### Still open

| Topic | Why it matters |
| --- | --- |
| First-release cut | The full vision is larger than a first build. Constraints need a clear in-scope set. |
| First walking-level building | NAC is a candidate. Coverage and capture depend on the choice. |
| Exact place-card fields by type | Classroom, office, and study-area cards may not share every field. |
| Office reviews in the first version | Offices may stay factual at first. |
| Floor-plan and room-list sources | Top-down maps and search need a data source. |
| 360-capture ownership and permission | Walking level depends on imagery the team can legally keep current. |

### Constraints written from this baseline

[`product-constraints.md`](product-constraints.md) records the campus-peak student target and the limits that follow from the locked decisions above.

## Why it is this way

Constraints fail when they mix a full product vision with undecided details. This page separates locked facts from open questions so reliability, availability, privacy, and routing rules can be written against a stable baseline.

Identity is modular because the first account system is intentionally simple. A later campus login should replace sign-in, not force a rewrite of saves, reviews, or club-leader roles.

Accessible routes are a product requirement and a routing requirement. The student needs a distinct option, and the route calculation has to know which paths avoid stairs.

Elevator versus escalator preference is a separate routing input. Accessible routing still prefers the step-free path. The elevator or escalator choice applies when the student is choosing among vertical options the building actually has.

Between-building trips stay out of the current design scope so indoor navigation, place data, and mobile web can be constrained first.

## Related

- [`product-vision.md`](product-vision.md)
- [`product-constraints.md`](product-constraints.md)
- [`../routing/navigation-design.md`](../routing/navigation-design.md)
- [`architecture.md`](../../architecture.md)
- [`glossary.md`](../../glossary.md)
- [`README.md`](../../../README.md)
