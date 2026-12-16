import { build, type Draft } from "./build";

// ── Projects (Portfolio page) ─────────────────────────────────────────────
// Real projects, shown as cards on the Portfolio page. Clicking a card opens
// the project's `demo_url` (its GitHub repo). Long write-ups go in caseStudies.ts.
//
// To add a project, copy an entry and change it. Order follows the list.
// The one with `is_featured: true` is shown large at the top.
//
// `category` decides which Portfolio filter button shows the project:
//   "ai-agents" (AI Agents), "automation" (Automation), "rag-mlops" (RAG & MLOps).
// To add a new button, add it to FILTERS in src/shared/sections/portfolio-3/Section1.tsx.

const DRAFTS: Draft[] = [
  {
    slug: "ai-support-agent-social-dms",
    title: "AI Support Agent for Social DMs",
    category: "ai-agents",
    card_image: "/assets/imgs/pages/img-107.webp",
    metric_label: "Customer Support",
    tags: ["RAG", "LangGraph", "Instagram + Facebook", "Python"],
    is_featured: true,
    featured_description:
      "A RAG support agent that answers customer messages on Instagram and Facebook from the business's own knowledge base.",
    featured_tags: ["RAG", "LangGraph", "Python"],
    demo_url: "https://github.com/Shayan03447/Customer-Support-Agent",
    meta_client: "Atrium Solutions",
    meta_role: "AI Automation Engineer",
  },
  {
    slug: "ai-sales-lead-agent",
    title: "AI Sales Lead Agent",
    category: "ai-agents",
    card_image: "/assets/imgs/pages/img-108.webp",
    metric_label: "Lead Generation",
    tags: ["Web Scraping", "Website + SEO Audit", "LangChain", "Python"],
    demo_url: "https://github.com/Shayan03447/AI-powered-Sales-Agent",
    meta_client: "Atrium Solutions",
    meta_role: "AI Automation Engineer",
  },
  {
    slug: "email-outreach-system",
    title: "Email Outreach System",
    category: "automation",
    card_image: "/assets/imgs/pages/img-109.webp",
    metric_label: "Sales Outreach",
    tags: ["n8n", "LLM APIs", "Email", "Automation"],
    demo_url: "https://github.com/Shayan03447/Cold-email-outreach-system",
    meta_client: "Atrium Solutions",
    meta_role: "AI Automation Engineer",
  },
  {
    slug: "rag-mlops-pipeline",
    title: "RAG + MLOps Pipeline",
    category: "rag-mlops",
    card_image: "/assets/imgs/pages/img-110.webp",
    metric_label: "Knowledge Search",
    tags: ["RAG Pipeline", "Vector Database", "MLOps", "Monitoring"],
    demo_url: "https://github.com/Shayan03447/Terrorism-Research-Rag",
  },
];

export const PROJECTS = DRAFTS.map(build);
