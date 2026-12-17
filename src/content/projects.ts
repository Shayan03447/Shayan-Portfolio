import { build, type Draft } from "./build";

// ── Projects (Portfolio page) ─────────────────────────────────────────────
// Real projects, shown as cards on the Portfolio page. Clicking a card opens
// the project's `demo_url` (its GitHub repo). A project that also has a write-up
// (intro_paragraph and the fields below it) opens its own page instead, with a GitHub button.
//
// To add a project, copy an entry and change it. Order follows the list.
// The one with `is_featured: true` is shown large at the top.
//
// `category` decides which Portfolio filter button shows the project:
//   "ai-agents" (AI Agents), "automation" (Automation), "rag-mlops" (RAG & MLOps),
//   "ml-research" (ML Research).
// To add a new button, add it to FILTERS in src/shared/sections/portfolio-3/Section1.tsx.

const DRAFTS: Draft[] = [
  {
    slug: "hargap-cross-subject-har",
    title: "HARGAP: Cross-Subject Generalisation in Human Activity Recognition",
    category: "ml-research",
    card_image: "/assets/imgs/projects/hargap/hargap-card.webp",
    hero_portrait_image: "/assets/imgs/projects/hargap/hargap-hero.webp",
    metric_label: "MSc Research Project",
    tags: ["PyTorch", "Time-Series", "Statistics", "Reproducible ML"],
    is_featured: true,
    featured_title: "HARGAP: Cross-Subject Activity Recognition",
    featured_image: "/assets/imgs/projects/hargap/hargap-featured.webp",
    featured_description:
      "MSc research: how well do activity-recognition models work on people they were never trained on? A reproducible PyTorch pipeline and 987 experiments across 3 datasets and 4 architectures.",
    featured_tags: ["PyTorch", "Time-Series", "Statistics"],
    demo_url: "https://github.com/Shayan03447/HARGAP",

    // ── Header ──
    eyebrow: "MSc Research Project · Deep Learning · Wearable Sensors",
    client_name: "HARGAP",
    tagline:
      "How well do activity-recognition models work on people they were never trained on? I built a reproducible deep-learning pipeline and ran 987 experiments to measure that gap across 3 datasets and 4 architectures.",
    meta_client: "MSc research project",
    meta_year: "2026",
    meta_role: "Sole researcher & engineer",
    meta_duration: "987 runs · ~35 GPU hours",

    // ── Introduction: overview and the problem ──
    intro_headline: "Do activity-recognition models work on people they have never seen?",
    intro_paragraph:
      "Human activity recognition (HAR) models often report 95–99% accuracy. Many of those results come from splits where the same person's data appears in both training and testing. HARGAP measures how much performance falls when the model is tested on a completely unseen person, and whether simple normalisation and augmentation methods reduce that fall.",
    stat_1_num: "987",
    stat_1_label: "experiments, all completed, none degenerate",
    stat_2_num: "~35 h",
    stat_2_label: "of GPU training, with 3 random seeds per setup",
    stat_3_num: "3 × 4",
    stat_3_label: "public datasets × deep-learning architectures",

    // ── What I built ──
    process_title: "A reproducible pipeline, from raw sensor data to tested statistics.",
    process_steps: [
      {
        num: "01",
        title: "Data pipeline",
        desc: "3 public wearable-sensor datasets (UCI-HAR, MHEALTH, PAMAP2): resampling to 50 Hz, 2.56 s windows with 50% overlap, sensor-dropout repair and hash-verified caches.",
      },
      {
        num: "02",
        title: "4 deep-learning models",
        desc: "1D-CNN, LSTM, CNN-LSTM (DeepConvLSTM) and an attention-based CNN-LSTM, built in PyTorch.",
      },
      {
        num: "03",
        title: "3 mitigation methods",
        desc: "Subject-wise normalisation, sensor augmentation (jitter, scaling, rotation), and the two combined.",
      },
      {
        num: "04",
        title: "987-run campaign",
        desc: "A resumable experiment campaign of about 35 GPU hours, with early stopping, class-weighted loss and 3 random seeds.",
      },
      {
        num: "05",
        title: "Statistical analysis",
        desc: "Wilcoxon signed-rank and Friedman tests with Kendall's W, bootstrap confidence intervals (10,000 resamples), rank-biserial effect sizes and Holm correction.",
      },
      {
        num: "06",
        title: "Automated tests",
        desc: "A test suite that checks train/test disjointness, data leakage, preprocessing scope, NaN handling and the statistical routines.",
      },
      {
        num: "07",
        title: "Interactive dashboard",
        desc: "A Streamlit dashboard to replay sensor windows, explore results and view integrity checks.",
      },
    ],

    // ── Results ──
    results_heading: "The gap is real, and its size depends on the data.",
    results_paragraph:
      "Each model was tested two ways. Record-wise split (P1): all participants' data is pooled and split randomly, the common and optimistic setup. Leave-one-subject-out (P2): each participant is held out in turn, the realistic setup for a real product. The difference between P1 and P2 is the cross-subject generalisation gap.",
    results_table: {
      columns: ["Dataset", "Accuracy gap (P1 → P2, macro-F1)", "Best model on unseen people"],
      rows: [
        ["UCI-HAR (30 people)", "2.3–3.4 points, significant for all 4 models", "1D-CNN, 0.935 macro-F1"],
        ["MHEALTH (10 people)", "11.3–21.9 points, significant for all 4 models", "1D-CNN, 0.882 macro-F1"],
        ["PAMAP2 (4 people)", "44.8–50.6 points, too few people for significance", "1D-CNN, 0.486 macro-F1"],
      ],
    },
    results_items: [
      "The gap was present in every dataset and every model. Its size depended heavily on the dataset.",
      "The simplest model (1D-CNN) ranked best on unseen people on all three datasets.",
      "Mitigations helped in some cases: combined normalisation and augmentation added +4.5 points on MHEALTH, and subject-wise normalisation added +14.5 points on PAMAP2. None passed all the pre-registered significance criteria after correction, and I report that result as it is.",
      "PAMAP2 has only 4 participants, so its numbers are indicative, not conclusive.",
    ],
    figures: [
      {
        src: "/assets/imgs/projects/hargap/rq1_p1_vs_p2.svg",
        alt: "Macro-F1 for four models on UCI-HAR, MHEALTH and PAMAP2, comparing record-wise (P1) and leave-one-subject-out (P2) testing",
        caption:
          "The gap: macro-F1 for every model when tested on people seen in training (P1, blue) and on completely unseen people (P2, orange). Small dots are individual held-out people.",
      },
      {
        src: "/assets/imgs/projects/hargap/rq3_mitigation_gains_cnn.svg",
        alt: "Gain from each mitigation method for the 1D-CNN on unseen people, with 95% bootstrap confidence intervals",
        caption:
          "Mitigations: gain from each method for the 1D-CNN on unseen people, with 95% bootstrap confidence intervals. The dashed line is the +2-point threshold set before the experiments.",
      },
      {
        src: "/assets/imgs/projects/hargap/confusion_p2_cnn_ucihar.svg",
        alt: "Confusion matrix for the 1D-CNN on unseen people in UCI-HAR",
        caption:
          "Where the 1D-CNN goes wrong on unseen people in UCI-HAR: most errors are between sitting and standing.",
      },
    ],

    // ── Engineering highlight and role ──
    solution_heading: "Finding a silent bug",
    solution_paragraph:
      "Early PAMAP2 results showed every model stuck at 1.4% macro-F1. I traced it to sensor dropouts stored as NaN values. Resampling had spread them into every window, so the models predicted a single class.",
    solution_items: [
      "Fixed the gap-repair step for sensor dropouts",
      "Added checks that reject non-finite data anywhere in the pipeline",
      "Wrote regression tests so the bug cannot return",
      "Redesigned the permutation test with a positive control, so a model that cannot learn no longer \"passes\" a leakage check",
    ],
    outcome_heading: "My role",
    outcome_paragraph:
      "I did all of it as the sole researcher and engineer, under academic supervision: research design, data engineering, modelling, experiment infrastructure, statistical analysis, testing and the dashboard. Built with Python, PyTorch (CUDA), NumPy, pandas, SciPy, scikit-learn, statsmodels, Matplotlib, Streamlit, pytest and YAML configs.",
    outcome_items: [
      "Deep learning for time-series",
      "Experimental design and avoiding data leakage",
      "Statistical hypothesis testing",
      "Reproducible ML pipelines",
      "Debugging ML systems",
      "Data visualisation",
    ],
    related_slugs: ["rag-mlops-pipeline"],
  },
  {
    // Public repo is a cleaned copy without client data (the original repo stays private).
    // Source data is real customer chats, so no salon or customer names. Not built yet:
    // always "In progress", never "live".
    slug: "salon-booking-agent",
    title: "Salon Booking Agent",
    category: "ai-agents",
    card_image: "/assets/imgs/projects/salon-booking-agent/salon-card.webp",
    hero_portrait_image: "/assets/imgs/projects/salon-booking-agent/salon-hero.webp",
    metric_label: "In progress",
    tags: ["n8n", "PostgreSQL", "pgvector", "Meta Graph API"],
    demo_url: "https://github.com/Shayan03447/salon-booking-agent",

    // ── Header ──
    eyebrow: "AI Agent · Automation · In progress",
    client_name: "Salon Booking Agent",
    tagline:
      "A multi-tenant AI agent that turns Instagram and Facebook ad DMs into deposit-verified salon bookings.",
    meta_client: "Three hair-braiding salons",
    meta_year: "2026",
    meta_role: "Solo: data analysis, system design, backend",
    meta_status: "In progress (demo build)",

    // ── Introduction: the problem ──
    intro_headline: "Every ad click becomes a DM.",
    intro_paragraph:
      "Hair-braiding salons get most of their customers from Instagram and Facebook ads. Every ad click becomes a DM: how much for boho braids? Are you free Friday? Staff answer by hand, slowly and inconsistently. Questions sent at night wait until morning, and those customers book somewhere else.",
    stat_1_num: "699",
    stat_1_label: "real DM conversations (9,490 messages) analysed before designing anything",
    stat_2_num: "85%",
    stat_2_label: "of messages were about price, booking, or hours and location",
    stat_3_num: "260 vs 5",
    stat_3_label: "appointments sent a \"confirmed\" card vs those with any deposit reply",

    // ── The approach ──
    process_title: "The LLM talks; code decides.",
    process_steps: [
      {
        num: "01",
        title: "Starting from real data",
        desc: "Python scripts parsed 699 real conversations from three salons, mined the prices and policies, and compared chats the business rated as handled well against those it rated as handled badly.",
      },
      {
        num: "02",
        title: "Code decides, not the model",
        desc: "The AI agent handles the conversation, but prices, availability, booking status and deposit status are decided only by code or by staff. Prices come only from a structured services table; when a price is unknown, the chat goes to a human.",
      },
      {
        num: "03",
        title: "One pipeline, many salons",
        desc: "Every salon runs through the same workflows. Each salon is a row of configuration (timezone, languages, deposit rules, business hours, locations), so onboarding a new client doesn't change any code.",
      },
      {
        num: "04",
        title: "Reserved is not confirmed",
        desc: "A booking starts as reserved, with a hold that expires. It becomes confirmed only after staff verify the deposit through a signed one-time link.",
      },
      {
        num: "05",
        title: "Specification first",
        desc: "A full requirements document before any workflow: success metrics (zero tolerance for invented prices, cross-salon leaks or duplicate replies), retry policy, monitoring, privacy, acceptance tests and a demo → pilot → production release plan.",
      },
    ],

    // ── What the data showed + architecture ──
    results_label: "Findings & architecture",
    results_heading: "What 699 real conversations showed.",
    results_paragraph:
      "Every finding became a rule the system enforces in code, not just an instruction in the prompt.",
    results_items: [
      "85% of messages were about price, booking, or hours and location, all of which can be automated.",
      "260 appointments were sent a \"confirmed\" card, but only 5 showed any deposit reply. That gap was the salons' biggest source of no-shows and lost revenue.",
      "183 confirmation cards listed two addresses at once, which left customers unsure where to go.",
    ],
    figures: [
      {
        src: "/assets/imgs/projects/salon-booking-agent/architecture.svg",
        alt: "Architecture of the salon booking agent: customer DMs pass through ingest, a processor running the AI agent, and a sender that delivers one reply, with PostgreSQL as the source of truth and staff approving deposits.",
        caption:
          "Architecture: customer DMs pass through ingest, a processor running the AI agent, and a sender that delivers one reply. PostgreSQL is the source of truth, and staff approve deposits.",
      },
    ],

    // ── Engineering highlights and status ──
    solution_heading: "Engineering highlights",
    solution_items: [
      "The database rules out double booking: a PostgreSQL EXCLUDE constraint on time ranges per chair stops overlapping bookings even if application code has a bug",
      "Exactly one reply per message burst: each event is stored once, processed after a short quiet period under a per-conversation lock, and deduplicated in an outbox",
      "Salons can't see each other's data: the salon ID comes from the verified webhook, never from model output",
      "No silent failures: every failure ends in a visible state with an owner and an alert",
      "Safe schema changes: a migration runner that checksums every file and uses a Postgres advisory lock",
      "RAG for policies only: FAQs, aftercare and policies are searched per salon with pgvector; prices are kept out of the vector store",
    ],
    outcome_heading: "Status and next steps",
    outcome_paragraph:
      "Next comes a pilot with a real salon. Built with n8n, PostgreSQL 16, pgvector, OpenAI (chat + embeddings), Python (psycopg, pypdf), Docker Compose, Meta Graph API (Messenger / Instagram) and Streamlit (demo simulator).",
    outcome_items: [
      "Done: data analysis and the requirements document",
      "Done: the PostgreSQL schema (9 migrations)",
      "Done: the Dockerised n8n + Postgres stack",
      "Done: knowledge bases for two salons",
      "In progress: the n8n workflows (ingest, processor, sender, staff actions, sweeper)",
      "In progress: a Streamlit simulator that plays both the customer and the salon staff, for a recorded end-to-end demo",
    ],
    related_slugs: ["ai-support-agent-social-dms"],
  },
  {
    slug: "ai-support-agent-social-dms",
    title: "AI Support Agent for Social DMs",
    category: "ai-agents",
    card_image: "/assets/imgs/pages/img-107.webp",
    metric_label: "Customer Support",
    tags: ["RAG", "LangGraph", "Instagram + Facebook", "Python"],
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
