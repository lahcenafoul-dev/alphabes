import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";

export const cookiesMetadataEn: Metadata = {
  title: "Cookie Policy",
  alternates: alternatesFor("en", "/cookies"),
};

export default function CookiesEn() {
  return (
    <main id="main-content" className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-4xl font-extrabold">Cookie Policy</h1>
      <p className="mt-2 text-sm text-chalkboard/50">Last updated: November 28, 2026</p>

      <div className="mt-8 space-y-6 text-chalkboard/80 leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-xl">Essential cookies</h2>
          <p className="mt-2">
            We use a session cookie to keep parents logged in securely. This cookie is required
            for the site to function and cannot be turned off.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Analytics cookies</h2>
          <p className="mt-2">
            With consent, we use Google Analytics to understand how the site is used, so we can
            improve lessons and fix problems. These cookies are optional and only load after
            consent, in line with UK PECR and similar regional rules.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Advertising cookies (Google AdSense)</h2>
          <p className="mt-2">
            We show Google AdSense ads on some content pages for parents. Every ad request is
            tagged for child treatment, so Google serves only non-personalized ads, with no
            interest-based ads and no remarketing. Google may still use cookies or similar
            technologies for purposes such as frequency capping, ad measurement and fraud
            prevention, as explained at{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              className="font-bold text-crayon-blue"
            >
              policies.google.com/technologies/partner-sites
            </a>
            . Logged-in AlphaBes Pro subscribers see no ads, and Google&apos;s ad code is not loaded
            for them.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">How we ask for consent</h2>
          <p className="mt-2">
            In the European Economic Area, the UK and Switzerland, Google&apos;s consent message (a
            certified consent management platform from Google&apos;s Privacy &amp; messaging tools)
            asks for your consent to advertising and analytics cookies, and our own banner is not
            shown. Everywhere else, our own banner asks whether you accept analytics cookies.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Language preference</h2>
          <p className="mt-2">
            If you switch languages with the EN / FR / ES / PT buttons, we remember your choice in
            a cookie (NEXT_LOCALE) for one year, so the site opens in your language next time. It is only set when you make that choice, and it contains nothing but the
            language code.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Managing cookies</h2>
          <p className="mt-2">
            You can control or delete cookies through your browser settings at any time. Blocking
            essential cookies may prevent you from staying logged in. You can change your consent
            choice at any time with the button below: in the EEA, the UK and Switzerland it reopens
            Google&apos;s consent message, elsewhere it shows our cookie banner again.
          </p>
          <CookiePreferencesButton />
        </section>
      </div>

      <p className="mt-10 text-sm text-chalkboard/50 border-t border-chalkboard/10 pt-4">
        Placeholder policy — recommend legal review before launch, particularly around UK PECR and
        similar regional consent rules given this site&apos;s audience.
      </p>
    </main>
  );
}
