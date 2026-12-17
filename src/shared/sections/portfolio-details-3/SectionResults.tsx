import { useCaseStudy } from "./CaseStudyContext";

// Results: a short summary, an optional table, key findings and full-width charts.
// Charts are shown whole (object-fit: contain), never cropped like the gallery.
export default function SectionResults() {
    const { data: cs, loading } = useCaseStudy();
    if (loading || !cs) return null;
    const hasContent = cs.results_heading || cs.results_table || cs.results_items.length || cs.figures.length;
    if (!hasContent) return null;

    return (
        <section className="sec-results-portfolio-details-3 pt-100 pb-100">
            <div className="container">
                <div className="row mb-50">
                    <div className="col-12">
                        <div className="sec-3-portfolio-details-3__eyebrow d-flex align-items-center gap-2 at_fade_anim" data-fade-from="left" data-delay=".05">
                            <span className="sec-3-portfolio-details-3__plus" aria-hidden="true"></span>
                            <h2 className="h6 fw-600 mb-0">{cs.results_label ?? "Results"}</h2>
                        </div>
                    </div>
                </div>

                {(cs.results_heading || cs.results_paragraph) && (
                    <div className="row g-4 mb-50">
                        <div className="col-lg-5">
                            {cs.results_heading && (
                                <h3 className="fz-font-3xl fw-500 neutral-950 mb-0">{cs.results_heading}</h3>
                            )}
                        </div>
                        <div className="col-lg-7">
                            {cs.results_paragraph && (
                                <p className="fz-font-lg neutral-500 mb-0">{cs.results_paragraph}</p>
                            )}
                        </div>
                    </div>
                )}

                {cs.results_table && (
                    <div className="table-responsive mb-50">
                        <table className="table align-middle mb-0 fz-font-md">
                            <thead>
                                <tr>
                                    {cs.results_table.columns.map((c) => (
                                        <th key={c} scope="col" className="fw-600 neutral-500 text-uppercase fz-font-label py-3">
                                            {c}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {cs.results_table.rows.map((row) => (
                                    <tr key={row[0]}>
                                        {row.map((cell, i) =>
                                            i === 0 ? (
                                                <th key={i} scope="row" className="fw-600 neutral-950 py-3">{cell}</th>
                                            ) : (
                                                <td key={i} className="neutral-900 py-3">{cell}</td>
                                            ),
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {cs.results_items.length > 0 && (
                    <ul className="sec-6-portfolio-details-3__list ps-0 mb-60">
                        {cs.results_items.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                )}

                {cs.figures.map((f) => (
                    <figure key={f.src} className="mb-50">
                        <div className="bg-white border-100 rounded-4 p-3 p-md-4">
                            <img src={f.src} alt={f.alt} className="d-block mx-auto" style={{ width: "100%", height: "auto", maxHeight: 640, objectFit: "contain" }} loading="lazy" />
                        </div>
                        <figcaption className="fz-font-md neutral-500 mt-3">{f.caption}</figcaption>
                    </figure>
                ))}
            </div>
        </section>
    );
}
