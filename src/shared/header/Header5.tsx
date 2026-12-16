import { Link, NavLink } from "react-router-dom";

const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/portfolio-3", label: "Portfolio" },
    { to: "/case-studies", label: "Case Studies" },
    { to: "/contact-2", label: "Contact" },
];

export default function Header5() {
    return (
        <header>
            <div className="container-1136 at-header-spacing bg-neutral-0 rounded-4 mt-3 border-100 mx-xxl-auto mx-lg-3 mx-2 p-relative z-index-10">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-5">
                            <div className="at-header-logo px-2">
                                <Link to="/">
                                    <h6 className="fw-700 fz-24 mb-0">Shayan</h6>
                                </Link>
                            </div>
                        </div>
                        <div className="col-7">
                            <div className="at-main-menu d-flex justify-content-end">
                                <nav>
                                    <ul className="mb-0 p-0">
                                        {NAV_LINKS.map((item) => (
                                            <li key={item.label}>
                                                <NavLink
                                                    to={item.to}
                                                    end
                                                    className={({ isActive }) =>
                                                        `px-3 px-md-4${isActive ? " active" : ""}`
                                                    }
                                                >
                                                    <span className="at-link-swap">
                                                        <span className="text-1">{item.label}</span>
                                                        <span className="text-2">{item.label}</span>
                                                    </span>
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
