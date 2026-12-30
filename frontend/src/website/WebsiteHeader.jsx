import { Link, useLocation } from "react-router-dom";

const DROPDOWNS = {
  about: [
    { label: "About Lumos", to: "/about-lumos" },
    { label: "Leadership", to: "/lumos-team" },
  ],
  services: [
    { label: "Branding", to: "/brandingservices" },
    { label: "Technology", to: "/technologyservices" },
    { label: "Marketing", to: "/marketingservices" },
    { label: "Content", to: "/contentservices" },
    { label: "Content & SEO Strategy", to: "/content-seostrategy" },
  ],
  consultative: [
    { label: "Thought Leadership", to: "/thought-leadership" },
    { label: "Social Impact", to: "/social-impact-marketing" },
    { label: "Advisory & Consulting", to: "/advisory-and-consulting" },
  ],
  resources: [
    { label: "Articles", to: "/services-articles" },
    { label: "Clients", to: "/clients" },
    { label: "Publications", to: "/publication-design" },
    { label: "Events", to: "/lumos-events" },
    { label: "Videos", to: "/videos" },
  ],
};

function Dropdown({ label, items }) {
  return (
    <li className="nav-item dropdown">
      <a
        className="nav-link dropdown-toggle"
        href="#"
        role="button"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        {label}
      </a>
      <ul className="dropdown-menu">
        {items.map((item) => (
          <li key={item.to}>
            <Link className="dropdown-item" to={item.to}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function WebsiteHeader() {
  const { pathname } = useLocation();
  const careersActive =
    pathname.startsWith("/careers") ||
    pathname === "/application-form" ||
    pathname === "/sales-development-representative";

  return (
    <header>
      <div className="container-fluid p-0">
        <div className="menu" id="inner-menu">
          <div className="row">
            <div className="col-lg-3 col-md-3 col-sm-3 col-12">
              <Link to="/">
                <img
                  src="/static/lumos-in/logo.webp"
                  alt="Lumos India company logo - branding and business strategy"
                  className="img-fluid"
                />
              </Link>
              <div className="logo-tagline">
                <span className="orange-i">i</span>lluminating{" "}
                <span className="orange-i">i</span>deas
              </div>
            </div>
            <div className="col-lg-9 col-md-9 col-sm-9 col-12">
              <div className="top-careers-bar">
                <a href="/book" className="top-appointment-btn">
                  BOOK A MEETING
                </a>
                <Link
                  to="/careers"
                  className={`top-careers-link${careersActive ? " active" : ""}`}
                >
                  Careers
                </Link>
              </div>
              <nav className="navbar navbar-expand-lg">
                <button
                  className="navbar-toggler collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarSupportedContent"
                  aria-controls="navbarSupportedContent"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav">
                    <li className="nav-item home-menu-item">
                      <Link className="nav-link" to="/" aria-label="Go to Home">
                        <i className="fa fa-home" aria-hidden="true"></i>
                        <span className="visually-hidden">Home</span>
                      </Link>
                    </li>
                    <Dropdown label="About" items={DROPDOWNS.about} />
                    <li className="nav-item">
                      <Link className="nav-link" to="/industries" aria-label="Explore Industries">
                        Industries
                      </Link>
                    </li>
                    <Dropdown label="Services" items={DROPDOWNS.services} />
                    <Dropdown label="Consultative Services" items={DROPDOWNS.consultative} />
                    <Dropdown label="Resources" items={DROPDOWNS.resources} />
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact" aria-label="Contact Lumos India">
                        Contact
                      </Link>
                    </li>
                    <li className="nav-item mobile-careers-item">
                      <Link className="nav-link" to="/careers">
                        Careers
                      </Link>
                    </li>
                    <li className="nav-item mobile-appointment-item">
                      <a className="nav-link" href="/book">
                        Book a Meeting
                      </a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
