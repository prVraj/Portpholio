import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import { seo } from "@/lib/seo";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument" });

// The feedback toolbar, under `pnpm dev` only. Imported inside the check so the live site never downloads it.
const Agentation =
  process.env.NODE_ENV === "development" ? (await import("agentation")).Agentation : null;

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: seo.title,
  description: seo.description,
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#141413" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
        {Agentation && <Agentation />}
      </body>
    </html>
  );
}
