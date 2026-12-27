---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Azure Database for PostgreSQL

## Context and Problem Statement

Catalog search, graph drafts, published snapshots, accounts, reviews, and photo metadata need one relational database. Which database service should hold that data?

## Decision Drivers

* ADR-0004 stores published snapshots in the relational database.
* ADR-0009 keeps catalog search in the relational database.
* Accounts, saves, recents, reviews, photo metadata, moderation, and the feed share that store.
* The user chose an Azure database for the relational store.
* Student phones must not open database connections.

## Considered Options

* Azure Database for PostgreSQL Flexible Server
* Another managed PostgreSQL vendor
* A document database or a separate search engine beside the catalog

## Decision Outcome

Chosen option: "Azure Database for PostgreSQL Flexible Server", because the locked navigation design already needs relational catalog, snapshot, and search storage, and because the project chose Azure for that database.

### Consequences

* Good, because search, publish, accounts, and snapshots share one source of truth.
* Good, because only the Next.js app opens database connections.
* Bad, because replica count times pool size must stay inside the server's user-connection budget.
* Bad, because Burstable compute, chosen separately in ADR-0014, has a smaller connection and CPU budget than General Purpose.

### Confirmation

Catalog rows, graph drafts, published snapshots, Better Auth account data, reviews, photo metadata, moderation, and feed data live in Azure Database for PostgreSQL. The phone does not connect to Postgres. A search engine or document database is not part of the current design.

## Pros and Cons of the Options

### Azure Database for PostgreSQL Flexible Server

Use Azure's managed PostgreSQL service for the whole relational store.

* Good, because it matches the chosen Azure host and the locked relational design.
* Bad, because SKU, pool size, and later pooling still have to be planned with Container Apps replica count.

### Another managed PostgreSQL vendor

Keep PostgreSQL, but on a non-Azure database host.

* Good, because the schema and queries could stay similar.
* Bad, because the project chose an Azure database for this store.

### A document database or a separate search engine beside the catalog

Split catalog search or snapshots out of the relational database.

* Good, because a search engine can offer stronger fuzzy ranking.
* Bad, because that split conflicts with ADR-0004 and ADR-0009.

## More Information

See [`../architecture.md`](../architecture.md), [`0004-versioned-published-graph-snapshots.md`](0004-versioned-published-graph-snapshots.md), [`0009-published-catalog-search-in-database.md`](0009-published-catalog-search-in-database.md), and [`0014-burstable-postgres-now.md`](0014-burstable-postgres-now.md).
