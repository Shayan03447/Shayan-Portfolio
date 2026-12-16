import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { detailPath, getEntry, type CaseStudy, type ContentKind } from "@/lib/content";

interface CaseStudyCtx {
  data: CaseStudy | null;
  loading: boolean;
  kind: ContentKind;
}

const Ctx = createContext<CaseStudyCtx>({ data: null, loading: true, kind: "project" });

/**
 * Loads one entry for a detail page. `kind` picks the collection:
 * "project" (Portfolio, /portfolio-details-3/:slug) or
 * "case-study" (Case Studies, /case-studies/:slug).
 * Without a slug in the address, the first entry is shown. If the slug lives in
 * the other collection (an old link), the visitor is sent to its real address.
 */
export function CaseStudyProvider({ kind = "project", children }: { kind?: ContentKind; children: React.ReactNode }) {
  const { slug } = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<CaseStudy | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    (async () => {
      const found = await getEntry(kind, slug);
      if (!found && slug) {
        const other: ContentKind = kind === "project" ? "case-study" : "project";
        if (await getEntry(other, slug)) {
          navigate(detailPath(other, slug), { replace: true });
          return;
        }
      }
      if (!cancelled) {
        setData(found);
        setLoading(false);
      }
    })().catch(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [kind, slug, navigate]);

  return <Ctx.Provider value={{ data, loading, kind }}>{children}</Ctx.Provider>;
}

export function useCaseStudy() {
  return useContext(Ctx);
}
