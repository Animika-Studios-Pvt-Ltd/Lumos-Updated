import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api, getUser, getAuthToken, performLogout } from "../../../../utils/api";
import { getImageUrl } from "../../../../utils/imageUrl";
import MassHolidayModal from '../MassHolidayModal';
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import Footer from "@/components/HomePage/Footer";
import AvailabilityModal from "@/components/Dashboard/lumos/AvailabilityModal";
import {
  Search, ChevronRight, Calendar, Trophy, Users,
  CalendarDays, BarChart3, Clock,
} from 'lucide-react';
import './AdminDashboard.css';

const BACKEND = import.meta.env.VITE_API_URL;
const LUMOS_BTN = '#F6821F';
function isSuperAdminRole(role) {
  const r = String(role || '').toLowerCase();
  return r === 'super_admin' || r === 'superadmin' || r === 'super-admin';
}

function isAdminRole(role) {
  return String(role || '').toLowerCase() === 'admin' || isSuperAdminRole(role);
}

function unwrapData(json) {
  return json?.data ?? json?.result ?? json;
}

/* ---------- UI helpers ---------- */
function QuickActionCard({ href, title, description, accent, icon, onClick }) {
  const body = (
  <>
    <div className="ad-quick-card__body">
      <div className={`ad-quick-card__icon ad-quick-card__icon--${accent}`}>{icon}</div>
      <div className="ad-quick-card__text">
        <h3 className="ad-quick-card__title">{title}</h3>
        <p className="ad-quick-card__desc">{description}</p>
      </div>
      <div className="ad-quick-card__chevron"><ChevronRight size={14} /></div>
    </div>
    <div className={`ad-quick-card__accent ad-quick-card__accent--${accent}`} />
  </>
  );

  if (onClick) {
    return (
      <button type="button" className="ad-quick-card" onClick={onClick}>
        {body}
      </button>
    );
  }
  return (
    <Link to={href || '#'} className="ad-quick-card">
      {body}
    </Link>
  );
}

