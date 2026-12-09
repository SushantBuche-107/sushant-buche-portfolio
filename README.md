# Sushant Buche · Developer Portfolio

I'm a software developer based in Nagpur. This portfolio brings together my full-stack .NET work, interactive field notes, and design concepts for AgriTech, FinTech, InsurTech, and AI automation.

![Desktop home with the 3D mascot](docs/screenshots/home-desktop.jpg)
![Light-theme home at 360 pixels](docs/screenshots/home-mobile.jpg)

[Tablet blog screenshot](docs/screenshots/blog-tablet.jpg)

## Run it locally

Use **Node.js 24 LTS** and npm.

```bash
npm ci
npm run dev
```

| Command                     | Purpose                                                                    |
| --------------------------- | -------------------------------------------------------------------------- |
| `npm run dev`               | Start the Vite dev server                                                  |
| `npm run posts`             | Regenerate the article index, cover diagrams, and social images            |
| `npm run lint`              | Run ESLint                                                                 |
| `npm run typecheck`         | Type-check the React app                                                   |
| `npm test`                  | Run Vitest                                                                 |
| `npm run build`             | Generate content and metadata, validate TypeScript, and build into `dist/` |
| `npm run preview`           | Serve the production output locally                                        |
| `npm run test:e2e`          | Build and run the configured Playwright matrix                             |
| `npm run format -- <files>` | Format selected source files with Prettier                                 |

Check Chromium at mobile, tablet, and desktop sizes with the same targets used by CI.

```bash
npx playwright install chromium
npm run build
npx playwright test --project=chromium-mobile-small --project=chromium-mobile --project=chromium-tablet --project=chromium-desktop
```

## Where things live

| Path                                         | Contents                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------ |
| `src/components/layout/`, `src/styles/`      | Navigation, theme tokens, motion, and focus treatment                          |
| `src/components/three/`                      | Lazy 3D mascot and skills orbit with 2D fallbacks                              |
| `src/data/`, `src/types/portfolio.ts`        | Profile and work data, typed concepts, experience milestones, and demo options |
| `src/content/posts/`, `src/content/archive/` | New MDX tutorials and the original Markdown articles                           |
| `src/pages/`                                 | React Router pages                                                             |
| `public/blog/`, `public/models/`             | Article diagrams and sharing images, and the wheat emblem                      |
| `scripts/`                                   | Content, metadata, asset, and model utilities                                  |
| `api/`                                       | Vercel functions for contact and newsletter opt-in                             |

The theme follows the OS on first visit. The theme and sound preferences stay on the device. Sound starts off. Mobile, reduced-motion, save-data, and constrained devices get the 2D illustration. On supported devices the canvas pauses when offscreen or when the tab is hidden. The hero uses procedural geometry and one local Draco-compressed GLB. The decoder is copied from Three.js at build time and only requested by the desktop scene.

## Add a blog post

1. Add `src/content/posts/my-post.mdx`. Use the filename without the extension as the slug.
2. Start with single-line JSON frontmatter between `---` markers. Copy an existing post for the fields `slug`, `title`, `category`, `tags`, `summary`, `coverIdea`, `coverAlt`, `publicationDate`, `popular`, and `published`. The date uses `YYYY-MM-DD`.
3. Write 900–1,500 words. Use Markdown headings for the table of contents, fenced code blocks, and source links. The cover diagram and PNG share card are generated. Add custom flow labels in `scripts/build-posts.mjs` when the category's default labels don't fit.
4. For a scenario demo, add an entry to `src/data/tutorial-demos.ts` and render `<TutorialDemo kind="your-entry" />` in the post.
5. Run `npm run posts` and open the article in dev. Check the heading anchors, code example, keyboard interaction, and share image. Commit the MDX file, index, and generated assets with the change.

Search uses the title, summary, category, and tags. The **Popular posts** list uses curated entries. RSS includes published posts.

## Deploy to Vercel

Import the GitHub repository with the Vite preset. The project builds using `npm run build`, serves `dist/`, and exposes the two optional Vercel functions. Set `VITE_SITE_URL` to the canonical public URL or use the Vercel production-project host. The build emits route-specific titles, Open Graph and Twitter metadata, Person and BlogPosting JSON-LD, robots.txt, and RSS. A configured origin enables absolute feed and canonical URLs and the sitemap. A local build without a host writes a local preview feed.

Copy the names in `.env.example` into the appropriate Vercel environment. Put API credentials into server environment settings only.

| Feature          | Enable                         | Provider setup                                                                                                                     |
| ---------------- | ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| Contact delivery | `VITE_CONTACT_ENABLED=true`    | Verify a Resend sender and set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL`                                      |
| Newsletter       | `VITE_NEWSLETTER_ENABLED=true` | Configure an enabled Brevo double opt-in template and list, then set `BREVO_API_KEY`, `BREVO_LIST_ID`, and `BREVO_DOI_TEMPLATE_ID` |
| Analytics        | `VITE_ANALYTICS_ENABLED=true`  | Enable Vercel Web Analytics for the project. The app removes query strings and fragments from tracked URLs                         |

The forms validate inputs and use honeypots. Apply Vercel Firewall rate limits to `POST /api/contact` and `POST /api/subscribe` before enabling public provider-backed submissions. With no provider configured, visitors can still prepare an email in their own email app and follow RSS. To test providers, use `vercel dev` or a Vercel preview and confirm each form delivers the expected email.

## Personalize before publishing

- [ ] Fill in the year-by-year experience notes and approve any previously published metrics and role details.
- [ ] Replace concept results and links with actual demo URLs, repositories, or measured outcomes as each project ships.
- [ ] Add a public resume PDF to `public/` and wire up the resume URL in `src/data/portfolioData.json`.
- [ ] Confirm the public email, GitHub, and LinkedIn. Add a booking URL, X or Bluesky URL, and credentials or certifications when ready.
- [ ] Replace the portrait with an approved image if needed. Customize the procedural mascot in `HeroScene.tsx` and update the 2D illustration together.
- [ ] Keep any added GLBs under 1.5 MB each. The existing wheat emblem was exported from `scripts/build-wheat-model.py` and compressed with `gltf-transform draco`.
- [ ] Review the tutorials and replace draft cover ideas if you add custom cover art. Confirm the intended publication dates.
- [ ] Configure the canonical domain and optional integrations. Recheck delivery, SEO, accessibility, and Lighthouse on the actual deployment.

## Release targets

Measure Lighthouse on the deployed site at mobile and desktop sizes. Targets are **90+ Performance** and **100 Accessibility, Best Practices, and SEO**. A Lighthouse accessibility score covers automated checks. Verify keyboard navigation, reduced motion, and actual form delivery as well.
