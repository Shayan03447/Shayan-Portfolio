// Reads site content from the local files in src/content.
//   Projects      (Portfolio page)    → src/content/projects.ts
//   Case studies  (Case Studies page) → src/content/caseStudies.ts
//   Blog posts    (Blog page)         → src/content/blogPosts.ts
// The functions return Promises so pages can treat them like data loading.

import { BLOG_POSTS } from "@/content/blogPosts";
import { CASE_STUDIES } from "@/content/caseStudies";
import { PROJECTS } from "@/content/projects";
import type { CaseStudy } from "@/content/types";

export type { BlogPost, CaseStudy, GalleryCell, ProcessStep } from "@/content/types";

/** Which collection a detail page reads from. */
export type ContentKind = "project" | "case-study";

const bySortOrder = <T extends { sort_order: number }>(a: T, b: T) => a.sort_order - b.sort_order;
const collection = (kind: ContentKind): CaseStudy[] => (kind === "project" ? PROJECTS : CASE_STUDIES);

/** Page address for one entry of a collection. */
export const detailPath = (kind: ContentKind, slug: string) =>
  kind === "project" ? `/portfolio-details-3/${slug}` : `/case-studies/${slug}`;

// ── Blog ──
export async function getBlogPosts() {
  return [...BLOG_POSTS].sort(bySortOrder);
}

export async function getBlogPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

// ── Projects and case studies ──
// Synchronous versions, for the first render: the content is local, so lists can appear in
// the first frame instead of one frame later (which pushed the page below them down).
export const listProjects = () => [...PROJECTS].sort(bySortOrder);
export const listCaseStudies = () => [...CASE_STUDIES].sort(bySortOrder);

export async function getProjects() {
  return [...PROJECTS].sort(bySortOrder);
}

export async function getCaseStudies() {
  return [...CASE_STUDIES].sort(bySortOrder);
}

/** Synchronous lookup, used for the first render so a detail page does not appear one frame late. */
export function findEntry(kind: ContentKind, slug?: string) {
  const items = collection(kind);
  return (slug ? items.find((c) => c.slug === slug) : items[0]) ?? null;
}

export async function getEntry(kind: ContentKind, slug?: string) {
  return findEntry(kind, slug);
}

export async function getRelated(kind: ContentKind, slugs: string[]) {
  return collection(kind).filter((c) => slugs.includes(c.slug));
}

/** "2026-07-03" → "July 3, 2026"; empty or invalid dates give "". */
export function formatDate(iso: string) {
  const d = new Date(iso);
  if (!iso || Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}
