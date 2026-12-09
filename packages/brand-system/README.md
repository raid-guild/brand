# @raidguild/brand-system

Installable RaidGuild brand contract. Package versions follow SemVer independently
from steward-reign maturity. The default reign is always the canonical `latest`
reign; Louchi is currently latest and in development.

Until registry publication is configured, validate the package with
`npm run pack:package`, then create a local tarball with
`npm pack ./packages/brand-system`. Once published, consumers will use
`npm install @raidguild/brand-system`.

```tsx
import { ThemeProvider } from "@raidguild/brand-system";
import { Button } from "@raidguild/brand-system/components";
import "@raidguild/brand-system/tokens.css";
import "@raidguild/brand-system/fonts.css";

export function App() {
  return (
    <ThemeProvider>
      <Button>Venture Beyond</Button>
    </ThemeProvider>
  );
}
```

`ThemeProvider` defaults to the latest reign. Pin an initial historical reign
with `defaultReign="suede"`. User selections are persisted under
`raidguild-brand-reign`.

As of 0.2.0, the default Louchi font stylesheet provides Venture Beyond Extended display, Ubuntu body, and Ubuntu Mono utility text. Reign-scoped `--brand-font-display`, `--brand-font-body`, `--brand-font-mono`, and `--brand-font-retalic` feed Tailwind `font-display`, `font-body`, and `font-mono`. Current major two-line headings pair Retalic 900 above native Italic 900 below, with width 125%, `size-adjust: 105.4%`, zero tracking, and `font-synthesis: none`. Ordinary display and cards keep their specified weights. Mazius Display / EB Garamond remain available only when `data-brand-reign="suede"` is selected deliberately. Ubuntu Mono is for utility/data text, not running paragraphs.

**0.1.x → 0.2.0 migration:** The default font and color rendering changes. Import both `fonts.css` and `tokens.css`, remove local overrides that force Mazius/EB on Louchi, and check fitted text. If an existing screen must retain Suede, set `data-brand-reign="suede"` on the root and select `defaultReign="suede"` in `ThemeProvider`. See [the package contract](../../docs/package-contract.md) for the full migration note.
