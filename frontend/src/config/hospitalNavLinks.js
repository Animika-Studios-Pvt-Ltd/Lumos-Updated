import { RESOURCE_PERSON_RESERVED_SEGMENTS } from "@/lib/resourcePersonRoutes";
import { isClientAreaRoute, RESOURCE_PERSONS_PATH, BOOK_MEETING_PATH } from "@/lib/clientRoutes";

/** Marketing pages are served from this same app. */
export const LUMOS_SITE = "";
/** @deprecated use LUMOS_SITE */
export const HOSPITAL_SITE = LUMOS_SITE;

const u = (path) => (path.startsWith("/") ? path : `/${path}`);

export const CAREERS_URL = u("/careers");
export const BOOK_MEETING_URL = "/book";

export const hospitalNavMenus = [
  {
    id: "about",
    label: "ABOUT",
    href: u("/about-lumos"),
    items: [
      { label: "About Lumos", href: u("/about-lumos") },
      { label: "Leadership", href: u("/lumos-team") },
    ],
  },
  {
    id: "industries",
    label: "INDUSTRIES",
    href: u("/industries"),
  },
  {
    id: "services",
    label: "SERVICES",
    href: u("/brandingservices"),
    items: [
      { label: "Branding", href: u("/brandingservices") },
      { label: "Technology", href: u("/technologyservices") },
      { label: "Marketing", href: u("/marketingservices") },
      { label: "Content", href: u("/contentservices") },
      { label: "Content & SEO Strategy", href: u("/content-seostrategy") },
    ],
  },
  {
    id: "consultative",
    label: "CONSULTATIVE SERVICES",
    href: u("/thought-leadership"),
    items: [
      { label: "Thought Leadership", href: u("/thought-leadership") },
      { label: "Social Impact", href: u("/social-impact-marketing") },
      { label: "Advisory & Consulting", href: u("/advisory-and-consulting") },
    ],
  },
  {
    id: "resources",
    label: "RESOURCES",
    href: u("/services-articles"),
    items: [
      { label: "Articles", href: u("/services-articles") },
      { label: "Clients", href: u("/clients") },
      { label: "Publications", href: u("/publication-design") },
      { label: "Events", href: u("/lumos-events") },
      { label: "Videos", href: u("/videos") },
    ],
  },
  {
    id: "contact",
    label: "CONTACT",
    href: u("/contact"),
  },
];

export const hospitalNavSecondary = [];

/** Client-facing pages that use the Lumos site nav bar in Header */
export function isHospitalSiteHeaderRoute(pathname) {
  if (!pathname) return false;
  if (pathname === RESOURCE_PERSONS_PATH || pathname === BOOK_MEETING_PATH) return true;
  if (isClientAreaRoute(pathname)) return true;

  const bookMatch =
    pathname.match(/^\/resourceperson\/([^/]+)$/) ||
    pathname.match(/^\/doctor\/([^/]+)$/);
  if (bookMatch && !RESOURCE_PERSON_RESERVED_SEGMENTS.has(bookMatch[1])) {
    return true;
  }

  return false;
}
