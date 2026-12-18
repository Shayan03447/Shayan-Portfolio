import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

// Contact page - Get in touch

// Messages are emailed to Shayan through FormSubmit (formsubmit.co).
// The first message sent from the live site triggers a one-time activation email to this address.
const CONTACT_EMAIL = "shayanali03447@gmail.com";
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

type FormStatus = "idle" | "sending" | "sent" | "error" | "offline" | "timeout" | "invalid";

// Give up on a stuck request after this long, so the button never spins forever.
const SEND_TIMEOUT_MS = 15000;

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const SCROLL_ROTATE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" fill="none">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M53.5715 0H46.4286V41.3778L17.17 12.1193L12.1193 17.17L41.3778 46.4286H0V53.5715H41.3778L12.1193 82.83L17.17 87.8805L46.4286 58.622V100H53.5715V58.622L82.83 87.8805L87.8805 82.83L58.622 53.5715H100V46.4286H58.622L87.8805 17.17L82.83 12.1193L53.5715 41.3778V0Z"
            fill="currentColor"
        />
    </svg>
);

const OFFICE_ICON_1 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 40V20H0L20 0L40 20V40H20Z" fill="currentColor" />
        <path d="M0 20L20 40H0V20Z" fill="currentColor" />
    </svg>
);

const OFFICE_ICON_2 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
        <path d="M20 20V10L30 0H40V10L30 20H20Z" fill="currentColor" />
        <path d="M20 30V20H10L20 10L10 0H0V20H10L0 30V40H10L20 30Z" fill="currentColor" />
        <path d="M20 30L30 40H40V20H30L20 30Z" fill="currentColor" />
    </svg>
);

const SOCIAL_ITEMS = [
    {
        label: "GitHub",
        href: "https://github.com/Shayan03447",
        ariaLabel: "GitHub",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                    d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z"
                    fill="currentColor"
                />
            </svg>
        ),
    },
];

const OFFICES = [
    {
        icon: OFFICE_ICON_1,
        title: "Based in",
        address: "Lahore,",
        city: "Pakistan",
        phone: "+923158727970",
        phoneHref: "tel:+923158727970",
        email: "shayanali03447@gmail.com",
        emailHref: "mailto:shayanali03447@gmail.com",
    },
    {
        icon: OFFICE_ICON_2,
        title: "Working with",
        address: "Clients worldwide,",
        city: "fully remote",
        phone: "+923158727970",
        phoneHref: "tel:+923158727970",
        email: "shayanali03447@gmail.com",
        emailHref: "mailto:shayanali03447@gmail.com",
    },
];

