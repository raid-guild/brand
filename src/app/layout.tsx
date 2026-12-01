import type { Metadata } from "next";
import { maziusDisplay, ebGaramond, ubuntuMono } from "@/lib/fonts";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { ThemeProvider } from "@/lib/theme-context";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brand.raidguild.org"),
  title: "RaidGuild Brand Archive",
  description:
    "A living guide to RaidGuild identity across brand steward reigns and endorsed practices.",
  openGraph: {
    type: "website",
    siteName: "RaidGuild Brand Archive",
    title: "RaidGuild Brand Archive",
    description:
      "A living guide to RaidGuild identity across brand steward reigns and endorsed practices.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RaidGuild Brand Archive",
    description:
      "A living guide to RaidGuild identity across brand steward reigns and endorsed practices.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-brand-reign="louchi" suppressHydrationWarning>
      <body
        className={`${maziusDisplay.variable} ${ebGaramond.variable} ${ubuntuMono.variable} antialiased`}
      >
        <ThemeProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
