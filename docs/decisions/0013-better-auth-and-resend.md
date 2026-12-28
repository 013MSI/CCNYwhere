---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Better Auth and Resend

## Context and Problem Statement

Guests can search and route without an account. Saves, recents, reviews, photos, and club-leader tools need signed-in accounts. Identity must stay swappable for a later CCNY login. How should the first account system and account mail work?

## Decision Drivers

* Simple CCNYwhere accounts come first.
* A later CCNY login must attach to the same internal account id.
* Account data belongs in the chosen Azure Postgres database.
* Verification and password-reset mail must not become a separate application container.
* Guests must still search and route with no account.

## Considered Options

* Better Auth in the Next.js app, with account data in Azure Postgres, and Resend for mail
* A hosted identity vendor as the account store
* Campus CCNY login as the first identity system

## Decision Outcome

Chosen option: "Better Auth in the Next.js app, with account data in Azure Postgres, and Resend for mail", because the first accounts can live in the same database as the rest of the product, and because identity can later swap without rewriting saves, reviews, or club-leader roles.

### Consequences

* Good, because Better Auth runs inside the Next.js container and stores sessions in Postgres.
* Good, because Resend stays limited to verification and password-reset mail.
* Bad, because Resend's default free tier caps daily send volume, and signup bursts can need a paid plan.
* Bad, because a later CCNY login still has to be attached to the existing internal account id.

### Confirmation

Signed-in features use Better Auth accounts stored in Azure Postgres. Guest search and routing do not require an account. Verification and password-reset mail go through Resend from the Next.js container. Identity remains modular for a later CCNY login.

## Pros and Cons of the Options

### Better Auth in the Next.js app, with account data in Azure Postgres, and Resend for mail

Keep accounts in the product database and send account mail through Resend.

* Good, because account rows sit beside saves, recents, reviews, and club-leader tags.
* Bad, because the team operates sign-in, session storage, and mail delivery.

### A hosted identity vendor as the account store

Put users in an external identity product.

* Good, because sign-in screens and mail can come from that vendor.
* Bad, because account identity would live outside the chosen Postgres store, and a later CCNY login would still need an internal account id.

### Campus CCNY login as the first identity system

Require campus credentials before the first release.

* Good, because accounts would match campus identity from the start.
* Bad, because the locked baseline keeps simple platform accounts first and requires identity to stay swappable.

## More Information

See [`../architecture.md`](../architecture.md) and [`../explanation/maps/product-baseline.md`](../explanation/maps/product-baseline.md). Resend is not used for navigation traffic.
