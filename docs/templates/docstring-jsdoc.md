# JSDoc / TSDoc standard

Use this format for JavaScript and TypeScript. Public modules, exported functions, classes, and React components need a doc comment.

## Module

At the top of the file:

```ts
/**
 * Look up campus rooms and floors.
 *
 * @packageDocumentation
 *
 * In-process API used by HTTP handlers. Does not render the map UI.
 */
```

## Function

```ts
/**
 * Return one room by id.
 *
 * @param roomId - Campus room id, for example `NAC-4-210`.
 * @returns The room record.
 * @throws {@link RoomNotFoundError} If no room has that id.
 */
export function getRoom(roomId: string): Room {
  // ...
}
```

Rules:

- First line: imperative summary (`Return one room by id.`).
- Use `@param`, `@returns`, `@throws` when they apply.
- In TypeScript, types live in the signature. The comment explains meaning.
- Document exported symbols. Skip comments that only repeat the name.

## Class or component

```ts
/**
 * In-memory index of rooms keyed by room id.
 */
export class RoomIndex {}
```
