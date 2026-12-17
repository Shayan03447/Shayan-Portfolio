// Shapes of the content shown on the Portfolio and Blog pages.
// The data itself lives in caseStudies.ts and blogPosts.ts next to this file.

export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  category_filter: string;
  title: string;
  excerpt: string;
  author: string;
  author_avatar: string | null;
  published_at: string;
  cover_image: string;
  hero_image: string | null;
  intro_heading: string | null;
  body_html: string | null;
  gallery_images: { url: string; alt: string }[];
  tags: string[];
  prev_slug: string | null;
  prev_title: string | null;
  next_slug: string | null;
  next_title: string | null;
  sort_order: number;
}

export interface GalleryCell {
  src: string;
  alt: string;
  size: "large" | "small";
}

/** A chart or figure shown in full (never cropped) in the Results block. */
export interface Figure {
  src: string;
  alt: string;
  caption: string;
}

/** A simple table shown in the Results block. */
export interface ResultsTable {
  columns: string[];
  rows: string[][];
}

export interface ProcessStep {
  num: string;
  title: string;
  desc: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  category: string;
  card_image: string;
  title: string;
  metric_prefix: string;
  metric_value: string;
  metric_label: string;
  tags: string[];
  is_featured: boolean;
  /** Shorter title for the large featured card; falls back to title. */
  featured_title: string | null;
  featured_description: string | null;
  featured_image: string | null;
  featured_video_url: string | null;
  featured_metric_2_prefix: string | null;
  featured_metric_2_value: string | null;
  featured_metric_2_label: string | null;
  featured_tags: string[];
  eyebrow: string | null;
  client_name: string | null;
  tagline: string | null;
  demo_url: string | null;
  hero_portrait_image: string | null;
  meta_client: string | null;
  meta_year: string | null;
  meta_role: string | null;
  meta_duration: string | null;
  /** Shown as "Status" in the page header, e.g. "In progress". */
  meta_status: string | null;
  intro_headline: string | null;
  intro_paragraph: string | null;
  stat_1_num: string | null;
  stat_1_label: string | null;
  stat_2_num: string | null;
  stat_2_label: string | null;
  stat_3_num: string | null;
  stat_3_label: string | null;
  gallery_images: GalleryCell[];
  process_title: string | null;
  process_steps: ProcessStep[];
  quote_image: string | null;
  quote_text: string | null;
  quote_author: string | null;
  quote_role: string | null;
  solution_heading: string | null;
  solution_paragraph: string | null;
  solution_items: string[];
  outcome_heading: string | null;
  outcome_paragraph: string | null;
  outcome_items: string[];
  closing_image: string | null;
  /** Title above the results block; defaults to "Results". */
  results_label: string | null;
  results_heading: string | null;
  results_paragraph: string | null;
  results_table: ResultsTable | null;
  results_items: string[];
  figures: Figure[];
  related_slugs: string[];
  sort_order: number;
}
