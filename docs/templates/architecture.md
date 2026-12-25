# Architecture

Living map of CCNYwhere as it exists today. Update this file when components, data stores, or deployment change. Record *why* in [`decisions/`](../decisions/).

## Overview

{One paragraph: what the system does.}

```mermaid
C4Context
title CCNYwhere system context
Person(user, "{User}", "{Need}")
System(ccnywhere, "CCNYwhere", "{One-line system purpose}")
System_Ext(ext, "{External system}", "{What it provides}")
Rel(user, ccnywhere, "{Interaction}")
Rel(ccnywhere, ext, "{Interaction}")
```

## Diagrams

- Context: {link or inline}
- Container: {link or inline, once deployable units exist}
- Component: {only if a container is hard to follow in prose}

## Components

| Component | Responsibility | Stack |
| --- | --- | --- |
| {name} | {what it owns} | {language / framework} |

## Boundaries and invariants

- {Rule that must stay true}

## Data

{Stores, owners, key entities, migrations.}

## Integrations

{External systems, protocol, auth.}

## Runtime and deploy

{Environments, hosting, health check.}

## Key decisions

- [ADR-NNNN: {title}](../decisions/NNNN-title.md)
