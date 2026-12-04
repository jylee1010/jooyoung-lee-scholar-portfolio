# Jooyoung Lee Scholar Portfolio

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://jooyoung-lee-scholar-portfolio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/f8fc5822-3072-4ee4-8286-ffd1aa3427c4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## GitHub Pages

`.github/workflows/deploy-pages.yml` publishes a static copy of the site to
`https://jylee1010.github.io/jooyoung-lee-scholar-portfolio/` on every push to `main`.

- The build sets `GITHUB_PAGES_BASE`, which makes `vite.config.ts` prerender every route
  under the repository subpath. Without it (Lovable, local dev) the build is unchanged.
- Uploaded PDFs and images stay as Lovable asset pointers in `src/assets/`;
  `scripts/fetch-lovable-assets.mjs` copies them into the static output at deploy time.
- Use `withBase()` from `src/lib/utils.ts` for any hand-written root-relative link or asset
  URL so it keeps working under the subpath.

One-time setup: in the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
