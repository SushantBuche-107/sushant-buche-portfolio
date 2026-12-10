type Copy = readonly [title: string, description: string];

export const routeCopy: Readonly<Record<string, Copy>> = {
  "/": [
    "Full-Stack .NET Developer Portfolio",
    "Explore Sushant Buche’s full-stack .NET work across healthcare and insurance, with case studies on APIs, production workflows, and practical AI automation.",
  ],
  "/projects": [
    "Full-Stack Software Case Study Library",
    "Read Sushant Buche’s case studies on .NET APIs, e-commerce, document processing, and AI automation. See the constraints and trade-offs behind each design.",
  ],
  "/blog": [
    "Software Engineering Tutorials & Notes",
    "Read Sushant Buche’s engineering notes on .NET, SQL Server, AI workflows, and web performance, with code examples, interactive demos, and practical checklists.",
  ],
  "/about": [
    "About a Full-Stack .NET Developer in India",
    "Meet Sushant Buche, a Nagpur-based full-stack .NET developer. Read about his work in healthcare and insurance, and how he approaches reliability and handoffs.",
  ],
  "/contact": [
    "Contact for .NET Roles & Collaboration",
    "Contact Sushant Buche about full-stack .NET roles, backend API work, or technical collaborations. Find his email, contact form, and professional profiles here.",
  ],
  "/skills": [
    "Full-Stack .NET Skills & Technologies",
    "Explore the tools Sushant Buche uses for backend APIs, Angular and React interfaces, SQL Server, cloud delivery, and AI automation across full-stack projects.",
  ],
  "/experience": [
    "Full-Stack .NET Developer Experience",
    "Trace Sushant Buche’s full-stack .NET experience since July 2023, including API and database work across healthcare, insurance, and production workflows.",
  ],
  "/resume": [
    "Full-Stack .NET Developer Resume & CV",
    "Read or print Sushant Buche’s resume for full-stack .NET roles. Review his professional experience, technical skills, selected projects, and education.",
  ],
  "/404": [
    "Page Not Found · Developer Portfolio",
    "The requested portfolio page could not be found. Return to the homepage, browse software case studies, or open the field notes to continue exploring.",
  ],
  "/projects/agentflow": [
    "AgentFlow YAML Workflow Orchestrator",
    "See how AgentFlow uses FastAPI and YAML definitions to run pluggable Python agents, retry failed steps, share execution context, and publish results to Kafka.",
  ],
  "/projects/ai-knowledge-base-code-assistant": [
    "AI Knowledge Base for Semantic Code Search",
    "See how a full-stack code assistant turns uploaded files into a searchable knowledge base and passes relevant excerpts to a language model for grounded answers.",
  ],
  "/projects/modular-ecommerce-platform": [
    "Modular .NET E-Commerce Architecture",
    "Explore an Angular and .NET e-commerce monorepo with a YARP gateway, Redis-backed carts, and RabbitMQ order events. See how the services divide their work.",
  ],
  "/projects/portfolio-platform": [
    "Accessible 3D Developer Portfolio Build",
    "See how this portfolio combines static metadata, interactive tutorials, and a lazy-loaded 3D mascot, with accessible navigation and low-device fallbacks.",
  ],
  "/projects/fleet-manager": [
    "Fleet Manager .NET Backend Case Study",
    "Explore a .NET backend for registering and auditing infrastructure nodes, with Clean Architecture boundaries, EF Core, PostgreSQL, and an audit interceptor.",
  ],
  "/projects/ecommerce-application": [
    "Angular and .NET E-Commerce Case Study",
    "Review a learning project that pairs Angular Material with ASP.NET Core APIs for registration, JWT and OTP login, password reset, and product management.",
  ],
  "/projects/dynamic-question-generator": [
    "Dynamic Assessment API in ASP.NET Core",
    "Read how a .NET assessment API models configurable questions, response types, required fields, and scorable assessments for use in a dynamic questionnaire.",
  ],
  "/projects/blockchain-logistics-privacy": [
    "Logistics Privacy Prototype Case Study",
    "Read about an academic Flask and MySQL prototype that explores RSA encryption, message hashing, and email notifications in a logistics tracking workflow.",
  ],
  "/projects/face-mask-detection": [
    "Python Face Mask Detection Case Study",
    "Review a Python computer-vision prototype that detects faces, classifies mask use with a trained Keras model, and sends an email when a rule is triggered.",
  ],
  "/projects/crop-advisory-lab": [
    "Crop Advisory and Leaf Triage Concept",
    "Explore a crop advisory concept that checks leaf photos for quality, communicates uncertain results, and routes unclear cases to an agronomist for review.",
  ],
  "/projects/mandi-market-watch": [
    "Mandi Market Price Watch Design Concept",
    "Explore a market price tracker concept that normalizes reporting units, flags old observations, and separates comparable crop prices from inconsistent data.",
  ],
  "/projects/irrigation-window": [
    "Weather-Aware Irrigation Design Concept",
    "Review an irrigation planning concept that combines soil readings, crop stage, and forecast windows, then explains its suggestion so growers can override it.",
  ],
  "/projects/finance-flow-ledger": [
    "Ledger and Expense Dashboard Concept",
    "Explore a finance dashboard concept with balanced ledger entries, idempotent retries, and an exception queue for expenses that need careful reconciliation.",
  ],
  "/projects/payment-anomaly-inbox": [
    "Payment Anomaly Review Inbox Concept",
    "Review a payment review concept with explainable anomaly rules, analyst routing, and a queue designed to track false positives and support investigation.",
  ],
  "/projects/claims-review-station": [
    "Insurance Claims Review Design Concept",
    "Explore a claims intake concept that preserves OCR evidence, validates submissions, and presents a structured review packet for a human to make the decision.",
  ],
  "/projects/policy-document-assistant": [
    "Policy Document AI Assistant Concept",
    "Explore a policy document assistant concept that retrieves relevant sections, cites the source evidence, and checks authorization before returning an answer.",
  ],
  "/blog/ai-indian-agriculture": [
    "AI in Indian Agriculture: Advisory Flow",
    "Follow a crop advisory from a satellite observation to a message a grower can use. See where local validation and agricultural expertise fit into the design.",
  ],
  "/blog/ai-insurance-claims-flow": [
    "AI Claims Intake and Human Review Guide",
    "Map an insurance claims intake flow from document submission to OCR, validation, and a review packet. See where human judgment stays part of the process.",
  ],
  "/blog/crop-disease-vision": [
    "Crop Disease Detection With Vision Models",
    "Build a crop photo triage workflow with a vision model. Compare image checks, uncertainty handling, and review routes for predictions that need more evidence.",
  ],
  "/blog/finance-flow-ledgers": [
    "Finance Ledgers and Idempotent Payments",
    "Follow a payment through request retries, balanced journal entries, and bank reconciliation. See how an idempotency key prevents duplicate work on a retry.",
  ],
  "/blog/first-n8n-agent-workflow": [
    "Build an n8n AI Agent for Inbox Triage",
    "Build an inbox triage workflow in n8n that classifies messages, handles retries, and sends uncertain results to a human reviewer before taking an action.",
  ],
  "/blog/rag-policy-documents": [
    "RAG Tutorial for Policy Document Search",
    "Build a retrieval-augmented search flow over fictional policy documents. Learn how to chunk a policy, cite relevant passages, and handle missing evidence.",
  ],
  "/blog/react-three-fiber-performance": [
    "React Three Fiber Performance Tutorial",
    "Start with a fast poster, then add a React Three Fiber scene with device-aware loading, reduced-motion fallbacks, capped rendering, and a visible first frame.",
  ],
  "/blog/responsible-ai-finance-insurance": [
    "Responsible AI in Finance and Insurance",
    "Design a review process for AI-assisted decisions in finance and insurance. Trace the evidence, explain the recommendation, and give people a way to contest it.",
  ],
  "/blog/three-years-developer-lessons": [
    "Developer Lessons From Real Project Work",
    "Read practical lessons from Sushant Buche on owning an API change, reviewing a slow SQL query, and documenting a handoff so the next developer can pick it up.",
  ],
  "/blog/web-tech-2026": [
    "Modern Web Features to Try in 2026",
    "Try four modern browser features on a small interface. Compare how each works and choose a sensible fallback for users whose browsers lack the same support.",
  ],
  "/blog/yaml-defined-ai-workflows-agentflow": [
    "YAML-Defined Workflows with AgentFlow",
    "Explore what changes when an AI workflow is defined in YAML, from reviewing steps to replaying failures and identifying gaps that matter before production.",
  ],
  "/blog/semantic-code-search-faiss": [
    "Semantic Code Search With Python & FAISS",
    "Learn how uploaded code and notes become a searchable context for an AI assistant, and where token limits, retrieval quality, and privacy shape the result.",
  ],
  "/blog/modular-ecommerce-dotnet-architecture": [
    ".NET E-Commerce Architecture Guide",
    "Tour an e-commerce monorepo built with .NET, EF Core, Dapper, Redis, and RabbitMQ. See where service boundaries and events make the design easier to change.",
  ],
  "/blog/sql-server-query-tuning-checklist": [
    "SQL Server Query Tuning Field Checklist",
    "Use a repeatable checklist to investigate a slow SQL Server query, read execution evidence, pick one change to test, and compare the result with a baseline.",
  ],
  "/blog/clean-architecture-dotnet-fleet-manager": [
    "Clean Architecture for .NET Fleet Manager",
    "Review a small .NET project with explicit dependency directions, domain rules, and an audit interceptor. See what this structure helps to isolate and test.",
  ],
};

