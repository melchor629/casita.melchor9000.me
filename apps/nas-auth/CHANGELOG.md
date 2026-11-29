# nas-auth

## 3.3.15

### Patch Changes

- cf77578: Fix header size inconsistency in admin apps pages
- Updated dependencies [fc687f8]
  - @melchor629/nice-ssr@0.7.1

## 3.3.14

### Patch Changes

- 4713c0e: Upgrade motion to v14 and accelerate login animation
- c9f159c: Fix TS warnings.
- cb9990a: Remove linter issues
- a778ff1: Update deps
- Updated dependencies [c30e907]
- Updated dependencies [c9f159c]
- Updated dependencies [cb9990a]
- Updated dependencies [eb33ece]
- Updated dependencies [a778ff1]
  - @melchor629/infra@0.1.8
  - @melchor629/nice-ssr@0.7.0
  - @melchor629/fastify-infra@0.2.6
  - @melchor629/orm-nas-auth@0.1.6
  - @melchor629/ui@0.0.10

## 3.3.13

### Patch Changes

- c17e456: Fix possible error when missing data.
- Updated dependencies [5a402e1]
  - @melchor629/ui@0.0.9

## 3.3.12

### Patch Changes

- 24a785d: Update deps
- 0252372: Upgrade dependencies changing otel to v3
- Updated dependencies [24a785d]
- Updated dependencies [0252372]
  - @melchor629/fastify-infra@0.2.5
  - @melchor629/infra@0.1.7
  - @melchor629/nice-ssr@0.6.6
  - @melchor629/orm-nas-auth@0.1.5
  - @melchor629/ui@0.0.7

## 3.3.11

### Patch Changes

- 6ffb45b: fixes and updates
- Updated dependencies [6ffb45b]
  - @melchor629/infra@0.1.6
  - @melchor629/ui@0.0.6

## 3.3.10

### Patch Changes

- 2fdf989: Update deps
- Updated dependencies [2fdf989]
  - @melchor629/fastify-infra@0.2.4
  - @melchor629/infra@0.1.5
  - @melchor629/nice-ssr@0.6.5
  - @melchor629/orm-nas-auth@0.1.4
  - @melchor629/ui@0.0.5

## 3.3.9

### Patch Changes

- Fix filling URL manually when editing user is stored surrounded by ""

## 3.3.8

### Patch Changes

- Fix external images for user profiles not being loaded properly

## 3.3.7

### Patch Changes

- ba6b820: Support change password well-known path.
- 2488907: Update deps
- 78554c2: Add support for new algorithms for passkeys.
- 78554c2: Add some view transitions between user pages.
- Updated dependencies [78554c2]
  - @melchor629/nice-ssr@0.6.4

## 3.3.6

### Patch Changes

- e41e5e1: Add profile pictures.
- ad68d14: update deps (+ bun 1.4.0)
- Updated dependencies [e41e5e1]
  - @melchor629/nice-ssr@0.6.3

## 3.3.5

### Patch Changes

- Ignore HTML Elements from navigation interception if not using framework Link.
- Updated dependencies
  - @melchor629/nice-ssr@0.6.2

## 3.3.4

### Patch Changes

- ce145d2: Add compression middleware
- Fix issue with posts being forwarded as gets due to navigation interception.
- Updated dependencies
  - @melchor629/nice-ssr@0.6.1

## 3.3.3

### Patch Changes

- Fix migrations path.
- Updated dependencies
  - @melchor629/orm-nas-auth@0.1.3

## 3.3.2

### Patch Changes

- e2505f5: Improve navigation and rendering
- 925f715: Reorganise orm fns
- e2505f5: Rework client-side page loading to improve UX and reduce duplicated code.
- Updated dependencies [4f63633]
- Updated dependencies [e2505f5]
- Updated dependencies [925f715]
- Updated dependencies [1cb4430]
- Updated dependencies [e2505f5]
- Updated dependencies [549405e]
- Updated dependencies [a11d7a0]
- Updated dependencies [7ab1ac1]
  - @melchor629/fastify-infra@0.2.3
  - @melchor629/nice-ssr@0.6.0
  - @melchor629/orm-nas-auth@0.1.2

