import Footer from "@/components/HomePage/Footer";
import Header from "@/components/HomePage/Header";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LumosProfileLink from "@/components/common/LumosProfileLink";
import {
  UserRound,
  CalendarDays,
} from "lucide-react";
import { getImageUrl, hasRealProfilePhoto } from "@/utils/imageUrl";
import {
  HOME_PAGE_BG_CLASS,
  LUMOS_PUBLIC_PAGE_CONTAINER,
} from "@/config/lumosPublicPageLayout";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import { enrichDoctorWithLumosProfile } from "@/utils/lumosTeamProfile";
import { motion } from "motion/react";
import AnimatedContent from "@/components/ui/AnimatedContent";
import BlurText from "@/components/ui/BlurText";
import "./LumosListPage.css";

const BACKEND = import.meta.env.VITE_API_URL;
/** API caps list size at 50 per request */
const DOCTOR_LIST_FETCH_LIMIT = 50;

/** In-memory cache so back navigation from detail does not flash an empty list */
let cachedDoctors = null;

function doctorInitials(name) {
  return (
    (name || "DR")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 2) || "DR"
  );
}

export default function LumosListPage() {
  const [doctors, setDoctors] = useState(() => cachedDoctors ?? []);
  const [loading, setLoading] = useState(() => !cachedDoctors?.length);
  const [hasFetched, setHasFetched] = useState(() => Boolean(cachedDoctors?.length));
  const [search, setSearch] = useState("");

  /* Strip Bootstrap if it was injected for navbar — restores original card height */
  useEffect(() => {
    document.getElementById("lumos-navbar-bootstrap-css")?.remove();
    document.getElementById("lumos-navbar-bootstrap-js")?.remove();
    delete window.bootstrap;
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const controller = new AbortController();
    const showFullPageLoader = !cachedDoctors?.length;

    async function run() {
      try {
        if (showFullPageLoader) setLoading(true);
        const params = new URLSearchParams();
        params.set("page", "1");
        params.set("limit", String(DOCTOR_LIST_FETCH_LIMIT));
        if (search.trim()) params.set("search", search.trim());

        const res = await fetch(
          `${BACKEND}/api/patient/doctors?${params.toString()}`,
          {
            signal: controller.signal,
            headers: token ? { Authorization: `Bearer ${token}` } : {},
          }
        );

        const json = await res.json();
        if (!res.ok || json.status === "error") {
          throw new Error(json.message || `Failed to load doctors (${res.status})`);
        }

        const rawList = json?.data?.doctors ?? [];
        const list = [...rawList].sort((a, b) => {
          const aIsGururaj = /gururaj/i.test(a?.name || "");
          const bIsGururaj = /gururaj/i.test(b?.name || "");
          if (aIsGururaj !== bIsGururaj) return aIsGururaj ? -1 : 1;
          return 0;
        });
        cachedDoctors = list;
        setDoctors(list);
        setHasFetched(true);
      } catch (e) {
        if (e?.name !== "AbortError") {
          console.warn("[LumosListPage] Could not fetch doctors:", e?.message || e);
          if (showFullPageLoader) {
            cachedDoctors = null;
            setDoctors([]);
          }
          setHasFetched(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    run();
    return () => controller.abort();
  }, [search]);

  useEffect(() => {
    if (!hasFetched || doctors.length === 0) return;
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [hasFetched, doctors.length]);

  return (
    <div className={`lumos-appointment-surface min-h-screen flex flex-col ${HOME_PAGE_BG_CLASS}`}>
      <Header />

      <div
        className={`doctor-list-page ${LUMOS_PUBLIC_PAGE_CONTAINER} max-[639px]:!px-8 pt-3 pb-5 sm:pt-6 sm:pb-6 md:py-8`}>
        {/* Title */}
        <div className="doctor-list-hero text-center py-4 sm:py-5 md:py-6 mb-2 sm:mb-4">
          <div className="doctor-list-hero__title-block">
            <BlurText
              as="h1"
              text="Resource persons"
              delay={120}
              animateBy="words"
              direction="top"
              stepDuration={0.32}
              animateOnMount
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-[#134e97] tracking-tight justify-center w-fit mx-auto"
            />
            <motion.span
              className="doctor-list-hero__accent mt-3 sm:mt-4 block h-[3px] w-full rounded-full bg-gradient-to-r from-[#ffd54f] via-[#ffb300] to-[#ff9800]"
              aria-hidden
              initial={{ scaleX: 0, opacity: 0, y: 8 }}
              animate={{ scaleX: 1, opacity: 1, y: 0 }}
              transition={{
                delay: 0.3,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </div>
          <BlurText
            as="p"
            text="Meet the experienced minds behind Lumos."
            delay={70}
            startDelay={450}
            animateBy="words"
            direction="top"
            stepDuration={0.28}
            animateOnMount
            className="mt-3 text-sm sm:text-base font-normal text-[#134e97]/65 max-w-xl mx-auto justify-center w-full"
          />
        </div>


        {loading && doctors.length === 0 ? (
          <div className="doctor-list-loading flex flex-col items-center justify-center gap-3 py-16 text-[#134e97]/60">
            <div className="doctor-list-loading__spinner" aria-hidden />
            <p className="text-sm font-medium">Loading resource persons…</p>
          </div>
        ) : doctors.length === 0 ? (
          <EmptyState />
        ) : (
          <div
            className={`doctor-list-grid grid grid-cols-1 items-start gap-4 sm:gap-6 md:gap-8 mx-auto ${
              doctors.length === 1
                ? "doctor-list-grid--single"
                : "sm:grid-cols-2"
            }`}>
            {doctors.map((d, index) => (
              <AnimatedContent
                key={d._id}
                className="w-full min-w-0"
                distance={80}
                direction="vertical"
                reverse={false}
                duration={0.9}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                scale={1}
                threshold={0.15}
                delay={0.55 + index * 0.1}
              >
                <DoctorCard d={enrichDoctorWithLumosProfile(d)} />
              </AnimatedContent>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

function DoctorCard({ d }) {
  const imgSrc = getImageUrl(d.profileImage, d.name);
  const showPhoto = hasRealProfilePhoto(d.profileImage);
  const initials = doctorInitials(d.name);
  const leadership =
    d.leadership?.trim() ||
    d.qualification?.split(",")?.[0]?.trim() ||
    null;

  return (
    <article className="@container doctor-list-card flex flex-col w-full overflow-hidden rounded-[22px] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(255,152,0,0.16)]">
      <div className="doctor-list-card__body flex flex-col shrink-0 px-5 sm:px-6 pt-6 sm:pt-7 pb-4 text-center min-w-0">
        <div className="doctor-list-card__photo-wrap mx-auto mb-4 sm:mb-5">
          {showPhoto ? (
            <div className="doctor-list-card__avatar rounded-full bg-white ring-1 ring-slate-200/80 shadow-[0_8px_24px_rgba(255,152,0,0.12)] overflow-hidden flex items-center justify-center p-1">
              <img
                key={d.profileImage}
                src={imgSrc}
                alt={d.name}
                className="h-full w-full object-cover rounded-full"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = getImageUrl("", d.name);
                }}
              />
            </div>
          ) : (
            <div className="doctor-list-card__avatar doctor-list-card__avatar--fallback rounded-full flex items-center justify-center bg-gradient-to-br from-[#ffb300] via-[#ff9800] to-[#f57c00] ring-1 ring-[#ff9800]/30 shadow-[0_8px_24px_rgba(255,152,0,0.2)]">
              <span className="doctor-list-card__initials font-bold text-white tracking-wider select-none">
                {initials}
              </span>
            </div>
          )}
        </div>

        <h2 className="doctor-list-card__name font-heading font-bold text-[#134e97] leading-tight">
          {resourcePersonTitle(d.name)}
        </h2>

        {leadership && (
          <p className="doctor-list-card__role mt-2 text-sm sm:text-base font-semibold text-[#f57c00] leading-snug">
            {leadership}
          </p>
        )}

        {!leadership && (
          <p className="mt-4 text-xs text-[#134e97]/50">Details coming soon</p>
        )}
      </div>

      <div className="doctor-list-card__actions shrink-0 border-t border-slate-100 px-4 sm:px-5 py-4">
        <LumosProfileLink
          doctor={d}
          className="doctor-list-card__btn-view inline-flex items-center justify-center"
        >
          <span className="truncate">View Profile</span>
        </LumosProfileLink>
        <Link
          to={`/resourceperson/${d._id}`}
          className="doctor-list-card__book inline-flex items-center justify-center"
        >
          <CalendarDays
            className="doctor-list-card__book-icon h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0"
            strokeWidth={2}
          />
          <span className="truncate">Book Appointment</span>
        </Link>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="text-center py-16 px-6 rounded-2xl bg-white border border-slate-100 shadow-sm max-w-lg mx-auto">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#06adc6]/15 flex items-center justify-center">
        <UserRound className="w-8 h-8 text-[#134e97]/50" strokeWidth={1.5} />
      </div>
      <h4 className="text-lg font-bold text-[#134e97]">No resource persons found</h4>
      <p className="text-sm text-[#134e97]/60 mt-2">
        Try a different search term or clear the search or book an appointment.
      </p>
    </div>
  );
}
