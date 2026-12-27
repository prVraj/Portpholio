# Tastyfolio

A free, public gallery of portfolios worth a second look, picked by hand. Each card is a screenshot with a name and a role, and opens the portfolio in a new tab.

Built with Next.js. There is no database, sign-in or admin page: the whole collection is one file.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer and [pnpm](https://pnpm.io/installation).

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Where things are

| To change | Open |
| --- | --- |
| The portfolios and the list of roles | `data/portfolios.ts` |
| The site name, intro line, your name, footer links and removal contact | `data/site.ts` |
| Screenshots | `public/portfolios/` |
| Colours, type and spacing | `app/globals.css` |
| The dithered squares at the top | `scripts/dither.mjs`, then run `pnpm dither` |
| The filter and cards | `components/gallery.tsx` |

## Guides

- [Add or remove a portfolio](docs/adding-portfolios.md)
- [Go live and publish changes](docs/going-live.md)

## Check before you push

```bash
pnpm lint
pnpm typecheck
pnpm build
```
