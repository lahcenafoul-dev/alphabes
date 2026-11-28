"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { CONSENT_STORAGE_KEY } from "./CookieConsent";
import { showGoogleConsentMessage, watchGoogleConsent } from "@/lib/ads-client";

// Where Google's consent message is in charge (EEA, UK, Switzerland) this
// re-opens it; elsewhere it clears our own banner's choice so it shows again.
export default function CookiePreferencesButton() {
  const t = useTranslations("CookieConsent");
  const [googleApplies, setGoogleApplies] = useState(false);

  useEffect(() => watchGoogleConsent((state) => setGoogleApplies(state.applies)), []);

  function resetConsent() {
    if (googleApplies) {
      showGoogleConsentMessage();
      return;
    }
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Non-fatal if storage is unavailable.
    }
    window.location.reload();
  }

  return (
    <button
      type="button"
      onClick={resetConsent}
      className="mt-3 rounded-block border border-chalkboard/20 px-4 py-2 text-sm font-display font-bold hover:border-crayon-blue transition"
    >
      {t("manage")}
    </button>
  );
}
