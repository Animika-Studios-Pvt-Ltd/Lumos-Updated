import { LUMOS_SITE } from "@/config/hospitalNavLinks";

export const LUMOS_TEAM_PAGE = `${LUMOS_SITE}/lumos-team`;

/** Leadership & Team content from lumos.in (used when DB fields are empty) */
/**
 * Element `id` values on https://lumos.in/lumos-team (live site, 2026).
 * Live markup: id="gururaj-rao", id="aparna" (standard fragments #gururaj-rao, #aparna).
 */
const LUMOS_TEAM_MEMBERS = {
  "gururaj-rao": {
    anchorId: "gururaj-rao",
    names: ["gururaj rao", "gururaj"],
    leadership: "Founder-Director Lumos",
    about: `Gururaj Rao has been leading Lumos for over two decades. His passion for purpose and impact, both in professional and social-impact spaces has enabled him to innovate and build a solution-centric model for all clients, across industries, globally.

An entrepreneur, brand consultant, creative strategist, and mentor, with a Bachelors in Engineering from Bangalore University, Karnataka, India. A senior industry thought leader, he has been delivering transformational solutions for companies and individuals, globally.

Professional experience which spans close to 30 years in Creative Media and IT industry, ranging from Positioning & Branding, Digital Marketing, Online Presence, Designing & Architecting solutions, for a wide range of market segments including Healthcare, Real Estate & Property development, Entertainment, IT & ITES, Banking, NGOs, Not-for-profit organizations and spiritual organizations.`,
    linkedIn: "https://in.linkedin.com/in/gururaj-rao-81677a1",
  },
  "aparna-shivapura": {
    anchorId: "aparna",
    names: ["aparna shivapura", "aparna"],
    leadership: "Director-Consulting Lumos",
    about: `An experienced professional with two decades across diverse industries and brands covering Brand building, Thought Leadership, Business Success and Personal Effectiveness.

Aparna has been successfully working with leaders, professionals and companies to transform their identity into successful digital platforms, building business success gateways and developing meaningful brand narratives for target groups.

A Certified NLP Practitioner from School of Achology, Aparna is an established writer with featured content in Deccan Herald (Karnataka), Ananya Foundation (Specialization in Classical Carnatic Music), Aventure and other digital platforms.

She is also an author, translator with many titles under her wing. Her corporate experience over two decades includes Marketing Strategy, Corporate Communications, Content Development Strategy, Product Marketing, Social Media Marketing, Digital Marketing and Lead Generation.`,
    linkedIn: "https://www.linkedin.com/in/aparna-shivapura-9981512/",
  },
  "jayanth-shetty": {
    anchorId: "jayanth-shetty",
    names: ["jayanth shetty", "jayanth"],
    leadership: "Director",
    about: `Sales professional with experience in both B2C and B2B technology sales, with a strong ability to identify client requirements and challenges, communicate the value of complex SaaS solutions with clarity, and tailor communication to suit diverse industries, stakeholders, and decision-makers.

Spearheaded strategic client acquisition and market expansion initiatives across EMEA, North America, and APAC.`,
  },
};

function normalizePersonName(name) {
  return (name || "")
    .trim()
    .replace(/^dr\.?\s+/i, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Match resource person to a lumos.in team member slug */
export function getLumosTeamSlug(doctor) {
  const leadership = String(doctor?.leadership || doctor?.specialization || "")
    .toLowerCase()
    .trim();
  if (leadership.includes("founder")) return "gururaj-rao";
  if (leadership.includes("director-consulting") || leadership.includes("director consulting")) {
    return "aparna-shivapura";
  }

  const key = normalizePersonName(doctor?.name);
  if (!key) return null;

  for (const [slug, profile] of Object.entries(LUMOS_TEAM_MEMBERS)) {
    const aliases = [...profile.names].sort((a, b) => b.length - a.length);
    for (const alias of aliases) {
      if (key === alias || key.startsWith(`${alias} `) || key.includes(` ${alias} `)) {
        return slug;
      }
    }
  }
  return null;
}

/** Normalize anchor → URL fragment id (lumos.in/lumos-team section ids). */
function teamPageFragment(anchorId) {
  let id = String(anchorId || "").trim();
  if (!id) return "";

  while (id.startsWith("#")) id = id.slice(1);

  if (id.includes("%")) {
    try {
      id = decodeURIComponent(id).replace(/^#+/, "");
    } catch {
      /* keep id */
    }
    while (id.startsWith("#")) id = id.slice(1);
  }

  return encodeURIComponent(id);
}

function resolveCustomUrl(url) {
  const trimmed = (url || "").trim();
  if (!trimmed) return null;

  const hashIdx = trimmed.indexOf("#");
  if (hashIdx >= 0) {
    const base = trimmed.slice(0, hashIdx);
    const fragRaw = trimmed.slice(hashIdx + 1);
    const baseUrl = /^https?:\/\//i.test(base)
      ? base
      : `${LUMOS_SITE}${base.startsWith("/") ? base : `/${base}`}`;
    const frag = teamPageFragment(fragRaw);
    return frag ? `${baseUrl}#${frag}` : baseUrl;
  }

  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `${LUMOS_SITE}${trimmed.startsWith("/") ? trimmed : `/${trimmed}`}`;
}

/**
 * URL for this person's section on lumos.in Leadership & Team.
 */
export function getLumosTeamProfileUrl(doctor) {
  if (doctor?.lumosTeamAnchor) {
    const frag = teamPageFragment(doctor.lumosTeamAnchor);
    return frag ? `${LUMOS_TEAM_PAGE}#${frag}` : LUMOS_TEAM_PAGE;
  }

  const slug = getLumosTeamSlug(doctor) || doctor?.lumosTeamSlug;
  if (slug) {
    const anchor = LUMOS_TEAM_MEMBERS[slug]?.anchorId;
    if (anchor) {
      const frag = teamPageFragment(anchor);
      return `${LUMOS_TEAM_PAGE}#${frag}`;
    }
  }

  const custom = resolveCustomUrl(doctor?.lumosProfileUrl);
  if (custom) return custom;

  return LUMOS_TEAM_PAGE;
}

/** Merge lumos.in team bios when appointment DB has no about/leadership yet */
export function enrichDoctorWithLumosProfile(doctor) {
  if (!doctor) return doctor;

  const slug = getLumosTeamSlug(doctor);
  if (!slug) return doctor;

  const lumos = LUMOS_TEAM_MEMBERS[slug];
  return {
    ...doctor,
    leadership: (doctor.leadership || "").trim() || lumos.leadership,
    about: (doctor.about || "").trim() || lumos.about,
    lumosTeamSlug: slug,
    lumosTeamAnchor: lumos.anchorId,
    lumosLinkedIn: lumos.linkedIn,
  };
}

export function isKnownLumosTeamMember(doctor) {
  return Boolean(getLumosTeamSlug(doctor));
}
