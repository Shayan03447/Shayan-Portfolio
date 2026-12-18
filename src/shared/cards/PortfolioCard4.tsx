import { Link } from "react-router-dom";
import OdometerCounter from "@/shared/elements/OdometerCounter";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

/** Internal routes use the router; full URLs (e.g. GitHub) open in a new tab. */
function CardLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
    if (/^https?:\/\//.test(href)) {
        return (
            <a href={href} className={className} target="_blank" rel="noopener noreferrer">
                {children}
            </a>
        );
    }
    return (
        <Link to={href} className={className}>
            {children}
        </Link>
    );
}

export type PortfolioCard4Props = {
    classList?: string;
    img: string;
    alt: string;
    href: string;
    metricPrefix: string;
    /** A real figure, or null to show the label alone (never a list position). */
    metricValue: number | null;
    metricLabel: string;
    metricSuffix?: string;
    tags: string[];
    title: string;
    linkText: string;
};

export default function PortfolioCard4({
    classList = "",
    img,
    alt,
    href,
    metricPrefix,
    metricValue,
    metricLabel,
    metricSuffix = "%",
    tags,
    title,
    linkText,
}: PortfolioCard4Props) {
    return (
        <div
            className={`card_case__studies-list card_case__studies-list--row ${classList}`.trim()}
        >
            <div className="card_case__studies-card card_case__studies-card--overlay bg-neutral-100">
                <div className="card_case__studies-visual anim-zoomin">
                    <CardLink href={href}>
                        <img src={img} alt={alt} width={600} height={400} loading="lazy" />
                    </CardLink>
                    <div className="card_case__studies-metric-overlay">
                        {metricValue !== null && (
                            <div className="h4 as-heading card_case__studies-metric-value">
                                <OdometerCounter
                                    count={metricValue}
                                    prefix={metricPrefix}
                                    suffix={metricSuffix}
                                />
                            </div>
                        )}
                        <span className="card_case__studies-metric-label">{metricLabel}</span>
                    </div>
                    <div className="card_case__studies-tags-overlay">
                        {tags.map((tag, j) => (
                            <span key={j} className="card_case__studies-tag">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="card_case__studies-footer mt-10 bg-neutral-0">
                    <h3 className="h5 card_case__studies-footer-title neutral-900">
                        <CardLink href={href}>{title}</CardLink>
                    </h3>
                    <CardLink href={href} className="card_case__studies-link neutral-900">
                        <span className="neutral-900"> {linkText}</span>
                        {PLUS_ICON}
                    </CardLink>
                </div>
            </div>
        </div>
    );
}
