# @melchor629/nice-ssr

## 0.7.1

### Patch Changes

- fc687f8: Fix malformed file names for root layout and other related files

## 0.7.0

### Minor Changes

- eb33ece: Use svelte's devalue for SSR data exchange.

### Patch Changes

- c30e907: Upgrade otel libraries to v3
- c9f159c: Fix TS warnings.
- cb9990a: Remove linter issues
- a778ff1: Update deps

## 0.6.6

### Patch Changes

- 24a785d: Update deps
- 0252372: Upgrade dependencies changing otel to v3

## 0.6.5

### Patch Changes

- 2fdf989: Update deps

## 0.6.4

### Patch Changes

- 78554c2: Add support for View Transitions

## 0.6.3

### Patch Changes

- e41e5e1: Add profile pictures.

## 0.6.2

### Patch Changes

- Ignore HTML Elements from navigation interception if not using framework Link.

## 0.6.1

### Patch Changes

- Fix issue with posts being forwarded as gets due to navigation interception.

## 0.6.0

### Minor Changes

- e2505f5: Improve navigation and rendering
- e2505f5: Rework client-side page loading to improve UX and reduce duplicated code.

### Patch Changes

- 1cb4430: Wrong route priority where dynamic routes may take priority over static
- 549405e: Not found or error pages not rendered properly in client if the pages are in a group folder.
- a11d7a0: Wrong redirect code in route rendering
- 7ab1ac1: Handle dev navigations (ignoring framework navigations)

## 0.5.4

### Patch Changes

- 5d605d2: Added support for not adding header in response if value is null-ish.

## 0.5.3

### Patch Changes

- 9429ecb: update deps

## 0.5.2

### Patch Changes

- 6d30181: Fix missing font preload and reduce font size

## 0.5.1

### Patch Changes

- 2fe7d6a: Rewrite plugin config to properly use vite environments
- bf31a2c: Map Error from server to avoid exposing sensible data.
- 2a92e63: Improve error handling in CSR
- 4499354: Upgrade typescript version to v6
- 315e1c7: Fix 404 pages being matched to parent routes

## 0.5.0

### Minor Changes

- b9c2fd2: Update to vite 8

## 0.4.1

### Patch Changes

- 1485ef9: Use proxy to add empty string body for null bodies in response.

## 0.4.0

### Minor Changes

- fa12e04: Change rendering to react

## 0.3.2

### Patch Changes

- c19ed8d: Wrong route path priority when selecting route.

## 0.3.1

### Patch Changes

- 6dc543c: Fix possible vulnerable code.
- 396caf7: Add tracing to route rendering.

## 0.3.0

### Minor Changes

- c4960af: Support error (only server) and not found pages with multi layout and route grouping.

### Patch Changes

- a0bc86c: Fix route matcher when dynamic mark is in the middle.
