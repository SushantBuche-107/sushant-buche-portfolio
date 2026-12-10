import { standardRoutes } from "../src/lib/seo-copy.ts";
import { completedExperienceYears } from "../src/lib/career-duration.ts";
import { readFile } from "node:fs/promises";
import { loadEnv } from "vite";
import { projectConcepts } from "../src/data/editorial.ts";

const read = async (file) => JSON.parse(await readFile(new URL(file, import.meta.url), "utf8"));
const data = await read("../src/data/portfolioData.json");
const postIndex = await read("../src/content/post-index.json");
const environment = loadEnv("production", new URL("../", import.meta.url).pathname, "VITE_");
const domain =
  environment.VITE_SITE_URL || data.site.domain || process.env.VERCEL_PROJECT_PRODUCTION_URL;

function getOrigin(value) {
  if (!value) return "";
  const url = new URL(value.includes("://") ? value : `https://${value}`);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Expected an HTTP(S) site URL");
  return url.origin;
}

export const origin = getOrigin(domain);
export const { site, personal } = data;
export const articles = [...postIndex, ...data.articles]
  .filter((post) => post.published)
  .sort((a, b) => b.publicationDate.localeCompare(a.publicationDate));
export const projects = [...data.projects, ...projectConcepts].filter(
  (project) => project.status === "published",
);
if (!origin) throw new Error("Set the canonical production site origin");
const [locality, region] = personal.location.split(",").map((part) => part.trim());
export const metadataContext = {
  origin,
  brand: site.shortTitle,
  locale: site.locale,
  experienceYears: completedExperienceYears(data.experience.map((item) => item.startDate)),
  person: {
    name: personal.name,
    jobTitle: personal.title,
    image: personal.profileImage,
    locality,
    region,
    socials: Object.values(personal.socials),
    skills: [
      ...new Set(data.skills.flatMap((category) => category.items.map((item) => item.name))),
    ],
  },
};
export const indexedRoutes = [
  ...standardRoutes.map((path) => ({ path })),
  ...projects.map(({ slug }) => ({ path: `/projects/${slug}` })),
  ...articles.map((article) => ({ path: `/blog/${article.slug}`, article })),
];
export const absolute = (path) => (origin ? new URL(path, origin).href : path);
export const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
