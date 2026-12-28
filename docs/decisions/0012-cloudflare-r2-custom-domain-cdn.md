---
status: accepted
date: 2026-12-27
decision-makers: CCNYwhere maintainers
consulted: none
informed: contributors and coding agents
---

# Cloudflare R2 with a custom-domain CDN

## Context and Problem Statement

Floor plans, 360 files, and photos are the heavy bytes at campus peak. Where should those files live, and how should phones fetch published ones?

## Decision Drivers

* Walking-level 360 imagery is the dominant payload.
* Current-and-next delivery still creates many reads during a class change.
* Internet egress cost matters more than origin storage cost for this product.
* Published files can use versioned keys and long cache lifetimes.
* Pending student photos must stay private until approval.

## Considered Options

* Cloudflare R2 behind a custom domain on a Cloudflare zone
* Azure Blob Storage with Azure Front Door
* Amazon S3 with CloudFront
* The R2 `r2.dev` URL in production

## Decision Outcome

Chosen option: "Cloudflare R2 behind a custom domain on a Cloudflare zone", because published floor plans, 360s, and approved photos can be cached at the CDN, internet egress from R2 is free, and cache hits do not become origin reads.

### Consequences

* Good, because phones load published imagery from the CDN, independent of the Next.js host.
* Good, because a new graph version or a new 360 is a new object key and can be cached for a long time.
* Bad, because production caching needs a custom domain on a Cloudflare zone, and `r2.dev` stays non-production only.
* Bad, because pending photos need a private bucket and short-lived signed URLs, and those signed URLs work on the S3 API endpoint rather than the public custom domain.

### Confirmation

Floor-plan files, 360s, and photos live in Cloudflare R2. Published objects are served on a custom domain through the Cloudflare CDN. Pending photos stay in a private bucket and are read with short-lived signed URLs. The Next.js app mints upload and private-read URLs; file bytes go between the browser and R2.

## Pros and Cons of the Options

### Cloudflare R2 behind a custom domain on a Cloudflare zone

Store objects in R2 and serve published files through Cloudflare's CDN on a project domain.

* Good, because egress is free and CDN hits avoid repeated R2 reads.
* Bad, because the team must attach a custom domain and set cache headers at upload.

### Azure Blob Storage with Azure Front Door

Keep files in Azure beside the app host and cache them on Front Door.

* Good, because the files stay in the same cloud as Container Apps and Postgres.
* Bad, because Front Door has a monthly base fee and cache hits still count as edge transfer.

### Amazon S3 with CloudFront

Store files in S3 and cache them on CloudFront.

* Good, because this is a common static-file path.
* Bad, because egress and CDN transfer add cost that R2 avoids for this imagery-heavy product.

### The R2 `r2.dev` URL in production

Serve the bucket on Cloudflare's development hostname.

* Good, because it is quick to enable.
* Bad, because that hostname is rate-limited and intended for non-production use.

## More Information

See [`../architecture.md`](../architecture.md) and [`0007-current-and-next-checkpoint-imagery.md`](0007-current-and-next-checkpoint-imagery.md). Published objects should use versioned keys and `Cache-Control` set at upload. Browser uploads need a bucket CORS policy. Timed HMAC checks on a public custom domain need Cloudflare Pro or above and are not required for the current design.
