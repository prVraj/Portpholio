import { Gallery } from "@/components/gallery";
import { site } from "@/data/site";

export default function Home() {
  return (
    <div className="page">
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
