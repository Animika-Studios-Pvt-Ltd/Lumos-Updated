import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import BlockDateModal from "../../lumos/BlockDateModal";
import { getImageUrl } from "../../../../utils/imageUrl";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import Footer from "@/components/HomePage/Footer";
import { Search } from "lucide-react";
import "./AdminLumosListPage.css";

const BACKEND = import.meta.env.VITE_API_URL;

async function tryEndpoints(endpoints, options = {}) {
  let lastErr = null;
  for (const url of endpoints) {
    try {
      const res = await fetch(url, options);
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        lastErr = `HTTP ${res.status} ${res.statusText} — ${txt || url}`;
        continue;
      }
      const json = await res.json().catch(() => null);
      return { ok: true, url, json };
    } catch (err) {
      lastErr = err.message || String(err);
    }
  }
  return { ok: false, lastErr };
}

function unwrapDoctors(json) {
  if (!json) return [];
  if (Array.isArray(json)) return json;
  if (Array.isArray(json.users)) return json.users;
  if (Array.isArray(json.data?.doctors)) return json.data.doctors;
  if (Array.isArray(json.data?.users)) return json.data.users;
  if (Array.isArray(json.data)) return json.data;
  if (json.status === "success" && Array.isArray(json.data?.doctors))
    return json.data.doctors;
  return [];
}


