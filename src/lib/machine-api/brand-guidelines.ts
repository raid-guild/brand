import { createHash } from "node:crypto";
import { BRAND_SYSTEM } from "@/generated/brand-data";
import { BRAND_ARCHITECTURE } from "@/lib/brand-architecture";

const LIVE_BASE_URL = "https://www.brand.raidguild.org";
const RAW_BASE_URL =
  "https://raw.githubusercontent.com/raid-guild/brand/main/public";

const logoFiles = BRAND_SYSTEM.assets.logos.map((logo) => logo.file);
const currentReign = BRAND_SYSTEM.reigns.find((reign) => reign.id === BRAND_SYSTEM.defaultReign)!;
const suedeReign = BRAND_SYSTEM.reigns.find((reign) => reign.id === "suede")!;
const roleIcons = BRAND_SYSTEM.assets.roleIcons;
const serviceIcons = BRAND_SYSTEM.assets.serviceIcons;
const magicIcons = BRAND_SYSTEM.assets.magicIcons;
const illustrationScenes = Object.fromEntries(
  Object.entries(BRAND_SYSTEM.assets.illustrations.scenesBySize).map(
    ([size, collection]) => [size, collection.scenes],
  ),
);
const componentCatalog = BRAND_SYSTEM.components.map((component) => component.id);
const toCamelCase = (value: string) =>
  value.toLowerCase().replace(/[- ]+(.)/g, (_, character: string) => character.toUpperCase());
const getTokenScale = (prefix: "moloch" | "scroll" | "neutral") =>
  Object.fromEntries(
    Object.entries(suedeReign.tokens)
      .filter(([token]) => token.startsWith(`--${prefix}-`))
      .map(([token, value]) => [token.replace(`--${prefix}-`, ""), value]),
  );

