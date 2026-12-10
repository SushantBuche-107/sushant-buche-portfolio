# Portfolio scenario and metadata QA

Baseline: editorial hero branch before the journey and metadata changes. Planned sequence: walk persona paths in the built SPA, inspect crawler-facing HTML, fix the observed gaps, then rerun lint, type checking, the build, and relevant browser tests. Verification used a local production build. The homepage canonical targets the confirmed public domain.

| Persona and goal     | Steps and expected outcome                                                                 | Observed baseline                                                                                                                     | Result and severity              |
| -------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| Recruiter on a phone | Read the first screen, open resume/projects, find contact                                  | Identity clear, tenure and direct contact were absent from the hero. Web resume existed                                               | FAIL · medium                    |
| Hiring manager       | Open AgentFlow and Portfolio Platform, then Experience and a tutorial                      | Routes loaded. Experience showed July 2023 and the current Level II role                                                              | PASS                             |
| Developer            | Open the finance article, follow contents, copy code, search and open RSS                  | Contents, search and RSS worked; no code-copy button                                                                                  | FAIL · medium                    |
| Industry client      | Filter by AgriTech, FinTech and InsurTech and seek contact                                 | Concept routes and contact available; published booking URL missing                                                                   | WARN · low                       |
| Slow network         | Observe the hero with a slow connection and CPU throttle                                   | Prior Lighthouse run used simulated throttling and identified the heading as LCP with low CLS; controlled fallback scenario added     | PASS for recorded Lighthouse run |
| Low-end or no-WebGL  | Open Home with a constrained device or disabled WebGL                                      | Existing Chromium scenarios verified fallback and absence of 3D requests                                                              | PASS                             |
| Reduced motion       | Open Home and Skills with reduced motion                                                   | Home showed the poster and no canvas; extended coverage for Skills                                                                    | PASS for Home                    |
| Keyboard only        | Tab to skip link and move through navigation and preferences                               | Skip link and focus management passed. Full keyboard walkthrough needs a manual assistive check                                       | WARN · low                       |
| Screen reader        | Check headings, landmarks, images and errors                                               | Route crawl checked one H1 and image alt attributes; invalid email has an alert. Actual spoken output untested                        | WARN · low                       |
| Returning visitor    | Switch theme/sound and reload, then follow routes                                          | Preferences persist in Chromium. Theme is resolved before app startup                                                                 | PASS                             |
| Shared link          | Inspect raw home, project and article HTML before JavaScript                               | Missing OG/X alt, locale and robots; image size varied by input; platform rendering untested                                          | FAIL · high                      |
| Mistake-prone        | Enter a wrong route, submit empty and malformed fields, retry while failing                | 404 screen had noindex after hydration; invalid fields passed. Concurrent submit lacked an explicit guard                             | FAIL · medium                    |
| Edge cases           | Filter directly, use unusual input, test 320/2560px, print resume, restore browser history | Home fit at both extremes. SPA scroll helper reset on history navigation; some inputs and print needed follow-up                      | FAIL · low                       |
| Cross-browser        | Repeat representative flow on Chromium, Firefox, Edge and Safari                           | Chromium baseline available. The final Firefox focused checks passed. The local WebKit runtime was missing GTK and Graphene libraries | WARN · medium                    |

## Crawler audit

| Routes                        | Item                                          | Baseline                                                                     | Fix                                                                                                  |
| ----------------------------- | --------------------------------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| All 39 indexable pages        | Titles and descriptions                       | WEAK · 35 titles and 32 descriptions outside requested lengths               | Authored unique route-specific copy; enforce 50–60 and 140–160 characters                            |
| All pages                     | Canonical                                     | WEAK · long Vercel alias                                                     | Use the established short production domain, allow explicit production override                      |
| All pages                     | Language, viewport, color scheme, theme color | WEAK · language varied on hydration and system-specific theme entries absent | en-IN, static light/dark theme values, preserve stored-theme value                                   |
| Public and 404                | Robots                                        | MISSING for public HTML                                                      | Set index/follow for public pages and noindex for 404/fallback                                       |
| Home, projects, blog, details | OG and X fields                               | MISSING alt/locale/site fields in raw HTML; inconsistent images              | Generate page-specific 1200×630 PNGs and share metadata between server output and browser            |
| Articles                      | Article timing, author, section, tags         | MISSING most article tags from static heads                                  | Emit all requested values; dateModified defaults to publication date when no revision is recorded    |
| Home and inner routes         | Person, WebSite, BlogPosting, BreadcrumbList  | WEAK · browser/static output differed                                        | Emit a shared Schema.org graph, with only city and region in Person address                          |
| Route indexes and feed        | Sitemap lastmod, robots, RSS                  | WEAK · some dates absent; long domain                                        | Use recorded content date or article publication/revision date and canonical URLs                    |
| Global                        | Favicons and manifest                         | MISSING ICO; outdated manifest theme                                         | Add ICO and use portfolio paper color                                                                |
| Build                         | Metadata validity                             | MISSING automated enforcement                                                | Validate emitted HTML, uniqueness, lengths, canonical host, schema types and actual image dimensions |

