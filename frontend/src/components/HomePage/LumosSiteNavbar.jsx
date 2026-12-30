import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import {
  hospitalNavMenus,
  CAREERS_URL,
  BOOK_MEETING_URL,
} from "@/config/hospitalNavLinks";
import "./lumosNavbar.css";

const NAV_COLLAPSE_ID = "navbarSupportedContent";
const NAV_DISPLAY_LABELS = {
  about: "About",
  industries: "Industries",
  services: "Services",
  consultative: "Consultative Services",
  resources: "Resources",
  contact: "Contact",
};

function ExternalNavLink({ href, className, children, onNavigate, ...rest }) {
  return (
    <a href={href} className={className} onClick={onNavigate} {...rest}>
      {children}
    </a>
  );
}

function isDesktopNav() {
  return typeof window !== "undefined" && window.matchMedia("(min-width: 992px)").matches;
}

function isMenuActive(menuId, pathname) {
  if (!pathname) return false;
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = path.split("/").pop() || "/";

  if (menuId === "careers") {
    return path === "/careers" || page.includes("careers");
  }
  if (menuId === "industries") {
    return path === "/industries" || page.includes("industries");
  }
  if (menuId === "services") {
    return page.includes("services") || page.includes("branding") || page.includes("technology") || page.includes("marketing") || page.includes("content");
  }
  if (menuId === "consultative") {
    return page.includes("thought-leadership") || page.includes("social-impact") || page.includes("advisory");
  }
  if (menuId === "resources") {
    return page.includes("articles") || page.includes("clients") || page.includes("publication") || page.includes("events") || page.includes("videos");
  }
  if (menuId === "about") {
    return page.includes("about-lumos") || page.includes("lumos-team");
  }
  if (menuId === "contact") {
    return page.includes("contact");
  }
  return false;
}

function NavDropdown({
  menu,
  pathname,
  onNavigate,
  mobileOpen,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const isActive = isMenuActive(menu.id, pathname);
  const label = NAV_DISPLAY_LABELS[menu.id] || menu.label;

  useEffect(() => {
    if (!mobileOpen) setIsOpen(false);
  }, [mobileOpen]);

  const handleMouseEnter = () => {
    if (isDesktopNav()) setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (isDesktopNav()) setIsOpen(false);
  };

  const handleClickToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const close = () => {
    setIsOpen(false);
    onNavigate?.();
  };

  return (
    <li
      className={`nav-item dropdown${isOpen ? " lumos-dropdown--open" : ""}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}>
      <button
        type="button"
        className={`nav-link dropdown-toggle${isOpen ? " lumos-toggle--open" : ""}${isActive ? " active" : ""}`}
        aria-expanded={isOpen}
        aria-label={`${label} dropdown menu`}
        onClick={handleClickToggle}>
        {label}
      </button>
      {isOpen && (
        <ul className="dropdown-menu show" role="menu">
          {menu.items.map((item) => (
            <li key={item.href}>
              <ExternalNavLink
                href={item.href}
                className="dropdown-item"
                onNavigate={close}>
                {item.label}
              </ExternalNavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

function NavSingleLink({ menu, pathname, onNavigate }) {
  const label = NAV_DISPLAY_LABELS[menu.id] || menu.label;
  const isActive = isMenuActive(menu.id, pathname);

  return (
    <li className="nav-item">
      <ExternalNavLink
        href={menu.href}
        className={`nav-link${isActive ? " active" : ""}`}
        aria-label={`Explore ${label}`}
        onNavigate={onNavigate}>
        {label}
      </ExternalNavLink>
    </li>
  );
}

export default function LumosSiteNavbar({ profileSlot }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const pathname = location.pathname;
  const isCareersActive = isMenuActive("careers", pathname);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (isDesktopNav()) setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
  };

  const toggleMobile = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setMobileOpen((prev) => !prev);
  };

  return (
    <header className="lumos-site-header">
      <div className="container-fluid p-0">
        <div className="menu" id="inner-menu">
          <div className="row">
            <div className="col-lg-3 col-md-3 col-sm-3 col-12 lumos-logo-col">
              <a href="/" onClick={closeMobile} className="logo-link">
                <img
                  src="/static/lumos-in/logo.webp"
                  alt="Lumos India company logo - branding and business strategy"
                  className="img-fluid"
                />
              </a>
              <div className="logo-tagline">
                <span className="orange-i">i</span>lluminating{" "}
                <span className="orange-i">i</span>deas
              </div>
            </div>
            <div className="col-lg-9 col-md-9 col-sm-9 col-12 lumos-nav-col">
              <div className="top-careers-bar">
                <a href={BOOK_MEETING_URL} className="top-appointment-btn">
                  BOOK A MEETING
                </a>
                <ExternalNavLink
                  href={CAREERS_URL}
                  className={`top-careers-link${isCareersActive ? " active" : ""}`}>
                  Careers
                </ExternalNavLink>
              </div>

              <nav className="navbar navbar-expand-lg">
                <div className={`lumos-navbar-actions${mobileOpen ? " lumos-navbar-actions--menu-open" : ""}`}>
                  {profileSlot ? (
                    <div className="lumos-navbar-profile">{profileSlot}</div>
                  ) : null}
                  <button
                    className={`navbar-toggler${!mobileOpen ? " collapsed" : ""}`}
                    type="button"
                    aria-controls={NAV_COLLAPSE_ID}
                    aria-expanded={mobileOpen}
                    aria-label="Toggle navigation"
                    onClick={toggleMobile}>
                    <span className="bar" />
                    <span className="bar" />
                    <span className="bar" />
                  </button>
                </div>

                <div
                  id={NAV_COLLAPSE_ID}
                  className={`navbar-collapse${mobileOpen ? " show" : ""}`}>
                  <ul className="navbar-nav">
                    <li className="nav-item home-menu-item">
                      <a className="nav-link" href="/" aria-label="Go to Home" onClick={closeMobile}>
                        <i className="fa fa-home" aria-hidden="true" />
                        <span className="visually-hidden">Home</span>
                      </a>
                    </li>

                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "about")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />
                    <NavSingleLink
                      menu={hospitalNavMenus.find((m) => m.id === "industries")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                    />
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "services")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "consultative")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "resources")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />
                    <NavSingleLink
                      menu={hospitalNavMenus.find((m) => m.id === "contact")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                    />

                    <li className="nav-item mobile-careers-item">
                      <ExternalNavLink
                        className={`nav-link${isCareersActive ? " active" : ""}`}
                        href={CAREERS_URL}
                        onNavigate={closeMobile}>
                        Careers
                      </ExternalNavLink>
                    </li>
                    <li className="nav-item mobile-appointment-item">
                      <a className="nav-link" href={BOOK_MEETING_URL} onClick={closeMobile}>
                        Book a Meeting
                      </a>
                    </li>

                    {profileSlot ? (
                      <li className="nav-item desktop-profile-item">
                        {profileSlot}
                      </li>
                    ) : null}
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {mobileOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <button
            type="button"
            className="lumos-nav-backdrop lumos-nav-backdrop--portal"
            aria-label="Close menu"
            onClick={closeMobile}
          />,
          document.body
        )}
    </header>
  );
}
