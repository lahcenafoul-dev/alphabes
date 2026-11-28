// Browser-side ad and consent state, shared by the AdSense loader, the ad
// units, the cookie banner and the "manage cookies" button. One /api/ads
// request per page load (login and logout reload the page).

let adsPromise: Promise<boolean> | null = null;

/** True when this visitor should get ads (not a logged-in Pro subscriber).
 *  If the check fails we show no ads rather than risk showing them to Pro. */
export function adsAllowed(): Promise<boolean> {
  adsPromise ??= fetch("/api/ads", { cache: "no-store", credentials: "same-origin" })
    .then((res) => (res.ok ? res.json() : { ads: false }))
    .then((data: { ads?: boolean }) => data.ads === true)
    .catch(() => false);
  return adsPromise;
}

// Google's consent message (AdSense → Privacy & messaging) is delivered by
// adsbygoogle.js to EEA, UK and Swiss visitors and exposes the IAB TCF API
// (__tcfapi) on the page. Where it applies, it replaces our own banner:
// https://developers.google.com/funding-choices/fc-api-docs
type TcData = {
  gdprApplies?: boolean;
  eventStatus?: string;
  purpose?: { consents?: Record<string, boolean> };
  vendor?: { consents?: Record<string, boolean> };
};
type TcfApi = (command: string, version: number, cb: (data: TcData, success: boolean) => void) => void;

export type GoogleConsent =
  | { applies: false }
  | { applies: true; analytics: boolean | null }; // null: no choice made yet

// Google's IAB TCF vendor ID; Google Analytics is one of its services.
const GOOGLE_VENDOR_ID = "755";
const TCF_WAIT_MS = 5000;

function analyticsConsent(data: TcData): boolean | null {
  if (data.eventStatus !== "tcloaded" && data.eventStatus !== "useractioncomplete") return null;
  // Purpose 1: store and/or access information on a device.
  return data.purpose?.consents?.["1"] === true && data.vendor?.consents?.[GOOGLE_VENDOR_ID] === true;
}

/** Tells `onChange` whether Google's consent message is in charge for this
 *  visitor and, if so, their analytics choice in it (again on every change).
 *  Without the AdSense code (Pro, ad blocker) or outside the EEA/UK/CH it
 *  answers { applies: false }, and our own banner is used. */
export function watchGoogleConsent(onChange: (state: GoogleConsent) => void): () => void {
  let stopped = false;
  let decided = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const notApplies = () => {
    if (stopped || decided) return;
    decided = true;
    onChange({ applies: false });
  };

  adsAllowed().then((allowed) => {
    if (stopped) return;
    if (!allowed) return notApplies();
    const started = Date.now();
    const poll = () => {
      if (stopped) return;
      const tcf = (window as unknown as { __tcfapi?: TcfApi }).__tcfapi;
      if (!tcf) {
        if (Date.now() - started > TCF_WAIT_MS) return notApplies();
        timer = setTimeout(poll, 250);
        return;
      }
      tcf("addEventListener", 2.2, (data, success) => {
        if (stopped || !success || typeof data.gdprApplies !== "boolean") return;
        if (!data.gdprApplies) return notApplies();
        decided = true;
        if (timer) clearTimeout(timer);
        onChange({ applies: true, analytics: analyticsConsent(data) });
      });
      // A CMP that never answers counts as "doesn't apply".
      timer = setTimeout(notApplies, TCF_WAIT_MS);
    };
    poll();
  });

  return () => {
    stopped = true;
    if (timer) clearTimeout(timer);
  };
}

/** Re-opens Google's consent message so the visitor can change their choice. */
export function showGoogleConsentMessage() {
  const w = window as unknown as {
    googlefc?: { callbackQueue?: unknown[]; showRevocationMessage?: () => void };
  };
  w.googlefc = w.googlefc || {};
  w.googlefc.callbackQueue = w.googlefc.callbackQueue || [];
  w.googlefc.callbackQueue.push({ CONSENT_API_READY: () => w.googlefc?.showRevocationMessage?.() });
}