## Manual verification

- Real phone and iOS Safari, Firefox, Edge, Safari on macOS, 200% zoom, printed PDF and VoiceOver or NVDA announcements.
- Send a real message using your email application. To test endpoint delivery, use the approved sender configuration in the existing deployment. The QA run used synthetic data and mocked network failures.
- Inspect home, a project, and an article in [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/), [OpenGraph.xyz](https://www.opengraph.xyz/), WhatsApp and X. Recheck with a fresh URL if a platform caches an older card. In X, preview a draft link without publishing.
- Use [Google Rich Results Test](https://search.google.com/test/rich-results), [Schema.org Validator](https://validator.schema.org/), and [Lighthouse SEO](https://developer.chrome.com/docs/lighthouse/seo/) on production after deployment.

## Copy options outside metadata

| Page     | Optional visible line                                           |
| -------- | --------------------------------------------------------------- |
| Home     | Footer: “Built one small commit at a time.”                     |
| Projects | Empty state: “Nothing on this shelf yet. Try another filter.”   |
| Blog     | Empty state: “No notes on that just yet.”                       |
| About    | Footer: “Thanks for reading this far.”                          |
| Contact  | Form confirmation: “Your email app has the draft. Over to you.” |

## Needs from Sushant

- [ADD: public resume PDF approved for publication]
- [ADD: public Naukri profile URL]
- [ADD: public booking URL]
- [ADD: documented article revision dates where publication and modification differ]
- [ADD: verified project outcomes and career milestone dates where applicable]

## Retest evidence and ranked issues

The Chromium suite re-exercises the recruiter, hiring manager, developer, client, slow-device, and edge workflows at representative widths. The route crawl checks the full published inventory and its generated head metadata. The endpoint test uses a mocked request rejection to verify in-flight deduplication, focus on the network error, and preservation of the message. The slow-network test uses 150 ms latency, about 1.6 Mbit/s downstream, a 4× CPU slowdown, and interrupts the 3D chunk. The heading and fallback remain usable. Hidden-tab behavior and native browser restoration still merit a manual check.

1. High: crawler fields differed between direct entry and SPA navigation. Both now consume the same typed metadata.
2. High: the longer deployment alias was canonical. The default now uses the established short domain.
3. High: shared previews lacked required metadata and consistent image dimensions. Each route now has its own generated 1200×630 graphic and alt text.
4. Medium: title and description lengths varied substantially. Authored copy, strict checks, and build validation cover every generated route.
5. Medium: missing roles, tenure, or contact paths cost the recruiter time. The hero now shows computed tenure and direct links to the web resume and contact.
6. Medium: developers had to select code manually. Both article types now have copy, keyboard focus, and feedback.
7. Medium: parallel contact submissions could enter the handler before the UI disabled the button. A synchronous in-flight guard prevents duplicates.
8. Medium: article attribution and semantic data were incomplete. Static and SPA output now use the same article, breadcrumb, and author data.
9. Low: the scroll helper overrode browser history restoration. It now leaves reload and POP behavior to the browser.
10. Low: system theme metadata and favicon coverage were incomplete. Static theme entries and an ICO icon are included.

### Remaining checks

No messages, social posts, or subscriptions were sent during QA. The contact form uses the visitor’s chosen email application unless an endpoint is explicitly enabled. Native assistive technology, social-app parsing and caching, 200% browser zoom, and real-phone behavior remain manual. The local Vite preview can return HTTP 200 for an unknown path before React takes over. The build emits a separate noindex 404 page for the production host.
