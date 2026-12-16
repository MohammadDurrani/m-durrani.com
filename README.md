# m-durrani.com

Static Astro site for Cloudflare Workers Static Assets. Use the Node version in `.node-version`.

- `npm ci` installs the locked dependencies.
- `npm run dev` shows all content, including drafts. Keep the dev server local.
- `npm run build` writes public pages and Cloudflare headers to `dist/`.
- `npm run preview` serves the production build locally. Verify Cloudflare headers after deployment.
- `npm audit` checks dependencies against known advisories.

Stop the dev server before reinstalling on Windows to release native compiler files.

## Homepage content

- Add writing under `src/content/writing/` and set `tag` to `Essay`, `Blog`, or `Story`.
- Set `current: true` on a software or writing entry to move it to Currently on the homepage. Use the optional `currentNote` for the description shown there. Remove the flag to return the entry to Software or Writing.
- Add standalone updates to `src/content/currently.ts` with a title and an optional description and link.
- Empty sections are hidden. Entries with `draft: true` only appear in development.

## Dependency maintenance

Astro is the only direct dependency. SVGO 4.1.0 and its css-select dependency
request css-what 7. The scoped override selects 8.1.0 for the selector parser
security fixes. Recheck it when updating Astro or SVGO. Remove the override
when the dependency chain accepts a patched release, then run a clean install,
audit, build and test SVG optimization. Review proposed major changes before
using npm audit fix --force.

## Hosting

Only publish dist/. The Cloudflare policy in public/_headers blocks scripts
and framing. Review it before adding interactive scripts or external embeds.
Only fingerprinted files under /_astro/ receive year-long immutable caching.