export const homeDescription = (years?: number): string =>
  years
    ? `Explore Sushant Buche’s full-stack .NET portfolio, with ${years}+ years of experience building healthcare and insurance applications, APIs, and integrations.`
    : routeCopy["/"][1];

type JsonLd = Record<string, unknown>;
type RouteArticle = {
  title: string;
  publicationDate: string;
  modifiedDate?: string;
  category?: string;
  tags: string[];
};
export interface MetadataContext {
  origin: string;
  brand: string;
  locale: string;
  person: {
    name: string;
    jobTitle: string;
    image?: string;
    socials: string[];
    locality: string;
    region: string;
    skills: string[];
  };
  experienceYears?: number;
}
export const standardRoutes = [
  "/",
  "/projects",
  "/blog",
  "/about",
  "/contact",
  "/skills",
  "/experience",
  "/resume",
];
export const routeImage = (path: string): string =>
  `/og/${path === "/" ? "home" : path.slice(1).replaceAll("/", "--")}.png`;

export function buildMetadata(
  requestedPath: string,
  context: MetadataContext,
  article?: RouteArticle,
) {
  const normalized = requestedPath.replace(/\/+$/, "") || "/";
  const path = Object.hasOwn(routeCopy, normalized) ? normalized : "/404";
  const [topic, summary] = routeCopy[path];
  const description = path === "/" ? homeDescription(context.experienceYears) : summary;
  const title = `${topic} | ${context.brand}`;
  const canonical = new URL(path, context.origin).href;
  const image = new URL(routeImage(path), context.origin).href;
  const personId = new URL("/#person", context.origin).href;
  const alt = `${topic} — ${context.brand}`;
  const lang = context.locale.replace("_", "-");
  const type = article ? "article" : "website";
  const noindex = path === "/404";
  const entries: [kind: "name" | "property", key: string, content: string][] = [
    ["name", "description", description],
    ["name", "robots", noindex ? "noindex, nofollow" : "index, follow"],
    ["property", "og:title", title],
    ["property", "og:description", description],
    ["property", "og:type", type],
    ["property", "og:url", canonical],
    ["property", "og:image", image],
    ["property", "og:image:width", "1200"],
    ["property", "og:image:height", "630"],
    ["property", "og:image:alt", alt],
    ["property", "og:site_name", context.brand],
    ["property", "og:locale", lang.replace("-", "_")],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", title],
    ["name", "twitter:description", description],
    ["name", "twitter:image", image],
    ["name", "twitter:image:alt", alt],
  ];
  const graph: JsonLd[] = [];
  const person = {
    "@type": "Person",
    "@id": personId,
    name: context.person.name,
    url: new URL("/about", context.origin).href,
    jobTitle: context.person.jobTitle,
    ...(context.person.image && { image: new URL(context.person.image, context.origin).href }),
    sameAs: context.person.socials.filter((url) => /^https:\/\//.test(url)),
    knowsAbout: context.person.skills,
    address: {
      "@type": "PostalAddress",
      addressLocality: context.person.locality,
      addressRegion: context.person.region,
    },
  };
  if (path === "/" || path === "/about") graph.push(person);
  if (path === "/")
    graph.push({
      "@type": "WebSite",
      "@id": new URL("/#website", context.origin).href,
      url: canonical,
      name: context.brand,
      description,
      inLanguage: lang,
      publisher: { "@id": personId },
    });
  if (!noindex && path !== "/") {
    const parent = path.startsWith("/blog/")
      ? "/blog"
      : path.startsWith("/projects/")
        ? "/projects"
        : undefined;
    const trail = ["/", ...(parent ? [parent] : []), path];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item === "/" ? "Home" : routeCopy[item][0],
        item: new URL(item, context.origin).href,
      })),
    });
  }
  if (article) {
    const dateModified = article.modifiedDate || article.publicationDate;
    const author = {
      "@type": "Person",
      "@id": personId,
      name: context.person.name,
      url: new URL("/about", context.origin).href,
    };
    entries.push(
      ["property", "article:published_time", article.publicationDate],
      ["property", "article:modified_time", dateModified],
      ["property", "article:author", author.url],
      ["property", "article:section", article.category ?? "Engineering"],
      ...article.tags.map((tag): [kind: "property", key: string, content: string] => [
        "property",
        "article:tag",
        tag,
      ]),
    );
    graph.push({
      "@type": "BlogPosting",
      headline: article.title,
      description,
      datePublished: article.publicationDate,
      dateModified,
      author,
      image,
      mainEntityOfPage: canonical,
      inLanguage: lang,
      articleSection: article.category ?? "Engineering",
    });
  }
  return {
    path,
    title,
    topic,
    description,
    canonical,
    image,
    lang,
    noindex,
    entries,
    structured: { "@context": "https://schema.org", "@graph": graph },
  };
}
