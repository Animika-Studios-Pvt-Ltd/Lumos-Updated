import { useEffect, useLayoutEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import WebsiteHeader from "./WebsiteHeader.jsx";
import WebsiteFooter, { LetsConnect } from "./WebsiteFooter.jsx";
import { initLumosWebsite } from "./lumosWebsite.js";
import websiteCssUrl from "./styles/custom.css?url";
import isolationCssUrl from "./styles/website-isolation.css?url";

let websiteMounts = 0;

function ensureLink(id, href) {
  let link = document.getElementById(id);
  if (!link) {
    link = document.createElement("link");
    link.id = id;
    link.rel = "stylesheet";
    link.href = href;
    document.head.appendChild(link);
  }
  return link;
}

function ensureScript(id, src) {
  if (document.getElementById(id)) return;
  const script = document.createElement("script");
  script.id = id;
  script.src = src;
  script.async = false;
  document.body.appendChild(script);
}

function mountWebsiteChrome() {
  websiteMounts += 1;
  ensureLink(
    "lumos-bootstrap-css",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css"
  );
  ensureLink("lumos-aos-css", "https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css");
  ensureLink("lumos-website-css", websiteCssUrl);
  ensureLink("lumos-website-isolation-css", isolationCssUrl);
  ensureScript(
    "lumos-bootstrap-js",
    "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"
  );
}

function unmountWebsiteChrome() {
  websiteMounts = Math.max(0, websiteMounts - 1);
  if (websiteMounts > 0) return;
  [
    "lumos-bootstrap-css",
    "lumos-aos-css",
    "lumos-website-css",
    "lumos-website-isolation-css",
  ].forEach((id) => document.getElementById(id)?.remove());
}

export default function WebsiteLayout({
  title,
  description,
  bodyClass = "",
  htmlClass = "",
  children,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    mountWebsiteChrome();
    return () => unmountWebsiteChrome();
  }, []);

  useEffect(() => {
    document.title = title || "Lumos";
    document.documentElement.className = htmlClass || "";
    document.body.className = `lumos-website-body${bodyClass ? ` ${bodyClass}` : ""}`;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    if (description) meta.setAttribute("content", description);

    const favicon = document.querySelector('link[rel="icon"]');
    if (favicon) favicon.setAttribute("href", "/static/lumos-in/favicon.ico");

    const timer = window.setTimeout(() => {
      initLumosWebsite();
      window.scrollTo(0, 0);
    }, 0);

    return () => {
      window.clearTimeout(timer);
      document.documentElement.className = "";
      document.body.className = "";
    };
  }, [title, description, bodyClass, htmlClass, location.pathname]);

  const onClick = (event) => {
    const anchor = event.target.closest("a");
    if (!anchor) return;
    const href = anchor.getAttribute("href");
    if (!href || anchor.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey) {
      return;
    }
    if (
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("javascript:") ||
      href === "#"
    ) {
      return;
    }
    if (href.startsWith("/")) {
      event.preventDefault();
      navigate(href);
    }
  };

  const acceptCookies = () => {
    localStorage.setItem("cookiesAccepted", "true");
    document.getElementById("cookie-popup")?.classList.remove("visible");
  };

  return (
    <div className="lumos-website" onClick={onClick}>
      <WebsiteHeader />
      {children}
      <LetsConnect />
      <WebsiteFooter />
      <div id="backToTop">
        <button aria-label="Back to top" type="button">
          <i className="fas fa-arrow-up"></i>
          <p>Top</p>
        </button>
      </div>
      <div id="cookie-popup" role="dialog" aria-label="Cookie consent popup" aria-live="polite">
        <p>
          Our site uses cookies to store user data so that we can remember you.
          If you agree, please click the Accept button.{" "}
          <Link to="/privacy-policy">Privacy Policy</Link>
        </p>
        <button type="button" onClick={acceptCookies} aria-label="Accept cookies">
          Accept
        </button>
      </div>
    </div>
  );
}
