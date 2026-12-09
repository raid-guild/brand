# Current RaidGuild visual canon

The current visual source is [raidguild.org](https://www.raidguild.org/) at [website `main` commit `5509724`](https://github.com/raid-guild/website/commit/5509724977b16701cb3824097330dc438b74a808), checked 2026-12-09. In that source, inspect `src/app/venture-beyond.css` and `src/components/venture/` for implementation details. This brand repository mirrors the current system in canonical data, tokens, font CSS, package output, and guidance. Its pinned Storybook `Brand/Current Venture Beyond` compositions at `7d0e878` are an earlier website study, useful for provenance rather than a live layout specification.

## Current Louchi direction

- Core colors: cream `#efe9d7`, pink `#ee3c78`, lime `#d7e34d`, navy `#191e4e`, dark green `#102d2c`, and cyan `#b8e0df`. Night raised surfaces use `#252a61`. Use semantic tokens in components.
- Display: Venture Beyond, an open source Archivo-derived family. Production Extended faces pin width 125% and `size-adjust: 105.4%`. Major paired headings put normal-style Retalic at 900 above native Italic at 900, with zero tracking and `font-synthesis: none`. Ordinary display and card text retain their own weights, including 700 where specified. Base family aliases retain variable width for specimens.
- Body: Ubuntu 400/500/700. Utility labels and data: Ubuntu Mono. The three Venture Beyond Latin WOFF2 files, license, and checksums are in `public/fonts/venture-beyond/`.
- Current website lockup: `/images/icons/venture/ico-logo.svg` inside a 41px circle beside stacked `RAID` / `GUILD` Ubuntu Mono text. The black crossed swords at `/assets/logos/symbol-black.svg` remain the durable master mark. Older full Moloch/Scroll wordmarks are Suede assets.
- Current illustrations are mirrored in `public/images/neo/`, with website commit provenance above. The 848 WebP illustrations, 400px Moloch avatars, and 2024 PDF in `public/assets/` document the Suede era and are not default current recommendations.

The guide and package default to reign ID `louchi`. Archive choices are deliberate (`data-brand-reign="suede"`, `tw`, or `ven`); do not infer the latest reign from array position. Package 0.2.0 changes default typography and palette rendering. See [the package contract](package-contract.md) for migration. The public manifest can supply current facts without payment; the complete machine guideline endpoint retains its x402 payment contract.
