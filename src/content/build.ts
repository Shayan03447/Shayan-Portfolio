import type { CaseStudy } from "./types";

// Shared helper for projects.ts and caseStudies.ts: fills every field you leave
// out with an empty value, so an entry only needs the fields you actually have.

export type Draft = Pick<CaseStudy, "slug" | "title" | "category" | "card_image"> & Partial<CaseStudy>;

export function build(d: Draft, i: number): CaseStudy {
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
