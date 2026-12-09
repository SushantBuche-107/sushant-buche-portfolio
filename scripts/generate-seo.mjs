import { rm, writeFile } from "node:fs/promises";
import {
  absolute,
  articles,
  escapeXml,
  origin,
  projects,
  site,
  staticPages,
} from "./site-data.mjs";

const publicFile = (name) => new URL(`../public/${name}`, import.meta.url);
const routes = [
  ...staticPages.map(([path]) => [path]),
  ...projects.map(({ slug }) => [`/projects/${slug}`]),
  ...articles.map(({ slug, publicationDate }) => [`/blog/${slug}`, publicationDate]),
];
const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
const rssOrigin = origin || "http://localhost:4173";
const rssUrl = (path) => escapeXml(new URL(path, rssOrigin).href);
const rss = `${xmlHeader}
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel><title>${escapeXml(site.shortTitle)} · Field Notes</title>
<link>${rssUrl("/blog")}</link><description>${escapeXml(site.defaultDescription)}</description>
<language>en-IN</language><atom:link href="${rssUrl("/rss.xml")}" rel="self" type="application/rss+xml"/>
${articles
  .map((post) => {
    const url = rssUrl(`/blog/${post.slug}`);
    return `<item><title>${escapeXml(post.title)}</title><link>${url}</link><guid>${url}</guid><description>${escapeXml(post.summary)}</description><pubDate>${new Date(post.publicationDate).toUTCString()}</pubDate></item>`;
  })
  .join("\n")}
</channel></rss>\n`;
await writeFile(publicFile("rss.xml"), rss);
await writeFile(
  publicFile("robots.txt"),
  `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${absolute("/sitemap.xml")}\n` : ""}`,
);
if (origin) {
  await writeFile(
    publicFile("sitemap.xml"),
    `${xmlHeader}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(([path, date]) => `<url><loc>${escapeXml(absolute(path))}</loc>${date ? `<lastmod>${escapeXml(date)}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`,
  );
} else {
  await rm(publicFile("sitemap.xml"), { force: true });
}
console.log(
  `RSS and robots generated${origin ? `, with a sitemap for ${routes.length} routes` : " (configure the canonical host to publish a sitemap)"}.`,
);