export default function Section4({ classList = "" }: { classList?: string }) {
    const [status, setStatus] = useState<FormStatus>("idle");
    const [invalidField, setInvalidField] = useState<"" | "name" | "message">("");

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (status === "sending") return; // no double sends
        const form = e.currentTarget;
        // Trim everything: "required" alone lets a message of only spaces through.
        const data = Object.fromEntries(
            Array.from(new FormData(form).entries(), ([key, value]) => [key, String(value).trim()]),
        );

        const blank = !data.name ? "name" : !data.message ? "message" : "";
        setInvalidField("");
        if (blank) {
            setInvalidField(blank);
            setStatus("invalid");
            (form.elements.namedItem(blank) as HTMLElement | null)?.focus();
            return;
        }
        if (!navigator.onLine) {
            setStatus("offline");
            return;
        }

        setStatus("sending");
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), SEND_TIMEOUT_MS);
        try {
            const res = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    ...data,
                    _subject: `New portfolio message from ${data.name}`,
                    _template: "table",
                    _captcha: "false",
                }),
                signal: controller.signal,
            });
            const json = await res.json().catch(() => ({}));
            if (!res.ok || json.success === "false" || json.success === false) throw new Error("send failed");
            form.reset();
            setStatus("sent");
        } catch {
            // The typed message stays in the form in every failure case.
            if (controller.signal.aborted) setStatus("timeout");
            else if (!navigator.onLine) setStatus("offline");
            else setStatus("error");
        } finally {
            window.clearTimeout(timer);
        }
    }

    return (
        <section className={`sec-4-about pt-120 pb-120 ${classList}`.trim()}>
            <div className="container">
                <div className="row g-4 align-items-end mb-50">
                    <div className="col-lg-6">
                        <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">contact</span>
                                <span className="text-2">contact</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h1 className="alt-section-title fz-ds-1 lh-1 fw-500 mb-30 reveal-text mb-0">
                            <RevealText>Get in touch</RevealText>
                        </h1>
                    </div>
                    <div className="col-xxl-4 col-lg-6 col-md-8 ms-lg-auto text-lg-end">
                        <div className="scroll-rotate d-lg-inline-block d-none">{SCROLL_ROTATE_SVG}</div>
                        <p className="fz-font-lg pt-lg-4 mb-0">
                            Tell me about your project or the problem you want solved. <br />
                            I reply within 1–2 business days.
                        </p>
                    </div>
                </div>

                <div className="row">
                    <div className="col-xxl-4 col-lg-5">
                        <div className="row g-4">
                            {OFFICES.map((office, i) => (
                                <div key={i} className="col-lg-12 col-md-6">
                                    <div className={`d-flex gap-4 ${i === 1 ? "pt-lg-5" : ""}`}>
                                        <div className="icon">{office.icon}</div>
                                        <div>
                                            <h6 className="fw-600">{office.title}</h6>
                                            <div className="d-flex flex-wrap gap-md-5 gap-4">
                                                <span className="fz-font-md neutral-500">
                                                    {office.address}
                                                    <br className="d-block" />
                                                    {office.city}
                                                    <br className="d-block" />
                                                    Phone:{" "}
                                                    <span className="neutral-900">
                                                        <Link to={office.phoneHref}>{office.phone}</Link>
                                                    </span>
                                                    <br className="d-block" />
                                                    Email:{" "}
                                                    <span className="neutral-900">
                                                        <Link to={office.emailHref}>{office.email}</Link>
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="row">
                            <div className="col-xxl-6 col-lg-8 mx-auto">
                                <ul className="at-social-list list-unstyled d-flex flex-wrap gap-md-4 gap-3 pt-50">
                                    {SOCIAL_ITEMS.map((item, i) => (
                                        <li key={i}>
                                            <Link
                                                to={item.href}
                                                className="at-social__link d-flex align-items-center gap-2"
                                                aria-label={item.ariaLabel}
                                            >
                                                {item.icon}
                                                <span className="fw-500">{item.label}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="col-lg-3 col-md-4" />
                        </div>
                    </div>
                    <div className="col-xxl-8 col-lg-7 ms-auto pt-lg-0 pt-30">
                        <form className="sec-4-about-form" onSubmit={handleSubmit}>
                            {/* Honeypot: hidden from people, filled in by spam bots */}
                            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" style={{ display: "none" }} aria-hidden="true" />
                            <div className="sec-4-about-form__field">
                                <input
                                    type="text"
                                    className="sec-4-about-form__input"
                                    name="name"
                                    placeholder="Your name *"
                                    required
                                    maxLength={100}
                                    autoComplete="name"
                                    aria-label="Your name"
                                    aria-invalid={invalidField === "name" || undefined}
                                    aria-describedby={invalidField === "name" ? "contact-form-feedback" : undefined}
                                />
                            </div>
                            <div className="sec-4-about-form__field">
                                <input
                                    type="email"
                                    className="sec-4-about-form__input"
                                    name="email"
                                    placeholder="Your email *"
                                    required
                                    maxLength={254}
                                    autoComplete="email"
                                    aria-label="Your email"
                                />
                            </div>
                            <div className="sec-4-about-form__field">
                                <input
                                    type="tel"
                                    className="sec-4-about-form__input"
                                    name="phone"
                                    placeholder="Your phone (optional)"
                                    maxLength={30}
                                    autoComplete="tel"
                                    aria-label="Your phone"
                                />
                            </div>
                            <div className="sec-4-about-form__field">
                                <textarea
                                    className="sec-4-about-form__input sec-4-about-form__textarea"
                                    name="message"
                                    placeholder="Your message *"
                                    rows={5}
                                    required
                                    maxLength={5000}
                                    aria-label="Your message"
                                    aria-invalid={invalidField === "message" || undefined}
                                    aria-describedby={invalidField === "message" ? "contact-form-feedback" : undefined}
                                />
                            </div>
                            <div className="sec-4-about-form__actions">
                                <button type="submit" className="sec-4-about-form__btn at-btn" disabled={status === "sending"}>
                                    <span>
                                        <span className="text-1 text-capitalize">{status === "sending" ? "Sending..." : "Send Message"}</span>
                                        <span className="text-2 text-capitalize">{status === "sending" ? "Sending..." : "Send Message"}</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </button>
                            </div>
                            {status === "sent" && (
                                <p className="fw-500 neutral-900 mb-2" role="status">
                                    Thanks, your message has been sent. I&apos;ll get back to you by email.
                                </p>
                            )}
                            {(status === "error" || status === "offline" || status === "timeout" || status === "invalid") && (
                                <p id="contact-form-feedback" className="fw-500 mb-2" role="alert" style={{ color: "#b42318" }}>
                                    {status === "invalid" && (invalidField === "name" ? "Please add your name." : "Please write a short message.")}
                                    {status === "offline" && "You seem to be offline. Your message is still here: send it again once you’re connected."}
                                    {status === "timeout" && "Sending is taking too long. Your message is still here: try again, or email me directly."}
                                    {status === "error" && "Your message couldn’t be sent. Your text is still here: try again, or email me directly."}
                                    {status !== "invalid" && (
                                        <>
                                            {" "}
                                            <a href={`mailto:${CONTACT_EMAIL}`} className="sec-4-about-form__link">{CONTACT_EMAIL}</a>
                                        </>
                                    )}
                                </p>
                            )}
                            <p className="sec-4-about-form__disclaimer">
                                Your details are only used to reply to your message.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
