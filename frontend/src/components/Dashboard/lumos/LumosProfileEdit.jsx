// src/components/Dashboard/lumos/LumosProfileEdit.jsx
import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import { patchStoredUser } from "@/utils/authStorage";
import { getImageUrl } from "@/utils/imageUrl";
import { Button } from "../../ui/button";
import { resourcePersonTitle } from "@/lib/lumosTerminology";
import { RESOURCE_PERSON_ROUTES } from "@/lib/resourcePersonRoutes";
import Footer from "@/components/HomePage/Footer";

import {
  Save,
  Loader2,
  User,
  Key,
  FileText,
  Camera,
  Plus,
  Minus,
  ArrowLeft,
  Video,
} from "lucide-react";
import "./LumosProfileEdit.css";

const BACKEND = import.meta.env.VITE_API_URL;

export default function LumosProfileEdit() {
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();
  const firstInputRef = useRef(null);
  const fileInputRef = useRef(null);

  // Tab management: "identity" | "hospital" | "security"
  const [activeTab, setActiveTab] = useState("identity");

  const [pwdCurrent, setPwdCurrent] = useState("");
  const [pwdNew, setPwdNew] = useState("");
  const [pwdConfirm, setPwdConfirm] = useState("");
  const [pwdLoading, setPwdLoading] = useState(false);
  const [pwdError, setPwdError] = useState(null);

  const [isCalendarConnected, setIsCalendarConnected] = useState(false);
  const [isMsConnected, setIsMsConnected] = useState(false);
  const [preferredVideoProvider, setPreferredVideoProvider] = useState("google_meet");
  const [customTeamsMeetingLink, setCustomTeamsMeetingLink] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    qualification: "",
    experience: "",
    about: "",
    profileImage: "",
  });

  useEffect(() => {
    const fetchDoctorProfile = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`${BACKEND}/api/doctor/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        if (data.status === "success") {
          setDoctor(data.data);
          setFormData({
            name: data.data.name || "",
            specialization: data.data.specialization || "",
            qualification: data.data.qualification || "",
            experience: data.data.experience || "0",
            about: data.data.about || "",
            profileImage: data.data.profileImage || "",
          });
        } else {
          setError("Failed to load profile");
          Swal.fire({
            icon: "error",
            title: "Failed",
            text: "Failed to load profile.",
            confirmButtonText: "OK",
            customClass: {
              popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
              title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
              htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
              confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
            },
            buttonsStyling: false,
            backdrop: "rgba(19, 78, 151, 0.15)",
          });
        }
      } catch (err) {
        setError("Failed to load profile");
        Swal.fire({
          icon: "error",
          title: "Failed",
          text: "Failed to load profile.",
          confirmButtonText: "OK",
          customClass: {
            popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
            title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
            htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
            confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
          },
          buttonsStyling: false,
          backdrop: "rgba(19, 78, 151, 0.15)",
        });
      } finally {
        setLoading(false);
      }
    };

    const checkCalendarStatus = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;
      try {
        const gRes = await fetch(`${BACKEND}/api/google/status`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const gData = await gRes.json();
        if (gData.success) {
          setIsCalendarConnected(!!gData.data?.isConnected);
        }
      } catch (err) {
        console.error(err);
      }
      try {
        const mRes = await fetch(`${BACKEND}/api/microsoft/status`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const mData = await mRes.json();
        if (mData.success) {
          setIsMsConnected(!!mData.data?.isConnected);
          setPreferredVideoProvider(mData.data?.preferredVideoProvider || "google_meet");
          setCustomTeamsMeetingLink(mData.data?.customTeamsMeetingLink || "");
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchDoctorProfile();
    checkCalendarStatus();
  }, []);

  const handleUpdateVideoProvider = async (provider, customLink = null) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const bodyData = { preferredVideoProvider: provider };
      if (customLink !== null) {
        bodyData.customTeamsMeetingLink = customLink;
      }

      const res = await fetch(`${BACKEND}/api/microsoft/preference`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(bodyData),
      });

      const data = await res.json();
      if (data.success) {
        setPreferredVideoProvider(data.data.preferredVideoProvider);
        if (data.data.customTeamsMeetingLink !== undefined) {
          setCustomTeamsMeetingLink(data.data.customTeamsMeetingLink);
        }
        await Swal.fire({ icon: "success", title: "Preference updated", timer: 1000, showConfirmButton: false });
      }
    } catch (err) {
      console.error("Error updating video provider preference", err);
    }
  };

  // Compute profile completeness percentage
  const completeness = useMemo(() => {
    let score = 0;
    if (formData.name) score += 15;
    if (formData.specialization) score += 15;
    if (formData.qualification) score += 15;
    if (formData.experience && Number(formData.experience) > 0) score += 15;
    if (formData.about && formData.about.length > 20) score += 25;
    if (formData.profileImage) score += 10;
    return score;
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const adjustNumeric = (field, amount) => {
    setFormData((prev) => {
      const current = Number(prev[field]) || 0;
      const nextVal = Math.max(0, current + amount);
      return { ...prev, [field]: String(nextVal) };
    });
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const maxBytes = 2 * 1024 * 1024; // 2MB
    if (file.size > maxBytes) {
      Swal.fire({
        icon: "error",
        title: "File too large",
        text: "Please choose an image under 2MB.",
        confirmButtonText: "OK",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }
    if (!file.type.startsWith("image/")) {
      Swal.fire({
        icon: "error",
        title: "Invalid file",
        text: "Please choose a valid image file.",
        confirmButtonText: "OK",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const formDataUpload = new FormData();
    formDataUpload.append("image", file);
    formDataUpload.append("doctorId", doctor?._id);

    setSaving(true);
    setError(null);

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${BACKEND}/api/doctor/profile-image`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formDataUpload,
      });
      const data = await res.json();

      if (data.status === "success") {
        setFormData((prev) => ({ ...prev, profileImage: data.imageUrl }));
        setDoctor((prev) => ({ ...prev, profileImage: data.imageUrl }));
        patchStoredUser({ profileImage: data.imageUrl });
        Swal.fire({
          icon: "success",
          title: "Uploaded!",
          text: "Your profile image has been updated successfully.",
          iconColor: "#10b981",
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
            title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
            htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          },
          backdrop: "rgba(19, 78, 151, 0.15)",
        });
      } else {
        setError("Image upload failed");
        Swal.fire({
          icon: "error",
          title: "Upload Failed",
          text: data?.message || "Image upload failed.",
          confirmButtonText: "OK",
          customClass: {
            popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
            title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
            htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
            confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
          },
          buttonsStyling: false,
          backdrop: "rgba(19, 78, 151, 0.15)",
        });
      }
    } catch (err) {
      setError("Image upload failed");
      Swal.fire({
        icon: "error",
        title: "Upload Failed",
        text: "Image upload failed.",
        confirmButtonText: "OK",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
    } finally {
      setSaving(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${BACKEND}/api/doctor/profile`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...formData, fees: 0 }),
      });
      const data = await res.json();
      if (data.status === "success" && data.data) {
        const d = data.data;
        setDoctor(d);
        setFormData((prev) => ({
          ...prev,
          name: d.name ?? prev.name,
          specialization: d.specialization ?? prev.specialization,
          qualification: d.qualification ?? prev.qualification,
          experience: d.experience ?? prev.experience,
          about: d.about ?? prev.about,
          profileImage: d.profileImage ?? prev.profileImage,
        }));
        patchStoredUser({
          name: d.name,
          profileImage: d.profileImage,
        });
      }
      if (data.status === "success") {
        setSuccess(true);
        Swal.fire({
          icon: "success",
          title: "Profile Saved!",
          text: "Your profile has been updated successfully.",
          iconColor: "#10b981",
          timer: 1400,
          showConfirmButton: false,
          customClass: {
            popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
            title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
            htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          },
          backdrop: "rgba(19, 78, 151, 0.15)",
        });
        setTimeout(() => navigate(RESOURCE_PERSON_ROUTES.dashboard), 1400);
      } else {
        setError(data.message || "Failed to update profile");
        Swal.fire({
          icon: "error",
          title: "Save Failed",
          text: data?.message || "Failed to update profile.",
          confirmButtonText: "OK",
          customClass: {
            popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
            title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
            htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
            confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
          },
          buttonsStyling: false,
          backdrop: "rgba(19, 78, 151, 0.15)",
        });
      }
    } catch (err) {
      setError("Failed to update profile");
      Swal.fire({
        icon: "error",
        title: "Save Failed",
        text: "Failed to update profile.",
        confirmButtonText: "OK",
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
          confirmButton: "bg-gradient-to-r from-[#134e97] to-[#013473] text-white font-body text-xs rounded-full px-6 py-3 border-0 transition-all duration-300 hover:scale-102 cursor-pointer shadow-md shadow-[#134e97]/10 outline-none font-normal",
        },
        buttonsStyling: false,
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwdError(null);
    if (!pwdCurrent) {
      setPwdError("Enter your current password.");
      return;
    }
    if (pwdNew.length < 8) {
      setPwdError("New password must be at least 8 characters.");
      return;
    }
    if (pwdNew !== pwdConfirm) {
      setPwdError("New password and confirmation do not match.");
      return;
    }
    const token = localStorage.getItem("token");
    if (!token) {
      setPwdError("You are not signed in.");
      return;
    }
    setPwdLoading(true);
    try {
      const res = await fetch(`${BACKEND}/api/auth/change-password`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: pwdCurrent,
          newPassword: pwdNew,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setPwdError(data.message || "Could not update password.");
        return;
      }
      await Swal.fire({
        icon: "success",
        title: "Password Updated!",
        text: "Your security credentials have been updated successfully.",
        iconColor: "#10b981",
        timer: 1800,
        showConfirmButton: false,
        customClass: {
          popup: "rounded-3xl border border-[#134e97]/10 shadow-2xl p-6 sm:p-8 font-body",
          title: "text-lg sm:text-xl font-heading text-slate-800 tracking-tight mb-2 font-normal",
          htmlContainer: "text-xs sm:text-sm text-slate-500 font-body leading-relaxed mb-6 font-normal",
        },
        backdrop: "rgba(19, 78, 151, 0.15)",
      });
      setPwdCurrent("");
      setPwdNew("");
      setPwdConfirm("");
    } catch {
      setPwdError("Could not reach server. Try again.");
    } finally {
      setPwdLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center font-body">
          <Loader2 className="w-12 h-12 text-[#134e97] animate-spin mx-auto" />
          <p className="text-slate-500 mt-4 font-normal text-sm">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="doctor-profile-edit-page rp-profile-edit min-h-screen flex flex-col font-body">
      <header className="z-40 bg-white border-b border-slate-100 shadow-xs sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-3">
          <Link to={RESOURCE_PERSON_ROUTES.dashboard}>
            <button
              type="button"
              className="w-10 h-10 rounded-full border border-slate-200 text-slate-600 flex items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </Link>
          <div>
            <h1 className="text-lg sm:text-xl font-heading text-[#134e97] font-semibold leading-tight">
              Edit Your Profile
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {resourcePersonTitle(formData.name) || "Resource person"}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-grow rp-profile-edit__main">
        <div className="rp-profile-strength">
          <div className="rp-profile-strength__icon" aria-hidden>
            <FileText className="w-4 h-4" />
          </div>
          <div className="rp-profile-strength__body">
            <div className="rp-profile-strength__head">
              <span className="rp-profile-strength__label">Profile Strength Meter</span>
              <span className="rp-profile-strength__pct">{completeness}% Complete</span>
            </div>
            <p className="rp-profile-strength__hint">
              {completeness === 100
                ? "Your profile is fully complete and ready for clients."
                : "Fill out position and biography to strengthen your profile."}
            </p>
            <div className="rp-profile-strength__track">
              <div
                className="rp-profile-strength__fill"
                style={{ width: `${completeness}%` }}
              />
            </div>
          </div>
        </div>

        <nav className="rp-profile-tabs" aria-label="Profile sections">
          <button
            type="button"
            onClick={() => setActiveTab("identity")}
            className={`rp-profile-tabs__btn ${activeTab === "identity" ? "rp-profile-tabs__btn--active" : ""}`}
          >
            <User className="w-4 h-4" aria-hidden />
            Your Info
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("security")}
            className={`rp-profile-tabs__btn ${activeTab === "security" ? "rp-profile-tabs__btn--active" : ""}`}
          >
            <Key className="w-4 h-4" aria-hidden />
            Security Settings
          </button>
        </nav>

        <form onSubmit={handleSubmit}>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            onChange={handleImageUpload}
            className="hidden"
          />

          {activeTab === "identity" && (
            <>
              <section className="rp-profile-card">
                <h2 className="rp-profile-card__title">
                  <User className="w-[1.05rem] h-[1.05rem]" aria-hidden />
                  Personal Information
                </h2>

                <div className="rp-profile-photo-row">
                  <img
                    src={getImageUrl(formData.profileImage, formData.name || "User")}
                    alt="Profile"
                    className="rp-profile-photo"
                    onClick={() => fileInputRef.current?.click()}
                  />
                  <div>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rp-profile-photo__btn"
                    >
                      <Camera className="w-3.5 h-3.5" aria-hidden />
                      Change Photo
                    </button>
                    <p className="rp-profile-photo__hint">JPG, PNG or GIF. Max 2MB.</p>
                  </div>
                </div>

                <div className="rp-profile-field">
                  <label htmlFor="profile-name">
                    Full Name <span className="rp-required">*</span>
                  </label>
                  <input
                    ref={firstInputRef}
                    id="profile-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="rp-profile-input"
                    placeholder="Your full name"
                  />
                </div>

                <div className="rp-profile-grid">
                  <div className="rp-profile-field">
                    <label htmlFor="profile-position">
                      Position <span className="rp-required">*</span>
                    </label>
                    <input
                      id="profile-position"
                      type="text"
                      name="specialization"
                      value={formData.specialization}
                      onChange={handleChange}
                      required
                      list="lumos-position-suggestions"
                      placeholder="e.g. Founder, Director"
                      className="rp-profile-input"
                    />
                    <datalist id="lumos-position-suggestions">
                      <option value="Founder" />
                      <option value="Director" />
                      <option value="Consultant" />
                      <option value="Leadership" />
                      <option value="Brand Strategist" />
                    </datalist>
                  </div>

                  <div className="rp-profile-field">
                    <label htmlFor="profile-qualification">
                      Qualification <span className="rp-required">*</span>
                    </label>
                    <input
                      id="profile-qualification"
                      type="text"
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      required
                      placeholder="e.g. MBA, B.Tech"
                      className="rp-profile-input"
                    />
                  </div>
                </div>

                <div className="rp-profile-field">
                  <label htmlFor="profile-experience">
                    Years of Experience <span className="rp-required">*</span>
                  </label>
                  <div className="rp-profile-stepper">
                    <button
                      type="button"
                      onClick={() => adjustNumeric("experience", -1)}
                      className="rp-profile-stepper__btn"
                      aria-label="Decrease years"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      id="profile-experience"
                      type="number"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      required
                      min="0"
                      className="rp-profile-stepper__value"
                    />
                    <button
                      type="button"
                      onClick={() => adjustNumeric("experience", 1)}
                      className="rp-profile-stepper__btn"
                      aria-label="Increase years"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </section>

              <section className="rp-profile-card">
                <h2 className="rp-profile-card__title">
                  <FileText className="w-[1.05rem] h-[1.05rem]" aria-hidden />
                  Profile Description
                </h2>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Write a brief overview of your role, background, and how you work with clients..."
                  className="rp-profile-textarea"
                />
                <div className="rp-profile-char-row">
                  <span>Minimum: 20 characters</span>
                  <span>
                    <strong>{formData.about?.length || 0}</strong> characters
                  </span>
                </div>
              </section>

              {/* Preferred Meeting Platform Card */}
              {(isCalendarConnected || isMsConnected) && (
                <section className="rp-profile-card">
                  <h2 className="rp-profile-card__title">
                    <Video className="w-[1.05rem] h-[1.05rem]" aria-hidden />
                    Preferred Meeting Platform
                  </h2>
                  <p className="rp-profile-security-note">
                    Select which service you want to use to generate virtual video meeting links for appointments.
                  </p>
                  <div className="flex items-center gap-4 bg-slate-100 p-1.5 rounded-full border border-slate-200 w-max mt-4">
                    <button
                      type="button"
                      onClick={() => handleUpdateVideoProvider('google_meet')}
                      disabled={!isCalendarConnected}
                      className={`rounded-full px-5 py-2 font-body text-xs font-semibold shadow-xs transition-all duration-300 disabled:opacity-40 cursor-pointer border-0 ${
                        preferredVideoProvider === 'google_meet'
                          ? 'bg-[#134e97] text-white'
                          : 'text-[#134e97] hover:bg-slate-200'
                      }`}
                    >
                      Google Meet
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUpdateVideoProvider('microsoft_teams')}
                      disabled={!isMsConnected}
                      className={`rounded-full px-5 py-2 font-body text-xs font-semibold shadow-xs transition-all duration-300 disabled:opacity-40 cursor-pointer border-0 ${
                        preferredVideoProvider === 'microsoft_teams'
                          ? 'bg-[#107c41] text-white'
                          : 'text-[#107c41] hover:bg-slate-200'
                      }`}
                    >
                      Microsoft Teams
                    </button>
                  </div>
                  {preferredVideoProvider === 'microsoft_teams' && (
                    <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl max-w-md">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Microsoft Teams Custom Link (Fallback)
                      </label>
                      <p className="text-xs text-slate-500 mb-3 leading-relaxed">
                        Personal Microsoft accounts (@outlook.com, @hotmail.com) cannot generate Teams links programmatically. Paste your personal Teams Meeting Room link here to share it with clients.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="url"
                          placeholder="https://teams.live.com/meet/..."
                          value={customTeamsMeetingLink}
                          onChange={(e) => setCustomTeamsMeetingLink(e.target.value)}
                          className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#107c41]"
                        />
                        <button
                          type="button"
                          onClick={() => handleUpdateVideoProvider('microsoft_teams', customTeamsMeetingLink)}
                          className="bg-[#107c41] hover:bg-[#0b5c30] text-white text-xs px-4 py-2 rounded-lg font-semibold border-0 cursor-pointer transition-colors"
                        >
                          Save Link
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              )}
            </>
          )}

          {activeTab === "security" && (
            <section className="rp-profile-card">
              <h2 className="rp-profile-card__title">
                <Key className="w-[1.05rem] h-[1.05rem]" aria-hidden />
                Security Settings
              </h2>
              <p className="rp-profile-security-note">
                Update your login password. Changes take effect immediately.
              </p>

              {pwdError && <div className="rp-profile-error">{pwdError}</div>}

              <div className="rp-profile-pwd-grid">
                <div className="rp-profile-field">
                  <label htmlFor="pwd-current">Current Password</label>
                  <input
                    id="pwd-current"
                    type="password"
                    autoComplete="current-password"
                    value={pwdCurrent}
                    onChange={(e) => {
                      setPwdCurrent(e.target.value);
                      setPwdError(null);
                    }}
                    className="rp-profile-input"
                  />
                </div>
                <div className="rp-profile-field">
                  <label htmlFor="pwd-new">New Password</label>
                  <input
                    id="pwd-new"
                    type="password"
                    autoComplete="new-password"
                    value={pwdNew}
                    onChange={(e) => {
                      setPwdNew(e.target.value);
                      setPwdError(null);
                    }}
                    className="rp-profile-input"
                  />
                </div>
                <div className="rp-profile-field">
                  <label htmlFor="pwd-confirm">Confirm Password</label>
                  <input
                    id="pwd-confirm"
                    type="password"
                    autoComplete="new-password"
                    value={pwdConfirm}
                    onChange={(e) => {
                      setPwdConfirm(e.target.value);
                      setPwdError(null);
                    }}
                    className="rp-profile-input"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handlePasswordChange}
                disabled={pwdLoading}
                className="rp-profile-pwd-btn"
              >
                {pwdLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating…
                  </>
                ) : (
                  "Update Password"
                )}
              </button>
            </section>
          )}

          {activeTab === "identity" && (
            <div className="rp-profile-actions">
              <Button type="submit" disabled={saving} className="rp-profile-save-btn">
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Save Profile Settings
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(RESOURCE_PERSON_ROUTES.dashboard)}
                className="rp-profile-cancel-btn"
              >
                Cancel
              </Button>
            </div>
          )}
        </form>
      </main>

      <Footer />
    </div>
  );
}
