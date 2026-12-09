import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
  absolute,
  articles,
  escapeXml,
  origin,
  personal,
  projects,
  site,
  staticPages,
} from "./site-data.mjs";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
const routes = [
  ...staticPages.map(([path, title, description]) => ({ path, title, description })),
  ...projects.map((project) => ({
    path: `/projects/${project.slug}`,
    title: project.title,
    description: project.summary,
    image: project.coverImage,
  })),
  ...articles.map((post) => ({
    path: `/blog/${post.slug}`,
    title: post.title,
    description: post.summary,
    image: post.ogImage ?? post.coverImage,
    post,
  })),
];

for (const route of routes) {
  const title = route.path === "/" ? route.title : `${route.title} | ${site.shortTitle}`;
  const image = absolute(route.image || site.defaultOgImage);
  const type = route.post ? "article" : route.path === "/" ? "profile" : "website";
  const meta = (kind, key, value) => `<meta ${kind}="${key}" content="${escapeXml(value)}" />`;
  const author = {
    "@type": "Person",
    name: personal.name,
    ...(origin ? { url: absolute("/") } : {}),
  };
  const structured = route.post
    ? {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: route.title,
        description: route.description,
        datePublished: route.post.publicationDate,
        image,
        author,
        ...(origin ? { mainEntityOfPage: absolute(route.path) } : {}),
      }
    : route.path === "/"
      ? {
          "@context": "https://schema.org",
          ...author,
          jobTitle: personal.title,
          image: absolute(personal.profileImage),
          sameAs: Object.values(personal.socials).filter((link) => /^https?:\/\//.test(link)),
        }
      : null;
  const tags = [
    `<title>${escapeXml(title)}</title>`,
    meta("name", "description", route.description),
    meta("property", "og:title", title),
    meta("property", "og:description", route.description),
    meta("property", "og:image", image),
    meta("property", "og:type", type),
    meta("name", "twitter:card", "summary_large_image"),
    meta("name", "twitter:title", title),
    meta("name", "twitter:description", route.description),
    meta("name", "twitter:image", image),
    ...(origin
      ? [
          `<link rel="canonical" href="${escapeXml(absolute(route.path))}" />`,
          meta("property", "og:url", absolute(route.path)),
        ]
      : []),
    ...(route.post ? [meta("property", "article:published_time", route.post.publicationDate)] : []),
    ...(structured
      ? [
          `<script type="application/ld+json" data-seo-structured="true">${JSON.stringify(structured).replaceAll("<", "\\u003c")}</script>`,
        ]
      : []),
  ].join("\n    ");
  const output = template
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, "")
    .replace(/<title>.*?<\/title>/, () => tags)
    .replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      () =>
        `<noscript><main><h1>${escapeXml(route.title)}</h1><p>${escapeXml(route.description)}</p><p><a href="/projects">Projects</a> · <a href="/blog">Blog</a> · <a href="/contact">Contact</a></p></main></noscript>`,
    );
  const folder = new URL(route.path === "/" ? "./" : `.${route.path}/`, dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL("index.html", folder), output);
}
const fallback = template.replace(
  "</head>",
  '<meta name="robots" content="noindex, nofollow" /></head>',
);
await writeFile(new URL("404.html", dist), fallback);
console.log(`Generated crawler-ready page metadata for ${routes.length} routes.`);
