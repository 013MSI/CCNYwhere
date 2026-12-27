# CCNYwhere

**Google Maps, but for inside CCNY.**

Ever spent the 15 minutes between classes wandering around a CCNY building trying to find your classroom, only to end up late? We've been there.

CCNYwhere is a navigation project designed to make navigating The City College of New York easier. Think Google Maps, but instead of getting you to a building, we help you find your way around *inside* it.

From locating classrooms and navigating hallways to discovering hidden study spots, CCNYwhere aims to make campus a little less confusing and a lot easier to explore.

## What We're Building

Our goal is to create an interactive indoor map of CCNY that helps students navigate campus with ease. The fuller product vision is in [`docs/explanation/maps/product-vision.md`](docs/explanation/maps/product-vision.md). Locked product decisions are in [`docs/explanation/maps/product-baseline.md`](docs/explanation/maps/product-baseline.md). Campus-peak limits are in [`docs/explanation/maps/product-constraints.md`](docs/explanation/maps/product-constraints.md). Indoor-navigation design is in [`docs/explanation/routing/navigation-design.md`](docs/explanation/routing/navigation-design.md).

### Indoor Navigation
- Interactive maps of CCNY buildings and floors.
- Explore hallways and locate classrooms, offices, and other campus spaces.
- Find directions from one room to another.
- Discover accessible routes where available.
- Prefer an elevator or an escalator when a building has both.

### Discover Campus
- Find study spots, lounges, and places to hang out.
- Highlight useful locations on each floor.
- Discover hidden campus gems recommended by other students.

## Our Mission

We're building CCNYwhere to make CCNY easier to navigate for everyone, especially incoming freshmen, transfer students, and anyone unfamiliar with campus (we see you seniors 😂).

No more wandering around looking for a classroom. No more accidentally ending up on the wrong floor.

Just open the map and find your way.

## Built With

The chosen stack is recorded in [`docs/architecture.md`](docs/architecture.md). Application code has not been added yet.

- Next.js on Azure Container Apps
- Azure Database for PostgreSQL, Burstable for now
- Cloudflare R2 with a custom-domain CDN
- Better Auth, with account data in Postgres
- Resend for verification and password-reset mail


**Made with 💜 by CCNY students, for CCNY students.**
