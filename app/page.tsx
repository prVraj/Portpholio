import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { site } from "@/data/site";
import { seo, websiteData } from "@/lib/seo";

// Here rather than in the layout, so the 404 page doesn't claim to be the home page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    url: "/",
    title: seo.title,
    description: seo.description,
    images: [seo.image],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.image],
  },
};

export default function Home() {
  return (
    <div className="page">
      <script
        type="application/ld+json"
        // "<" is escaped so no text inside can close the script early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData).replace(/</g, "\\u003c") }}
      />
      <header className="intro">
        <h1>{site.name}</h1>
        <p>{site.intro}</p>
      </header>

      <main>
        <noscript>
          <style>{".filter-bar { display: none }"}</style>
        </noscript>
        <Gallery />
      </main>

      <footer className="footer">
        <p>Every portfolio here belongs to the person who made it.</p>
        {site.removalContact && (
          <p>
            Want yours taken down? <a href={site.removalContact}>Ask and it will be removed</a>.
          </p>
        )}
        {(site.owner || site.links.length > 0) && (
          <div className="footer-owner">
            {site.owner && <p>Curated by {site.owner}</p>}
            {site.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        )}
      </footer>
    </div>
  );
}
