# Installable Package Contract

`@raidguild/brand-system` is the versioned distribution boundary for the
RaidGuild design system. Storybook is its executable documentation, not the
package itself.

## Version model

- Package releases follow SemVer, beginning at `0.1.0` while the API is young. Version `0.2.0` changes the default font and color rendering.
- The package defaults to the canonical `latest` reign.
- Reign chronology and maturity are separate from package versions.
- Louchi is currently `latest`, has `development` maturity, and intentionally
  has no reign data version.
- Consumers that need visual stability should pin a package version and pass an
  explicit `defaultReign` to `ThemeProvider`.

## Public exports

```tsx
import {
  BRAND_SYSTEM,
  ThemeProvider,
} from "@raidguild/brand-system";
import {
  Button,
  Card,
  BrandAction,
  BrandButton,
} from "@raidguild/brand-system/components";
import "@raidguild/brand-system/tokens.css";
import "@raidguild/brand-system/fonts.css";
import "@raidguild/brand-system/brand-action.css";
```

The package also exports font files under `@raidguild/brand-system/fonts/*` and
logo files under `@raidguild/brand-system/logos/*`. `fonts.css` defines local Venture Beyond, Ubuntu, and Ubuntu Mono faces for the current reign, plus the retained Suede archive faces, without a Google Fonts runtime dependency.

`BrandAction` is the current Venture Beyond link/button pill with primary and secondary variants and an inline sword glyph. The generic `Button` API and archived reign styles remain available. The Venture Beyond Latin web subsets (`fonts/venture-beyond/`, with `OFL.txt` and `SHA256SUMS`) include upright, native Italic, and upright Retalic faces. The production Extended aliases pin width 125% and `size-adjust: 105.4%`; base aliases retain the variable width range for specimens.

`ThemeProvider` defaults to the latest reign and persists a user's valid selection under `raidguild-brand-reign`. Root `data-brand-reign="louchi"` renders the current default. Use `defaultReign="suede"` and root `data-brand-reign="suede"` when an application intentionally preserves the Suede archive. Current selection resolves by reign ID, not chronology array position.

## Font contract and 0.2.0 migration

The Louchi default now maps `--brand-font-display` to Venture Beyond Extended, `--brand-font-body` to Ubuntu, `--brand-font-mono` to Ubuntu Mono, and `--brand-font-retalic` to Venture Beyond Retalic Extended. Tailwind `font-display`, `font-body`, and `font-mono` resolve through those reign-scoped variables. The current palette is cream `#efe9d7`, pink `#ee3c78`, lime `#d7e34d`, navy `#191e4e`, dark green `#102d2c`, and cyan `#b8e0df`; night raised surfaces use `#252a61`. Use semantic color tokens for components.

This is a rendering change from 0.1.x. Consumers should:

1. Import `@raidguild/brand-system/fonts.css` and `tokens.css`, and remove app overrides that force Mazius Display / EB Garamond for Louchi.
2. Check fitted headlines and UI after switching to Venture Beyond / Ubuntu. Major paired headings use Retalic at weight 900 over native Italic at weight 900, zero tracking, and `font-synthesis: none`. Ordinary display and cards keep their specified weights, including 700 where used.
3. Choose `data-brand-reign="suede"` and `defaultReign="suede"` explicitly for any screen that must preserve the prior Suede look. Suede retains Mazius Display / EB Garamond / Ubuntu Mono and its Moloch/Scroll palette. Do not delete historical assets when migrating.
4. Remove self-hosted Last Duel rules from current Louchi pages; use `--brand-font-display` or `--brand-font-retalic` instead. Retalic is a normal-style reverse-slant family, while the lower paired line uses the native italic face.

The current website visual authority is [raidguild.org](https://www.raidguild.org/) at [website `main` commit `5509724`](https://github.com/raid-guild/website/commit/5509724977b16701cb3824097330dc438b74a808), checked 2026-12-09. This repository mirrors that source; the pinned Storybook `7d0e878` layout remains a historical study. The `/ai` route and archived typography studies have their own treatment and are outside this default migration.

## Build and validation

```bash
npm run build:package
npm run pack:package
```

The build produces ESM and CommonJS entry points plus TypeScript declarations.
The pack check verifies required tarball files, both runtime formats, the token
stylesheet, fonts, and the canonical crossed-swords logo. Registry publication
and release automation are intentionally a later operational step.

Create a locally installable tarball with:

```bash
npm pack ./packages/brand-system
```

## Development downloads

Production builds publish an immutable commit-specific prerelease tarball and
a replaceable development alias:

```text
/packages/raidguild-brand-system-0.2.0-dev.sha<commit>.tgz
/packages/raidguild-brand-system-dev.tgz
```

Package metadata, the exact download path, revision, and SHA-512 integrity are
available from `/packages/brand-system.json`. Portal should install the
commit-specific URL recorded there when it needs a reproducible dependency.

```bash
npm install https://www.brand.raidguild.org/packages/raidguild-brand-system-0.2.0-dev.sha<commit>.tgz
```

The brand guide and static Storybook builds both publish these files. Generated
tarballs remain outside Git and are recreated from the checked-out revision on
every production build.
