"use client";

// One AdSense ad unit. Always use this component for ads: it carries the
// child-treatment tag (data-tag-for-age-treatment="1", see lib/adsense.ts),
// so no ad request on the site can go out untagged. The adsbygoogle.js
// loader itself is in components/LocaleDocument.tsx.
import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, AGE_TREATMENT_CHILD } from "@/lib/adsense";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export default function AdUnit({
  slot,
  format = "auto",
  className,
}: {
  /** The ad unit's data-ad-slot ID from the AdSense dashboard. */
  slot: string;
  format?: string;
  className?: string;
}) {
  const pushed = useRef(false);

  useEffect(() => {
    // Push once per mounted unit (React strict mode runs effects twice in dev).
    if (pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers or a failed script load: the page works without the ad.
    }
  }, []);

  return (
    <ins
      className={`adsbygoogle block ${className ?? ""}`}
      data-ad-client={ADSENSE_CLIENT}
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
      data-tag-for-age-treatment={AGE_TREATMENT_CHILD}
    />
  );
}
