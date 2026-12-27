# Product vision

Area: `maps`

This page records what CCNYwhere is meant to be as a product: who it serves, what the student experience should feel like, and what the first walking-level slice includes.

## Context

CCNYwhere is indoor navigation for The City College of New York. The public summary lives in the root [`README.md`](../../../README.md). The living system map is [`architecture.md`](../../architecture.md). Locked product decisions used to write constraints live in [`product-baseline.md`](product-baseline.md). The campus-peak limits live in [`product-constraints.md`](product-constraints.md). The indoor-navigation design lives in [`../routing/navigation-design.md`](../routing/navigation-design.md). Application code does not exist yet. The chosen stack is in [`architecture.md`](../../architecture.md). This page defines the product so later constraints, outlines, and system design can follow from it.

The product should feel like Google Maps tailored to a university campus: search a place, see it on a map, get a route, and recognize the path in the real building.

The first client is mobile web. The product should stay compatible with a later native mobile app.

## How it works

### Who it is for

The target users are CCNY students. They open the product for three jobs:

- Find a specific room when they are lost or late.
- Discover places on campus, including study spots, lounges, and useful rooms.
- Find club events and the places those events happen.

Incoming students, transfer students, and anyone on an unfamiliar floor are the primary navigation audience. The product should help a student follow a new route as if they have never been to that part of campus before.

### Accounts

Students use a simple CCNYwhere account on the platform. A required CCNY login can replace or sit beside that account later. Saved places, recents, reviews, photos, and location suggestions belong to the signed-in account.

Some accounts are tagged as club leaders. Club leaders can submit club events.

### Default map

The map opens in a top-down view of campus and buildings. Campus scale is smaller than a city, so the default view is a campus and floor-plan map. Top-down stays the default until the student starts navigating or asks for a closer view.

Floor plans of buildings are required for this top-down map.

### Indoor navigation

Indoor navigation is the primary function. A student searches for a room or place, or drops a pin, and the product directs them there.

A route can start in three ways:

- The student picks a start room or place.
- The student drops a pin and uses that pin as the start or destination.
- The product uses a building entrance as the default start.

The product offers distinct route options, including a shortest route and an accessible route. Accessible routing prefers paths that avoid stairs when the student asks for that option.

When a building has both an elevator and an escalator, the student can set a preference for elevator or escalator. Routing uses that preference on the vertical parts of the path. Accessible routing still prefers the step-free path.

During navigation, the student can stay on the top-down route or switch to walking level. Walking level is the indoor equivalent of Google Maps street level: 360-degree views at checkpoints along the path, so the student can see where to go and where to turn.

Each checkpoint is a discrete vantage point. Moving to the next checkpoint jumps to a new position a short distance away. The student can look around in 360 degrees at that point.

The long-term stretch feature is immersive view: play those same checkpoint images in route order so the walk looks like a rough first-person video. Immersive view uses the same imagery as walking-level checkpoints.

Between-building trips are outside the current system-design scope.

### First walking-level slice

The first walking-level version covers one high-confusion building. NAC is the leading candidate; the building is not locked yet.

In that slice:

- Checkpoints sit at decision points: entrances, intersections, stairs, elevator lobbies, escalators, and destination doors.
- The student previews the route before walking.
- During the walk, the student uses the top-down map plus the same checkpoints at turns.
- Missing imagery on part of a route falls back to the top-down map.

That first slice leaves campus-wide walking-level coverage, dense hallway sampling, live indoor position tracking, and continuous immersive video for later versions.

### Discovery

Discovery lives on the map. Study areas, lounges, offices, classrooms, campus places, and event locations appear as pins, the way Google Maps shows places on the map itself.

Each classroom is its own place. The catalog will hold a large number of locations: classrooms, offices, study areas, and other campus spaces.

Category controls highlight places of one type. A **Study areas** button works like the Google Maps **Restaurants** button: tap it, and pins of that type appear. Other types can follow the same pattern, including lounges, offices, and classrooms.

Offices, classrooms, and other campus spaces are first-class destinations. A student can search them, open their pins, and get directions to them.

The team creates and maintains places at first. Students can later suggest a new location. A suggestion stays with the team until it is accepted.

A hidden gem does not need its own pin type at first. A study area, lounge, or overlooked room becomes a gem when students rate it, review it, and post photos. The map still shows the place-type pin. The place card is where the recommendation lives.

