import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { detailPath, getCaseStudies, type CaseStudy } from "@/lib/content";

// Case Studies list: one large card per entry in src/content/caseStudies.ts.

const ARROW = (
    <svg width="14" height="14" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const stats = (cs: CaseStudy) =>
    [
        { num: cs.stat_1_num, label: cs.stat_1_label },
        { num: cs.stat_2_num, label: cs.stat_2_label },
        { num: cs.stat_3_num, label: cs.stat_3_label },
    ].filter((s) => s.num);

function CaseStudyCard({ cs, index }: { cs: CaseStudy; index: number }) {
    const href = detailPath("case-study", cs.slug);
    return (
        <article className="row g-4 g-lg-5 align-items-center py-5 border-top-100">
            <div className={`col-lg-6 ${index % 2 ? "order-lg-2" : ""}`}>
                <Link to={href} className="d-block rounded-4 overflow-hidden at-image-hover" aria-label={cs.title}>
                    <img
                        className="w-100 img-cover anim-zoomin"
                        style={{ aspectRatio: "16 / 10" }}
                        src={cs.card_image}
                        alt={cs.title}
                        width={1600}
                        height={1000}
                        loading="lazy"
                    />
                </Link>
            </div>
            <div className="col-lg-6">
                {cs.eyebrow && (
                    <span className="d-block fz-font-label text-uppercase fw-600 neutral-500 mb-20">{cs.eyebrow}</span>
                )}
                <h2 className="fz-font-3xl fw-500 neutral-950 mb-20">
                    <Link to={href}>{cs.title}</Link>
                </h2>
                {cs.tagline && <p className="fz-font-lg neutral-500 mb-30">{cs.tagline}</p>}
                {stats(cs).length > 0 && (
                    <div className="row g-3 mb-40">
                        {stats(cs).map((s) => (
                            <div key={s.label} className="col-4">
                                <span className="d-block fz-font-2xl fw-600 neutral-950 lh-1 mb-2">{s.num}</span>
                                <span className="d-block fz-font-sm neutral-500">{s.label}</span>
                            </div>
                        ))}
                    </div>
                )}
                <Link
                    to={href}
                    className="sec-1-portfolio-details-3__demo d-inline-flex align-items-center gap-2 bg-neutral-950 rounded-pill"
                >
                    <span className="fz-font-md fw-500">Read case study</span>
                    {ARROW}
                </Link>
            </div>
        </article>
    );
}

export default function CaseStudiesPage() {
    const [items, setItems] = useState<CaseStudy[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCaseStudies()
            .then(setItems)
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            <PageMeta title="Shayan - Case Studies" />
            <section className="overflow-hidden pt-150 pb-120">
                <div className="container">
                    <div className="row g-4 align-items-end mb-60">
                        <div className="col-lg-8">
                            <span className="d-block fz-font-label text-uppercase fw-600 neutral-500 mb-20">Case studies</span>
                            <h1 className="fz-ds-1 fw-500 mb-30">How I solve real problems</h1>
                            <p className="fz-font-lg neutral-900 mb-0">
                                In-depth stories of AI systems I&apos;ve analysed, designed and built: the problem,
                                the approach, and what changed for the business.
                            </p>
                        </div>
                    </div>

                    {!loading && items.length === 0 && (
                        <p className="fz-font-lg neutral-500 border-top-100 pt-50">New case studies are on the way.</p>
                    )}
                    {items.map((cs, i) => (
                        <CaseStudyCard key={cs.slug} cs={cs} index={i} />
                    ))}
                </div>
            </section>
        </>
    );
}
