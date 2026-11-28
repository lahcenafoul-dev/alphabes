"use client";

// One AdSense ad unit. Always use this component for ads: it carries the
// child-treatment tag (data-tag-for-age-treatment="1", see lib/adsense.ts),
// so no ad request on the site can go out untagged. It renders nothing for
// logged-in Pro subscribers or for a placeholder slot.
//
// Place it only on content pages for parents (letters, numbers, worksheet
// lists, phonics, preschool, kindergarten, activities, story lists, blog),
// after the page's own content, never next to
// buttons or games children tap. The loader is components/AdsLoader.tsx.
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ADSENSE_CLIENT, AGE_TREATMENT_CHILD, isRealSlot } from "@/lib/adsense";
import { adsAllowed } from "@/lib/ads-client";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdUnit({ slot }: { /** data-ad-slot ID from AdSense. */ slot: string }) {
  const t = useTranslations("Common");
  const [show, setShow] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    if (!isRealSlot(slot)) return;
    let live = true;
    adsAllowed().then((allowed) => live && setShow(allowed));
    return () => {
      live = false;
    };
  }, [slot]);

  useEffect(() => {
    // Push once per mounted unit (React strict mode runs effects twice in dev).
    if (!show || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a failed script load: the page works without the ad.
    }
  }, [show]);

  if (!show) return null;
  return (
    // Its own labelled band below the page content, with wide margins, so it
    // never sits against anything a child taps.
    <aside aria-label={t("advertisement")} className="mx-auto my-16 max-w-4xl px-6 print:hidden">
      <p className="mb-1 text-center text-xs uppercase tracking-wide text-chalkboard/40">{t("advertisement")}</p>
      <ins
        className="adsbygoogle block"
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
        data-tag-for-age-treatment={AGE_TREATMENT_CHILD}
      />
    </aside>
  );
}
