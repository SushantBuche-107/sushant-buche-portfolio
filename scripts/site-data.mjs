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
export const staticPages = [
  ["/", site.title, site.defaultDescription],
  ["/about", "About", personal.bio],
  [
    "/skills",
    "Skills",
    "My toolkit for full-stack web development, data, cloud, and AI automation.",
  ],
  [
    "/projects",
    "Projects",
    "Read my software development case studies and proposed domain experiments.",
  ],
  [
    "/experience",
    "Experience",
    "My experience building full-stack .NET software in healthcare and insurance.",
  ],
  ["/resume", "Resume", "View Sushant Buche’s experience, projects, education, and skills."],
  [
    "/blog",
    "Field Notes",
    "Interactive tutorials on web development, AI automation, and business workflows.",
  ],
  [
    "/contact",
    "Contact",
    "Contact Sushant Buche about full-stack roles and technical collaborations.",
  ],
];
export const absolute = (path) => (origin ? new URL(path, origin).href : path);
export const escapeXml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
