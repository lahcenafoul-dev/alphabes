"use client";

// Gates Google Analytics behind an explicit choice, as /cookies and
// /privacy-policy promise. Two cases:
// - EEA, UK and Switzerland: Google's own consent message (AdSense Privacy &
//   messaging, delivered with the AdSense code) asks; our banner stays hidden
//   and GA follows the choice made there (lib/ads-client.ts).
// - Everywhere else, and wherever the AdSense code doesn't load (Pro
//   subscribers, ad blockers): our own accept/decline banner.
// Nothing shows and GA waits until we know which case applies. The decision is read from
// localStorage only after mount (never during the server render) so there
// is nothing for the client to hydration-mismatch against -- the same
// pattern used for the games' random starting state earlier this session.
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { watchGoogleConsent, type GoogleConsent } from "@/lib/ads-client";

const GA_ID = "G-Z06LXRGHBR";
export const CONSENT_STORAGE_KEY = "alphabes-cookie-consent";

type Consent = "accepted" | "declined" | null;

export default function CookieConsent() {
  const t = useTranslations("CookieConsent");
  const [mounted, setMounted] = useState(false);
  const [consent, setConsent] = useState<Consent>(null);
  const [google, setGoogle] = useState<GoogleConsent | null>(null);

  useEffect(() => watchGoogleConsent(setGoogle), []);

  // A choice withdrawn in Google's message stops GA on this page too.
  useEffect(() => {
    if (google?.applies) {
      (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] = google.analytics !== true;
    }
  }, [google]);

  useEffect(() => {
    setMounted(true);
    try {
      const stored = localStorage.getItem(CONSENT_STORAGE_KEY);
      if (stored === "accepted" || stored === "declined") setConsent(stored);
    } catch {
      // localStorage unavailable (private browsing, blocked storage) -- just
      // show the banner every visit rather than failing.
    }
  }, []);

  function choose(value: "accepted" | "declined") {
    setConsent(value);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Non-fatal if storage can't persist the choice.
    }
  }

  const loadAnalytics = google?.applies ? google.analytics === true : google !== null && consent === "accepted";
  const showBanner = mounted && google !== null && !google.applies && consent === null;

  // While the banner shows, the page gets the same space at the bottom
  // (--cookie-banner-h, app/globals.css), so the banner never hides the last
  // buttons, such as a game's answers on a phone.
  const bannerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bannerRef.current;
    if (!showBanner || !el) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--cookie-banner-h", `${el.offsetHeight}px`);
    update();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(update);
    observer?.observe(el);
    return () => {
      observer?.disconnect();
      root.style.removeProperty("--cookie-banner-h");
    };
  }, [showBanner]);

  return (
    <>
      {loadAnalytics && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}

      {showBanner && (
        <div
          ref={bannerRef}
          role="region"
          aria-label={t("region")}
          className="fixed inset-x-0 bottom-0 z-50 bg-chalkboard text-paper print:hidden"
        >
          <div className="mx-auto max-w-4xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-paper/90 max-w-2xl">
              {t.rich("message", {
                link: (chunks) => (
                  <Link href="/cookies" className="underline font-bold">
                    {chunks}
                  </Link>
                ),
              })}
            </p>
            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={() => choose("declined")}
                className="rounded-block border border-paper/30 px-4 py-2 text-sm font-display font-bold hover:border-paper transition"
              >
                {t("decline")}
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="rounded-block bg-crayon-green text-paper px-4 py-2 text-sm font-display font-bold shadow-block hover:shadow-blockHover transition"
              >
                {t("accept")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
