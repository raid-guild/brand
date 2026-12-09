# RaidGuild Brand Assets — Agent Manifest

> **Purpose:** This is a single, self-contained document that an AI agent can read to (1) understand the RaidGuild brand guidelines and (2) find current asset downloads and the preserved Suede asset inventory. Drop this file into your agent's context when building a RaidGuild-branded site or asset.
>
> **Companion doc:** `AGENTS.md` is the *developer/design-system* handbook (components, tokens, setup). **This file** is the *asset inventory + download map*. Use both together.
>
> **Latest reign: Louchi / Venture Beyond.** The current visual source is the [RaidGuild website](https://www.raidguild.org/) at [`5509724`](https://github.com/raid-guild/website/commit/5509724977b16701cb3824097330dc438b74a808). This repository distributes an implementation mirror and archived reigns. Start with the current checklist in §9.

---

## 1. How to download assets

Mirrored assets live in `public/` and are served from the brand guide site root. The current visual authority remains the RaidGuild website at the revision cited above. There are two interchangeable base URLs:

| Source | Base URL | Use for |
| --- | --- | --- |
| **Live site** (recommended for HTTP fetch) | `https://www.brand.raidguild.org` | Fetching a rendered asset directly, e.g. `.../images/icons/venture/ico-logo.svg` |
| **GitHub raw** (direct file bytes) | `https://raw.githubusercontent.com/raid-guild/brand/main/public` | Programmatic download / pinning to a commit |
| **GitHub tree** (browse a folder) | `https://github.com/raid-guild/brand/tree/main/public` | Human browsing / bulk download |

**Path rule:** anything under `public/assets/...` in the repo is served at `https://www.brand.raidguild.org/assets/...`. Example:

- Repo path: `public/images/icons/venture/ico-logo.svg`
- Live URL: `https://www.brand.raidguild.org/images/icons/venture/ico-logo.svg`
- Raw URL: `https://raw.githubusercontent.com/raid-guild/brand/main/public/images/icons/venture/ico-logo.svg`

Throughout this doc, `{LIVE}` = `https://www.brand.raidguild.org` and `{RAW}` = `https://raw.githubusercontent.com/raid-guild/brand/main/public`.

### Asset inventory at a glance

| Category | Count | Format | Location |
| --- | --- | --- | --- |
| Current sigil | 1 | SVG | `/images/icons/venture/ico-logo.svg` |
| Current illustrations | website-mirrored set | PNG/WebP | `/images/neo/` |
| Suede logos (logotype + logomark) | 15 | SVG | `/assets/logos/` |
| Icons — 8bit roles | 17 | SVG | `/assets/icon/8bit/` |
| Icons — D&D service/community | 15 | SVG | `/assets/icon/dd/` |
| Icons — Magic/alchemical | 13 | SVG | `/assets/icon/magic/` |
| Suede social avatars | 3 | PNG (400×400) | `/assets/social/` |
| Suede illustrations | 848 files (53 scenes × 4 palettes × 2 tones × full+thumb) | WebP | `/assets/webp/` |
| Historical 2024 guidelines | 1 | PDF | `/assets/RaidGuild_brand_guidelines.pdf` |
| Current display fonts | 3 | WOFF2 | `/fonts/venture-beyond/` |
| Current body and utility fonts | 4 | TTF | `/fonts/` |
| Archived Suede fonts | 7 | OTF/WOFF/TTF | `/fonts/` |

Naming convention for color-coded assets: `m` = Moloch (warm red), `s` = Scroll (warm yellow); the number is the palette step (e.g. `m500` = Moloch 500). A two-part name like `m800-s100` means *foreground on background* (Moloch 800 mark on a Scroll 100 background).

---

## 2. Brand foundations

RaidGuild is intentionally mutable. Visual systems are versioned as **reigns** named for the elected brand steward. The guide defaults to Louchi; Suede and TW remain selectable archives, and Ven is reserved until its reference files are recovered.

The **black crossed swords** are the canonical master mark and the only currently durable identity element. Track colors may recolor the mark. Wordmarks, lockups, palettes, typography, illustration, and motion belong to a reign rather than timeless canon.

### 2.1 Colors

**Louchi / latest:** Moebius-influenced speculative worlds, expansive editorial type, and cinematic spatial composition.

| Name | Hex | Role |
| --- | --- | --- |
| Dark green | `#102D2C` | Current deep surface and ink |
| Cyan | `#B8E0DF` | Open field |
| Cream | `#EFE9D7` | Primary light canvas and night foreground |
| Pink | `#EE3C78` | Signal and action |
| Lime | `#D7E34D` | Highlight and status |
| Navy | `#191E4E` | Night canvas |
| Raised navy | `#252A61` | Night cards and raised surfaces |

The following Moloch and Scroll system is the **Suede archive**, preserved for projects using that reign.

The primary palette is a warm, high-contrast combination of red, off-black, and off-white — warm and energetic, meant to inspire action. Canonical values live in `src/brand/system.ts` and are emitted as CSS custom properties in `src/generated/brand-tokens.css`.

**Primary colors (use these first):**

| Name | Hex | Role |
| --- | --- | --- |
| Moloch 800 | `#29100A` | Primary dark / foreground text |
| Moloch 500 | `#BD482D` | **Primary brand red** (CTAs, accents) |
| Scroll 100 | `#F9F7E7` | Primary light / background |
| Scroll 700 | `#534A13` | Deep warm yellow accent |

**Moloch scale (warm reds):**

| Step | Hex |
| --- | --- |
| Moloch 100 | `#F1EFEE` |
| Moloch 200 | `#EFC5BB` |
| Moloch 300 | `#E39B8B` |
| Moloch 400 | `#D25C41` |
| Moloch 500 | `#BD482D` |
| Moloch 600 | `#8B3521` |
| Moloch 700 | `#5C2316` |
| Moloch 800 | `#29100A` |

**Scroll scale (warm yellows):**

| Step | Hex |
| --- | --- |
| Scroll 100 | `#F9F7E7` |
| Scroll 200 | `#ECE5AC` |
| Scroll 300 | `#DCCD6A` |
| Scroll 400 | `#D2C141` |
| Scroll 500 | `#B5A22C` |
| Scroll 600 | `#837820` |
| Scroll 700 | `#534A13` |
| Scroll 800 | `#211E07` |

**Neutral scale:**

| Step | Hex |
| --- | --- |
| Neutral 100 | `#F1EFEE` |
| Neutral 200 | `#D5CECD` |
| Neutral 300 | `#B9AEAC` |
| Neutral 400 | `#9E8E8A` |
| Neutral 500 | `#806F6B` |
| Neutral 600 | `#645754` |
| Neutral 700 | `#433937` |
| Neutral 800 | `#221D1C` |
| Neutral White | `#FAFAFA` |
| Neutral Black | `#0D0D0D` |

**Semantic mapping (light theme):** background `Scroll 100`, foreground `Moloch 800`, primary `Moloch 500` on `Scroll 100`, secondary/muted `Neutral 100` with `Neutral 600` text, accent `Moloch 500`, border/input `Neutral 200`, focus ring `Moloch 500`. Dark theme flips background to `Moloch 800` with `Scroll 100` text. Prefer Tailwind utilities: `bg-moloch-500`, `text-scroll-100`, etc.

- Generated tokens (raw CSS bytes): `https://raw.githubusercontent.com/raid-guild/brand/main/src/generated/brand-tokens.css` (canonical data: <https://github.com/raid-guild/brand/blob/main/src/brand/system.ts>)

### 2.2 Typography

Current Louchi typography uses three families. Download local files in §6 or import the package's `fonts.css`.

| Family | Role | Notes |
| --- | --- | --- |
| **Venture Beyond** | Display / headlines | Archivo-derived variable family. Production Extended aliases pin width 125% and size-adjust 105.4%. Major paired headings use upright Retalic 900 above native Italic 900 below, zero tracking, and `font-synthesis: none`. Ordinary display and cards keep their own weights, including 700 where specified. |
| **Ubuntu** | Body, supporting copy, UI | Use regular 400, medium 500, and bold 700 as needed. |
| **Ubuntu Mono** | Utility/data labels and code | Keep normal paragraphs in Ubuntu. |

Mazius Display / EB Garamond / Ubuntu Mono are the **Suede archive**; TW uses archived Alchemion / Fratelli. The type scale below is a shared utility inventory, not a direction to substitute Suede faces for current Louchi.

**Type scale** (px / line-height / letter-spacing) and matching utility classes:

| Token | Size | Line height | Letter spacing | Class |
| --- | --- | --- | --- | --- |
| Display Large | 80px | 110% | -2% | `type-display-lg` |
| Display Medium | 60px | 120% | -1% | `type-display-md` |
| Display Small | 48px | 120% | 0% | `type-display-sm` |
| Heading Large | 36px | 120% | 0% | `type-heading-lg` |
| Heading Medium | 28px | 130% | 0% | `type-heading-md` |
| Body Large | 20px | 140% | 0% | `type-body-lg` |
| Body Medium | 16px | 160% | 0% | `type-body-md` |
| Body Small | 12px | 160% | 0% | `type-body-sm` |

Additional utility classes available: `type-heading-sm`, `type-body-md`, `type-label`, `type-label-md`, `type-label-sm`, `type-code-lg`, `type-code-md`, `type-code-sm`.

### 2.3 Layout / grid

- `container-custom`: max-width 1280px with responsive padding.
- `grid-custom`: responsive grid, 4 columns (mobile) → 8 (tablet) → 12 (desktop).
- Radius base: `--radius: 0.625rem` (with `radius-sm/md/lg/xl` derived).

---

## 3. Logos (current sigil and Suede archive)

The **crossed-sword logomark** is the durable RaidGuild identifier. Rules:

- Use `symbol-black.svg` as the canonical master mark.
- Track-specific color variants are welcome where differentiation is useful.
- Preserve recognition and document deliberate geometry changes as a new mark version.
- Existing full wordmarks and Moloch/Scroll variants are **Suede-era archive assets**.

**Download folder:** `{LIVE}/assets/logos/` · GitHub: <https://github.com/raid-guild/brand/tree/main/public/assets/logos>

### Full logotype (mark + wordmark)

| File | Description | URL |
| --- | --- | --- |
| `full-m800.svg` | Full logo, Moloch 800 (floating) | `{LIVE}/assets/logos/full-m800.svg` |
| `full-m500.svg` | Full logo, Moloch 500 (floating) | `{LIVE}/assets/logos/full-m500.svg` |
| `full-s100.svg` | Full logo, Scroll 100 (floating, for dark backgrounds) | `{LIVE}/assets/logos/full-s100.svg` |
| `full-m500-m800.svg` | Moloch 500 mark on Moloch 800 background | `{LIVE}/assets/logos/full-m500-m800.svg` |
| `full-m800-m500.svg` | Moloch 800 mark on Moloch 500 background | `{LIVE}/assets/logos/full-m800-m500.svg` |
| `full-m800-s100.svg` | Moloch 800 mark on Scroll 100 background | `{LIVE}/assets/logos/full-m800-s100.svg` |
| `full-s100-s700.svg` | Scroll 100 mark on Scroll 700 background | `{LIVE}/assets/logos/full-s100-s700.svg` |

### Logomark (crossed swords only)

| File | Description | URL |
| --- | --- | --- |
| `symbol-black.svg` | Canonical black master mark | `{LIVE}/assets/logos/symbol-black.svg` |
| `symbol-m800.svg` | Symbol, Moloch 800 (floating) | `{LIVE}/assets/logos/symbol-m800.svg` |
| `symbol-m500.svg` | Symbol, Moloch 500 (floating) | `{LIVE}/assets/logos/symbol-m500.svg` |
| `symbol-s700.svg` | Symbol, Scroll 700 (floating) | `{LIVE}/assets/logos/symbol-s700.svg` |
| `symbol-m500-m800.svg` | Moloch 500 symbol on Moloch 800 background | `{LIVE}/assets/logos/symbol-m500-m800.svg` |
| `symbol-m800-m500.svg` | Moloch 800 symbol on Moloch 500 background | `{LIVE}/assets/logos/symbol-m800-m500.svg` |
| `symbol-m800-s100.svg` | Moloch 800 symbol on Scroll 100 background | `{LIVE}/assets/logos/symbol-m800-s100.svg` |
| `symbol-s100-s700.svg` | Scroll 100 symbol on Scroll 700 background | `{LIVE}/assets/logos/symbol-s100-s700.svg` |

**Quick pick:** for the current website lockup, use `/images/icons/venture/ico-logo.svg` as the circular sigil beside stacked `RAID` / `GUILD` Ubuntu Mono text. `symbol-black.svg` remains the durable crossed-swords master. For a preserved Suede lockup on light backgrounds use `full-m500.svg` or `full-m800.svg`; on dark backgrounds use `full-s100.svg`.

---

## 4. Iconography

All icons are **SVG** (crisp at any size, colorable via CSS `fill`/`stroke`). Recommended colors: Moloch 800 `#29100A`, Moloch 500 `#BD482D`, Scroll 100 `#F9F7E7`, Scroll 700 `#534A13`. In docs/MDX, **prefer these SVG icons over emoji**.

**Download folder:** `{LIVE}/assets/icon/` · GitHub: <https://github.com/raid-guild/brand/tree/main/public/assets/icon>

### 4.1 8bit — role characters (`/assets/icon/8bit/`)

D&D-inspired pixelated hero characters, one per guild member role. URL pattern: `{LIVE}/assets/icon/8bit/<name>.svg`

| Icon | Role / meaning |
| --- | --- |
| `alchemist` | DAO Consultant |
| `archer` | Visual Design |
| `cleric` | Account Manager |
| `druid` | Data Science |
| `dwarf` | Treasury (AngryDwarf) |
| `healer` | Internal Ops |
| `hunter` | BizDev |
| `monk` | PM |
| `necromancer` | DevOps |
| `paladin` | Backend Dev |
| `ranger` | UX Design |
| `rogue` | Legal |
| `scribe` | Content Creator |
| `sorcerer` | (role character; no role label on the published page) |
| `tavernkeeper` | Community |
| `warrior` | Frontend Dev |
| `wizard` | Smart Contracts |

### 4.2 D&D — service & community icons (`/assets/icon/dd/`)

Original RaidGuild service/community line icons defining core offerings and values. URL pattern: `{LIVE}/assets/icon/dd/<name>.svg`

`community`, `consultation`, `culture`, `dao`, `education`, `experiment`, `frontend`, `fullstack`, `learning`, `manifesto`, `marketing`, `robot`, `spear`, `sprint`, `swords`

### 4.3 Magic — mystical/alchemical glyphs (`/assets/icon/magic/`)

Mystical, transformative symbols evoking the spiritual side of the craft. URL pattern: `{LIVE}/assets/icon/magic/<name>.svg`

`candle`, `cauldron`, `chalice`, `crystal`, `feather`, `flask`, `hourglass`, `lantern`, `moon`, `pumpkin`, `sparkle`, `star`, `stars`

---

## 5. Illustrations (current imagery and Suede archive)

Illustration libraries are reign-specific:

- **Louchi:** the Moebius-influenced `public/images/neo` set pinned to Venture Beyond commit `6e5f3ec8eade94ddb05a0eb63146aef4a7d80c65`.
- **TW:** the archived `/witch/images/witchcraft-*` set.
- **Suede:** the WebP library inventoried below.

Technology-forward line art blending cyberpunk aesthetics with D&D heroism ("where blockchain meets fantasy, and builders become adventurers"). Format: **WebP**.

**Download folder:** `{LIVE}/assets/webp/` · GitHub: <https://github.com/raid-guild/brand/tree/main/public/assets/webp>
Midjourney prompts used to generate them: <https://hackmd.io/@Suede/Skbpddppll>

**Usage:** Pair with brand colors. **Maintain original aspect ratios — do not stretch or distort.**

### 5.1 URL construction

Each illustration is a combination of four dimensions. Build any URL as:

```
{LIVE}/assets/webp/<palette>/<size>/<scene>-<tone>.webp                    # full-size
{LIVE}/assets/webp/<palette>/thumbnails/<size>/<scene>-<tone>.webp         # thumbnail
```

| Dimension | Allowed values |
| --- | --- |
| `<palette>` | `moloch500`, `moloch800`, `scroll100`, `scroll700` |
| `<tone>` | `c` (full color) · `bw` (black & white) |
| `<size>` | `1440x1440` (square) · `1080x1440` (portrait) · `1440x550` (landscape) — **see which scenes belong to which size below** |

> **Naming note:** illustration palette folders use the **full** names (`moloch500`, `scroll100`, …), **not** the `m500`/`s100` short codes used for logos and icons. A thumbnail lives under the **same palette** as its full-size asset (only `/thumbnails/` is inserted before the size).

Every scene exists in all 4 palettes, both tones, and as full + thumbnail (= 16 files per scene). Example concrete URLs:

- `{LIVE}/assets/webp/moloch500/1440x1440/forge-fire-c.webp`
- `{LIVE}/assets/webp/scroll100/1080x1440/tower-tree-bw.webp`
- `{LIVE}/assets/webp/moloch800/1440x550/ship-mech-c.webp` (thumbnail: `{LIVE}/assets/webp/moloch800/thumbnails/1440x550/ship-mech-c.webp`)

### 5.2 Scenes by aspect ratio

**Square — `1440x1440` (39 scenes):**
`castle-flag`, `castle-staff`, `desk-work`, `forge-anvil`, `forge-building`, `forge-duo`, `forge-fire`, `forge-work`, `portal-arch`, `ravens-flight`, `stairs-spiral`, `stone-monuments`, `table-castle`, `tree-mech`, `trio-arch`, `trio-backs`, `trio-beast`, `trio-mountain`, `trio-orb`, `trio-portal`, `trio-portraits`, `trio-profiles`, `trio-warriors`, `trio-weapons`, `trio-wings`, `warrior-solo`, `warriors-armed`, `warriors-belts`, `warriors-casual`, `warriors-confident`, `warriors-forward`, `warriors-magic`, `warriors-masked`, `warriors-moloch`, `warriors-orbs`, `warriors-ready`, `warriors-standing`, `warriors-triangle`, `warriors-white`

**Portrait — `1080x1440` (12 scenes):**
`arch-gate`, `book-orb`, `compass-circular`, `raven-solo`, `stairs-cloud`, `stairs-curve`, `stairs-twist`, `stone-pedestal`, `tower-floating`, `tower-platform`, `tower-tree`, `tree-island`

**Landscape — `1440x550` (2 scenes):**
`ship-front`, `ship-mech`

> Total = 53 scenes × 4 palettes × 2 tones × (full + thumbnail) = **848 WebP files.**

---

## 6. Fonts

Current Louchi files are served from `{LIVE}/fonts/` (GitHub: <https://github.com/raid-guild/brand/tree/main/public/fonts>). The Venture Beyond Latin subsets are licensed under [SIL OFL 1.1](https://www.brand.raidguild.org/fonts/venture-beyond/OFL.txt), with checksums at `{LIVE}/fonts/venture-beyond/SHA256SUMS`.

| Current file | Use | URL |
| --- | --- | --- |
| `VentureBeyond-Latin.woff2` | Upright display | `{LIVE}/fonts/venture-beyond/VentureBeyond-Latin.woff2` |
| `VentureBeyond-Italic-Latin.woff2` | Native italic display | `{LIVE}/fonts/venture-beyond/VentureBeyond-Italic-Latin.woff2` |
| `VentureBeyond-Retalic-Latin.woff2` | Upright reverse-slant display | `{LIVE}/fonts/venture-beyond/VentureBeyond-Retalic-Latin.woff2` |
| `Ubuntu-Variable.ttf` | Body 400/500/700 | `{LIVE}/fonts/Ubuntu-Variable.ttf` |
| `Ubuntu-Italic-Variable.ttf` | Native italic body | `{LIVE}/fonts/Ubuntu-Italic-Variable.ttf` |
| `UbuntuMono-Regular.ttf` | Utility 400 | `{LIVE}/fonts/UbuntuMono-Regular.ttf` |
| `UbuntuMono-Bold.ttf` | Utility 700 | `{LIVE}/fonts/UbuntuMono-Bold.ttf` |

The following seven files are **Suede archive fonts**, retained for opt-in historical work.

| File | Family / weight | URL |
| --- | --- | --- |
| `MAZIUSREVIEW20.09-Regular.otf` | Mazius Display, Regular | `{LIVE}/fonts/MAZIUSREVIEW20.09-Regular.otf` |
| `MAZIUSREVIEW20.09-Regular.woff` | Mazius Display, Regular (woff) | `{LIVE}/fonts/MAZIUSREVIEW20.09-Regular.woff` |
| `MaziusDisplay-Bold.otf` | Mazius Display, Bold | `{LIVE}/fonts/MaziusDisplay-Bold.otf` |
| `MaziusDisplay-Extraitalic.otf` | Mazius Display, Extra Italic | `{LIVE}/fonts/MaziusDisplay-Extraitalic.otf` |
| `MaziusDisplay-ExtraItalicBold.otf` | Mazius Display, Extra Italic Bold | `{LIVE}/fonts/MaziusDisplay-ExtraItalicBold.otf` |
| `EBGaramond-VariableFont_wght.ttf` | EB Garamond (variable weight) | `{LIVE}/fonts/EBGaramond-VariableFont_wght.ttf` |
| `EBGaramond-Italic-VariableFont_wght.ttf` | EB Garamond Italic (variable weight) | `{LIVE}/fonts/EBGaramond-Italic-VariableFont_wght.ttf` |

The local Ubuntu Mono files above avoid a Google Fonts runtime dependency.

---

## 7. Social avatars

Archived Suede square 400×400 PNG avatars for social profiles. They are not the current website avatar recommendation. Folder: `{LIVE}/assets/social/`

| File | Use | URL |
| --- | --- | --- |
| `400x400_dark.png` | Dark background avatar | `{LIVE}/assets/social/400x400_dark.png` |
| `400x400_light.png` | Light background avatar | `{LIVE}/assets/social/400x400_light.png` |
| `400x400_red.png` | Red (Moloch) avatar | `{LIVE}/assets/social/400x400_red.png` |

---

## 8. Full brand guidelines (PDF)

Historical 2024 Q4 Refresh guidelines. They do not describe the current Venture Beyond system:

- `{LIVE}/assets/RaidGuild_brand_guidelines.pdf` (~5.7 MB)
- Raw: `{RAW}/assets/RaidGuild_brand_guidelines.pdf`

---

## 9. Agent quick-start checklist

1. **Logo:** use the current circular `/images/icons/venture/ico-logo.svg` sigil beside stacked `RAID` / `GUILD` in Ubuntu Mono. Keep `/assets/logos/symbol-black.svg` as the durable master mark. Suede full wordmarks in §3 are archive options only.
2. **Colors:** use cream `#EFE9D7`, pink `#EE3C78`, lime `#D7E34D`, navy `#191E4E`, dark green `#102D2C`, and cyan `#B8E0DF`; night raised surfaces use `#252A61`. Prefer semantic tokens in code. The Moloch/Scroll scales in §2.1 are Suede archive values.
3. **Type:** Venture Beyond Extended display, Ubuntu body, Ubuntu Mono utility. Pair Retalic 900 and native Italic 900 for major two-line headings, with zero tracking and no synthesis. Download current fonts from §6.
4. **Icons:** use current `/images/icons/venture/` SVGs where the website does; the `/assets/icon/{8bit,dd,magic}/` library is historical or component-specific.
5. **Illustrations:** follow current website imagery mirrored in `/images/neo/`. The §5.1 URL template describes the Suede archive.
6. **Deeper dev guidance / components:** see `AGENTS.md` and `docs/ui-components.md` in the repo.

---

*Maintenance: update this file whenever assets are added/renamed, palettes change, or the download base URLs move, so agents stay aligned with the source of truth.*
