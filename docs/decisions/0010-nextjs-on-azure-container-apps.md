---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Next.js on Azure Container Apps

## Context and Problem Statement

CCNYwhere needs an always-warm host for the mobile website, search, server routing, accounts, and the in-process published-graph cache. Where should that application run?

## Decision Drivers

* The published graph lives in each running process, so the host must stay warm during campus hours.
* Campus-peak load is a class-change burst, not a steady all-day peak.
* A small student team must operate the system.
* Later scale should add copies of the same app before any service split.
* ADR-0008 requires an in-process router cache.

## Considered Options

* One Next.js container on Azure Container Apps, with minimum replicas of at least 1
* Azure App Service with Always On
* Serverless functions that scale to zero
* Separate routing, search, or auth containers from the start

## Decision Outcome

Chosen option: "One Next.js container on Azure Container Apps, with minimum replicas of at least 1", because the same process can serve the website, search, routing, accounts, and the in-process graph cache, and because Container Apps can keep that process warm and add replicas at class change.

### Consequences

* Good, because one image owns the current product surface, and campus-peak scale-out is more replicas of that image.
* Good, because minimum replicas of at least 1 keep the published graph in memory through quiet periods.
* Bad, because each replica opens its own Postgres pool, so replica count and pool size must be planned together.
* Bad, because a routing or search split is deferred until measurement shows one part saturating first.

### Confirmation

The running app is one Next.js container image on Azure Container Apps. Minimum replicas stay at 1 or higher. Search, routing, accounts, publish, and mail calls run in that container. Extra application containers are not part of the current design.

## Pros and Cons of the Options

### One Next.js container on Azure Container Apps, with minimum replicas of at least 1

Host the whole current app as one container and keep at least one replica running.

* Good, because the in-process cache survives quiet periods, and class-change scale-out stays a replica count change.
* Bad, because every replica carries the website, search, routing, and editor together.

### Azure App Service with Always On

Host the app on App Service and keep it from unloading.

* Good, because Always On can keep a process warm.
* Bad, because Container Apps is the chosen replica host for this stack, and App Service was not selected.

### Serverless functions that scale to zero

Run routing or the whole app as functions that stop when idle.

* Good, because idle cost can fall.
* Bad, because scale-to-zero drops the in-process graph cache, and the next route pays a cold load.

### Separate routing, search, or auth containers from the start

Split the app into several services now.

* Good, because one hot path could scale alone later.
* Bad, because current campus peak does not justify the extra deployables, and the first scale step is more replicas of the same container.

## More Information

See [`../architecture.md`](../architecture.md) and [`0008-in-process-router-snapshot-cache.md`](0008-in-process-router-snapshot-cache.md). Revisit a routing-container split only if route CPU or graph memory saturates after web scale-out. Replica CPU and memory size are still unchosen.
