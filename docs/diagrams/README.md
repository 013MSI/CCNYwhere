# Diagrams

Each link opens the diagram and its explanation in the relevant Markdown page.

| Figure | Topic |
| --- | --- |
| 1 | [Finding a room](../architecture.md#1-finding-a-room) |
| 2 | [Maps, images and account email](../architecture.md#2-how-maps-images-and-account-email-reach-students) |
| 3 | [Hosting and file storage](../architecture.md#3-where-the-app-runs-and-the-files-live) |
| 4 | [People and external services](system-architecture-and-request-lifecycle.md#4-who-uses-ccnywhere-and-which-services-it-calls) |
| 5 | [The app, database and network](system-architecture-and-request-lifecycle.md#5-what-stays-inside-the-app-and-what-crosses-the-network) |
| 6 | [Walking to Room 104 without signing in](system-architecture-and-request-lifecycle.md#6-finding-room-104-without-signing-in) |
| 7 | [A. Sign-in](system-architecture-and-request-lifecycle.md#7a-how-sign-in-works) · [B. Place cards](system-architecture-and-request-lifecycle.md#7b-what-you-can-do-on-a-place-card) · [C. Photo review](system-architecture-and-request-lifecycle.md#7c-how-a-student-photo-becomes-public) |
| 8 | [Publishing a map during a walk](system-architecture-and-request-lifecycle.md#8-publishing-a-map-while-students-are-walking) |
| 9 | [Route requests and responses](../explanation/routing/navigation-design.md#9-what-travels-in-a-route-request-and-its-reply) |
| 10 | [From floor plan to walkable route](../explanation/routing/navigation-design.md#10-how-a-floor-plan-becomes-a-walkable-route) |

## Index

| Page | Area | What it covers |
| --- | --- | --- |
| [System architecture and request lifecycle](system-architecture-and-request-lifecycle.md) | `ops` | Figures 4–8 cover the services, student requests, contributions and publishing. |

## Editing diagrams

- Edit the [SVG files](assets/) directly and open them in a browser to check the labels and arrows.
- Keep each diagram in sync with the system it describes. Embed it in the relevant page with a short caption.
- Prefer inline Mermaid for new diagrams. Use C4 for system structure and sequence diagrams for calls between components.
- For a new diagram page, copy the [template](../templates/diagram.md) and add the page and its [area](../reference/docs-areas.md) to the index.
