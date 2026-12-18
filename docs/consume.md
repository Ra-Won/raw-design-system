# Consume @raw/ui

Install source is **this GitHub repo**, pinned by **tag** (or commit SHA). After `npm install` in a consumer app, the package lives in that app's `node_modules/@raw/ui`.

## Install from a tag (preferred)

```json
{
  "dependencies": {
    "@raw/ui": "github:Ra-Won/raw-design-system#v0.1.0"
  }
}
```

```bash
cd my-app
npm install
```

Do **not** pin `#main` for shared work, because installs would drift.

## Local development

Sibling checkout:

```json
"@raw/ui": "file:../raw-design-system"
```

## Where it lands

```text
my-app/
  node_modules/@raw/ui/            ← installed copy (gitignored)
  package.json                     ← pin declares which tag
  src/… components/…               ← import from @raw/ui
```

App developers don't need to run this design-system repo. They only clone it when changing the design system itself.

## Styles

```css
@import "@raw/ui/styles.css";
```

or

```ts
import "@raw/ui/styles.css";
```

Apps that still ship a local copy of the same tokens should migrate to this entry and drop the duplicate import.

## Components

```tsx
import {
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalTitle,
  DataTable,
} from "@raw/ui";
```

## Tailwind

Class names live in the package. Make sure the app's Tailwind v4 scan includes:

```css
@source "../node_modules/@raw/ui/dist";
```

## Peer deps

- `react` ^19
- `react-dom` ^19

Radix packages are dependencies of `@raw/ui`.

## Getting updates

Updating this design-system repo alone does **not** change consumer apps. Bump the `#v…` pin in the app's `package.json`, then run `npm install`. See [`versioning.md`](./versioning.md).
