import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { indexedRoutes, origin } from "./site-data.mjs";

const dist = new URL("../dist/", import.meta.url);
const decode = (value) =>
  value.replace(
    /&(amp|quot|apos|lt|gt);/g,
    (_, key) => ({ amp: "&", quot: '"', apos: "'", lt: "<", gt: ">" })[key],
  );
const titles = new Set();
const descriptions = new Set();
const paths = [...indexedRoutes, { path: "/404" }];
for (const { path, article } of paths) {
  const filename =
    path === "/404" ? "404.html" : `${path.slice(1)}${path === "/" ? "" : "/"}index.html`;
  const html = await readFile(new URL(filename, dist), "utf8");
  const fail = (message) => {
    throw new Error(`${path}: ${message}`);
  };
  const title = /<title data-page-meta>([^<]+)<\/title>/.exec(html)?.[1];
  const lookup = (key) => {
    const matches = [
      ...html.matchAll(
        /<(?:meta|link) data-page-meta (?:name|property|rel)="([^"]+)" (?:content|href)="([^"]*)"/g,
      ),
    ].filter(([, name]) => name === key);
    if (matches.length !== 1 || !matches[0][2]) fail(`expected exactly one ${key}`);
    return decode(matches[0][2]);
  };
  if (!title) fail("missing title");
  for (const [value, set, low, high] of [
    [decode(title), titles, 50, 60],
    [lookup("description"), descriptions, 140, 160],
  ]) {
    const length = [...value].length;
    if (length < low || length > high || set.has(value.toLowerCase()))
      fail("duplicate or out-of-range title or description");
    set.add(value.toLowerCase());
  }
  if (
    lookup("canonical") !== new URL(path, origin).href ||
    lookup("og:url") !== lookup("canonical")
  )
    fail("incorrect canonical URL");
  for (const tag of [
    "og:title",
    "og:description",
    "og:type",
    "og:locale",
    "og:site_name",
    "og:image:alt",
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image:alt",
  ])
    lookup(tag);
  const image = new URL(lookup("og:image"));
  if (
    image.origin !== origin ||
    !image.pathname.startsWith("/og/") ||
    lookup("twitter:image") !== image.href
  )
    fail("incorrect social image");
  const { width, height } = await sharp(new URL(`.${image.pathname}`, dist).pathname).metadata();
  if (width !== 1200 || height !== 630) fail("incorrect social image dimensions");
  if (lookup("robots") !== (path === "/404" ? "noindex, nofollow" : "index, follow"))
    fail("incorrect robots meta");
  if (path !== "/404") {
    const json = /<script data-page-meta type="application\/ld\+json">([^<]+)<\/script>/.exec(
      html,
    )?.[1];
    const graph = json ? JSON.parse(json)["@graph"] : [];
    const types = new Set(graph.map((item) => item["@type"]));
    if (path === "/" && (!types.has("Person") || !types.has("WebSite")))
      fail("missing home structured data");
    if (path !== "/" && !types.has("BreadcrumbList")) fail("missing breadcrumbs");
    if (article) {
      if (!types.has("BlogPosting")) fail("missing BlogPosting");
      for (const key of [
        "article:published_time",
        "article:modified_time",
        "article:author",
        "article:section",
      ])
        lookup(key);
      if (!html.includes('property="article:tag"')) fail("missing article tags");
    }
  }
}
console.log(`Verified generated metadata and 1200×630 images for ${paths.length} pages.`);
