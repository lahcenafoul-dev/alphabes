"use client";

// Loads adsbygoogle.js, which also brings Google's consent message for
// EEA/UK/Swiss visitors, for everyone except logged-in Pro subscribers.
import { useEffect, useState } from "react";
import Script from "next/script";
import { ADSENSE_SCRIPT_SRC } from "@/lib/adsense";
import { adsAllowed } from "@/lib/ads-client";

export default function AdsLoader() {
  const [load, setLoad] = useState(false);
  useEffect(() => {
    let live = true;
    adsAllowed().then((allowed) => live && setLoad(allowed));
    return () => {
      live = false;
    };
  }, []);
  if (!load) return null;
  return <Script id="adsbygoogle" src={ADSENSE_SCRIPT_SRC} strategy="afterInteractive" crossOrigin="anonymous" />;
}
