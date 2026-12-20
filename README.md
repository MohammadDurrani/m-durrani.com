# m-durrani.com

Static Astro site for Cloudflare Workers Static Assets. Use the Node version in `.node-version`.

- `npm ci` installs the locked dependencies.
- `npm run dev` shows all content, including drafts. Keep the dev server local.
- `npm run build` writes public pages and Cloudflare headers to `dist/`.
- `npm run preview` serves the production build locally. Verify Cloudflare headers after deployment.
- `npm audit` checks dependencies against known advisories.

Stop the dev server before reinstalling on Windows to release native compiler files.

## Editing the site

- Edit the display name and contact links in `src/site.ts`. The footer and homepage metadata share the same social links. An empty `href` leaves the icon disabled.
- Edit the `bio` list in `src/pages/index.astro`. Each entry becomes one paragraph. Search and social previews use the same text joined into one line.
- Add essays, blogs, and stories to `src/content/writing/`. Give each Markdown file a `title`, `date`, and `tag` (`Essay`, `Blog`, or `Story`).
- Add projects to `src/content/software/`. Give each Markdown file a `title` and `description`. An optional `website` links to the live project, and `relatedWriting` takes the filename of an associated article without `.md`.
- Set `current: true` on an entry in either collection to show it in Currently. Its `description` is used there unless you set a `currentNote`. Remove the flag to return it to Writing or Software.
- In Currently, a project with a `website` links there from its title and to its software article from **Read more**. Any `relatedWriting` link appears in the software article.
- Use `draft: true` to keep an entry out of the production build. In development, open drafts from the homepage or preview them directly at `/writing/<filename>` or `/software/<filename>` without the `.md` extension.
- Set `legacyBlogUrl: true` on writing that moved from `/blog/<filename>`. The build generates a Cloudflare HTTP 301 redirect when the entry is published.

See the [authoring guide](docs/authoring.md) for Markdown shortcuts, reusable MDX components, and page features you can enable on individual writing and software entries.

## Dependency maintenance

SVGO 4.1.0 and its css-select dependency
request css-what 7. The scoped override selects 8.1.0 for the selector parser
security fixes. Recheck it when updating Astro or SVGO. Remove the override
when the dependency chain accepts a patched release, then run a clean install,
audit, build and test SVG optimization. Review proposed major changes before
using npm audit fix --force.

## Hosting

Only publish dist/. The Cloudflare policy in public/_headers blocks scripts
and framing. Review it before adding interactive scripts or external embeds.
Only fingerprinted files under /_astro/ receive year-long immutable caching.
