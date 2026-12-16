import type { BlogPost } from "./types";

// ── Blog posts ─────────────────────────────────────────────────────────────
// One entry per post. To add a post, copy an entry, give it a new `slug`
// (used in the page address: /blog-details/<slug>) and fill in what you have.
// `body_html` is the article itself, written as HTML (<p>, <h3>, <ul>, ...).
// Posts are listed in `sort_order`; prev/next links are filled in for you.

type Draft = Pick<BlogPost, "slug" | "title" | "category" | "cover_image" | "excerpt"> & Partial<BlogPost>;

const DRAFTS: Draft[] = [
  {
    slug: "rag-support-agent-instagram-dms",
    title: "What I Learned Building a RAG Support Agent for Instagram DMs",
    category: "RAG",
    category_filter: "rag",
    cover_image: "/assets/imgs/pages/img-113.webp",
    excerpt:
      "A chatbot that works in a demo is easy. One that answers real customers correctly is harder. Here is what broke and how I fixed it.",
    tags: ["RAG", "AI Agents"],
  },
  {
    slug: "why-rag-chatbots-give-wrong-answers",
    title: "Why Most RAG Chatbots Give Wrong Answers (and How to Fix It)",
    category: "RAG",
    category_filter: "rag",
    cover_image: "/assets/imgs/pages/img-114.webp",
    excerpt: "",
    tags: ["RAG"],
  },
  {
    slug: "n8n-or-custom-python",
    title: "n8n or Custom Python: Which One for Your AI Automation?",
    category: "Automation",
    category_filter: "automation",
    cover_image: "/assets/imgs/pages/img-115.webp",
    excerpt: "",
    tags: ["n8n", "Automation", "Python"],
  },
];

export const BLOG_POSTS: BlogPost[] = DRAFTS.map((d, i) => ({
  id: d.slug,
  category_filter: "",
  author: "Shayan",
  author_avatar: null,
  published_at: "",
  hero_image: null,
  intro_heading: null,
  body_html: null,
  gallery_images: [],
  tags: [],
  prev_slug: DRAFTS[i - 1]?.slug ?? null,
  prev_title: DRAFTS[i - 1]?.title ?? null,
  next_slug: DRAFTS[i + 1]?.slug ?? null,
  next_title: DRAFTS[i + 1]?.title ?? null,
  sort_order: i + 1,
  ...d,
}));
