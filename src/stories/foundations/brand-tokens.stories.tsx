import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BRAND_REIGNS } from "@/lib/brand-reigns";
import { expect, within } from "storybook/test";

function BrandTokens() {
  return (
    <div className="space-y-10">
      <header className="max-w-3xl space-y-3">
        <p className="type-label text-primary">Generated foundation</p>
        <h1 className="type-display-sm">Brand Tokens</h1>
        <p className="type-body-lg text-muted-foreground">
          Change the reign and appearance toolbar controls to verify semantic
          tokens without reloading the workshop.
        </p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Background", "bg-background text-foreground"],
          ["Primary", "bg-primary text-primary-foreground"],
          ["Secondary", "bg-secondary text-secondary-foreground"],
          ["Muted", "bg-muted text-muted-foreground"],
          ["Accent", "bg-accent text-accent-foreground"],
          ["Card", "bg-card text-card-foreground"],
          ["Popover", "bg-popover text-popover-foreground"],
          ["Destructive", "bg-destructive text-foreground"],
        ].map(([label, className]) => (
          <div key={label} className={`rounded-lg border border-border p-5 ${className}`}>
            <p className="type-label-sm">{label}</p>
            <p className="type-body-sm mt-8">Semantic surface</p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <h2 className="type-heading-md">Reign palettes</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          {BRAND_REIGNS.map((reign) => (
            <article key={reign.id} className="rounded-lg border border-border bg-card p-5">
              <h3 className="type-heading-sm">{reign.label}</h3>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {reign.palette.map((color) => (
                  <div key={color.name} className="overflow-hidden rounded-md border border-border">
                    <div className="h-16" style={{ backgroundColor: color.value }} />
                    <div className="bg-background p-2 text-foreground">
                      <p className="type-label-sm">{color.name}</p>
                      <code className="type-code-sm">{color.value}</code>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "Foundations/Brand Tokens",
  component: BrandTokens,
  parameters: { layout: "fullscreen", a11y: { test: "todo" } },
} satisfies Meta<typeof BrandTokens>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SemanticSurfaces: Story = {};

export const ReignAppearanceMatrix: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      {BRAND_REIGNS.flatMap((reign) =>
        (["light", "dark"] as const).map((appearance) => (
          <article
            key={`${reign.id}-${appearance}`}
            data-brand-reign={reign.id}
            className={`${appearance} rounded-lg border border-border bg-background p-6 text-foreground`}
          >
            <p className="type-label text-primary">{reign.steward} · {appearance}</p>
            <h2 className="type-heading-md font-display mt-2">Semantic surface</h2>
            <p className="type-body-md font-body mt-3 text-muted-foreground">
              Background, foreground, primary, muted, border, and typography
              resolve together for this visual baseline.
            </p>
            <div className="mt-5 flex gap-3">
              <span className="rounded-md bg-primary px-4 py-2 type-label text-primary-foreground">Primary</span>
              <span className="rounded-md bg-secondary px-4 py-2 type-label text-secondary-foreground">Secondary</span>
            </div>
          </article>
        )),
      )}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const expected = {
      louchi: { light: "rgb(239, 233, 215)", dark: "rgb(25, 30, 78)", display: "Venture Beyond Extended", body: "Ubuntu" },
      suede: { light: "rgb(249, 247, 231)", dark: "rgb(41, 16, 10)", display: "Mazius Display", body: "EB Garamond" },
      tw: { light: "rgb(168, 69, 44)", dark: "rgb(41, 16, 10)", display: "RG Alchemion", body: "RG Fratelli" },
      ven: { light: "rgb(0, 0, 0)", dark: "rgb(0, 0, 0)", display: "Mazius Display", body: "EB Garamond" },
    } as const;
    const root = document.documentElement;
    const originalAppearance = root.classList.contains("dark") ? "dark" : "light";
    try {
      for (const outerAppearance of ["light", "dark"] as const) {
        root.classList.remove("light", "dark");
        root.classList.add(outerAppearance);
        for (const [reign, modes] of Object.entries(expected)) {
          for (const appearance of ["light", "dark"] as const) {
            const article = canvasElement.querySelector<HTMLElement>(`article[data-brand-reign="${reign}"].${appearance}`);
            await expect(article).toBeInTheDocument();
            await expect(getComputedStyle(article!).backgroundColor).toBe(modes[appearance]);
            if (reign === "louchi" && appearance === "dark") {
              await expect(getComputedStyle(article!).getPropertyValue("--accent").trim()).toBe("#b8e0df");
              await expect(getComputedStyle(article!).getPropertyValue("--ring").trim()).toBe("#b8e0df");
            }
            const headingStyle = getComputedStyle(within(article!).getByRole("heading"));
            await expect(headingStyle.fontFamily).toContain(modes.display);
            if (reign === "louchi") await expect(headingStyle.fontWeight).toBe("700");
            await expect(getComputedStyle(within(article!).getByText(/Background, foreground/)).fontFamily).toContain(modes.body);
          }
        }
      }
    } finally {
      root.classList.remove("light", "dark");
      root.classList.add(originalAppearance);
    }
    await expect(canvas.getAllByText("Semantic surface").length).toBeGreaterThan(0);
  },
};
