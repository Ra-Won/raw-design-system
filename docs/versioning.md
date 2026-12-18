# Versioning & distribution (GitHub pins)

Consumer apps depend on git tags of `Ra-Won/raw-design-system`.

## Pin format

```text
github:Ra-Won/raw-design-system#v<semver>
```

Example: `#v0.1.0`

## Who does what

| Role | Action |
|------|--------|
| DS maintainer | Change UI → merge `main` → bump `package.json` `version` → `git tag vX.Y.Z` → push tag |
| App owner | PR that changes the `#v…` pin (and any call-site fixes) |
| App developers | Pull app PR + `npm install` → new bits in `node_modules` |

## Semver

| Bump | When |
|------|------|
| **patch** | Bugfix, docs, no API/token rename |
| **minor** | New L1 / additive token / new optional prop |
| **major** | Rename/remove preferred API or breaking token change |

## Tag checklist

```bash
npm run release:check
# bump "version" in package.json to match the tag
git add -A && git commit -m "Release v0.1.0"
git tag v0.1.0
git push origin main
git push origin v0.1.0
```

Then, in the consumer app:

```diff
- "@raw/ui": "github:Ra-Won/raw-design-system#v0.1.0"
+ "@raw/ui": "github:Ra-Won/raw-design-system#v0.1.1"
```

## Why not track main

`#main` makes every `npm install` non-reproducible. Always pin a tag (or full commit SHA for hotfixes).

## Registry later (optional)

If the package is later published to GitHub Packages or npm, the package name stays `@raw/ui`. Until then, git tags are the release channel.
