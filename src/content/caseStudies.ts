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
    // Shayan's description of the system. It is still being built (see the Salon Booking
    // Agent project), so nothing here may say it is live or claim results. Salon names are left out.
    slug: "multi-salon-ai-assistant",
    title: "Multi-Salon AI Assistant",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/salon-booking-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/salon-booking-hero.webp",
    metric_value: "699",
    metric_label: "conversations analysed",
    tags: ["Multi-tenant", "Hybrid RAG", "n8n"],

    // ── Header ──
    eyebrow: "Case study · Multi-tenant AI system · In progress",
    client_name: "Multi-Salon AI Assistant",
    tagline:
      "One AI system that answers customer messages for every connected salon, from that salon's own information. Designed from 699 real conversations.",
    meta_client: "Salon customer service agency",
    meta_role: "Analysis, design & build",
    meta_status: "In progress (demo build)",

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
    process_title: "From 699 chats to a multi-tenant system, now being built.",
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
        title: "Automating the reply",
        desc: "n8n workflows and Python services take each message from the page to a reply written with the OpenAI API, on a Dockerised stack. The workflows are being built now.",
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
      "Instead of a separate chatbot for each salon, a single multi-tenant system is designed to serve them all. Adding a salon means connecting its page and its information, not building a new bot.",
    solution_items: [
      "Designed to connect to each salon's ad page and answer incoming messages",
      "Identifies the salon from the page, so every answer uses that salon's data",
      "Hybrid RAG with parent-child chunking for precise, in-context answers",
      "PostgreSQL as the knowledge store for every salon",
      "n8n workflows and Python services on a Dockerised stack",
      "OpenAI API for natural, conversational replies",
    ],
    outcome_heading: "What it is built to change",
    outcome_paragraph:
      "The system is still being built (demo build), so there are no live results yet. The goal: customers no longer wait for a free agent, and every message on a connected page gets an answer built from the right salon's information.",
    outcome_items: [
      "Replies sent automatically, instead of waiting in a queue",
      "Fewer late or missed messages on connected pages",
      "Consistent answers from each salon's own prices and policies",
      "The team spends less time on repeated questions",
      "New salons onboard by connecting a page, not building a bot",
    ],
    related_slugs: ["shaiker-influencer-matching", "llm-cost-optimization-framework"],
  },
  {
    // Source: "THE SHAIKER — AI Influencer Matching Engine" proposal (PDF) plus
    // Shayan's confirmation: fully built, client name may be shown, stack is
    // LangGraph / CrewAI / Google ADK. No metrics measured yet, so no result numbers.
    slug: "shaiker-influencer-matching",
    title: "AI Influencer Matching Engine",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/shaiker-matching-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/shaiker-matching-hero.webp",
    metric_value: "70+",
    metric_label: "score to make the shortlist",
    tags: ["Multi-agent", "LangGraph", "CrewAI"],
    demo_url: "https://github.com/Shayan03447/Shaike-Matching-Engine",

    // ── Header ──
    eyebrow: "Case study · Multi-agent matching engine",
    client_name: "AI Influencer Matching Engine",
    tagline:
      "An AI engine that reads a brand, profiles influencers, scores every match from 0 to 100 and reaches out to the creators worth working with. Built for SHAIKER.",
    meta_client: "SHAIKER",
    meta_role: "AI engineering: design & build",

    // ── Introduction: the challenge ──
    intro_headline: "Great brand films. Now they need the right faces.",
    intro_paragraph:
      "SHAIKER produces high-end, AI-generated brand films. The next step was putting those films in front of the right audiences through influencers. But picking creators by hand doesn't scale, and follower counts say little about whether a creator's audience, values and style actually fit a brand. SHAIKER needed a system that judges fit the same way every time, and handles the outreach as well.",
    stat_1_num: "0–100",
    stat_1_label: "match score for every brand–influencer pair",
    stat_2_num: "70+",
    stat_2_label: "score needed to make the shortlist",
    stat_3_num: "5",
    stat_3_label: "weighted signals behind every score",

    // ── Approach ──
    process_title: "Six steps, from brand to outreach, run by AI agents.",
    process_steps: [
      {
        num: "01",
        title: "Brand analysis",
        desc: "Scans the brand's website and social channels to extract its tone, style, audience and keywords.",
      },
      {
        num: "02",
        title: "Influencer profiling",
        desc: "Pulls Instagram and TikTok data: engagement, niche, content style and audience demographics.",
      },
      {
        num: "03",
        title: "Match scoring",
        desc: "Scores every pair from 0 to 100: audience fit 40%, values/ESG 25%, style fit 20%, reputation 10%, risk flags 5%.",
      },
      {
        num: "04",
        title: "Filtering",
        desc: "Only influencers scoring 70 or higher make the shortlist. Everyone else is filtered out automatically.",
      },
      {
        num: "05",
        title: "Network management",
        desc: "Qualified creators join a private influencer database with quality scores and automated onboarding.",
      },
      {
        num: "06",
        title: "Outreach",
        desc: "Personalised emails and DMs with a collaboration offer, followed up automatically.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-176.webp",
    quote_text:
      "Follower count shows reach, not fit. The engine scores what actually matters to a brand: audience, values, style and risk.",
    quote_author: "The principle",
    quote_role: "Behind the matching score",

    // ── Solution & results ──
    solution_heading: "A team of AI agents, one for each job.",
    solution_paragraph:
      "Built as a multi-agent system with LangGraph, CrewAI and Google ADK. Each agent owns one step of the pipeline, and the scoring weights are explicit, so every match can be explained.",
    solution_items: [
      "Brand Analyzer: builds a brand profile from its website and socials",
      "Influencer Profiler: profiles creators from Instagram and TikTok data",
      "Matching Engine: a weighted 0–100 score across five signals",
      "Influencer database: a private network with quality scores and onboarding",
      "Outreach Agent: personalised emails and DMs, offers and follow-ups",
      "Matching dashboard and admin panel for the SHAIKER team",
    ],
    outcome_heading: "What changed",
    outcome_paragraph:
      "Influencer selection went from a manual judgement call to a consistent, scored process that runs from brand analysis to outreach.",
    outcome_items: [
      "Every match is scored the same way, on the same five signals",
      "Only creators scoring 70+ reach the shortlist",
      "Outreach and follow-ups run automatically",
      "A growing private network of vetted influencers",
      "Faster campaign setup for every new brand film",
    ],
    related_slugs: ["llm-cost-optimization-framework", "multi-salon-ai-assistant"],
  },
  {
    // Source: "LLM Cost Optimization Framework — Technical & LLMOps-Driven
    // Implementation Model" (PDF). This is Shayan's framework / service, not one
    // client project. Tools confirmed: LangSmith, Langfuse, Arize AI.
    // No result numbers yet: add them to `outcome_items` / stats when available.
    slug: "llm-cost-optimization-framework",
    title: "LLM Cost Optimization Framework",
    category: "llmops",
    card_image: "/assets/imgs/case-studies/llm-cost-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/llm-cost-hero.webp",
    metric_value: "7",
    metric_label: "day cost baseline first",
    tags: ["LLMOps", "Cost Engineering", "Observability"],

    // ── Header ──
    eyebrow: "Framework · LLMOps & cost engineering",
    client_name: "LLM Cost Optimization Framework",
    tagline:
      "A two-phase, measurement-first method for cutting the cost of LLM applications in production, so every saving is measured, not guessed.",
    meta_client: "Teams running LLMs in production",
    meta_role: "Framework design & delivery",

    // ── Introduction: the problem ──
    intro_headline: "LLM bills grow faster than usage. Usually nobody knows why.",
    intro_paragraph:
      "In production, LLM costs creep up in the same ways: long system prompts, full chat history on every call, 15–20 RAG chunks per request, agents chained one after another, and large models doing small jobs. Most teams can't see cost per endpoint, feature or user, so they optimise blind: compressing prompts without tracking tokens, switching models without a baseline, adding caches without measuring savings.",
    stat_1_num: "2",
    stat_1_label: "audit phases: shallow, then deep",
    stat_2_num: "7 days",
    stat_2_label: "of production baseline before any change",
    stat_3_num: "5",
    stat_3_label: "LLMOps pillars the framework follows",

    // ── Approach ──
    process_title: "Measure first. Optimise second. Prove it third.",
    process_steps: [
      {
        num: "01",
        title: "Shallow audit",
        desc: "Review prompts, models and architecture without touching production: prompt token footprint, model right-sizing, RAG Top-K, call chains and caching gaps.",
      },
      {
        num: "02",
        title: "Instrument",
        desc: "Add tracing with LangSmith, Langfuse and Arize AI: tokens, model, endpoint, feature, user segment, latency, failures and prompt version on every request.",
      },
      {
        num: "03",
        title: "Baseline",
        desc: "Collect 7 days of production data: token breakdown per feature, cost per endpoint and cohort, model mix and cost hotspots.",
      },
      {
        num: "04",
        title: "Optimise",
        desc: "Apply PromptOps, model routing, RAGOps and caching, only where the baseline shows the cost actually is.",
      },
      {
        num: "05",
        title: "Validate",
        desc: "Re-measure for 7 days under the same conditions and compare tokens and cost, before and after.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-139.webp",
    quote_text:
      "Without measurement, optimisation is guesswork. Every change has to show up in the numbers.",
    quote_author: "The principle",
    quote_role: "Behind the framework",

    // ── Solution & deliverables ──
    solution_heading: "Four levers, pulled only where the data points.",
    solution_paragraph:
      "Once the baseline shows where tokens and money go, the framework applies four groups of optimisations, each tested against the baseline.",
    solution_items: [
      "PromptOps: compress system prompts, remove redundant instructions, enforce output length, A/B test prompt versions",
      "Model engineering: right-size models, route by task, cost-aware fallbacks",
      "RAGOps: tune chunk size and Top-K, compress context, filter and re-rank retrieved chunks",
      "Caching: response, embedding, semantic and partial-pipeline caching",
      "Governance: minimal production data exposure and controlled rollouts",
    ],
    outcome_heading: "What a team gets",
    outcome_paragraph:
      "Phase 1 ends with a plan. Phase 2 ends with measured, before-and-after numbers the team can defend.",
    outcome_items: [
      "An inefficiency map and an engineering action plan",
      "An estimated cost-reduction range before any code changes",
      "Cost visibility per endpoint, feature and user segment",
      "Baseline vs optimised token and cost comparison",
      "% reduction, monthly projection and annualised savings",
    ],
    related_slugs: ["multi-salon-ai-assistant", "shaiker-influencer-matching"],
  },
  {
    // Source: "AI-Powered Outbound Calling Automation with n8n, Retell AI &
    // Google Sheets" (PDF). Written as a delivered client system. The 80% figure
    // is the PDF's own business-impact claim. Client and campaign codes left out.
    slug: "ai-outbound-calling-automation",
    title: "AI Outbound Calling Automation",
    category: "automation",
    card_image: "/assets/imgs/case-studies/outbound-calling-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/outbound-calling-hero.webp",
    metric_value: "80%",
    metric_label: "less manual calling effort",
    tags: ["n8n", "Retell AI", "Voice AI"],

    // ── Header ──
    eyebrow: "Case study · Voice AI automation",
    client_name: "AI Outbound Calling Automation",
    tagline:
      "An n8n pipeline that turns a Google Sheet of leads into paced, limit-safe AI phone calls, and tracks every call back in the sheet.",
    meta_client: "Outbound sales & lead qualification team",
    meta_role: "Automation engineering: design & build",

    // ── Introduction: the challenge ──
    intro_headline: "Big lead lists. Manual dialling. No control.",
    intro_paragraph:
      "The client ran outbound campaigns from large lead lists in Google Sheets. Calling by hand was slow, and basic auto-diallers caused their own problems: no control over concurrency, so calls were throttled or dropped; phone numbers in mixed formats, with extensions lost; no live view of who had been called; and no sensible pacing between calls. They needed a system that could run safely at scale, without anyone watching it.",
    stat_1_num: "80%+",
    stat_1_label: "less manual calling effort",
    stat_2_num: "100s",
    stat_2_label: "of calls per run, safely batched",
    stat_3_num: "E.164",
    stat_3_label: "phone format enforced before every call",

    // ── Approach ──
    process_title: "From spreadsheet row to AI phone call, in six steps.",
    process_steps: [
      {
        num: "01",
        title: "Campaign form",
        desc: "The operator sets the campaign type, concurrency, schedule and the gap between calls. One workflow serves every campaign.",
      },
      {
        num: "02",
        title: "Lead retrieval",
        desc: "Eligible leads are pulled from Google Sheets by status, with a safety cap on how many are processed per run.",
      },
      {
        num: "03",
        title: "Concurrency control",
        desc: "Checks Retell's live concurrency, then batches calls into free slots only, with a configurable wait between calls.",
      },
      {
        num: "04",
        title: "Number cleaning",
        desc: "JavaScript normalises every number to E.164, extracts extensions (ext, x, #) and blocks invalid or empty numbers.",
      },
      {
        num: "05",
        title: "AI call",
        desc: "Retell AI places the call, with the agent personalised per lead through LLM variables. Errors are caught without stopping the run.",
      },
      {
        num: "06",
        title: "Status update",
        desc: "The lead's row is marked \"Called\" as soon as the call starts, so no one is called twice.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-165.webp",
    quote_text:
      "A calling bot is easy. One that respects API limits, cleans every number and never calls the same lead twice is what makes it production-ready.",
    quote_author: "The principle",
    quote_role: "Behind the workflow",

    // ── Solution & impact ──
    solution_heading: "One n8n workflow, built for scale and safety.",
    solution_paragraph:
      "Everything runs as a single visual workflow in n8n, connecting Retell AI, Google Sheets and custom JavaScript. The team launches a campaign from a form instead of a dialler.",
    solution_items: [
      "Fully automated outbound AI calling",
      "Dynamic concurrency control and safe batching for large lead lists",
      "Phone number normalisation with extension-aware calling",
      "Per-lead agent personalisation through LLM variables",
      "Real-time status updates in Google Sheets",
      "Error-resilient design: one failed call never stops the run",
    ],
    outcome_heading: "Business impact",
    outcome_paragraph:
      "Outbound campaigns now run from a spreadsheet and a form, with no one dialling by hand.",
    outcome_items: [
      "Manual calling effort reduced by over 80%",
      "Bigger campaigns without hiring extra agents",
      "Accurate call tracking, updated automatically",
      "Calls stay within API limits and pacing rules",
      "Reusable for sales outreach, follow-ups, appointment confirmations and research calls",
    ],
    related_slugs: ["multi-salon-ai-assistant", "shaiker-influencer-matching"],
  },
  {
    // Source: "LangGraph Conversational AI System" (PDF). Shayan's own product
    // build, no client. No usage metrics, so stats describe the system itself.
    slug: "langgraph-conversational-ai",
    title: "LangGraph Conversational AI",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/langgraph-chat-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/langgraph-chat-hero.webp",
    metric_value: "7",
    metric_label: "steps to a live reply",
    tags: ["LangGraph", "Memory", "Streamlit"],
    demo_url: "https://github.com/Shayan03447/Stateful-AI-Agent-with-Multi-Step-Reasoning-Memory",

    // ── Header ──
    eyebrow: "Case study · Stateful conversational AI",
    client_name: "LangGraph Conversational AI",
    tagline:
      "A chatbot that remembers. Every conversation is its own thread, saved to a database and resumable at any time, with replies streamed live.",
    meta_client: "Product build",
    meta_role: "Design & build",

    // ── Introduction: the problem ──
    intro_headline: "Most chatbots forget you the moment you leave.",
    intro_paragraph:
      "Typical chatbots are stateless: no memory across sessions, nothing saved, and no way to run several conversations side by side. That's fine for a demo, not for a product. I built a conversational AI system on LangGraph where every conversation is a separate thread, checkpointed to a database and resumable at any time: a foundation for SaaS founders, support teams and anyone building an AI assistant.",
    stat_1_num: "7",
    stat_1_label: "steps from user message to live reply",
    stat_2_num: "1 thread",
    stat_2_label: "per conversation, isolated by UUID",
    stat_3_num: "Live",
    stat_3_label: "token-by-token streaming",

    // ── Approach ──
    process_title: "How a message becomes a remembered reply.",
    process_steps: [
      {
        num: "01",
        title: "User input",
        desc: "A message arrives in the Streamlit chat, tied to the thread the user has open.",
      },
      {
        num: "02",
        title: "Session state",
        desc: "Session state tracks the active thread and its UUID, so every message lands in the right conversation.",
      },
      {
        num: "03",
        title: "State machine",
        desc: "A LangGraph StateGraph with a typed ChatState and the add_messages reducer runs START → chat_node → END.",
      },
      {
        num: "04",
        title: "LLM call",
        desc: "OpenAI GPT-3.5 Turbo generates the reply, with temperature control.",
      },
      {
        num: "05",
        title: "Streaming",
        desc: "Tokens are streamed to the screen as they're generated, so replies feel instant.",
      },
      {
        num: "06",
        title: "Checkpoint",
        desc: "The SQLite checkpointer saves the thread and its messages, so any conversation can be resumed later.",
      },
      {
        num: "07",
        title: "Live UI",
        desc: "The sidebar updates in real time: thread list, auto-generated titles and the active thread.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-131.webp",
    quote_text:
      "Memory isn't a feature you add later. It's the architecture: state, threads and checkpoints, designed in from the first line.",
    quote_author: "The principle",
    quote_role: "Behind the design",

    // ── Solution & what it enables ──
    solution_heading: "A state machine with a memory.",
    solution_paragraph:
      "LangGraph handles the conversation flow, SQLite keeps every thread, and Streamlit gives users a clean, multi-thread chat interface.",
    solution_items: [
      "Persistent memory for every thread",
      "UUID-based conversation isolation",
      "Streaming token display",
      "Session state handling across reruns",
      "Automatic conversation recovery",
      "Database-backed checkpointing with SQLite",
    ],
    outcome_heading: "What it enables",
    outcome_paragraph:
      "A production-ready base for AI assistants that need to remember users and keep conversations apart.",
    outcome_items: [
      "Conversations survive page refreshes and restarts",
      "Many parallel chats per user, kept separate",
      "Replies that feel instant through streaming",
      "Auto-titled threads that are easy to find again",
      "A clean graph to extend with tools, RAG or more agents",
    ],
    related_slugs: ["multi-salon-ai-assistant", "llm-cost-optimization-framework"],
  },
  {
    // Source: "Automated Product Intelligence for Salla E-commerce Stores" deck (PDF).
    // Built. The 10+ hours/week figure is the deck's own impact claim.
    slug: "salla-product-scraper",
    title: "Salla Product Intelligence Pipeline",
    category: "automation",
    card_image: "/assets/imgs/case-studies/salla-scraper-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/salla-scraper-hero.webp",
    metric_value: "10+",
    metric_label: "hours of research saved weekly",
    tags: ["n8n", "Web Scraping", "JavaScript"],
    demo_url: "https://github.com/Shayan03447/Product-Scrapper-Workflow",

    // ── Header ──
    eyebrow: "Case study · No-code scraping pipeline",
    client_name: "Salla Product Intelligence Pipeline",
    tagline:
      "An n8n pipeline that turns any Salla store URL into a structured product catalog: every category, every product, its name, image and link, with no server to run.",
    meta_client: "E-commerce research",
    meta_role: "Design & build",

    // ── Introduction: the problem ──
    intro_headline: "Tracking products by hand across stores doesn't scale.",
    intro_paragraph:
      "Salla powers a huge number of Saudi online stores. Keeping track of competitors' products, prices and catalog changes across hundreds of them by hand takes hours, and there was no single way to do it. Worse, stores don't share one URL structure, so a simple scraper breaks on the first store that's built differently.",
    stat_1_num: "10+ hrs",
    stat_1_label: "of manual research saved every week",
    stat_2_num: "100s",
    stat_2_label: "of stores, with no extra effort",
    stat_3_num: "0",
    stat_3_label: "servers: it runs entirely inside n8n",

    // ── Approach ──
    process_title: "From a store URL to a full product catalog.",
    process_steps: [
      {
        num: "01",
        title: "Read store URLs",
        desc: "Store URLs are pulled from Google Sheets, so adding a store is just adding a row.",
      },
      {
        num: "02",
        title: "Find categories",
        desc: "An HTTP Request node fetches the store, and JavaScript with regex extracts every category link.",
      },
      {
        num: "03",
        title: "Find products",
        desc: "Each category is browsed in a loop with polite waits between requests, collecting every product link.",
      },
      {
        num: "04",
        title: "Save structured data",
        desc: "Each product's name, image and link is written back to Google Sheets, ready to analyse.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-140.webp",
    quote_text:
      "Real stores are messy. The pipeline only became reliable once it handled the cases that broke it: wrong base URLs, Arabic links and two different URL formats.",
    quote_author: "What broke, and how I fixed it",
    quote_role: "Lessons from the build",

    // ── Solution & impact ──
    solution_heading: "Three bugs found, three fixes shipped.",
    solution_paragraph:
      "Testing on real Salla stores surfaced three problems. Each one was fixed in the JavaScript code nodes, so the pipeline now works across store setups.",
    solution_items: [
      "Wrong base URL: the domain was extracted with the path attached. Fixed by taking only the scheme and host",
      "Arabic URLs discarded: a filter on encoded characters dropped every Arabic product link. Fixed by removing it",
      "Two URL formats: only /p123-style links matched. Added support for short alphanumeric slugs like /weYmRn",
      "Built as a visual n8n workflow with HTTP Request and Code nodes",
      "Waits between requests to keep scraping polite and stable",
    ],
    outcome_heading: "Impact",
    outcome_paragraph:
      "From a URL to a full product catalog, automatically: no manual work, no server setup and no code deployment.",
    outcome_items: [
      "10+ hours a week of manual product research saved",
      "Any Salla store can be monitored automatically",
      "An always up-to-date product catalog in Google Sheets",
      "Scales to hundreds of stores with no extra effort",
      "Next: prices from product pages, pagination and a monitoring dashboard",
    ],
    related_slugs: ["ai-outbound-calling-automation", "multi-salon-ai-assistant"],
  },
  {
    // Source: "AI-Powered Research Explorer | Multi-Document RAG" (PDF). Own build.
    // GitHub link is Knowledge-Condensation-Engine (best match; confirm with Shayan).
    slug: "research-explorer-rag",
    title: "AI Research Explorer",
    category: "rag-mlops",
    card_image: "/assets/imgs/case-studies/research-explorer-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/research-explorer-hero.webp",
    metric_value: "5",
    metric_label: "steps from PDF to cited answer",
    tags: ["RAG", "LangChain", "Citations"],
    demo_url: "https://github.com/Shayan03447/Knowledge-Condensation-Engine",

    // ── Header ──
    eyebrow: "Case study · Multi-document RAG",
    client_name: "AI Research Explorer",
    tagline:
      "Upload a stack of research PDFs, ask a question in plain language, and get a summarised answer that cites exactly where each point came from.",
    meta_client: "Product build",
    meta_role: "Design & build",

    // ── Introduction: the problem ──
    intro_headline: "Research means reading everything to find one answer.",
    intro_paragraph:
      "Researchers and analysts work across many long documents at once. Finding where papers agree, where they differ, or what one of them says about a specific point means reading and re-reading. Generic chatbots don't help: they answer from memory, can't see your files, and can't show their sources. I built a research assistant that answers only from the documents you give it, with citations for every claim.",
    stat_1_num: "Multi-doc",
    stat_1_label: "questions answered across all uploaded PDFs",
    stat_2_num: "Cited",
    stat_2_label: "every answer points back to its sources",
    stat_3_num: "Docker",
    stat_3_label: "ready to deploy anywhere",

    // ── Approach ──
    process_title: "From a stack of PDFs to answers you can check.",
    process_steps: [
      {
        num: "01",
        title: "Upload PDFs",
        desc: "Users upload multiple research papers in the Streamlit app.",
      },
      {
        num: "02",
        title: "Load & embed",
        desc: "Documents are loaded, split into chunks and turned into embeddings.",
      },
      {
        num: "03",
        title: "Vector store",
        desc: "Embeddings go into a custom vector store, so every document is searchable by meaning.",
      },
      {
        num: "04",
        title: "Retrieve",
        desc: "For each question, the retriever pulls the most relevant chunks from across all documents.",
      },
      {
        num: "05",
        title: "Answer with citations",
        desc: "An advanced RAG pipeline with OpenAI GPT-3.5 writes a summarised answer and cites its sources.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-145.webp",
    quote_text:
      "An answer you can't check is just a guess. Citations turn an AI reply into something a researcher can trust.",
    quote_author: "The principle",
    quote_role: "Behind the design",

    // ── Solution & next steps ──
    solution_heading: "A modular RAG pipeline, one job per file.",
    solution_paragraph:
      "The code is split into clear parts, each owning one step, so retrieval and answering can be improved independently.",
    solution_items: [
      "loaders.py: PDF loading",
      "embeddings.py: embedding generation",
      "vector_store.py: vector database management",
      "retriever.py: retrieval logic across documents",
      "rag_advpipeline.py: the advanced RAG pipeline that writes cited answers",
      "Streamlit UI, packaged with Docker for easy deployment",
    ],
    outcome_heading: "What it enables",
    outcome_paragraph:
      "Researchers can question a whole library of papers at once and verify every answer at its source.",
    outcome_items: [
      "Questions across many documents at once",
      "Summarised answers with citations",
      "Answers grounded only in the uploaded documents",
      "Next: a richer multi-upload UI, domain-tuned models and a view of retrieved chunks",
    ],
    related_slugs: ["langgraph-conversational-ai", "multi-salon-ai-assistant"],
  },
  {
    // Source: "AI-Powered HR Automation System" (PDF). Written as a system design /
    // architecture blueprint, so the page says "designed", not "built". Ask Shayan.
    slug: "ai-hr-automation-system",
    title: "AI-Powered HR Automation System",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/hr-automation-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/hr-automation-hero.webp",
    metric_value: "8",
    metric_label: "AI agents across 5 HR modules",
    tags: ["Multi-agent", "LangGraph", "n8n"],

    // ── Header ──
    eyebrow: "Case study · Multi-agent system design",
    client_name: "AI-Powered HR Automation System",
    tagline:
      "A multi-agent system design that automates HR end to end: hiring, onboarding, attendance and leave, payroll and performance, with people kept in charge of decisions.",
    meta_client: "HR teams",
    meta_role: "System architecture & design",

    // ── Introduction: the problem ──
    intro_headline: "HR teams spend their days on work a system could do.",
    intro_paragraph:
      "Collecting resumes from email, LinkedIn and job portals, reading them one by one, scheduling interviews, chasing documents, approving leave, calculating salaries, generating payslips: most HR work is repetitive and rule-based. I designed a system that automates the five core HR modules with AI agents for the judgement-heavy parts and workflow automation for everything else.",
    stat_1_num: "5",
    stat_1_label: "HR modules covered end to end",
    stat_2_num: "8",
    stat_2_label: "specialised AI agents",
    stat_3_num: "75+",
    stat_3_label: "match score to reach the shortlist",

    // ── Approach ──
    process_title: "Five modules, from first resume to promotion.",
    process_steps: [
      {
        num: "01",
        title: "Recruitment",
        desc: "Collect resumes from every channel, parse skills and experience, score them against the job description, shortlist 75+, and book interviews in Google Calendar.",
      },
      {
        num: "02",
        title: "Onboarding",
        desc: "Generate offer letters, collect and check documents for missing or expired ones, then trigger company email, Slack, payroll and system access.",
      },
      {
        num: "03",
        title: "Attendance & leave",
        desc: "Sync attendance, detect lateness, check leave balance and policy, auto-approve when it matches, and flag unusual absence patterns.",
      },
      {
        num: "04",
        title: "Payroll",
        desc: "Calculate basic pay, overtime, bonuses, deductions and tax, then generate payslips and the bank transfer file.",
      },
      {
        num: "05",
        title: "Performance",
        desc: "Track KPIs from task tools, analyse manager and peer feedback, and suggest promotions, increments or warnings for review.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-118.webp",
    quote_text:
      "Agents score, sort and suggest. People hire, promote and decide. That line is what makes HR automation safe.",
    quote_author: "The principle",
    quote_role: "Behind the design",

    // ── Solution & architecture ──
    solution_heading: "Eight agents, one modern AI SaaS stack.",
    solution_paragraph:
      "Each judgement-heavy task gets its own agent: recruitment screening, resume scoring, interview assistance, policy validation, leave approval, payroll calculation, performance analysis and HR analytics.",
    solution_items: [
      "Frontend: React HR dashboard, admin panel and employee portal",
      "Backend: Python and FastAPI for business rules, APIs and auth",
      "Data: PostgreSQL for employees, leave, payroll and AI scores",
      "AI: LangGraph workflows, OpenAI and a Pinecone vector database",
      "Automation: n8n for emails, scheduling, payroll triggers and notifications",
      "Security: JWT, Google OAuth and role-based access (admin, HR, manager, employee)",
    ],
    outcome_heading: "Designed to deliver",
    outcome_paragraph:
      "A blueprint for taking repetitive work off HR teams while keeping every important decision with a person.",
    outcome_items: [
      "Faster hiring: resumes scored and ranked automatically",
      "Smoother onboarding: documents and accounts handled without chasing",
      "Policy-consistent leave and accurate payroll every month",
      "Performance insight from data, not just memory",
      "Deployable with Docker, GitHub Actions and AWS",
    ],
    related_slugs: ["shaiker-influencer-matching", "multi-salon-ai-assistant"],
  },
  {
    // Source: "EmoNet - Case Study" (PDF). University final year project.
    // All numbers are from the PDF's results table.
    slug: "emonet-facial-emotion-recognition",
    title: "EmoNet: Facial Emotion Recognition",
    category: "rag-mlops",
    card_image: "/assets/imgs/case-studies/emonet-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/emonet-hero.webp",
    metric_value: "15",
    metric_label: "FPS real-time on a CPU",
    tags: ["Deep Learning", "CNN", "OpenCV"],

    // ── Header ──
    eyebrow: "Case study · Computer vision · Final year project",
    client_name: "EmoNet",
    tagline:
      "A real-time facial emotion recognition system that reads seven emotions from a webcam feed, and an honest comparison of a custom CNN against transfer learning.",
    meta_client: "University final year project",
    meta_role: "Research, training & deployment",
    meta_duration: "~2 hours training on Colab GPU",

    // ── Introduction: the problem ──
    intro_headline: "Can a lightweight model read emotions in real time?",
    intro_paragraph:
      "The goal was a model small enough to run on an ordinary CPU, yet able to classify seven emotions (angry, disgust, fear, happy, neutral, sad and surprise) from a live webcam. I trained on FER-2013, a well-known benchmark of 35,887 grayscale 48×48 face images, and compared a CNN built from scratch with transfer learning on MobileNetV2.",
    stat_1_num: "35,887",
    stat_1_label: "face images in the FER-2013 dataset",
    stat_2_num: "56.25%",
    stat_2_label: "validation accuracy, custom CNN (7 classes)",
    stat_3_num: "~15 FPS",
    stat_3_label: "real-time webcam inference on CPU",

    // ── Approach ──
    process_title: "From a public dataset to a live webcam model.",
    process_steps: [
      {
        num: "01",
        title: "Prepare the data",
        desc: "FER-2013 split into training, validation and test sets, normalised, resized and one-hot encoded.",
      },
      {
        num: "02",
        title: "Custom CNN",
        desc: "Three convolution layers with ReLU and max pooling, a 512-unit dense layer with 0.5 dropout, and a 7-class softmax output.",
      },
      {
        num: "03",
        title: "Transfer learning",
        desc: "MobileNetV2 pre-trained on ImageNet, base layers frozen, custom dense layers added and top layers fine-tuned.",
      },
      {
        num: "04",
        title: "Train & evaluate",
        desc: "Adam optimiser, categorical cross-entropy, batch size 64. Compared with accuracy, precision, recall and F1 per class.",
      },
      {
        num: "05",
        title: "Go real time",
        desc: "The trained model was wired into an OpenCV webcam pipeline that predicts emotions live on a CPU.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-173.webp",
    quote_text:
      "Pre-trained isn't automatically better. On small 48×48 grayscale faces, the model built from scratch beat MobileNetV2 by 14 points.",
    quote_author: "The finding",
    quote_role: "Custom CNN vs transfer learning",

    // ── Results ──
    solution_heading: "Results, side by side.",
    solution_paragraph:
      "Both models were trained on the same data. The custom CNN won on validation accuracy and speed. The gap between its training and validation accuracy also shows overfitting, which is the clearest next thing to improve.",
    solution_items: [
      "Custom CNN: 56.25% validation, 92.4% training accuracy, 15 FPS on CPU",
      "MobileNetV2: 42.3% validation, 86.1% training accuracy, 13 FPS on CPU",
      "Per-class precision, recall and F1 in a full classification report",
      "Works offline through OpenCV webcam integration",
    ],
    outcome_heading: "What it shows",
    outcome_paragraph:
      "Deep learning and computer vision combined into a lightweight, real-time system, plus a clear lesson on when transfer learning helps and when it doesn't.",
    outcome_items: [
      "Seven emotions detected live from a webcam",
      "Modular code for training, evaluation and inference",
      "Fit for emotion-aware chatbots, kiosks and meeting assistants",
      "Built with Python, TensorFlow, Keras, OpenCV, NumPy and Matplotlib",
    ],
    related_slugs: ["research-explorer-rag", "langgraph-conversational-ai"],
  },
];

export const CASE_STUDIES = DRAFTS.map(build);
