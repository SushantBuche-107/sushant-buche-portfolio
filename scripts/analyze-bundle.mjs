import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { articles, projects, staticPages } from "./site-data.mjs";

const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
const byKey = (suffix) => Object.keys(manifest).find((key) => key.endsWith(suffix));
function files(keys) {
  const seen = new Set();
  function add(key) {
    const chunk = manifest[key];
    if (!chunk || seen.has(chunk.file)) return;
    if (chunk.file.endsWith(".js")) seen.add(chunk.file);
    for (const dependency of chunk.imports ?? []) add(dependency);
  }
  for (const key of keys) add(key);
  return [...seen];
}
function gzip(paths) {
  return (
    paths.reduce((size, path) => size + gzipSync(readFileSync(`dist/${path}`)).length, 0) / 1024
  ).toFixed(1);
}
const routes = {
  "/": "HomePage",
  "/about": "AboutPage",
  "/skills": "SkillsPage",
  "/projects": "ProjectsPage",
  "/experience": "ExperiencePage",
  "/resume": "ResumePage",
  "/blog": "BlogPage",
  "/contact": "ContactPage",
  "/404": "NotFoundPage",
};
const entries = [
  ...staticPages.map(([path]) => [path, routes[path]]),
  ...projects.map(({ slug }) => [`/projects/${slug}`, "ProjectDetailPage"]),
  ...articles.map(({ slug }) => [
    `/blog/${slug}`,
    "ArticlePage",
    byKey(`/${slug}.mdx`) ?? byKey(`/${slug}.md?raw`),
  ]),
  ["/404", routes["/404"]],
];
console.log("| Route | First-load JS (gzip KiB) |\n| --- | ---: |");
for (const [path, component, content] of entries)
  console.log(`| ${path} | ${gzip(files(["index.html", byKey(`/${component}.tsx`), content]))} |`);
const entry = new Set(files(["index.html"]));
const hero = files([byKey("/HeroScene.tsx")]).filter((file) => !entry.has(file));
const skills = files([byKey("/SkillsOrbitScene.tsx")]).filter((file) => !entry.has(file));
if (!hero.length || !skills.length) throw new Error("Expected separately loaded 3D scenes");
console.log(`\nOptional 3D, gzip KiB above entry: hero ${gzip(hero)}, skills ${gzip(skills)}.`);