## 3.3.1

### Patch Changes

- 9429ecb: update deps
- Updated dependencies [d613eaf]
- Updated dependencies [9429ecb]
- Updated dependencies [536f424]
  - @melchor629/ui@0.0.4
  - @melchor629/fastify-infra@0.2.2
  - @melchor629/nice-ssr@0.5.3
  - @melchor629/infra@0.1.4

## 3.3.0

### Minor Changes

- fec00d9: Add support for passkeys registration and login.

### Patch Changes

- 38a7641: Fix cancel login fails because it is called twice
- 4499354: Upgrade typescript version to v6
- Updated dependencies [2fe7d6a]
- Updated dependencies [bf31a2c]
- Updated dependencies [2a92e63]
- Updated dependencies [2af7686]
- Updated dependencies [4499354]
- Updated dependencies [315e1c7]
  - @melchor629/nice-ssr@0.5.1
  - @melchor629/ui@0.0.2
  - @melchor629/fastify-infra@0.2.1
  - @melchor629/infra@0.1.3

## 3.2.0

### Minor Changes

- ffce9bb: Use shared UI package for components and design.

### Patch Changes

- 01edc22: Update dependencies
- b9c2fd2: Update to vite 8
- 26dd0ce: chore: update deps
- f409831: Apply rate limits to login endpoints and whole app.
- Updated dependencies [7543734]
- Updated dependencies [01edc22]
- Updated dependencies [b9c2fd2]
- Updated dependencies [1d8844c]
- Updated dependencies [26dd0ce]
- Updated dependencies [ffce9bb]
- Updated dependencies [c09b71c]
  - @melchor629/infra@0.1.2
  - @melchor629/nice-ssr@0.5.0
  - @melchor629/ui@0.0.1
  - @melchor629/fastify-infra@0.2.0

## 3.1.1

### Patch Changes

- 8ac7dd9: Update dependencies.
- Updated dependencies [1485ef9]
- Updated dependencies [8ac7dd9]
  - @melchor629/nice-ssr@0.4.1
  - @melchor629/fastify-infra@0.1.4
  - @melchor629/infra@0.1.1

## 3.1.0

### Minor Changes

- ec05ce5: Use react instead of preact

### Patch Changes

- Updated dependencies [fa12e04]
  - @melchor629/nice-ssr@0.4.0

## 3.0.8

### Patch Changes

- df24223: Fix update login data miss type.
- 3598aaa: fix login data types
- Updated dependencies [49b1778]
  - @melchor629/fastify-infra@0.1.3

## 3.0.7

### Patch Changes

- 9e954db: fix wrong app name in logger
- Updated dependencies [c19ed8d]
  - @melchor629/nice-ssr@0.3.2

## 3.0.6

### Patch Changes

- fix missing code in docker

## 3.0.5

### Patch Changes

- 1ccf40f: Reduce docker image sizes by optimizing layers and package installation.
- 11ae436: Add telemetry to projects.
- Updated dependencies [5182e2d]
- Updated dependencies [6dc543c]
- Updated dependencies [396caf7]
- Updated dependencies [11ae436]
  - @melchor629/infra@0.1.0
  - @melchor629/fastify-infra@0.1.2
  - @melchor629/nice-ssr@0.3.1

## 3.0.4

### Patch Changes

- 2569c8c: Rename NAS_PERSISTENCE to NAS_PERSISTANCE in code
- 2569c8c: Fix redis operations in redis adapter

## 3.0.3

### Patch Changes

- ca51307: Fix missing deps on prod build.

## 3.0.2

### Patch Changes

- a35deb1: Another try on auto deploy apps.

## 3.0.1

### Patch Changes

- Update tag trigger for the artifacts.

## 3.0.0

### Major Changes

- 3f0e08b: Add nas-auth and support for redis cache.

### Patch Changes

- 08fc818: Fix imports and remove unneded code
- Updated dependencies [ec7f414]
- Updated dependencies [3f0e08b]
- Updated dependencies [a0bc86c]
- Updated dependencies [c4960af]
  - @melchor629/fastify-infra@0.1.1
  - @melchor629/nice-ssr@0.3.0
