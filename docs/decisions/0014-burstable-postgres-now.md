---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Burstable Postgres for now

## Context and Problem Statement

Azure Database for PostgreSQL can run on Burstable or General Purpose compute. Campus-peak search and accounts will likely want General Purpose later, and built-in PgBouncer exists only on General Purpose and Memory Optimized. Which compute tier should the project use now?

## Decision Drivers

* The current goal is to start on a lower-cost database and keep a later capacity move possible.
* Burstable and General Purpose are the same PostgreSQL engine.
* Built-in PgBouncer is unavailable on Burstable.
* Container Apps replicas each open a connection pool.
* Application code should not have to be rewritten when the tier changes.

## Considered Options

* Burstable now, with code kept compatible with a later General Purpose move
* General Purpose with PgBouncer from the start
* Burstable with code that assumes Burstable limits and direct connections only

## Decision Outcome

Chosen option: "Burstable now, with code kept compatible with a later General Purpose move", because the project wants the lower current database cost, and because ordinary PostgreSQL plus config-driven connections can move to General Purpose later without a rewrite.

### Consequences

* Good, because the first database bill stays on the Burstable tier.
* Good, because schema, SQL, and migrations stay the same after a later SKU change.
* Bad, because Burstable has CPU credits, a smaller sustained-compute budget, and no built-in PgBouncer.
* Bad, because the exact Burstable SKU is still unchosen, and B1ms cannot hold several replicas at the default Node pool size of 10.
* Bad, because a later move from a 1- or 2-vCore Burstable size uses the longer compute-scale restart path.

### Confirmation

The Azure Postgres server uses Burstable compute. The app reads host, port, and pool size from config and connects on port 5432. Queries stay request-scoped. The app does not depend on `LISTEN`/`NOTIFY`, session `SET`, session advisory locks, `WITH HOLD` cursors, or SQL `PREPARE`/`DEALLOCATE`. Built-in PgBouncer stays off until a later General Purpose move.

## Pros and Cons of the Options

### Burstable now, with code kept compatible with a later General Purpose move

Start on Burstable and write the app so General Purpose, and optional PgBouncer on port 6432, are later operations changes.

* Good, because current cost stays lower, and the later move does not need a data migration to a new engine.
* Bad, because campus-peak connection and CPU headroom stay tighter until that later move.

### General Purpose with PgBouncer from the start

Pay for General Purpose now and enable built-in pooling.

* Good, because sustained compute, user connections, and PgBouncer are available immediately.
* Bad, because the monthly database cost is higher before the project needs that capacity.

### Burstable with code that assumes Burstable limits and direct connections only

Hard-code Burstable pool sizes and session-scoped Postgres features.

* Good, because the first implementation can ignore pooling limits.
* Bad, because a later General Purpose or PgBouncer change would force application rewrites.

## More Information

See [`0011-azure-database-for-postgresql.md`](0011-azure-database-for-postgresql.md) and [`../architecture.md`](../architecture.md). After a SKU change, `max_connections` does not update by itself and needs a restart. If PgBouncer is enabled later, keep migrations and admin work on the direct 5432 connection. Revisit this ADR when campus-peak replica count or CPU needs exceed the chosen Burstable size.
