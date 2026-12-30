import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import {
  hospitalNavMenus,
  LUMOS_SITE,
  CAREERS_URL,
} from "@/config/hospitalNavLinks";
import { isPrimarySameTabClick, markLumosAppReturn } from "@/utils/lumosExternalNav";
import { RESOURCE_PERSONS_PATH } from "@/lib/clientRoutes";
import "./lumosNavbar.css";

const DOCTOR_LIST_PATH = RESOURCE_PERSONS_PATH;
const NAV_COLLAPSE_ID = "navbarSupportedContent";

const NAV_DISPLAY_LABELS = {
  about: "ABOUT",
  industries: "INDUSTRIES",
  services: "SERVICES",
  consultative: "CONSULTATIVE SERVICES",
  resources: "RESOURCES",
  contact: "CONTACT",
};

function isLumosMarketingHref(href) {
  if (!href || typeof href !== "string") return false;
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    return host === "lumos.in";
  } catch {
    return href.startsWith(LUMOS_SITE);
  }
}

function ExternalNavLink({ href, className, children, onNavigate, ...rest }) {
  const handleClick = (e) => {
    if (isPrimarySameTabClick(e) && isLumosMarketingHref(href)) {
      markLumosAppReturn();
    }
    onNavigate?.();
  };

  return (
    <a href={href} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

const DESKTOP_DROPDOWN_CLOSE_DELAY_MS = 200;
const MOBILE_NAV_BREAKPOINT = "(max-width: 1499.98px)";

function isMobileNav() {
  return typeof window !== "undefined" && window.matchMedia(MOBILE_NAV_BREAKPOINT).matches;
}

function isDesktopNav() {
  return typeof window !== "undefined" && window.matchMedia("(min-width: 1500px)").matches;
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

  // Reset open state when mobile drawer closes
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
        className={`nav-link dropdown-toggle${isOpen ? " lumos-toggle--open active" : ""}${isActive ? " active" : ""}`}
        aria-expanded={isOpen}
        aria-label={`${label} dropdown menu`}
        onClick={handleClickToggle}>
        <span>{label}</span>
      </button>
      {isOpen && (
        <ul
          className="dropdown-menu lumos-submenu-list show"
          role="menu"
          style={{ display: "block", visibility: "visible", opacity: 1 }}>
          {menu.items.map((item) => (
            <li key={item.href} style={{ listStyle: "none", margin: 0, padding: 0 }}>
              <ExternalNavLink
                href={item.href}
                className="dropdown-item lumos-submenu-item"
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

/** Lumos.in React-based Header and Navbar */
export default function LumosSiteNavbar({ profileSlot }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownCloseTimerRef = useRef(null);
  const location = useLocation();
  const pathname = location.pathname;

  const cancelDropdownClose = () => {
    if (dropdownCloseTimerRef.current) {
      window.clearTimeout(dropdownCloseTimerRef.current);
      dropdownCloseTimerRef.current = null;
    }
  };

  const openDropdown = (id) => {
    cancelDropdownClose();
    setOpenDropdownId(id);
  };

  const scheduleDropdownClose = (id) => {
    cancelDropdownClose();
    dropdownCloseTimerRef.current = window.setTimeout(() => {
      setOpenDropdownId((current) => (current === id ? null : current));
      dropdownCloseTimerRef.current = null;
    }, DESKTOP_DROPDOWN_CLOSE_DELAY_MS);
  };

  const closeDropdown = () => {
    cancelDropdownClose();
    setOpenDropdownId(null);
  };

  useEffect(() => {
    if (!mobileOpen) setOpenDropdownId(null);
  }, [mobileOpen]);

  useEffect(
    () => () => {
      cancelDropdownClose();
    },
    []
  );

  // Close mobile menu on Escape or screen resize to desktop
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
    closeDropdown();
    setMobileOpen(false);
  };

  const toggleMobile = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();
    setMobileOpen((prev) => !prev);
  };

  const isCareersActive = isMenuActive("careers", pathname);

  return (
    <header className="lumos-site-header w-full">
      <div className="container-fluid p-0">
        <div className="menu" id="inner-menu">
          <div className="row lumos-header-row align-items-center">
            {/* Logo & Tagline */}
            <div className="col-lg-3 col-md-3 col-sm-auto col-auto d-flex align-items-center lumos-logo-col">
              <Link to={DOCTOR_LIST_PATH} onClick={closeMobile} className="logo-link">
                <img
                  src="/images/logo.webp"
                  alt="Lumos India Logo"
                  className="img-fluid"
                />
              </Link>
              <div className="logo-tagline">
                <span className="orange-i">i</span>lluminating{" "}
                <span className="orange-i">i</span>deas
              </div>
            </div>

            {/* Navigation & Careers Area */}
            <div className="col-lg-9 col-md-9 col-sm-auto col-auto lumos-nav-col">
              {/* Top Careers Link (Desktop) */}
              <div className="top-careers-bar">
                <ExternalNavLink
                  href={CAREERS_URL}
                  className={`top-careers-link${isCareersActive ? " active" : ""}`}>
                  Careers
                </ExternalNavLink>
              </div>

              {/* Main Navbar */}
              <nav className="navbar navbar-expand-lg">
                {/* Mobile Actions (Profile + Hamburger) */}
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

                {/* Menu Links */}
                <div
                  id={NAV_COLLAPSE_ID}
                  className={`navbar-collapse lumos-nav-collapse${mobileOpen ? " show" : ""}`}>
                  <ul className="navbar-nav">
                    {/* About Dropdown */}
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "about")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />

                    {/* Industries Link */}
                    <NavSingleLink
                      menu={hospitalNavMenus.find((m) => m.id === "industries")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                    />

                    {/* Services Dropdown */}
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "services")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />

                    {/* Consultative Services Dropdown */}
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "consultative")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />

                    {/* Resources Dropdown */}
                    <NavDropdown
                      menu={hospitalNavMenus.find((m) => m.id === "resources")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                      mobileOpen={mobileOpen}
                    />

                    {/* Contact Link */}
                    <NavSingleLink
                      menu={hospitalNavMenus.find((m) => m.id === "contact")}
                      pathname={pathname}
                      onNavigate={closeMobile}
                    />

                    {/* Mobile Careers (Visible only on mobile dropdown) */}
                    <li className="nav-item mobile-careers-item">
                      <ExternalNavLink
                        className={`nav-link${isCareersActive ? " active" : ""}`}
                        href={CAREERS_URL}
                        onNavigate={closeMobile}>
                        Careers
                      </ExternalNavLink>
                    </li>

                    {/* Desktop Profile Pill Slot (if authenticated) */}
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
