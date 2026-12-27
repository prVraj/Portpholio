# Add or remove a portfolio

## Add one

1. Take a screenshot of the portfolio's first screen. Save it as a 1600 x 1200 WebP in `assets/portfolios/`, named in lowercase with hyphens, such as `jane-doe.webp`.
2. Open `data/portfolios.ts` and add an entry at the **top** of the list. The page shows the list in order, so the top is the newest.

   ```ts
   { slug: "jane-doe", name: "Jane Doe", role: "Designer", url: "https://janedoe.com" },
   ```

   `slug` must match the screenshot's file name without `.webp`.
3. Run `pnpm dev` and open http://localhost:3000. It stops and tells you if the slug, the `url` or the screenshot is wrong. Check that the card opens the right site. Then [publish it](going-live.md#publish-a-change).

## Roles

Each portfolio has one role: Designer, Developer, Design Engineer, Studio, Photographer, Illustrator, Motion or Investor. A role appears in the filter once a portfolio uses it. To add a role, add it to `ROLES` in the same file.

## Remove one

Delete its line from `data/portfolios.ts` and its screenshot from `assets/portfolios/`, then publish. The smaller copies are cleaned up for you.

Do the same when an owner asks to be taken down. If their card is also in the share image in `public/social/`, make a new image without it. Put the new date in its name and in `lib/seo.ts`, and delete the old one.

## If you added one while the site was running

`pnpm dev` checks and prepares screenshots only when it starts. Run `pnpm check` and `pnpm shots`, or stop it and start it again.
