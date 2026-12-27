/** Filter order on the page. A role only shows up once a portfolio uses it. */
export const ROLES = [
  "Designer",
  "Developer",
  "Design Engineer",
  "Studio",
  "Photographer",
  "Illustrator",
  "Motion",
  "Investor",
] as const;

export type Role = (typeof ROLES)[number];

export type Portfolio = {
  /** Unique, lowercase, words joined by hyphens. Also the screenshot's file name. */
  slug: string;
  name: string;
  role: Role;
  /** Full address, starting with https:// */
  url: string;
};

/**
 * Newest first: add new portfolios at the top.
 * Each one needs a 1600x1200 screenshot at assets/portfolios/<slug>.webp.
 */
export const portfolios: Portfolio[] = [
  { slug: "carter-wang", name: "Carter Wang", role: "Investor", url: "https://carterkowang.com" },
  { slug: "aditya-raj", name: "Aditya Raj", role: "Developer", url: "https://ccidcop.in" },
  { slug: "denis-reis", name: "Denis Reis", role: "Designer", url: "https://denisreis.fyi" },
  { slug: "domenico-loia", name: "Domenico Loia", role: "Designer", url: "https://domenicoloia.com" },
  { slug: "andreas-kruszakin", name: "Andreas Kruszakin", role: "Design Engineer", url: "https://andreas.vision" },
  { slug: "johnny-ho", name: "Johnny Ho", role: "Developer", url: "https://johnnyho.me" },
  { slug: "swayam-rajput", name: "Swayam Rajput", role: "Developer", url: "https://swayamrajput.vercel.app" },
  { slug: "chanh-dai", name: "Chánh Đại", role: "Design Engineer", url: "https://chanhdai.com" },
  { slug: "shailesh-pratap-singh", name: "Shailesh Pratap Singh", role: "Designer", url: "https://www.shaileshportfolio.in" },
  { slug: "vraj-parikh", name: "Vraj Parikh", role: "Designer", url: "https://parikhvraj.framer.website" },
];
