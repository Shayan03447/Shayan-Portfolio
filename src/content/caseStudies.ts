import { build, type Draft } from "./build";

// ── Case studies (Case Studies page) ──────────────────────────────────────
// Long, readable write-ups. Each one gets a card on /case-studies and its own
// page at /case-studies/<slug>. Any field you leave out is hidden on the page.
//
// Page sections and the fields that fill them:
//   Header        eyebrow, client_name (big title), tagline, hero_portrait_image,
//                 meta_client, meta_year, meta_role, meta_duration, demo_url
//   Introduction  intro_headline, intro_paragraph, stat_1..3_num / _label
//   Gallery       gallery_images
//   Process       process_title, process_steps
//   Quote         quote_text, quote_author, quote_role, quote_image
//   Solution      solution_heading, solution_paragraph, solution_items
//   Outcome       outcome_heading, outcome_paragraph, outcome_items
//   More          related_slugs (other case studies)

const DRAFTS: Draft[] = [
  {
    // Source: "Customer Communication & Booking Automation" analysis (PDF) plus
    // Shayan's description of the system he built. No metrics were measured yet,
    // so results describe what changed, without numbers. Salon names are left out.
    slug: "multi-salon-ai-assistant",
    title: "Multi-Salon AI Assistant",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/salon-booking-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/salon-booking-hero.webp",
    metric_label: "Customer Messaging",
    tags: ["Multi-tenant", "Hybrid RAG", "n8n"],

    // ── Header ──
    eyebrow: "Case study · Multi-tenant AI system",
    client_name: "Multi-Salon AI Assistant",
    tagline:
      "One AI system that answers customer messages for every connected salon, from that salon's own information. Designed from 699 real conversations.",
    meta_client: "Salon customer service agency",
    meta_role: "Analysis, design & build",

    // ── Introduction: the challenge ──
    intro_headline: "Late replies. Missed messages. Across 17 salons.",
    intro_paragraph:
      "Customers message salon pages straight from ads, asking about prices, styles, hours and deposits. A team of agents answered every page by hand, so replies were sometimes late and sometimes missed, and every new salon meant more manual work. Before building anything, I analysed 699 real conversations from 3 salons to see exactly what customers ask.",
    stat_1_num: "699",
    stat_1_label: "real conversations analysed",
    stat_2_num: "48.5%",
    stat_2_label: "were about booking an appointment",
    stat_3_num: "25.2%",
    stat_3_label: "asked about price",

    // ── Approach ──
    process_title: "From 699 chats to a live multi-tenant system.",
    process_steps: [
      {
        num: "01",
        title: "Read the data",
        desc: "Classified 699 real chats by intent. Booking (48.5%), pricing (25.2%) and style questions (17.5%) dominated, all answerable from information the salons already had.",
      },
      {
        num: "02",
        title: "Designed for many salons",
        desc: "One multi-tenant system instead of a bot per salon. Each salon's ad page is connected once, and every message is matched to the salon it came from.",
      },
      {
        num: "03",
        title: "Built the knowledge layer",
        desc: "Each salon's information stored in PostgreSQL, searched with hybrid parent-child RAG: small chunks find the exact fact, the parent section gives the full context.",
      },
      {
        num: "04",
        title: "Automated the reply",
        desc: "n8n workflows and Python services take each message from the page to a reply written with the OpenAI API, all deployed with Docker.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-120.webp",
    quote_text:
      "Customers were asking questions the business had already answered. The job was to put those answers in front of them instantly, for the right salon.",
    quote_author: "The insight",
    quote_role: "From the analysis of 699 conversations",

    // ── Solution & results ──
    solution_heading: "One system. Every salon. Its own knowledge.",
    solution_paragraph:
      "Instead of a separate chatbot for each salon, a single multi-tenant system serves them all. Adding a salon means connecting its page and its information, not building a new bot.",
    solution_items: [
      "Connects to each salon's ad page and answers incoming messages",
      "Identifies the salon from the page, so every answer uses that salon's data",
      "Hybrid RAG with parent-child chunking for precise, in-context answers",
      "PostgreSQL as the knowledge store for every salon",
      "n8n workflows and Python services, deployed with Docker",
      "OpenAI API for natural, conversational replies",
    ],
    outcome_heading: "What changed",
    outcome_paragraph:
      "Customers no longer wait for a free agent. Every message on a connected page gets an answer built from the right salon's information.",
    outcome_items: [
      "Replies sent automatically, instead of waiting in a queue",
      "Fewer late or missed messages on connected pages",
      "Consistent answers from each salon's own prices and policies",
      "The team spends less time on repeated questions",
      "New salons onboard by connecting a page, not building a bot",
    ],

  },
];

export const CASE_STUDIES = DRAFTS.map(build);
