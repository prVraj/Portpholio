type Site = {
  name: string;
  intro: string;
  /** Shown in the footer as "Curated by ...". Hidden while null. */
  owner: string | null;
  /** Footer links, for example { label: "GitHub", href: "https://github.com/..." }. */
  links: { label: string; href: string }[];
  /**
   * Where people ask for their portfolio to be taken down: "mailto:..." or a web address.
   * Hidden while null. It is public, so use an address you are happy to share.
   */
  removalContact: string | null;
};

export const site: Site = {
  name: "Portpholio",
  intro: "Portfolios worth a second look, picked by hand.",
  owner: null,
  links: [],
  removalContact: null,
};
