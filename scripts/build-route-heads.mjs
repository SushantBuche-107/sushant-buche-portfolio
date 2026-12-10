import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { escapeXml, metadataContext, indexedRoutes } from "./site-data.mjs";
import { buildMetadata, routeImage } from "../src/lib/seo-copy.ts";

const dist = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", dist), "utf8");
const routes = [...indexedRoutes, { path: "/404" }];
const seenTitles = new Set();
const seenDescriptions = new Set();
await mkdir(new URL("og/", dist), { recursive: true });

function lines(text) {
  const result = [];
  for (const word of text.split(" ")) {
    const last = result.length - 1;
    if (last < 0 || result[last].length + word.length > 24) result.push(word);
    else result[last] += ` ${word}`;
  }
  return result;
}

for (const { path, article } of routes) {
  const meta = buildMetadata(path, metadataContext, article);
  if (meta.path !== path) throw new Error(`Missing metadata copy: ${path}`);
  for (const [field, value, low, high, seen] of [
    ["title", meta.title, 50, 60, seenTitles],
    ["description", meta.description, 140, 160, seenDescriptions],
  ]) {
    const len = [...value].length;
    if (len < low || len > high || seen.has(value.toLowerCase()))
      throw new Error(
        `${path}: ${field} is duplicate or outside the length range (${len}; expected ${low}–${high})`,
      );
    seen.add(value.toLowerCase());
  }
  const graphic = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#faf7f0"/>
    <rect x="54" y="54" width="1092" height="522" rx="16" fill="#fffdf8" stroke="#dacfb9" stroke-width="3"/>
    <path d="M92 155H1108M92 490H1108" stroke="#dacfb9" stroke-width="2"/>
    <text x="96" y="126" fill="#18624d" font-family="sans-serif" font-size="28" font-weight="bold">${path.startsWith("/blog") ? "FIELD NOTES" : path.startsWith("/projects") ? "CASE STUDIES" : "DEVELOPER PORTFOLIO"}</text>
    <text x="96" y="254" fill="#23241e" font-family="sans-serif" font-size="60" font-weight="bold">${lines(
      meta.topic,
    )
      .map((line, i) => `<tspan x="96" dy="${i ? 78 : 0}">${escapeXml(line)}</tspan>`)
      .join("")}</text>
    <text x="96" y="540" fill="#a73e25" font-family="sans-serif" font-size="31" font-weight="bold">${escapeXml(metadataContext.brand)}</text>
  </svg>`;
  const filename = new URL(`.${routeImage(path)}`, dist);
  await sharp(Buffer.from(graphic)).png().toFile(filename.pathname);
  const image = await sharp(filename.pathname).metadata();
  if (image.width !== 1200 || image.height !== 630)
    throw new Error(`${path}: invalid social image`);

  const tags = [
    `<title data-page-meta>${escapeXml(meta.title)}</title>`,
    `<link data-page-meta rel="canonical" href="${escapeXml(meta.canonical)}" />`,
    ...meta.entries.map(
      ([kind, key, value]) =>
        `<meta data-page-meta ${kind}="${key}" content="${escapeXml(value)}" />`,
    ),
    ...(meta.structured["@graph"].length
      ? [
          `<script data-page-meta type="application/ld+json">${JSON.stringify(meta.structured).replaceAll("<", "\\u003c")}</script>`,
        ]
      : []),
  ].join("\n    ");
  const output = template
    .replace(/<html lang="[^"]*"/, `<html lang="${meta.lang}"`)
    .replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/>/, "")
    .replace(/<title>.*?<\/title>/, () => tags)
    .replace(
      /<noscript>[\s\S]*?<\/noscript>/,
      () =>
        `<noscript><main><h1>${escapeXml(meta.topic)}</h1><p>${escapeXml(meta.description)}</p><p><a href="/projects">Projects</a> · <a href="/blog">Blog</a> · <a href="/contact">Contact</a></p></main></noscript>`,
    );
  const file = new URL(
    path === "/404" ? "404.html" : path === "/" ? "index.html" : `.${path}/index.html`,
    dist,
  );
  await mkdir(new URL("./", file), { recursive: true });
  await writeFile(file, output);
}
console.log(`Validated metadata and generated social images for ${routes.length} pages.`);
