import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const CONSENT_KEY = "re5pro-cookie-consent";

type ConsentState = "accepted" | "declined" | null;

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY) as ConsentState;
    if (!stored) {
      const t = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(t);
    }
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <>
      {showDetail && (
        <div
          onClick={() => setShowDetail(false)}
          className="fixed inset-0 z-[60] bg-black/50"
        />
      )}

      <div className="cookie-banner fixed inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] z-[70] border-t border-border bg-[#0a1f35] px-4 py-3 shadow-[0_-8px_32px_rgba(0,0,0,0.45)] md:bottom-0 md:px-6 md:py-4">
        <div className="mx-auto max-w-6xl">
          {!showDetail && (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="mb-1 flex items-center gap-2">
                  <span aria-hidden="true">🍪</span>
                  <span className="text-sm font-bold text-slate-100">We use cookies</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Cookies help with ads, analytics, and improving the site.{" "}
                  <button
                    type="button"
                    onClick={() => setShowDetail(true)}
                    className="text-amber-200 underline"
                  >
                    Customise
                  </button>
                  {" · "}
                  <Link to="/cookie-policy" className="text-amber-200">
                    Cookie Policy
                  </Link>
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                <button
                  type="button"
                  onClick={decline}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm text-slate-200"
                >
                  Decline
                </button>
                <button
                  type="button"
                  onClick={accept}
                  className="min-h-11 rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 px-4 text-sm font-bold text-[#412d00]"
                >
                  Accept all
                </button>
              </div>
            </div>
          )}

          {showDetail && (
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span className="text-base font-bold text-slate-100">Cookie Preferences</span>
                <button
                  type="button"
                  onClick={() => setShowDetail(false)}
                  className="inline-flex h-11 w-11 items-center justify-center text-xl text-slate-300"
                  aria-label="Close cookie preferences"
                >
                  ×
                </button>
              </div>

              <div className="mb-4 flex flex-col gap-2">
                {[
                  {
                    title: "Strictly Necessary",
                    desc: "Required for the site to work. Cannot be disabled.",
                    locked: true,
                  },
                  {
                    title: "Analytics (Google Analytics)",
                    desc: "Helps us understand how visitors use the site. All data is anonymised.",
                    locked: false,
                  },
                  {
                    title: "Advertising (Google AdSense)",
                    desc: "Used to display relevant ads. May track your browsing across other sites.",
                    locked: false,
                  },
                ].map(({ title, desc, locked }) => (
                  <div
                    key={title}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-white/5 px-3 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-100">{title}</div>
                      <div className="text-xs text-slate-400">{desc}</div>
                    </div>
                    {locked ? (
                      <span className="whitespace-nowrap rounded border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-xs font-semibold text-emerald-300">
                        Always on
                      </span>
                    ) : (
                      <span className="whitespace-nowrap text-xs italic text-slate-400">
                        Set below
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={decline}
                  className="min-h-11 rounded-lg border border-border px-4 text-sm text-slate-200"
                >
                  Decline non-essential
                </button>
                <button
                  type="button"
                  onClick={accept}
                  className="min-h-11 rounded-lg bg-gradient-to-br from-amber-300 to-amber-500 px-4 text-sm font-bold text-[#412d00]"
                >
                  Accept all cookies
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
