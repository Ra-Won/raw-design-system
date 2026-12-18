# @raw/ui

**raw-design-system** is a generic design system: **L0 design tokens** and **L1 React primitives** built with React 19, Radix UI and Tailwind CSS v4.

**Distribution:** GitHub only. Consumer apps install a **pinned git tag** into `node_modules/@raw/ui`.

Repo: https://github.com/Ra-Won/raw-design-system

## Install

In your app's `package.json`:

```json
{
  "dependencies": {
    "@raw/ui": "github:Ra-Won/raw-design-system#v0.1.0"
  }
}
```

Then:

```bash
npm install
```

That fetches this repo at the tag, runs `prepare` (builds `dist/`), and places it under:

```text
<app>/node_modules/@raw/ui/
```

Use it like any package:

```ts
import "@raw/ui/styles.css";
import { Button, Modal, DataTable } from "@raw/ui";
```

Details: [`docs/consume.md`](docs/consume.md) · Updates: [`docs/versioning.md`](docs/versioning.md)

### Local development (sibling clone)

```json
"@raw/ui": "file:../raw-design-system"
```

## Package layout

```text
src/
  styles/           L0 — tokens + globals (`styles.css`)
  components/       L1 — primitives + Storybook stories
  lib/utils.ts      cn()
  index.ts          public exports
stories/foundations L0 gallery
docs/               consume + versioning + inventory
```

**Out of scope:** app shells, domain components and product-specific layouts.

## Develop this repo

```bash
npm install
npm run storybook          # http://localhost:6006
npm run build
npm run verify:tokens
npm run lint:tokens
```

`prepare` runs `build` so GitHub installs always produce `dist/`.

## Layers

| Layer | In this package |
|-------|-----------------|
| L0 Tokens | `src/styles/tokens/*` |
| L1 Primitives | `src/components/*` |
| App shells / domain components | Consumer apps |

## Release (maintainers)

1. Land changes on `main` + Storybook check.
2. Bump `version` in `package.json`.
3. Tag: `git tag v0.1.0 && git push origin v0.1.0`
4. Consumer apps bump their `#v…` pin to pick up the update.
