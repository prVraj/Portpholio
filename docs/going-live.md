# Go live and publish changes

The site is hosted on Vercel, which rebuilds it every time `main` changes on GitHub.

## First time

1. Open the repository on GitHub and check that `main` shows the `app`, `data` and `public` folders.
2. In Vercel, choose **Add New > Project** and import `prVraj/Portpholio`. If it isn't listed, give Vercel access to the repository through the GitHub permissions link on that screen.
3. Check that the preset (**Application Preset** or **Framework Preset**) says **Next.js**. Leave the root directory as `./`. No environment variables are needed.
4. Press **Deploy**. Vercel gives you a public `.vercel.app` address when it finishes.

To use your own domain, open the project in Vercel and add it under **Settings > Domains**. Then add the DNS records Vercel shows you at the company where you bought the domain. It can take a while to start working.

## Publish a change

```bash
git add .
git commit -m "Add Jane Doe"
git push origin main
```

The live site updates once Vercel finishes building.

## Before you share the link

- In `data/site.ts`, set `removalContact` so owners can ask to be taken down. For email, start it with `mailto:`, such as `"mailto:you@example.com"`; for a web page, use the full `https://` address. It is public, so use one you are happy to share.
- In the same file, add your name and links if you want them in the footer.