function formatTimeShort(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch { return '—'; }
}
function formatFullDate(d) {
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

function formatFullTime(d) {
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
/* ---------- Admin Dashboard component ---------- */
export default function AdminDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState(null);

  const [allTodaysAppointments, setAllTodaysAppointments] = useState([]);
  const [topDoctors, setTopDoctors] = useState([]);
  const [loadingLists, setLoadingLists] = useState(true);
  const [listsError, setListsError] = useState(null);
  const [massModalOpen, setMassModalOpen] = useState(false);
  const [availabilityPickerOpen, setAvailabilityPickerOpen] = useState(false);
  const [availabilityDoctors, setAvailabilityDoctors] = useState([]);
  const [availabilityDoctorsLoading, setAvailabilityDoctorsLoading] = useState(false);
  const [availabilityDoctorsError, setAvailabilityDoctorsError] = useState(null);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [availabilityDoctor, setAvailabilityDoctor] = useState(null);
  const [availabilityData, setAvailabilityData] = useState(null);
  const [availabilityLoadingId, setAvailabilityLoadingId] = useState(null);
  const [now, setNow] = useState(new Date());

  const isSuperAdmin = useMemo(() => isSuperAdminRole(user?.type), [user]);
  const isAdmin = useMemo(() => isAdminRole(user?.type), [user]);

  const todaysAppointments = useMemo(() => {
    const nowMs = now.getTime();
    return allTodaysAppointments
      .filter((a) => {
        const endIso = a.slotEndIso;
        if (!endIso) return true;
        const endMs = new Date(endIso).getTime();
        if (Number.isNaN(endMs)) return true;
        return nowMs < endMs;
      })
      .slice(0, 5);
  }, [allTodaysAppointments, now]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const storedToken = getAuthToken();
    const storedUser = getUser();

    if (!storedToken || !storedUser) {
      navigate('/', { replace: true });
      return;
    }

    if (!isAdminRole(storedUser.type) && !isSuperAdminRole(storedUser.type)) {
      navigate('/', { replace: true });
      return;
    }

    setUser(storedUser);
    setToken(storedToken);
  }, [navigate]);

  useEffect(() => {
    if (!token) return;
    let alive = true;

    (async () => {
      setLoadingStats(true);
      setStatsError(null);
      try {
        const data = await api.get('/api/admin/dashboard/stats');
        if (!alive) return;
        if (data?.status === 'success') {
          const statsData = unwrapData(data);
          setStats({
            users: {
              totalDoctors: statsData?.users?.totalDoctors ?? 0,
              totalPatients: statsData?.users?.totalPatients ?? 0,
              totalAdmins: statsData?.users?.totalAdmins ?? 0,
            },
            appointments: {
              today: statsData?.appointments?.today ?? 0,
              thisWeek: statsData?.appointments?.thisWeek ?? 0,
              thisMonth: statsData?.appointments?.thisMonth ?? 0,
              pending: statsData?.appointments?.pending ?? 0,
              completed: statsData?.appointments?.completed ?? 0,
            },
          });
        } else {
          setStatsError('Failed to load stats');
        }
      } catch (err) {
        if (alive) setStatsError(err.message || 'Failed to load stats');
      } finally {
        if (alive) setLoadingStats(false);
      }
    })();

    return () => { alive = false; };
  }, [token]);

  useEffect(() => {
    if (!token) return;
    let alive = true;

    (async () => {
      setLoadingLists(true);
      setListsError(null);

      try {
        const today = new Date();
        const startDay = new Date(today); startDay.setHours(0, 0, 0, 0);
        const endDay = new Date(today); endDay.setHours(23, 59, 59, 999);

        const apptsRes = await api.get('/api/appointment/list?page=1&limit=500').catch(() => null);
        const doctorsRes = await api.get('/api/admin/doctors?page=1&limit=5').catch(() => null);

        if (!alive) return;

        let rawList = [];
        if (apptsRes) {
          if (Array.isArray(apptsRes)) rawList = apptsRes;
          else if (Array.isArray(apptsRes?.data?.appointments)) rawList = apptsRes.data.appointments;
          else if (Array.isArray(apptsRes?.data)) rawList = apptsRes.data;
          else if (Array.isArray(apptsRes?.appointments)) rawList = apptsRes.appointments;
        }

        const todays = (rawList || [])
          .filter((a) => {
            const iso = a?.slotStartIso ?? a?.slotStart ?? a?.date ?? null;
            if (!iso) return false;
            const dt = new Date(iso);
            if (Number.isNaN(dt.getTime())) return false;
            const status = String(a?.status || '').toLowerCase();
            if (status === 'cancelled') return false;
            return dt >= startDay && dt <= endDay;
          })
          .map((a) => {
            const pat = a.patientId || {};
            const doc = a.doctorId || {};
            return {
              _id: a._id ?? a.id ?? Math.random().toString(36).slice(2),
              patientName: pat.name ?? a.patientName ?? 'Client',
              doctorName: doc.name ?? a.doctorName ?? 'Resource person',
              slotStartIso: a.slotStartIso ?? a.slotStart ?? a.date ?? null,
              slotEndIso: a.slotEndIso ?? a.slotEnd ?? null,
              date: a.date ?? null,
              status: a.status ?? 'Scheduled',
            };
          });

        todays.sort((x, y) => {
          const sx = x.slotStartIso ? new Date(x.slotStartIso).getTime() : 0;
          const sy = y.slotStartIso ? new Date(y.slotStartIso).getTime() : 0;
          return sx - sy;
        });

        setAllTodaysAppointments(todays);

        if (doctorsRes && doctorsRes?.status === 'success') {
          const list = doctorsRes.data?.doctors ?? [];
          setTopDoctors(
            (list || []).slice(0, 5).map((d) => ({
              _id: d?._id ?? Math.random().toString(36).slice(2),
              name: d?.name ?? '—',
              specialization: d?.specialization ?? '',
              email: d?.email ?? '',
              profileImage: d?.profileImage ?? '',
            }))
          );
        } else {
          setTopDoctors([]);
        }
      } catch (err) {
        if (alive) {
          console.error('[AdminDashboard] Load lists error:', err);
          setListsError(err.message || 'Failed to load lists');
          setAllTodaysAppointments([]);
          setTopDoctors([]);
        }
      } finally {
        if (alive) setLoadingLists(false);
      }
    })();

    return () => { alive = false; };
  }, [token]);

  function handleLogout() {
    performLogout();
  }

  async function loadAvailabilityDoctors() {
    setAvailabilityDoctorsLoading(true);
    setAvailabilityDoctorsError(null);
    try {
      const res = await fetch(`${BACKEND}/api/admin/doctors?page=1&limit=200`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || 'Failed to load resource persons');
      const data = unwrapData(json);
      const list = Array.isArray(data) ? data : (data?.doctors || data?.items || []);
      setAvailabilityDoctors(list.filter((d) => d && d._id));
    } catch (err) {
      console.error('[AdminDashboard] Load doctors for availability:', err);
      setAvailabilityDoctorsError(err?.message || 'Could not load resource persons');
      setAvailabilityDoctors([]);
    } finally {
      setAvailabilityDoctorsLoading(false);
    }
  }

  function openAvailabilityPicker() {
    setAvailabilityPickerOpen(true);
    loadAvailabilityDoctors();
  }

  async function openAvailabilityForDoctor(doctor) {
    if (!doctor?._id) return;
    setAvailabilityPickerOpen(false);
    setAvailabilityLoadingId(doctor._id);
    try {
      const res = await fetch(`${BACKEND}/api/admin/doctors/${doctor._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || 'Failed to load availability');
      const data = unwrapData(json);
      setAvailabilityDoctor({ _id: doctor._id, name: doctor.name || data.name });
      setAvailabilityData({
        availabilityMode: data.availabilityMode,
        dailyTimeRanges: data.dailyTimeRanges,
        availabilityRange: data.availabilityRange,
        appointmentDuration: data.appointmentDuration,
        customDailySchedule: data.customDailySchedule,
      });
      setShowAvailabilityModal(true);
    } catch (err) {
      console.error('[AdminDashboard] Load availability error:', err);
      alert(err?.message || 'Could not load availability. Please try again.');
    } finally {
      setAvailabilityLoadingId(null);
    }
  }

  if (!user || !token) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <div className="text-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-3"></div>
          <p className="text-sm">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        <div className="text-center px-4">
          <p className="text-lg text-red-600 mb-3">Access Denied</p>
          <p className="text-sm">You don't have admin permissions</p>
        </div>
      </div>
    );
  }

  function DashboardHeader({ user, isSuperAdmin, onLogout }) {
    const titleText = isSuperAdmin ? "Super Admin" : "Admin";

    return (
      <header className="ad-header">
        <div className="ad-header__inner">
          <div className="ad-header__row">
            <div className="ad-header__left">
              <h1 className="ad-header__title">{titleText} Dashboard</h1>
              <p className="ad-header__email">{user?.email}</p>
              <div className="ad-header__mobile-actions">
                <Link to="/admin/manage-patients" className="ad-btn ad-btn--ghost">
                  <Users size={15} /> Clients
                </Link>
                <button type="button" className="ad-btn ad-btn--primary" onClick={onLogout}>
                  Logout
                </button>
              </div>
            </div>

            <div className="ad-header__center">
              <label className="ad-search">
                <Search size={16} />
                <input type="search" placeholder="Search anything…" aria-label="Search" />
                <kbd>⌘ K</kbd>
              </label>
            </div>

            <div className="ad-header__right-desktop">
              <div className="text-right">
                <p className="ad-clock__time">{formatFullTime(now)}</p>
                <p className="ad-clock__date">{formatFullDate(now)}</p>
              </div>
              <Link to="/admin/manage-patients" className="ad-btn ad-btn--ghost">
                <Users size={15} /> Manage Clients
              </Link>
              <button type="button" className="ad-btn ad-btn--primary" onClick={onLogout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }


  return (
    <div className="ad-page flex flex-col">
      <DashboardHeader
        user={user}
        isSuperAdmin={isSuperAdmin}
        onLogout={handleLogout}
      />
      <main className="flex-1">
        <div className="ad-main">
          {statsError && <div className="ad-alert">{statsError}</div>}
          {listsError && <div className="ad-alert">{listsError}</div>}

          <section className={`ad-quick-grid ${isSuperAdmin ? 'ad-quick-grid--5' : 'ad-quick-grid--4'}`}>
            <QuickActionCard
              href="/admin/users"
              title="Manage Users"
              description="Clients & roles"
              accent="blue"
              icon={<Users size={18} />}
            />
            <QuickActionCard
              href="/admin/appointments"
              title="Resource Persons"
              description="View appointments"
              accent="green"
              icon={<CalendarDays size={18} />}
            />
            <QuickActionCard
              onClick={() => setMassModalOpen(true)}
              title="Calendar Manage"
              description="Block dates"
              accent="red"
              icon={<Calendar size={18} />}
            />
            {isSuperAdmin && (
              <QuickActionCard
                onClick={openAvailabilityPicker}
                title="Set Availability"
                description="Working hours"
                accent="orange"
                icon={<Clock size={18} />}
              />
            )}
            <QuickActionCard
              href="/admin/analytics"
              title="Analytics"
              description="Reports & insights"
              accent="purple"
              icon={<BarChart3 size={18} />}
            />
          </section>

          <MassHolidayModal
            open={massModalOpen}
            onClose={() => setMassModalOpen(false)}
            userRole={user?.type || user?.role || "admin"}
          />

          {availabilityPickerOpen && (
            <div className="ad-modal-overlay" onClick={() => setAvailabilityPickerOpen(false)}>
              <div className="ad-modal" onClick={(e) => e.stopPropagation()}>
                <div className="ad-modal__head">
                  <h2 className="ad-modal__title">Set Availability</h2>
                  <button type="button" className="ad-modal__close" onClick={() => setAvailabilityPickerOpen(false)} aria-label="Close">×</button>
                </div>
                <div className="ad-modal__body">
                  {availabilityDoctorsLoading ? (
                    <div className="ad-loading">Loading resource persons…</div>
                  ) : availabilityDoctorsError ? (
                    <div className="ad-loading" style={{ color: '#dc2626' }}>{availabilityDoctorsError}</div>
                  ) : availabilityDoctors.length === 0 ? (
                    <div className="ad-loading">No resource persons found</div>
                  ) : (
                    availabilityDoctors.map((d) => (
                      <button
                        key={d._id}
                        type="button"
                        className="ad-picker-row"
                        onClick={() => openAvailabilityForDoctor(d)}
                        disabled={availabilityLoadingId === d._id}
                      >
                        <div className="ad-rp-avatar">
                          <img
                            src={getImageUrl(d.profileImage, d.name)}
                            alt={d.name}
                            onError={(e) => { e.target.src = getImageUrl("", d.name); }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="ad-rp-name">{d.name}</p>
                          {d.email && <p className="ad-rp-email">{d.email}</p>}
                        </div>
                        <span style={{ color: LUMOS_BTN, fontSize: '0.75rem', fontWeight: 600 }}>
                          {availabilityLoadingId === d._id ? 'Loading…' : 'Set →'}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {showAvailabilityModal && availabilityDoctor && (
            <AvailabilityModal
              isOpen={showAvailabilityModal}
              onClose={() => {
                setShowAvailabilityModal(false);
                setAvailabilityDoctor(null);
                setAvailabilityData(null);
              }}
              doctorId={availabilityDoctor._id}
              currentAvailability={availabilityData}
              submitUrl={`${BACKEND}/api/admin/doctors/${availabilityDoctor._id}/availability`}
              panelTitle={`Set availability — ${availabilityDoctor.name}`}
              successTitle="Availability saved"
              successText={`Working hours updated for ${availabilityDoctor.name}.`}
              onSuccess={() => {}}
            />
          )}

          <section className="ad-panels">
            {/* Today's Appointments */}
            <article className="ad-panel">
              <div className="ad-panel__head">
                <h3 className="ad-panel__title">
                  <Calendar size={16} style={{ color: LUMOS_BTN }} />
                  Today's Appointments
                </h3>
                <Link to="/admin/appointments" className="ad-panel__link">View all</Link>
              </div>
              <div className="ad-panel__body">
                {loadingLists ? (
                  <div className="ad-loading">Loading…</div>
                ) : todaysAppointments.length === 0 ? (
                  <div className="ad-empty">
                    <div className="ad-empty__icon"><Calendar size={28} /></div>
                    <p className="ad-empty__title">No appointments today</p>
                    <p className="ad-empty__sub">Your schedule is clear for now</p>
                  </div>
                ) : (
                  <ul className="ad-timeline">
                    {todaysAppointments.map((a) => (
                      <li key={a._id} className="ad-timeline__item">
                        <div className="ad-timeline__time">{formatTimeShort(a.slotStartIso)}</div>
                        <div className="ad-timeline__track">
                          <div className="ad-timeline__dot" />
                          <div className="ad-timeline__line" />
                        </div>
                        <div>
                          <p className="ad-timeline__name">{a.patientName}</p>
                          <p className="ad-timeline__sub">with {resourcePersonTitle(a.doctorName)}</p>
                        </div>
                        <span className="ad-status">{a.status || 'Scheduled'}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="ad-panel__foot">
                <Link to="/admin/appointments" className="ad-btn ad-btn--primary ad-btn--block">
                  <CalendarDays size={16} /> View Full Calendar
                </Link>
              </div>
            </article>

            {/* Top Resource Persons */}
            <article className="ad-panel">
              <div className="ad-panel__head">
                <h3 className="ad-panel__title">
                  <Trophy size={16} style={{ color: LUMOS_BTN }} />
                  Top Resource Persons
                </h3>
                <Link to="/admin/users?role=doctor" className="ad-panel__link">View all</Link>
              </div>
              <div className="ad-panel__body">
                {loadingLists ? (
                  <div className="ad-loading">Loading…</div>
                ) : topDoctors.length === 0 ? (
                  <div className="ad-empty">
                    <div className="ad-empty__icon"><Users size={28} /></div>
                    <p className="ad-empty__title">No resource persons</p>
                    <p className="ad-empty__sub">Add resource persons from Manage Users</p>
                  </div>
                ) : (
                  <ul className="ad-rp-list">
                    {topDoctors.slice(0, 5).map((d) => (
                      <li key={d._id} className="ad-rp-item">
                        <div className="ad-rp-avatar">
                          <img
                            src={getImageUrl(d.profileImage, d.name)}
                            alt={d.name}
                            onError={(e) => { e.target.src = getImageUrl("", d.name); }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="ad-rp-name">{d.name}</p>
                          {d.email && <p className="ad-rp-email">{d.email}</p>}
                          <p className="ad-rp-role">{d.specialization || '—'}</p>
                        </div>
                        {isSuperAdmin && (
                          <button
                            type="button"
                            className="ad-avail-badge"
                            onClick={() => openAvailabilityForDoctor(d)}
                            disabled={availabilityLoadingId === d._id}
                          >
                            {availabilityLoadingId === d._id ? '…' : 'Availability'}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="ad-panel__foot">
                <Link to="/admin/users?role=doctor" className="ad-btn ad-btn--primary ad-btn--block">
                  <Users size={16} /> View All Resource Persons
                </Link>
              </div>
            </article>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
