import { readdir, readFile, writeFile } from "node:fs/promises";
import GithubSlugger from "github-slugger";
import sharp from "sharp";

const assets = new URL("../public/blog/", import.meta.url);
const content = new URL("../src/content/posts/", import.meta.url);
const palettes = {
  AgriTech: ["#163e36", "#d2f1d1", "#9fe1b7", "Field", "Evidence", "Review"],
  FinTech: ["#3f3020", "#fff0cd", "#ffd180", "Intent", "Journal", "Reconcile"],
  InsurTech: ["#572d32", "#ffe5dc", "#ffb3a1", "Intake", "Verify", "Adjuster"],
  "Web Development": ["#292f53", "#eceaff", "#bdbaff", "Baseline", "Enhance", "Measure"],
  "AI Automation": ["#432b4d", "#f8e5fb", "#e1b7ed", "Input", "Process", "Review"],
  Career: ["#293e54", "#e4f2ff", "#a8d3f9", "Observe", "Trace", "Verify"],
  "Responsible AI": ["#4d2c38", "#ffe7ec", "#f4bdce", "Evidence", "Review", "Audit"],
};
const flows = {
  "ai-indian-agriculture": ["Satellite", "Field check", "Advisory"],
  "crop-disease-vision": ["Photo", "Quality gate", "Triage"],
  "finance-flow-ledgers": ["Intent", "Journal", "Reconcile"],
  "ai-insurance-claims-flow": ["Intake", "OCR + verify", "Adjuster"],
  "first-n8n-agent-workflow": ["Inbox", "Classify", "Human review"],
  "rag-policy-documents": ["Question", "Retrieve", "Cite"],
  "web-tech-2026": ["HTML", "Enhance", "Test"],
  "react-three-fiber-performance": ["Poster", "3D scene", "Measure"],
  "three-years-developer-lessons": ["Observe", "Trace", "Verify"],
  "responsible-ai-finance-insurance": ["Evidence", "Review", "Audit"],
};

function xml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function wrapTitle(title) {
  const lines = [""];
  for (const word of title.split(" ")) {
    const last = lines.at(-1);
    if (last && last.length + word.length > 40) lines.push(word);
    else lines[lines.length - 1] = [last, word].filter(Boolean).join(" ");
  }
  return lines;
}

const posts = [];
for (const name of (await readdir(content)).filter((name) => name.endsWith(".mdx")).sort()) {
  const raw = await readFile(new URL(name, content), "utf8");
  const frontmatter = /^---\s*\n([^\n]+)\n---\s*\n/.exec(raw);
  if (!frontmatter) throw new Error(`Missing single-line JSON frontmatter in ${name}`);
  const post = JSON.parse(frontmatter[1]);
  if (name !== `${post.slug}.mdx`) throw new Error(`Slug and filename differ in ${name}`);
  const raster = `/blog/${post.slug}-og.png`;
  const cover = `/blog/${post.slug}-cover.svg`;
  const body = raw.slice(frontmatter[0].length).replaceAll(/```[\s\S]*?```/g, "");
  const count =
    body.replaceAll(/<[^>]+>/g, "").match(/[\p{L}\p{N}]+(?:['’][-\p{L}\p{N}]+)*/gu)?.length ?? 0;
  if (count < 900 || count > 1500)
    throw new Error(`${name} has ${count} words (expected 900–1500).`);
  const slugger = new GithubSlugger();
  const headings = [...body.matchAll(/^(##|###) (.+)$/gm)].map(([, level, text]) => ({
    id: slugger.slug(text),
    text,
    depth: level.length,
  }));
  const [base, ink, accent, ...defaultFlow] = palettes[post.category] ?? palettes.Career;
  const flow = flows[post.slug] ?? defaultFlow;
  const labels = flow.map(xml);
  const diagram = `<g font-family="sans-serif" font-size="28" font-weight="700" text-anchor="middle">
    <path d="M336 465H491 M709 465H864" stroke="${accent}" stroke-width="6" stroke-dasharray="8 9"/>
    ${labels.map((label, i) => `<rect x="${118 + i * 374}" y="405" width="218" height="120" rx="24" fill="${accent}"/><text x="${227 + i * 374}" y="475" fill="${base}">${label}</text>`).join("")}</g>`;
  const alt = flow.join(" → ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
    <title>${xml(alt)}</title>
    <rect width="1200" height="630" fill="${base}"/>
    <circle cx="1115" cy="42" r="250" fill="none" stroke="${accent}" stroke-width="1" opacity=".55"/>
    <circle cx="1115" cy="42" r="305" fill="none" stroke="${accent}" stroke-width="1" opacity=".35"/>
    <text x="85" y="100" fill="${accent}" font-family="monospace" font-weight="700" font-size="29">${xml(post.category)} · FIELD NOTES</text>
    <g fill="${ink}" font-family="sans-serif" font-size="49" font-weight="700">
      ${wrapTitle(post.title)
        .map((line, i) => `<text x="85" y="${187 + 61 * i}">${xml(line)}</text>`)
        .join("")}</g>
    ${diagram}
    <text x="85" y="588" fill="${ink}" font-family="monospace" font-size="25">Sushant Buche</text>
  </svg>\n`;
  await writeFile(new URL(cover.split("/").at(-1), assets), svg);
  await sharp(Buffer.from(svg))
    .png()
    .toFile(new URL(raster.split("/").at(-1), assets).pathname);
  posts.push({
    ...post,
    body: "",
    coverAlt: alt,
    coverImage: cover,
    ogImage: raster,
    readingTimeMinutes: Math.ceil(count / 220),
    headings,
  });
}
await writeFile(
  new URL("../src/content/post-index.json", import.meta.url),
  `${JSON.stringify(posts, null, 2)}\n`,
);
console.log(
  `Indexed ${posts.length} MDX posts and generated cover diagrams and Open Graph images.`,
);