export default function AdminLumosListPage() {
  const navigate = useNavigate();

  // raw data from backend (unfiltered)
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // filters + pagination
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [page, setPage] = useState(1);
  const limit = 12;
  const totalPagesRef = useRef(1); // optional, if you later add pagination UI

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const authHeaders = token ? { Authorization: `Bearer ${token}` } : {};

  const [blockModalOpen, setBlockModalOpen] = useState(false);
  const [modalDoctor, setModalDoctor] = useState(null);

  function openBlockModalForDoctor(d) {
    setModalDoctor({ id: d._id, name: d.name || d.raw?.name || "Doctor" });
    setBlockModalOpen(true);
  }

  function closeBlockModal() {
    setBlockModalOpen(false);
    setModalDoctor(null);
  }

  // Fetch doctors (once on mount or when Refresh is clicked)
  useEffect(() => {
    fetchDoctors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchDoctors() {
    setLoading(true);
    setError(null);
    try {
      // 🔥 No filter params here – we fetch a broad list, then filter on frontend
      const candidates = [
        `${BACKEND}/api/admin/doctors?page=1&limit=500`,
        `${BACKEND}/api/admin/doctors?limit=500`,
        `${BACKEND}/api/patient/doctors`,
        `${BACKEND}/api/doctor?limit=500`,
        `${BACKEND}/api/doctor`,
      ];

      const res = await tryEndpoints(candidates, {
        headers: { "Content-Type": "application/json", ...authHeaders },
      });

      if (!res.ok) {
        setDoctors([]);
        setError(res.lastErr || "Failed to fetch doctors");
        totalPagesRef.current = 1;
        return;
      }

      const list = unwrapDoctors(res.json) || [];

      const normalized = (list || []).map((raw) => ({
        _id:
          raw._id ??
          raw.id ??
          raw.userId ??
          Math.random().toString(36).slice(2),
        name: raw.name ?? raw.fullName ?? raw.displayName ?? "Doctor",
        profileImage: raw.profileImage ?? raw.avatar ?? raw.image ?? "",
        specialization: raw.specialization ?? "",
        experience: raw.experience ?? raw.years ?? raw.exp ?? null,
        fees: raw.fees ?? raw.consultationFee ?? raw.fee ?? null,
        raw,
      }));

      setDoctors(normalized);
      // pagination count will be computed from filtered length
    } catch (err) {
      console.error("fetchDoctors error:", err);
      setDoctors([]);
      setError(err?.message || "Failed to load doctors");
      totalPagesRef.current = 1;
    } finally {
      setLoading(false);
    }
  }

  // When filters change, go back to first page
  useEffect(() => {
    setPage(1);
  }, [search, specialization]);

  // 🔥 Apply filters on frontend
  const filteredDoctors = useMemo(() => {
    const term = search.trim().toLowerCase();
    const spec = specialization.trim().toLowerCase();

    return doctors.filter((d) => {
      // Search across name, specialization
      if (term) {
        const haystack = [
          d.name,
          d.specialization,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (!haystack.includes(term)) return false;
      }

      if (spec) {
        const dSpec = String(d.specialization || "").toLowerCase();
        if (dSpec !== spec) return false;
      }

      return true;
    });
  }, [doctors, search, specialization]);

  // frontend pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredDoctors.length / limit) || 1
  );
  totalPagesRef.current = totalPages;

  const pagedDoctors = useMemo(() => {
    const start = (page - 1) * limit;
    const end = start + limit;
    return filteredDoctors.slice(start, end);
  }, [filteredDoctors, page]);

  const headerSubtitle = useMemo(() => {
    const parts = [];
    if (search) parts.push(`“${search}”`);
    if (specialization) parts.push(specialization);
    return parts.length ? parts.join(" · ") : "Browse verified, active doctors";
  }, [search, specialization]);


  return (
    <div className="rp-appt-page">
      <header className="rp-appt-header">
        <div className="rp-appt-header__inner">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="rp-appt-header__btn"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 19l-7-7 7-7" />
            </svg>
            <span className="hidden sm:inline">Back</span>
          </button>
          <h1 className="rp-appt-header__title">Resource Person Appointments</h1>
          <button type="button" onClick={fetchDoctors} className="rp-appt-header__btn">
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12a9 9 0 11-3.7-7.1" />
              <path d="M21 3v6h-6" />
            </svg>
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </header>

      <main className="rp-appt-main">
        <div className="rp-appt-search-wrap">
          <Search className="rp-appt-search-icon" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resource persons by name or position…"
            className="rp-appt-search"
          />
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 shadow-sm">
            {error}
          </div>
        )}

        {loading ? (
          <GridSkeleton />
        ) : pagedDoctors.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="rp-appt-grid">
            {pagedDoctors.map((d) => (
              <DoctorCard
                key={d._id}
                d={d}
                openBlockModalForDoctor={openBlockModalForDoctor}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      <BlockDateModal
        isOpen={blockModalOpen}
        onClose={closeBlockModal}
        doctorId={modalDoctor?.id}
        doctorName={modalDoctor?.name}
        onSuccess={() => {
          fetchDoctors();
          closeBlockModal();
        }}
      />
    </div>
  );
}

/* ---------------------- subcomponents ---------------------- */

function DoctorCard({ d, openBlockModalForDoctor }) {
  const navigate = useNavigate();
  const imgSrc = getImageUrl(d.profileImage, d.name);
  const isCalendarConnected = !!(d.raw?.googleCalendar?.isConnected || d.raw?.googleCalendar?.connected);

  function goToDoctorAdmin() {
    if (!isCalendarConnected) return;
    navigate(`/admin/appointments/doctor/${d._id}`, {
      state: { doctorName: d.name },
    });
  }

  return (
    <article
      className={`rp-doctor-card ${isCalendarConnected ? "rp-doctor-card--active" : ""}`}
      onClick={isCalendarConnected ? goToDoctorAdmin : undefined}
      onKeyDown={isCalendarConnected ? (e) => { if (e.key === "Enter") goToDoctorAdmin(); } : undefined}
      role={isCalendarConnected ? "button" : undefined}
      tabIndex={isCalendarConnected ? 0 : undefined}
    >
      <div className="rp-doctor-card__media">
        <img src={imgSrc} alt={d.name} />
      </div>

      <div className="rp-doctor-card__body">
        <h3 className="rp-doctor-card__name">{resourcePersonTitle(d.name)}</h3>
        <div className="rp-doctor-card__tags">
          <span className="rp-doctor-card__tag rp-doctor-card__tag--role">
            {d.specialization || "General"}
          </span>
          {d.experience != null && (
            <span className="rp-doctor-card__tag rp-doctor-card__tag--exp">
              {d.experience} yrs
            </span>
          )}
        </div>
      </div>

      {isCalendarConnected ? (
        <div className="rp-doctor-card__actions">
          <Link
            to={`/admin/appointments/doctor/${d._id}`}
            state={{ doctorName: d.name }}
            onClick={(e) => e.stopPropagation()}
            className="rp-doctor-card__btn rp-doctor-card__btn--outline"
          >
            View Appointments
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openBlockModalForDoctor(d);
            }}
            className="rp-doctor-card__btn rp-doctor-card__btn--primary"
          >
            Block Slots
          </button>
        </div>
      ) : (
        <div className="rp-doctor-card__notice">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>Google Calendar not connected</span>
        </div>
      )}
    </article>
  );
}

function GridSkeleton() {
  return (
    <div className="rp-appt-grid">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="rp-appt-skeleton">
          <div className="rp-appt-skeleton__img" />
          <div className="rp-appt-skeleton__line" />
          <div className="rp-appt-skeleton__line rp-appt-skeleton__line--short" />
          <div className="rp-appt-skeleton__btns">
            <div className="rp-appt-skeleton__btn" />
            <div className="rp-appt-skeleton__btn" />
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="rp-appt-empty">
      <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gray-100 flex items-center justify-center">
        <svg
          className="w-10 h-10 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 00-2 2z"
          />
        </svg>
      </div>
      <h4 className="text-lg font-semibold text-blue-900">No doctors found</h4>
      <p className="text-gray-600 mt-1">
        Try changing the filters or search term.
      </p>
    </div>
  );
}
