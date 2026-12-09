# Portfolio QA and release

The existing production URL is https://sushant-buche-portfolio-mrbuche07-9789.vercel.app/. GitHub's default branch is `main`. Confirm the connected repository and production branch in the existing Vercel project's **Settings → Environments → Production** or **Settings → Git**, depending on the dashboard view.

## Content still needed

| File                                             |     Line | Missing information                                                                 |
| ------------------------------------------------ | -------: | ----------------------------------------------------------------------------------- |
| `src/data/editorial.ts`                          |      105 | Implementation dates for the seven portfolio concepts, if implemented               |
| `src/data/editorial.ts`                          |      115 | Measured outcomes and public project links for those concepts                       |
| `src/data/editorial.ts`                          |  121–122 | Confirmed 2024 and 2025 milestones                                                  |
| `src/data/editorial.ts`                          |      126 | Confirmed promotion date                                                            |
| `src/data/portfolioData.json`                    |     1189 | Production Lighthouse and Web Vitals figures                                        |
| `src/data/portfolioData.json`                    |     1946 | Approved public resume PDF. The current web resume supports Print / Save as PDF     |
| `src/pages/ContactPage.tsx`                      | 161, 165 | Public booking URL and public Naukri profile URL                                    |
| `src/content/posts/ai-insurance-claims-flow.mdx` |       53 | Benchmark evidence required before publishing an actual processing-time improvement |

The public resume uses the confirmed July 2023 employment start and current Associate Software Developer Level II title at smartData Enterprises (I) Ltd. The displayed location follows the portfolio brief. The existing resume file contains a phone number and lists a different location, so the public site uses its current printable web resume.

All configured GitHub project URLs and the existing Vercel URL returned 200. LinkedIn refused automated checks. The email matches the resume and the browser test checks its mail link. Deliverability requires sending a test message with your own account. Fixture-only example URLs and UI input hints can stay.

## Environment variables

Nothing must be added if the built-in mailto link and RSS are sufficient. Set any desired options in the existing project's **Settings → Environment Variables → Production** before pushing.

| Variable                                                   | Value                                                                                 |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `VITE_SITE_URL`                                            | Optional override. Leave unset to use the existing production URL from portfolio data |
| `VITE_CONTACT_ENABLED`                                     | Set to `true` for Resend delivery. Default is mailto                                  |
| `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` | Server-side Resend key, verified sender, and destination inbox                        |
| `VITE_NEWSLETTER_ENABLED`                                  | Set to `true` for the Brevo double opt-in form. Default is RSS                        |
| `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_DOI_TEMPLATE_ID`  | Server-side Brevo key, target list ID, and double opt-in template ID                  |
| `VITE_ANALYTICS_ENABLED`                                   | Set to `true` only after enabling analytics in this existing project                  |
| `VERCEL_PROJECT_PRODUCTION_URL`                            | Vercel-provided fallback. Leave system-managed                                        |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`                      | Local browser override. Leave unset on Vercel                                         |

Apply production firewall rate limits to the form endpoints before enabling provider-backed delivery. Keep all provider secrets in the dashboard. Run a test message and complete a newsletter confirmation after deployment.

## Build and bundle

The local Lighthouse scores were 98 Performance on mobile and 100 on desktop. Accessibility, Best Practices, and SEO were 100 in both runs. Those scores describe the home route on the local production build.

First-load sizes include static imports and the article-specific chunk when applicable. Values are gzip KiB. Optional 3D loads separately. The hero is about 259 KiB and the skills orbit 237 KiB before shared chunk reuse. The scenes pause based on document visibility and whether the canvas is on screen. DPR caps at 1.35 for the hero and 1.25 for the orbit. The Draco wheat asset is 6,836 bytes.

`npm run build && npm run start` serves the production build locally. Run `npm run analyze` after building to reproduce the following table.

| Route                                         | First-load JS (gzip KiB) |
| --------------------------------------------- | -----------------------: |
| /                                             |                    183.7 |
| /about                                        |                    187.2 |
| /skills                                       |                    188.9 |
| /projects                                     |                    187.5 |
| /experience                                   |                    186.5 |
| /resume                                       |                    187.9 |
| /blog                                         |                    186.9 |
| /contact                                      |                    190.9 |
| /projects/agentflow                           |                    187.8 |
| /projects/ai-knowledge-base-code-assistant    |                    187.8 |
| /projects/modular-ecommerce-platform          |                    187.8 |
| /projects/portfolio-platform                  |                    187.8 |
| /projects/fleet-manager                       |                    187.8 |
| /projects/ecommerce-application               |                    187.8 |
| /projects/dynamic-question-generator          |                    187.8 |
| /projects/blockchain-logistics-privacy        |                    187.8 |
| /projects/face-mask-detection                 |                    187.8 |
| /projects/crop-advisory-lab                   |                    187.8 |
| /projects/mandi-market-watch                  |                    187.8 |
| /projects/irrigation-window                   |                    187.8 |
| /projects/finance-flow-ledger                 |                    187.8 |
| /projects/payment-anomaly-inbox               |                    187.8 |
| /projects/claims-review-station               |                    187.8 |
| /projects/policy-document-assistant           |                    187.8 |
| /blog/ai-indian-agriculture                   |                    293.4 |
| /blog/crop-disease-vision                     |                    293.3 |
| /blog/finance-flow-ledgers                    |                    293.0 |
| /blog/ai-insurance-claims-flow                |                    293.2 |
| /blog/first-n8n-agent-workflow                |                    293.2 |
| /blog/rag-policy-documents                    |                    293.2 |
| /blog/web-tech-2026                           |                    293.1 |
| /blog/react-three-fiber-performance           |                    293.1 |
| /blog/three-years-developer-lessons           |                    293.0 |
| /blog/responsible-ai-finance-insurance        |                    293.1 |
| /blog/yaml-defined-ai-workflows-agentflow     |                    291.5 |
| /blog/semantic-code-search-faiss              |                    291.3 |
| /blog/modular-ecommerce-dotnet-architecture   |                    291.3 |
| /blog/sql-server-query-tuning-checklist       |                    291.4 |
| /blog/clean-architecture-dotnet-fleet-manager |                    291.3 |
| /404                                          |                    183.7 |

## Release and rollback

From a checkout containing the QA commit, confirm that the production branch is `main` and that the remote tip can fast-forward to the local commit.

```sh
git fetch origin main
git merge-base --is-ancestor origin/main HEAD
git push origin refs/tags/backup-before-redesign
git push origin HEAD:refs/heads/main
```

Continue after the ancestor check only when it exits successfully. The backup tag points to the pre-redesign commit. If deployment breaks, open **Deployments** in the same Vercel project. Use **Instant Rollback** on the last healthy production deployment, or **Promote to Production** if the dashboard presents that action for the intended deployment. Verify the production alias, then prepare a Git revert as a forward commit if needed.

Once the deployment is green, hard-refresh the existing URL, test on a real phone, run Lighthouse against production, submit the live sitemap in Google Search Console, and inspect home and article sharing previews.