const payload = {
  schema:
    "https://www.brand.raidguild.org/schemas/brand-guidelines-v1.json",
  schemaVersion: BRAND_SYSTEM.release.schemaVersion,
  contentVersion: BRAND_SYSTEM.release.brandVersion,
  name: "RaidGuild Brand Archive",
  description:
    "A machine-readable guide to the RaidGuild brand, design system, voice, implementation patterns, and complete public asset inventory.",
  sourceOfTruth: "https://github.com/raid-guild/brand",
  baseUrls: {
    live: LIVE_BASE_URL,
    githubRawPublic: RAW_BASE_URL,
    githubTree: "https://github.com/raid-guild/brand/tree/main/public",
  },
  guidelines: {
    architecture: BRAND_ARCHITECTURE,
    identity: {
      summary:
        "RaidGuild is a deliberately evolving, collectively produced identity. The crossed swords are the durable signal; each elected brand steward may guide a new visual world built by many contributors.",
      logoRules: [
        "Use the black crossed swords as the canonical master mark.",
        "Color variations of the crossed swords may identify different tracks or programs.",
        "Wordmarks, lockups, typography, palettes, illustration, and motion belong to a steward reign and may change.",
        "Even the crossed-sword geometry may evolve, but any alteration must preserve recognition and be documented as a new mark version.",
        "Treat the existing full Moloch and Scroll lockups as Suede-era archive assets, not timeless identity rules.",
      ],
    },
    versioning: {
      model:
        "Brand releases are named for the elected brand steward's reign to identify direction and timeframe, not sole authorship. Each era is a group effort with multiple contributors. The guide defaults to the latest available reign and preserves older reigns as selectable versions.",
      defaultReign: BRAND_SYSTEM.defaultReign,
      durableIdentity: "black crossed swords",
      reigns: BRAND_SYSTEM.reigns.map((reign) => ({
        id: reign.id,
        steward: reign.steward,
        status: reign.status,
        maturity: reign.maturity,
        available: reign.available,
        source: reign.sourceUrl ?? reign.sourceLabel,
        palette: Object.fromEntries(
          reign.palette.map((color) => [toCamelCase(color.name), color.value]),
        ),
        direction: reign.direction,
        dataVersion: reign.dataVersion,
        ...("appearances" in reign && reign.appearances
          ? { appearances: reign.appearances }
          : {}),
        ...("motion" in reign && reign.motion ? { motion: reign.motion } : {}),
        ...(reign.evidenceNote
          ? { evidence: "partial-reconstruction", archiveNote: reign.evidenceNote }
          : {}),
      })),
      implementation: {
        selectorLocation: "top-right header",
        persistenceKey: BRAND_SYSTEM.reignStorageKey,
        source: "src/brand/system.ts",
        cssAttribute: "data-brand-reign",
      },
    },
    colors: {
      primary: {
        background: "#efe9d7",
        foreground: "#102d2c",
        action: "#ee3c78",
        highlight: "#d7e34d",
      },
      scales: {
        moloch: getTokenScale("moloch"),
        scroll: getTokenScale("scroll"),
        neutral: getTokenScale("neutral"),
      },
      semanticLight: currentReign.tokens,
      semanticDark: currentReign.darkTokens,
      rule:
        "Use semantic color tokens instead of hardcoded hex values except when defining the brand palette itself.",
    },
    typography: {
      families: Object.fromEntries(BRAND_SYSTEM.typography.families.map((family) => [family.id, {
        cssVariable: family.cssVariable,
        family: family.name,
        role: family.role,
      }])),
      scale: BRAND_SYSTEM.typography.scale.map((token) => ({
        className: token.className,
        size: `${token.sizePx / 16}rem`,
        sizePx: token.sizePx,
        lineHeight: token.lineHeight,
        letterSpacing: token.letterSpacing,
        family: token.className.startsWith("type-body") ? "body" : token.className.startsWith("type-code") ? "mono" : token.className.startsWith("type-label") ? "body" : "display",
      })),
      rule:
        "Use type-body-md for the 16px body-base token. Do not synthesize small caps or visually bold normal running copy.",
    },
    layout: {
      radius: {
        base: "0.625rem",
        sm: "calc(var(--radius) - 4px)",
        md: "calc(var(--radius) - 2px)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 4px)",
      },
      breakpoints: {
        mobile: "default",
        tablet: "768px",
        desktop: "1024px",
      },
      containerCustom: {
        width: "100%",
        horizontalMargin: "auto",
        horizontalPadding: "1rem",
        desktopMaxWidth: "80rem",
        desktopHorizontalPadding: "0",
      },
      gridCustom: {
        gap: "1rem",
        mobile: "repeat(4, 1fr)",
        tablet: "repeat(8, 5.75rem)",
        desktop: "repeat(12, 5.75rem)",
        columnWidth: "5.75rem",
      },
    },
    voice: {
      audience:
        "Web3 founders, DAOs, protocols, ecosystem partners, and builders seeking a capable delivery team.",
      tone: [
        "bold",
        "craft-forward",
        "web3-native",
        "collaborative",
        "proof-oriented",
        "lightly mythic",
      ],
      emphasize: [
        "Battle-tested web3 builders assembled around a client mission.",
        "Full-stack delivery across dApps, smart contracts, DAO tooling, infrastructure, design, governance, and content.",
        "Custom teams matched to scope and required expertise.",
        "Completed work, measurable outcomes, and client trust.",
        "Decentralized coordination as a delivery strength.",
      ],
      avoid: [
        "AI or web3 hype that obscures concrete delivery.",
        "Internal lore without a translation into client value.",
        "Generic claims without evidence.",
        "Fantasy language that overpowers clarity.",
        "A corporate or sanitized tone that removes RaidGuild's edge.",
      ],
      preferredLanguage: [
        "raid",
        "guild",
        "builders",
        "battle-tested",
        "full-stack",
        "web3",
        "DAO tooling",
        "public goods",
        "decentralized coordination",
        "custom-assembled team",
        "mission",
        "ship",
        "impact",
        "case study",
        "completed quest",
      ],
      callsToAction: [
        "Hire Us",
        "View Our Work",
        "Start a Raid",
        "Submit Your Request",
        "Join the Guild",
        "Apply to a Cohort",
        "Read the Case Study",
      ],
    },
    copy: {
      titleCase: "Use standard English title casing for titles and headings.",
      caps:
        "Use all caps sparingly and only for short badges or labels where the design explicitly calls for it.",
      runningCopy:
        "Do not force uppercase, pseudo-small-caps, or extra bolding in body copy and navigation.",
    },
    implementation: {
      componentImport: "@raidguild/brand-system/components",
      componentRule:
        "Compose the existing UI components before proposing bespoke UI.",
      components: componentCatalog,
      componentContracts: {
        button: {
          exports: ["Button", "buttonVariants"],
          variants: ["primary", "secondary", "ghost", "moloch"],
          sizes: ["default", "sm", "lg", "icon"],
          usage: "Use for every button, action trigger, and clickable action.",
        },
        form: {
          exports: [
            "Form",
            "FormField",
            "FormItem",
            "FormLabel",
            "FormControl",
            "FormDescription",
            "FormMessage",
            "RequiredFieldIndicator",
          ],
          usage:
            "Use React Hook Form composition for validated forms; every field needs FormLabel, FormControl, and FormMessage.",
        },
        card: {
          exports: [
            "Card",
            "CardHeader",
            "CardTitle",
            "CardDescription",
            "CardContent",
            "CardFooter",
          ],
          usage: "Use to group related content in a distinct region.",
        },
        structure: {
          choices: ["Card", "Tabs", "Accordion"],
          usage:
            "Use Card for grouped content, Tabs for peer panels, and Accordion for collapsible details or FAQs.",
        },
        overlays: {
          choices: [
            "Dialog",
            "Sheet",
            "Drawer",
            "Popover",
            "Tooltip",
            "HoverCard",
          ],
          usage:
            "Use Dialog for focused modal tasks, Sheet for side panels, Drawer for mobile-first panels, Popover for interactive context, Tooltip for short hints, and HoverCard for rich previews.",
        },
        selection: {
          choices: [
            "Select",
            "Combobox",
            "MultipleSelector",
            "Checkbox",
            "RadioGroup",
            "Switch",
          ],
          usage:
            "Use Select for a fixed list, Combobox for type-ahead search, MultipleSelector for multi-value search, Checkbox for independent choices, RadioGroup for one-of-many choices, and Switch for immediate boolean settings.",
        },
        data: {
          choices: ["Table", "DataTable", "Badge", "Chart"],
          usage:
            "Use Table for semantic tabular data, DataTable for column-driven sorting, Badge for compact status, and Chart for data visualization.",
        },
        navigation: {
          choices: [
            "NavigationMenu",
            "Breadcrumb",
            "Pagination",
            "DropdownMenu",
            "Command",
            "Sidebar",
          ],
          usage:
            "Choose the narrowest existing navigation primitive that matches the information architecture and preserve keyboard behavior.",
        },
      },
      patterns: [
        "Import components from @raidguild/brand-system/components; do not recreate an existing primitive.",
        "Prefer composition over custom component styling.",
        "Use semantic tokens for colors and preserve focus-visible rings.",
        "Keep component state local unless it must be shared across components.",
        "Use responsive layouts and validate mobile and desktop behavior.",
      ],
      tokensSource: "src/app/globals.css",
      fontsSource: "@raidguild/brand-system/fonts.css",
      themeProvider: "src/lib/theme-context.tsx",
      classMergeHelper: "src/lib/utils.ts#cn",
      setupDependencies: [
        "class-variance-authority",
        "clsx",
        "lucide-react",
        "tailwind-merge",
        "@tailwindcss/postcss (development)",
        "tw-animate-css (development)",
      ],
    },
    accessibility: [
      "Give every input a visible label and validation message.",
      "Preserve focus-visible rings and keyboard navigation.",
      "Keep Radix primitives' accessible semantics.",
      "Validate contrast within every selectable steward reign.",
      "Use responsive layouts and test both mobile and desktop.",
      "Use semantic alt text for brand icons and illustrations.",
    ],
  },
  assets: {
    currentWebsite: {
      ...BRAND_SYSTEM.assets.currentWebsite,
      websiteUrl: "https://www.raidguild.org/",
      logoUrl: `${LIVE_BASE_URL}${BRAND_SYSTEM.assets.currentWebsite.logo}`,
      artworkUrls: BRAND_SYSTEM.assets.currentWebsite.artwork.map((path) => `${LIVE_BASE_URL}${path}`),
    },
    logos: {
      folder: `${LIVE_BASE_URL}/assets/logos/`,
      format: "svg",
      count: logoFiles.length,
      files: logoFiles.map((file) => ({
        file,
        url: `${LIVE_BASE_URL}/assets/logos/${file}`,
      })),
    },
    icons: {
      format: "svg",
      usage:
        "Prefer these icons over emoji in documentation and interfaces. Color them with the brand palette while preserving their original geometry.",
      sets: {
        roles8bit: {
          urlTemplate: `${LIVE_BASE_URL}/assets/icon/8bit/{name}.svg`,
          items: Object.entries(roleIcons).map(([name, role]) => ({
            name,
            role,
          })),
        },
        services: {
          urlTemplate: `${LIVE_BASE_URL}/assets/icon/dd/{name}.svg`,
          items: serviceIcons,
        },
        magic: {
          urlTemplate: `${LIVE_BASE_URL}/assets/icon/magic/{name}.svg`,
          items: magicIcons,
        },
      },
    },
    illustrations: {
      ownership: "suede",
      format: "webp",
      totalFiles:
        Object.values(BRAND_SYSTEM.assets.illustrations.scenesBySize).reduce(
          (total, collection) => total + collection.scenes.length,
          0,
        ) *
        BRAND_SYSTEM.assets.illustrations.palettes.length *
        Object.keys(BRAND_SYSTEM.assets.illustrations.tones).length *
        2,
      reignReferences: {
        louchi: {
          source: BRAND_SYSTEM.assets.illustrations.reignReferences.louchi,
          characterStyleGuide: `${LIVE_BASE_URL}/images/reigns/louchi/character-style-guide.png`,
          direction:
            BRAND_SYSTEM.assets.illustrations.referenceCollections.louchi.direction,
          references:
            BRAND_SYSTEM.assets.illustrations.referenceCollections.louchi,
        },
        tw: {
          source: "https://www.raidguild.org/witch/images/",
          direction:
            "Surreal witchcraft scenes, dense graphic symbols, high-energy crops, and playful motion.",
        },
        suede: {
          source: `${LIVE_BASE_URL}/assets/webp/`,
          direction:
            "Technology-forward line art blending cyberpunk aesthetics with D&D heroism.",
        },
      },
      tones: {
        c: "color",
        bw: "black and white",
      },
      palettes: BRAND_SYSTEM.assets.illustrations.palettes,
      variantsPerScene:
        BRAND_SYSTEM.assets.illustrations.palettes.length *
        Object.keys(BRAND_SYSTEM.assets.illustrations.tones).length *
        2,
      urlTemplates: {
        full: `${LIVE_BASE_URL}/assets/webp/{palette}/{size}/{scene}-{tone}.webp`,
        thumbnail: `${LIVE_BASE_URL}/assets/webp/{palette}/thumbnails/{size}/{scene}-{tone}.webp`,
      },
      scenesBySize: illustrationScenes,
      usage:
        "Maintain the original aspect ratio and do not request a scene from a size directory other than the one listed.",
    },
    fonts: {
      folder: `${LIVE_BASE_URL}/fonts/`,
      reignFamilies: Object.fromEntries(
        BRAND_SYSTEM.reigns.map((reign) => [
          reign.id,
          [
            reign.typography.display,
            reign.typography.body,
            "mono" in reign.typography ? reign.typography.mono : null,
          ]
            .filter(Boolean),
        ]),
      ),
      twArchive: [
        {
          file: "Alchemion.otf",
          url: "https://www.raidguild.org/witch/fonts/Alchemion.otf",
        },
        {
          file: "Fratelli.otf",
          url: "https://www.raidguild.org/witch/fonts/Fratelli.otf",
        },
      ],
      files: BRAND_SYSTEM.assets.fonts.map((font) => ({
        ...font,
        ownership: font.file.startsWith("venture-beyond/") || font.family === "Ubuntu" || font.family === "Ubuntu Mono" ? "current-and-archive" : font.family === "Afacad Flux" ? "archive-support" : "suede",
        url: `${LIVE_BASE_URL}/fonts/${font.file}`,
        ...("licenseFile" in font && font.licenseFile
          ? { licenseUrl: `${LIVE_BASE_URL}/fonts/${font.licenseFile}` }
          : {}),
      })),
      note: "Venture Beyond is the open-source display family (SIL Open Font License 1.1, derived from Archivo): the fonts/venture-beyond/ files are Latin web subsets of variable Upright, Italic and 10° Retalic styles (wght 100–900, wdth 62–125). Current Extended aliases pin wdth 125 and use size-adjust 105.4% to match merged website PR #111; major paired headings use Retalic above native Italic at weight 900 and zero tracking with font synthesis disabled. Base families retain the variable width range for specimens. The complete distribution is in typography/venture-beyond/. Ubuntu covers body and UI text at wght 100–800. Ubuntu Mono Regular and Bold are packaged local assets for compact utility and factual data. Do not use the mono family for headings or normal paragraphs.",
    },
    social: {
      ownership: "suede",
      dimensions: "400x400",
      format: "png",
      files: BRAND_SYSTEM.assets.social.map(({ file }) => ({
          file,
          url: `${LIVE_BASE_URL}/assets/social/${file}`,
        })),
    },
    guidelinesPdf: {
      ownership: "suede",
      format: "pdf",
      url: `${LIVE_BASE_URL}/assets/${BRAND_SYSTEM.assets.guidelinesPdf.file}`,
      rawUrl: `${RAW_BASE_URL}/assets/${BRAND_SYSTEM.assets.guidelinesPdf.file}`,
    },
  },
  references: [
    {
      name: "Brand architecture",
      repoPath: "docs/brand-architecture.md",
      url: "https://github.com/raid-guild/brand/blob/main/docs/brand-architecture.md",
    },
    {
      name: "Agent handbook",
      repoPath: "AGENTS.md",
      url: "https://github.com/raid-guild/brand/blob/main/AGENTS.md",
    },
    {
      name: "Brand voice",
      repoPath: "docs/brand-voice.md",
      url: "https://github.com/raid-guild/brand/blob/main/docs/brand-voice.md",
    },
    {
      name: "Louchi hero discovery",
      repoPath: "docs/louchi-hero-discovery.md",
      url: "https://github.com/raid-guild/brand/blob/main/docs/louchi-hero-discovery.md",
    },
    {
      name: "UI component catalog",
      repoPath: "docs/ui-components.md",
      url: "https://github.com/raid-guild/brand/blob/main/docs/ui-components.md",
    },
    {
      name: "Design tokens",
      repoPath: "src/generated/brand-tokens.css",
      url: "https://github.com/raid-guild/brand/blob/main/src/generated/brand-tokens.css",
    },
  ],
} as const;

const contentHash = createHash("sha256")
  .update(JSON.stringify(payload))
  .digest("hex");

export function getBrandGuidelinesPayload() {
  return {
    ...payload,
    contentHash: `sha256:${contentHash}`,
  };
}
