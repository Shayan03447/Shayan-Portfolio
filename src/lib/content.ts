// Reads Portfolio and Blog content from the local files in src/content.
// These used to be Supabase queries; they keep the same names and return
// Promises so the pages that call them did not need to change.

import { BLOG_POSTS } from "@/content/blogPosts";
import { CASE_STUDIES } from "@/content/caseStudies";

export type { BlogPost, CaseStudy, GalleryCell, ProcessStep } from "@/content/types";

const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;

export async function getBlogPosts() {
  return [...BLOG_POSTS].sort(bySortOrder);
}

export async function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function getCaseStudies() {
  return [...CASE_STUDIES].sort(bySortOrder);
}

export async function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug) ?? null;
}

export async function getRelatedCaseStudies(slugs: string[]) {
  return CASE_STUDIES.filter((c) => slugs.includes(c.slug));
}

/** "2026-07-03" → "July 3, 2026"; empty or invalid dates give "". */
export function formatDate(iso: string) {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
