import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export type PortfolioCard3Props = {
    classList?: string;
    category?: string;
    link: string;
    img: string;
    title: string;
    metricPrefix: string;
    metricValue: string;
    metricLabel: string;
    tags: string[];
};

const isExternal = (href: string) => /^https?:\/\//.test(href);

export default function PortfolioCard3({
    classList = "",
    category = "",
    link,
    img,
    title,
    metricPrefix,
    metricValue,
    metricLabel,
    tags,
}: PortfolioCard3Props) {
    const ext = isExternal(link) ? { target: "_blank", rel: "noopener noreferrer" } : {};
    return (
        <div
            className={`card_case__studies-list card_case__studies card_case__studies-list--row ${classList}`.trim()}
            data-category={category || undefined}
        >
            <div className="card_case__studies-card card_case__studies-card--overlay">
                <div className="card_case__studies-visual">
                    <Link to={link} {...ext}>
                        <img
                            src={img}
                            alt={title}
                            width={600}
                            height={400}
                            className="w-100 h-100 img-cover" loading="lazy" />
                    </Link>
                    <div className="card_case__studies-metric-overlay">
                        {metricValue !== "" && (
                            <div className="h4 as-heading card_case__studies-metric-value mb-0">
                                <OdometerCounter
                                    count={Number(metricValue) || 0}
                                    prefix={metricPrefix}
                                    suffix="%"
                                />
                            </div>
                        )}
                        <span className="card_case__studies-metric-label">{metricLabel}</span>
                    </div>
                    <div className="card_case__studies-tags-overlay">
                        {tags.map((tag) => (
                            <span key={tag} className="card_case__studies-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="card_case__studies-footer mt-10">
                    <h3 className="h5 card_case__studies-footer-title">
                        <Link to={link} {...ext}>{title}</Link>
                    </h3>
                    <Link to={link} {...ext} className="card_case__studies-link text-white">
                        <span className="text-white text-nowrap">{isExternal(link) ? "View on GitHub" : "View project"}</span>
                        {PLUS_ICON}
                    </Link>
                </div>
            </div>
        </div>
    );
}
