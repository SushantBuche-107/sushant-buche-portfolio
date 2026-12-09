import type { Project } from "@/types/portfolio";

interface Concept {
  slug: string;
  title: string;
  domain: string;
  problem: string;
  approach: string;
  technologies: string[];
  validation: string;
}

const concepts: Concept[] = [
  {
    slug: "crop-advisory-lab",
    title: "Crop Advisory Lab",
    domain: "AgriTech",
    problem:
      "A grower needs useful next steps when a leaf photo could indicate several different issues.",
    approach:
      "Start with a narrow crop and symptom set, preserve image-quality flags, and route ambiguous predictions to an agronomist. Return a plain-language summary and request a second view when needed.",
    technologies: ["Python", "Vision model", "ASP.NET Core"],
    validation:
      "Evaluate image-quality rejection and expert escalation on a location- and season-separated test set.",
  },
  {
    slug: "mandi-market-watch",
    title: "Mandi Market Watch",
    domain: "AgriTech",
    problem:
      "Comparing prices is difficult when market feeds use different units, naming conventions, and reporting schedules.",
    approach:
      "Store observations with market, grade, unit, and source timestamp. Normalize only comparable records and show stale observations separately.",
    technologies: [".NET", "SQL Server", "Angular"],
    validation:
      "Verify unit conversions, freshness indicators, and duplicate ingestion with replayable fixtures.",
  },
  {
    slug: "irrigation-window",
    title: "Irrigation Window Planner",
    domain: "AgriTech",
    problem:
      "A planned irrigation slot can become wasteful if rain arrives or the forecast becomes stale.",
    approach:
      "Combine soil readings, farmer-entered crop stage, and forecast windows. Show the contributing signals and let a person accept or override the suggestion.",
    technologies: ["ASP.NET Core", "Weather API", "Angular"],
    validation: "Replay weather changes and missing sensor data before a field trial.",
  },
  {
    slug: "finance-flow-ledger",
    title: "Ledger and Expense Dashboard",
    domain: "FinTech",
    problem:
      "Retries and stale bank feeds can make expenses and payments appear twice or disappear between screens.",
    approach:
      "Record balanced entries with idempotency keys, reconcile imports on a schedule, and expose unresolved exceptions separately from confirmed balances.",
    technologies: ["C#", "SQL Server", "Angular"],
    validation:
      "Replay callbacks and bank rows and assert balances, duplicate prevention, and an auditable exception queue.",
  },
  {
    slug: "payment-anomaly-inbox",
    title: "Payment Anomaly Inbox",
    domain: "FinTech",
    problem:
      "Analysts need a way to review suspicious activity without making every unusual payment a block.",
    approach:
      "Start with explainable routing rules, retain the trigger and review outcome, and use delayed labels to evaluate rule changes.",
    technologies: ["ASP.NET Core", "SQL Server", "Python"],
    validation:
      "Review precision, queue size, and false positives across comparable transaction groups before enabling notifications.",
  },
  {
    slug: "claims-review-station",
    title: "Claims Review Station",
    domain: "InsurTech",
    problem:
      "Claim documents arrive in inconsistent formats, creating repeated manual work before an adjuster can review a case.",
    approach:
      "Queue intake and OCR, preserve field provenance, validate policy data, and send anomaly signals to a human reviewer for approval decisions.",
    technologies: ["C#", "Document OCR", "SQL Server", "OpenAI API"],
    validation:
      "Use synthetic files to test duplicate intake, low-quality OCR, missing evidence, and reviewer overrides.",
  },
  {
    slug: "policy-document-assistant",
    title: "Policy Document Assistant",
    domain: "AI Automation",
    problem:
      "Staff need policy answers that show their source and respect document version and access rights.",
    approach:
      "Use n8n to orchestrate document processing, index versioned sections, and return cited answers after authorization and retrieval checks.",
    technologies: ["n8n", "OpenAI API", "FAISS", "Python"],
    validation:
      "Test conflicting policies, unsupported questions, document permissions, and retry behavior.",
  },
];

export const projectConcepts: Project[] = concepts.map((concept) => ({
  slug: concept.slug,
  title: concept.title,
  summary: concept.problem,
  description: concept.approach,
  role: "Portfolio concept",
  timeline: "[ADD: implementation dates]",
  categories: [concept.domain, "Design Concepts"],
  technologies: concept.technologies,
  featured: false,
  status: "published",
  links: { caseStudy: true },
  problem: concept.problem,
  architecture: concept.approach,
  results: [
    `Proposed validation: ${concept.validation}`,
    "[ADD: measured result and public project links]",
  ],
}));

export const yearNotes = [
  { year: "2023", detail: "Completed my B.E. in Computer Technology and joined smartData Enterprises in July." },
  { year: "2024", detail: "[ADD: confirmed 2024 projects or milestones]" },
  { year: "2025", detail: "[ADD: confirmed 2025 projects or milestones]" },
  {
    year: "2026",
    detail:
      "I build full-stack .NET applications and integrations as an Associate Software Developer Level II. [ADD: confirmed promotion date]",
  },
];
