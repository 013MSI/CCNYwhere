---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Published catalog search in the relational database

## Context and Problem Statement

A student finds a destination by typing a room, tapping a pin, or dropping a pin. The catalog will be large. Where should place search run?

## Decision Drivers

* Search suggestions must appear quickly enough to pick a room during a passing period.
* Search must use published places, not draft rows.
* Guests can search and route without an account.
* Publish should update search and routing together.

## Considered Options

* Published catalog search in the relational database
* Dedicated search engine
* Download the catalog to the phone

## Decision Outcome

Chosen option: "Published catalog search in the relational database", because indexed place name, room, building, and type can serve suggestions from the same published catalog the map and router use.

### Consequences

* Good, because search and publish share one source of truth.
* Bad, because fuzzy matching and aliases must be designed in the catalog, and autocomplete is a server request.

### Confirmation

Search suggestions come from published place rows. Dropped-pin snapping happens in the router on the published snapshot. A dedicated search index is not required for place lookup.

## Pros and Cons of the Options

### Published catalog search in the relational database

Index published places and search on the server.

* Good, because publish updates search and routing together.
* Bad, because aliases such as room-number variants must be stored and ranked.

### Dedicated search engine

Copy the catalog into a search service.

* Good, because fuzzy search and ranking are stronger.
* Bad, because the index can lag publish, and the team operates another service.

### Download the catalog to the phone

Search locally after the client loads published places.

* Good, because typing can be instant after the download.
* Bad, because first load is larger and results can go stale after publish.

## More Information

See [`../explanation/routing/navigation-design.md`](../explanation/routing/navigation-design.md).
