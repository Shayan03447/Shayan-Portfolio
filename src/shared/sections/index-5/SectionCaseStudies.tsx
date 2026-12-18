import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import PortfolioCard4 from "@/shared/cards/PortfolioCard4";
import { detailPath, type CaseStudy } from "@/lib/content";
import { CASE_STUDIES } from "@/content/caseStudies";

// Home 5 - Case studies (last section, after the testimonials). Cards come from src/content/caseStudies.ts
// and open the full case study page.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const HOME_LIMIT = 4;

const FOOTER_TAGS = [
    "[ AI-powered ]",
    "[ Business-focused ]",
    "[ Build for growth ]",
    "[ Client-centric ]",
    "[ Future-ready ]",
];

// The card's big number. Uses `metric_value` + `metric_label` when set (e.g. "70+"),
// otherwise the first stat that is a plain number (e.g. "699").
function headlineStat(cs: CaseStudy) {
    const parse = (num: string | null | undefined) => num?.match(/^([\d.,]+)([%+]?)$/);
    const own = parse(cs.metric_value);
    if (own) return { value: Number(own[1].replace(/,/g, "")), suffix: own[2], label: cs.metric_label };
    const stats = [
        { num: cs.stat_1_num, label: cs.stat_1_label },
        { num: cs.stat_2_num, label: cs.stat_2_label },
        { num: cs.stat_3_num, label: cs.stat_3_label },
    ];
    for (const s of stats) {
        const m = parse(s.num);
        if (m) return { value: Number(m[1].replace(/,/g, "")), suffix: m[2], label: s.label ?? "" };
    }
    return { value: 0, suffix: "", label: cs.metric_label };
}

export default function SectionCaseStudies() {
    // Read straight from the local file so the cards exist before the scroll animations start.
    // Home shows the first HOME_LIMIT; "All case studies" opens the full list.
    const items = [...CASE_STUDIES].sort((a, b) => a.sort_order - b.sort_order).slice(0, HOME_LIMIT);

    if (!items.length) return null;

    return (
        <div className="bg-neutral-50 pt-3">
            <div className="container-2200">
                <section className="sec-4-home-5 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
                    <div className="container">
                        <div className="row g-4 align-items-end">
                            <div className="col-lg-7">
                                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">CASE STUDIES</span>
                                        <span className="text-2">CASE STUDIES</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                                <h2 className="reveal-text mb-0">
                                    <RevealText>The full story</RevealText>
                                </h2>
                            </div>
                            <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                                <div
                                    className="at-btn-group at_fade_anim"
                                    data-delay=".4"
                                    data-fade-from="bottom"
                                    data-ease="bounce"
                                >
                                    <Link className="at-btn-circle" to="/case-studies" aria-label="All case studies">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                    <Link className="at-btn z-index-1" to="/case-studies">
                                        All case studies
                                    </Link>
                                    <Link className="at-btn-circle" to="/case-studies" aria-label="All case studies">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container pt-70">
                        <div className="row g-4">
                            {items.map((cs) => {
                                const stat = headlineStat(cs);
                                return (
                                    <div key={cs.slug} className="col-lg-6">
                                        <PortfolioCard4
                                            img={cs.card_image}
                                            alt={cs.title}
                                            href={detailPath("case-study", cs.slug)}
                                            metricPrefix=""
                                            metricValue={stat.value}
                                            metricSuffix={stat.suffix}
                                            metricLabel={stat.label}
                                            tags={cs.tags}
                                            title={cs.title}
                                            linkText="READ CASE STUDY"
                                        />
                                    </div>
                                );
                            })}
                        </div>

                        <div className="row pt-100">
                            <div className="col-12">
                                <div
                                    className="d-flex flex-wrap align-items-center justify-content-lg-between justify-content-center pb-30 gap-md-4 gap-2 at_fade_anim"
                                    data-fade-from="bottom"
                                    data-duration="2"
                                >
                                    {FOOTER_TAGS.map((tag) => (
                                        <p key={tag} className="neutral-900 mb-0">
                                            {tag}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
