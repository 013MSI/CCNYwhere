# Product constraints

Area: `maps`

This page records the load, reliability, and product limits that CCNYwhere must meet, written from the locked baseline and the campus-peak student target.

## Context

[`product-vision.md`](product-vision.md) describes the intended student experience. [`product-baseline.md`](product-baseline.md) lists the locked product decisions and the open questions that constraints must not invent. This page turns those facts into limits for later system design. The living system map is [`architecture.md`](../../architecture.md). Indoor-navigation design lives in [`../routing/navigation-design.md`](../routing/navigation-design.md).

Application code and a chosen stack do not exist yet. These constraints describe what the product must withstand. They do not pick Next.js, Azure, a database, or a routing library.

The chosen load target is **campus-peak student use**: first-weeks class-change peaks across the CCNY student body, with a buffer for A. Philip Randolph Campus High School students and campus visitors. The first walking-level slice can still cover one building.

## How it works

### Population

Use enrollment as the account and catalog ceiling. Use on-campus class-change traffic as the concurrency driver. CCNY is mostly a commuter campus, so enrolled headcount is larger than the number of people in the halls at one time.

| Group | Working figure | Role in the constraint |
| --- | --- | --- |
| CCNY enrollment | About 17,000. Fall 2025 census was 16,663. The Fall 2026 president’s report says enrollment is well over 17,000. | Account and catalog ceiling |
| New first-year students | Just over 2,700 | Primary lost-student audience in the first weeks |
| New transfer students | Over 1,000 in Fall 2026 | Same first-weeks navigation audience |
| New-to-campus cohort | About 3,700–4,000 | First-weeks peak driver |
| A. Philip Randolph Campus High School | About 1,400 students on the CCNY campus | On-campus buffer |
| Prospective students and tour guests | Small groups on a normal day; larger spikes at Open House and orientation | Visitor buffer |
| Account ceiling with buffer | About 20,000–22,000 | Registered and guest-capable population the product should be able to hold |

Faculty, staff, and families on orientation day are smaller extras. They matter more for guest access than for raw capacity.

### Concurrent users

Keep three numbers separate.

| Number | Meaning | Campus-peak target |
| --- | --- | --- |
| Account / catalog ceiling | People who may have accounts, saves, and recents | 20,000–22,000 |
| Peak concurrent sessions | App open during a busy window | 1,500–2,500 |
| Peak concurrent navigators | People actively following a route | 750–1,250 |

The session and navigator ranges are design estimates for the first weeks of a term. After the first month, daily use should drop. The product still has to hold the first-weeks peak, because that is when indoor navigation is most needed.

Undergraduate 3-credit classes run 75 minutes with 15-minute passing periods. Four-credit classes use 20-minute gaps. Load arrives in bursts at those passing times, especially 9:15–9:30, 10:45–11:00, and the midday changes. Tuesday and Thursday 12:30–1:45 is club hours: a discovery and events window, lighter than a class-change navigation burst.

### Throughput

The system must handle class-change bursts from 1,500–2,500 concurrent sessions. The main request classes are:

- Search and autocomplete
- Floor-plan, pin, and category loads
- Route requests for shortest and accessible paths, from any of the three start modes, including elevator or escalator preference when the building has both
- Place-card opens, including photos, ratings, and reviews
- Walking-level checkpoint imagery

Walking-level imagery is the dominant payload. One 360 view is far larger than a search response. The first slice keeps that cost bounded: decision-point checkpoints in one building, with fallback to the top-down map when imagery is missing.

### Latency

A lost student has one passing window to find the room. On mobile web, during a campus-peak burst:

- Search suggestions appear quickly enough to type a room and pick it without waiting out the passing period.
- A shortest or accessible route is ready in a couple of seconds, including the student's elevator or escalator preference when that choice applies.
- The floor plan and highlighted route become usable before the student has to start walking blind.
- The next walking-level checkpoint is usable before the student reaches the turn. If that imagery is late or missing, the top-down route stays on screen.

Exact millisecond budgets can be tightened in system design. The product constraint is that navigation stays usable inside a 15-minute class change.

### Reliability and availability

The college opens around 7:15 AM and closes around 10:30 PM. The costly outage is a weekday class change in the first two weeks of the term, such as 10:45 AM.

During weekday campus hours, search, the map, and routing stay available. Planned maintenance belongs at night or on Sunday. A student-project campus-peak aim is high uptime in those hours, short of official campus-infrastructure nines.

These also count as reliability failures:

