import type { CaseStudy } from "./types";

// ── Case studies ───────────────────────────────────────────────────────────
// One entry per project. To add a project, copy an entry, give it a new
// `slug` (used in the page address: /portfolio-details-3/<slug>) and fill in
// what you have. Any field you leave out stays empty and is hidden or blank.
//
// The order on the Portfolio page follows `sort_order`.
// The one with `is_featured: true` is shown large at the top.

type Draft = Pick<CaseStudy, "slug" | "title" | "category" | "card_image"> & Partial<CaseStudy>;

function caseStudy(d: Draft, i: number): CaseStudy {
  return {
    id: d.slug,
    metric_prefix: "",
    metric_value: "",
    metric_label: "",
    tags: [],
    is_featured: false,
    featured_description: null,
    featured_image: null,
    featured_video_url: null,
    featured_metric_2_prefix: null,
    featured_metric_2_value: null,
    featured_metric_2_label: null,
    featured_tags: [],
    eyebrow: null,
    client_name: null,
    tagline: null,
    demo_url: null,
    hero_portrait_image: null,
    meta_client: null,
    meta_year: null,
    meta_role: null,
    meta_duration: null,
    intro_headline: null,
    intro_paragraph: null,
    stat_1_num: null,
    stat_1_label: null,
    stat_2_num: null,
    stat_2_label: null,
    stat_3_num: null,
    stat_3_label: null,
    gallery_images: [],
    process_title: null,
    process_steps: [],
    quote_image: null,
    quote_text: null,
    quote_author: null,
    quote_role: null,
    solution_heading: null,
    solution_paragraph: null,
    solution_items: [],
    outcome_heading: null,
    outcome_paragraph: null,
    outcome_items: [],
    closing_image: null,
    related_slugs: [],
    sort_order: i + 1,
    ...d,
  };
}

const DRAFTS: Draft[] = [
  {
    slug: "ai-support-agent-social-dms",
    title: "AI Support Agent for Social DMs",
    category: "customer-support",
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
    related_slugs: ["ai-sales-lead-agent", "email-outreach-system"],
  },
  {
    slug: "ai-sales-lead-agent",
    title: "AI Sales Lead Agent",
    category: "lead-generation",
    card_image: "/assets/imgs/pages/img-108.webp",
    metric_label: "Lead Generation",
    tags: ["Web Scraping", "Website + SEO Audit", "LangChain", "Python"],
    demo_url: "https://github.com/Shayan03447/AI-powered-Sales-Agent",
    meta_client: "Atrium Solutions",
    meta_role: "AI Automation Engineer",
    related_slugs: ["ai-support-agent-social-dms", "email-outreach-system"],
  },
  {
    slug: "email-outreach-system",
    title: "Email Outreach System",
    category: "sales-outreach",
    card_image: "/assets/imgs/pages/img-109.webp",
    metric_label: "Sales Outreach",
    tags: ["n8n", "LLM APIs", "Email", "Automation"],
    demo_url: "https://github.com/Shayan03447/Cold-email-outreach-system",
    meta_client: "Atrium Solutions",
    meta_role: "AI Automation Engineer",
    related_slugs: ["ai-sales-lead-agent", "rag-mlops-pipeline"],
  },
  {
    slug: "rag-mlops-pipeline",
    title: "RAG + MLOps Pipeline",
    category: "knowledge-search",
    card_image: "/assets/imgs/pages/img-110.webp",
    metric_label: "Knowledge Search",
    tags: ["RAG Pipeline", "Vector Database", "MLOps", "Monitoring"],
    demo_url: "https://github.com/Shayan03447/Terrorism-Research-Rag",
    related_slugs: ["ai-support-agent-social-dms", "email-outreach-system"],
  },
];

export const CASE_STUDIES: CaseStudy[] = DRAFTS.map(caseStudy);
