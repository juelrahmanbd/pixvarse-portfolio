"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

interface CookiePrefs {
  essential: true;
  analytics: boolean;
  marketing: boolean;
}

const STORAGE_KEY = "grafit_local_cookie_consent";

export function CookieConsent() {
  const pathname = usePathname();
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({
    essential: true,
    analytics: true,
    marketing: false,
  });

  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          setBannerVisible(true);
        } else {
          const parsed = JSON.parse(saved) as Partial<CookiePrefs>;
          setPrefs({
            essential: true,
            analytics: Boolean(parsed.analytics),
            marketing: Boolean(parsed.marketing),
          });
        }
      } catch {
        setBannerVisible(true);
      }
    }, 0);

    const openHandler = () => setModalOpen(true);
    window.addEventListener("open-cookie-settings", openHandler);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("open-cookie-settings", openHandler);
    };
  }, []);

  const savePrefs = (next: CookiePrefs) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
    setPrefs(next);
    setBannerVisible(false);
    setModalOpen(false);
  };

  const positionClass = pathname === "/contact" ? "bottom-4 left-4" : "bottom-4 right-4";

  return (
    <>
      {bannerVisible && !modalOpen && (
        <aside
          aria-label="Cookies and analytics"
          className={`fixed ${positionClass} z-50 w-[calc(100vw-2rem)] max-w-[390px] border border-white/15 bg-[#171719]/95 p-5 text-[#fafafa] shadow-2xl backdrop-blur-md`}
        >
          <p className="text-sm font-medium text-white">Cookies and analytics</p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
            We use local storage preferences to demonstrate site consent behavior on this local Grafit recreation. No external analytics are transmitted.
          </p>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={() => savePrefs({ essential: true, analytics: true, marketing: true })}
              className="flex-1 cursor-pointer border border-[#fafafa] bg-[#fafafa] px-4 py-2.5 text-xs font-medium text-[#171719] transition-colors hover:bg-white"
            >
              Accept all
            </button>
            <button
              type="button"
              onClick={() => savePrefs({ essential: true, analytics: false, marketing: false })}
              className="flex-1 cursor-pointer border border-white/20 bg-transparent px-4 py-2.5 text-xs font-medium text-[#fafafa] transition-colors hover:border-white/40 hover:bg-white/5"
            >
              Reject non-essential
            </button>
          </div>
        </aside>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div className="w-full max-w-md border border-white/15 bg-[#171719] p-6 text-[#fafafa] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 id="cookie-modal-title" className="text-base font-medium">
                Cookie Settings
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie settings"
                className="cursor-pointer p-1 text-zinc-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start justify-between gap-4 border border-white/10 p-3">
                <div>
                  <p className="font-medium text-white">Essential storage</p>
                  <p className="text-xs text-zinc-400">Required for local session preferences.</p>
                </div>
                <span className="font-mono text-xs text-indigo-400">ALWAYS ON</span>
              </div>
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-white/10 p-3">
                <div>
                  <p className="font-medium text-white">Analytics (Simulated)</p>
                  <p className="text-xs text-zinc-400">Local preference flag only; zero third-party telemetry.</p>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.analytics}
                  onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
                  className="mt-1 h-4 w-4 accent-[#5b5bf6]"
                />
              </label>
              <label className="flex cursor-pointer items-start justify-between gap-4 border border-white/10 p-3">
                <div>
                  <p className="font-medium text-white">Campaign personalization (Simulated)</p>
                  <p className="text-xs text-zinc-400">Local demo flag for CRO preview state.</p>
                </div>
                <input
                  type="checkbox"
                  checked={prefs.marketing}
                  onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
                  className="mt-1 h-4 w-4 accent-[#5b5bf6]"
                />
              </label>
            </div>
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => savePrefs(prefs)}
                className="flex-1 cursor-pointer bg-[#fafafa] px-4 py-2.5 text-xs font-medium text-[#171719] hover:bg-white"
              >
                Save preferences
              </button>
              <button
                type="button"
                onClick={() => savePrefs({ essential: true, analytics: true, marketing: true })}
                className="flex-1 cursor-pointer border border-white/20 px-4 py-2.5 text-xs font-medium text-white hover:bg-white/5"
              >
                Accept all
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