A news-style feed of campus highlights and club events is secondary. The student reaches it on purpose, similar to a Google Maps sidebar. The feed supports discovery; the map remains the main surface.

Club events come from two sources on that feed page:

- Submissions from accounts tagged as club leaders
- A campus calendar option

### Place card

Tapping a pin opens a place card on the map, similar to the Google Maps place card. The selected pin stays visible.

The card shows basic information:

- Place name
- Type, such as study area, classroom, or office
- Building, floor, and room
- Average student rating and review count, when reviews exist
- A short photo strip
- Actions: Directions and Save

The student can expand the card for more detail:

- Overview: hours if known, a short description, and accessibility notes if known
- Photos: seed images from the project, plus photos students posted
- Reviews: student ratings and written reviews

Directions starts a route to that pin. Save adds it to the student's places. The student can also add a review or photo from the card.

Office cards emphasize location facts such as department, building, floor, and room. Classroom cards emphasize building, floor, and room number. Study-area cards can lean harder on reviews and photos. The exact field list for each pin type is still open. Whether offices get student reviews in the first version is also still open.

### Reviews and photos

Reviews come from students on CCNYwhere. A review is a star rating plus optional text. The card shows the average rating and recent reviews.

For a study area, useful review content is practical: noise, outlets, crowding, lighting, and whether the place works for group study.

Each location has images, or at least a way to open images. Photos come from two sources:

- Seed photos from the project, so a new place is not empty
- Student photos attached to that pin

A student photo should be taken at that place, show the place, and stay clear enough to be useful. Campus photos should avoid identifiable students in classrooms, lounges, and offices.

### Contribution moderation

Student photos and reviews use hold-for-review moderation. New contributions stay hidden until someone on the team approves them.

This launch rule covers a small campus volume and gives the team a chance to catch privacy problems, harassment, fake ratings, and photos that do not belong to the place.

### Personal map tools

The product includes the personal tools students already expect from Google Maps:

- Saved locations.
- Tags and custom names for places.
- Recents history.
- A search bar that autocompletes from place data and previous searches.
- Dropped pins that can become a start or a destination.

### Pin display

The map shows different pins as the student zooms in or out. Pin priority depends on pin type, zoom, and how the student has been interacting with pins and the rest of the product. The goal is a readable map that still surfaces useful places.

## Why it is this way

Students get lost indoors because hallways look alike and floor plans hide the landmarks people actually use: doors, stairs, intersections, and the look of a corridor. A Google Maps-style product puts search, the map, and the route in one place, then adds walking-level views so a first-time visitor can recognize the next turn.

Top-down stays the default because it answers “where am I on this floor?” Walking level answers “what will I see when I get there?”

Three route-start options cover the lost-student cases: “I know where I am,” “I only know this spot,” and “start me from the entrance.” Distinct accessible routes matter because the shortest path and the usable path are often different indoors. Elevator versus escalator preference matters in buildings that offer both, because students do not all want the same vertical path.

Discovery stays on map pins so the product remains a navigation tool. The feed is available when the student wants events and highlights, without becoming the home screen. Club-leader submissions and a campus calendar give that feed real event sources.

The place card follows Google Maps because a tap should answer what the place is, what it looks like, what students say about it, and how to get there. Student reviews and photos are what turn a study-area pin into a useful recommendation. Hold-for-review moderation keeps those contributions trustworthy while posting volume is still small.

The team owns the place catalog first because classrooms and offices need a reliable base map. Student suggestions can grow that catalog after the base exists.

Simple platform accounts keep identity usable now. A later CCNY login can replace the sign-in method if the rest of the product talks to accounts through a stable identity boundary.

Mobile web comes first because a student can open it between classes without installing an app. The product should still be able to grow into a native mobile client.

The first walking-level slice stays small so capture, recognition, and route preview can be proven in one confusing building before coverage grows. Immersive video stays a stretch feature because it depends on that same checkpoint imagery and on a working route.

The indoor-navigation design is in [`../routing/navigation-design.md`](../routing/navigation-design.md). The chosen stack, hosting, and data-store providers are in [`../../architecture.md`](../../architecture.md).

## Related

- [`product-baseline.md`](product-baseline.md)
- [`product-constraints.md`](product-constraints.md)
- [`../routing/navigation-design.md`](../routing/navigation-design.md)
- [`README.md`](../../../README.md)
- [`architecture.md`](../../architecture.md)
- [`glossary.md`](../../glossary.md)