- A wrong building, floor, or room
- A route that uses stairs after the student asked for an accessible route
- A route that ignores the student's elevator or escalator preference when the building has both
- A student photo or review that appears before approval
- A club event on the feed that did not come from a tagged club-leader account or the campus calendar option

If the campus calendar is down, club-leader events and the map still work.

### Navigation and map correctness

A lost student can search a place, start a route in any of the three start modes, and follow a shortest or accessible route on mobile web. When a building has both an elevator and an escalator, that student can also follow the preferred vertical option.

Place, classroom, and graph data stay correct enough to navigate. Floor-plan and room-list sources are still open; this constraint requires correctness without naming the source.

Between-building trips stay out of the current design scope. Live indoor position tracking stays out of the first walking-level slice. The student follows the map and checkpoints; the product does not need a live blue dot to meet this constraint.

The first walking-level slice covers one high-confusion building. Missing imagery falls back to the top-down map. Immersive view stays a stretch feature that reuses the same checkpoint imagery.

### Access, accounts, and identity

A person on campus can search and follow a route on mobile web without an account. That covers a late student, a Randolph student, and a visitor.

Saves, custom tags and names, recents, reviews, photos, and club-leader tools belong to a signed-in account.

Identity stays modular. A later required CCNY login can replace simple platform sign-in without rewriting saves, reviews, club-leader roles, or other account data.

The product can grow from mobile web toward a native mobile client. The first client remains mobile web.

### Contributions, privacy, and moderation

Student photos and reviews stay hidden until the team approves them. Unpublished contributions never appear on a place card, in search, or on the map.

Campus photos avoid identifiable students in classrooms, lounges, and offices. Hold-for-review only works if the team can clear the queue, so contribution volume stays within what a small team can review.

Account data, recents, and unpublished contributions stay private to the owning account or the moderation team.

### Discovery, feed, and catalog

Discovery stays on map pins and category controls. The feed stays secondary.

The place catalog includes individual classrooms, offices, study areas, and other campus spaces. Pin priority by type, zoom, and interaction keeps that large catalog readable.

Club events on the feed come from tagged club-leader accounts or the campus calendar option.

### Connectivity, accessibility, and operations

Mobile web in a large building will hit weak cellular service and uneven Wi-Fi. The current map and route remain usable on a poor connection. Walking-level imagery can arrive after the top-down route.

Accessible routes are a routing constraint. Elevator versus escalator preference is also a routing constraint when both exist in the building. The mobile web UI also needs to work with a screen reader, large text, and one-handed phone use.

This is a student project. Campus-peak load, imagery storage, and moderation have to stay operable by a small team.

### Still open

Do not invent these in a design:

| Topic | Why it stays open |
| --- | --- |
| First-release cut | The full vision is larger than a first build. |
| First walking-level building | NAC is a candidate. Coverage and capture depend on the choice. |
| Exact place-card fields by type | Classroom, office, and study-area cards may not share every field. |
| Office reviews in the first version | Offices may stay factual at first. |
| Floor-plan and room-list sources | Top-down maps and search need a data source. |
| 360-capture ownership and permission | Walking level depends on imagery the team can legally keep current. |
| Stack, hosting, and data-store providers | Navigation design names logical stores. Specific vendors belong in whole-project architecture work. |

## Why it is this way

Enrollment sets how many accounts and places the product may hold. Passing periods set how many people hit search, maps, routes, and checkpoint imagery at once. Designing only for enrollment would overstate steady load. Designing only for a quiet afternoon would miss the moment the product exists to serve.

Campus-peak is the chosen target because CCNYwhere is meant for CCNY students at class-change time, including first-year and transfer students, with a buffer for the high school on campus and for visitors. A launch-slice target would be cheaper and would undershoot a busy first week. A campus-service target would add official-infrastructure uptime and operations beyond what this project has locked.

Guest search and routing keep a late student or visitor from hitting a sign-in wall. Accounts still own personal tools and contributions.

Walking-level imagery is constrained separately from search and routing because it dominates bandwidth and storage. The first slice stays sparse so the team can prove checkpoints in one building.

Open product facts stay open so a constraint or a design cannot smuggle in a building choice, a data source, or a stack.

## Related

- [`product-vision.md`](product-vision.md)
- [`product-baseline.md`](product-baseline.md)
- [`../routing/navigation-design.md`](../routing/navigation-design.md)
- [`architecture.md`](../../architecture.md)
- [`glossary.md`](../../glossary.md)
- [`README.md`](../../../README.md)
