import PageMeta from "@/seo/PageMeta";
import type { ContentKind } from "@/lib/content";
import { CaseStudyProvider } from "@/shared/sections/portfolio-details-3/CaseStudyContext";
import Section1 from "@/shared/sections/portfolio-details-3/Section1";
import Section2 from "@/shared/sections/portfolio-details-3/Section2";
import Section3 from "@/shared/sections/portfolio-details-3/Section3";
import Section4 from "@/shared/sections/portfolio-details-3/Section4";
import Section5 from "@/shared/sections/portfolio-details-3/Section5";
import Section6 from "@/shared/sections/portfolio-details-3/Section6";
import Section7 from "@/shared/sections/portfolio-details-3/Section7";
import Section8 from "@/shared/sections/portfolio-details-3/Section8";
import SectionResults from "@/shared/sections/portfolio-details-3/SectionResults";
import { useCaseStudy } from "@/shared/sections/portfolio-details-3/CaseStudyContext";

// Browser tab / search title: the project's own name, so every detail page is distinguishable.
function DetailMeta({ kind }: { kind: ContentKind }) {
  const { data } = useCaseStudy();
  const fallback = kind === "case-study" ? "Case Study" : "Project";
  return <PageMeta title={data?.title ? `${data.title} | Shayan` : `${fallback} | Shayan`} description={data?.tagline ?? undefined} />;
}

// Detail page for a project (/portfolio-details-3/:slug) or a case study (/case-studies/:slug).
export default function PortfolioDetails3Page({ kind = "project" }: { kind?: ContentKind }) {
  return (
    <CaseStudyProvider kind={kind}>
      <DetailMeta kind={kind} />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <SectionResults />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
    </CaseStudyProvider>
  );
}
