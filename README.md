# Tastyfolio

A free, public gallery of portfolios worth a second look, picked by hand. Each card is a screenshot with a name and a role, and opens the portfolio in a new tab.

Built with Next.js as a plain static site. There is no server, database, sign-in or admin page: the whole collection is one file.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

`pnpm dev` first checks the portfolios for mistakes and makes the smaller screenshots the site shows. If something is wrong, it stops and says what to fix.

## Where things are

| To change | Open |
| --- | --- |
| The portfolios and the list of roles | `data/portfolios.ts` |
| The site name, intro line, your name, footer links and removal contact | `data/site.ts` |
| Original screenshots | `assets/portfolios/` |
| The address, page title, description and share image | `lib/seo.ts` and `public/social/` |
| The 404 page | `app/not-found.tsx` |
| Security headers | `vercel.json` |
| Colours, type and spacing | `app/globals.css` |
| The dithered squares at the top | `scripts/dither.mjs`, then run `pnpm dither` |
| The filter and cards | `components/gallery.tsx` |

Don't edit `public/portfolios/`. `pnpm dev` and `pnpm build` fill it from the originals, and it stays out of git.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Runs the site while you work on it |
| `pnpm check` | Looks for mistakes in the portfolios and screenshots |
| `pnpm shots` | Makes the smaller screenshots (`dev` and `build` do this for you) |
| `pnpm build` | Writes the finished site to `out/` |
| `pnpm start` | Shows the finished site from `out/`, with the live security headers |

If port 3000 is busy, use `PORT=3001 pnpm start`.

## Guides

- [Add or remove a portfolio](docs/adding-portfolios.md)
- [Go live and publish changes](docs/going-live.md)

## Check before you push

```bash
pnpm check
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

Then open the address `pnpm start` prints and look at the site once.
