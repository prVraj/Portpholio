import { site } from "@/data/site";

/** What search engines and link previews see. This is the only place to change any of it. */
export const seo = {
  /** The live address, with no slash at the end. Change it here if you add your own domain. */
  url: "https://tastyfolio.vercel.app",
  /** The browser tab and the Google result. Keep it under 60 characters. */
  title: "Tastyfolio: Hand-picked portfolio inspiration",
  /** The grey text under the Google result. */
  description:
    "A free gallery of portfolios worth a second look, picked by hand. Filter by designer, developer, design engineer and more.",
  /** The picture shown when someone shares the link. Give a new one a new date, so apps don't keep showing the old one. */
  image: {
    url: "/social/share-2026-12-27.jpg",
    width: 2400,
    height: 1260,
    alt: "Portfolios worth a second look, picked by hand.",
  },
};

/** Structured data: tells Google the site's name. */
export const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: `${seo.url}/`,
  description: seo.description,
  inLanguage: "en",
};
