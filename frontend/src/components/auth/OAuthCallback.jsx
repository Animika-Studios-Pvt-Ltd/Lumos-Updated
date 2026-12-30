import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { establishSessionFromToken } from "../../utils/api";
import { notifyUserStorageUpdated } from "../../utils/authStorage";
import { getDashboardPathForUser, RESOURCE_PERSONS_PATH } from "../../utils/roleRedirect";

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Completing sign-in…");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const err = searchParams.get("error");
      if (err === "google_auth_failed") {
        navigate("/login?role=doctor&error=google_auth_failed", { replace: true });
        return;
      }

      const token = searchParams.get("token");
      if (!token) {
        navigate(RESOURCE_PERSONS_PATH, { replace: true });
        return;
      }

      setMessage("Verifying your account…");
      const result = await establishSessionFromToken(token);
      if (cancelled) return;

      if (!result.success) {
        navigate(
          `/login?role=doctor&error=oauth_verify_failed&message=${encodeURIComponent(
            result.message || "Could not complete Google sign-in."
          )}`,
          { replace: true }
        );
        return;
      }

      notifyUserStorageUpdated();
      setMessage("Redirecting to your dashboard…");
      navigate(getDashboardPathForUser(result.user), { replace: true });
    })();

    return () => {
      cancelled = true;
    };
  }, [navigate, searchParams]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#e6f4fb] via-[#d7edf8] to-[#cce8f5] p-6">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#06adc6]/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-8 h-72 w-72 rounded-full bg-[#134e97]/20 blur-3xl" />
      <div className="relative flex flex-col items-center gap-5 rounded-3xl border border-white/70 bg-white/90 px-10 py-12 shadow-2xl backdrop-blur">
        <div
          className="h-12 w-12 animate-spin rounded-full border-[3px] border-[#134e97]/20 border-t-[#134e97]"
          aria-hidden
        />
        <div className="text-center">
          <p className="text-lg font-semibold text-slate-900">Signing you in</p>
          <p className="mt-1 text-sm text-slate-500">{message}</p>
        </div>
      </div>
    </div>
  );
}
