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
