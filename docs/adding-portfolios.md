# Add or remove a portfolio

## Add one

1. Take a screenshot of the portfolio's first screen. Save it as a 1600 x 1200 WebP in `public/portfolios/`, named in lowercase with hyphens, such as `jane-doe.webp`.
2. Open `data/portfolios.ts` and add an entry at the **top** of the list. The page shows the list in order, so the top is the newest.

   ```ts
   { slug: "jane-doe", name: "Jane Doe", role: "Designer", url: "https://janedoe.com" },
   ```

   `slug` must match the screenshot's file name without `.webp`.
3. Run `npm run dev` and open http://localhost:3000. Check that the screenshot shows and the card opens the right site. The other checks don't catch a wrong file name or a `url` without `https://`. Then [publish it](going-live.md#publish-a-change).

## Roles

Each portfolio has one role: Designer, Developer, Design Engineer, Studio, Photographer, Illustrator or Motion. A role appears in the filter once a portfolio uses it. To add a role, add it to `ROLES` in the same file.

## Remove one

Delete its line from `data/portfolios.ts` and its screenshot from `public/portfolios/`, then publish. Do the same when an owner asks to be taken down.
