import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { getMessages, getTranslations } from "next-intl/server";
import "@/app/globals.css";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import IntlClientProvider from "@/components/IntlClientProvider";
import SiteHeader from "@/components/SiteHeader";
import { NO_SOUND_HEAD_SCRIPT } from "@/lib/no-sound-head";
import { TIME_ZONE } from "@/i18n/request";
import type { Locale } from "@/i18n/routing";
import { HTML_LANG, SITE_URL } from "@/lib/i18n/routes";
import { OG_LOCALE } from "@/lib/social-metadata";
import { buildOrganizationJsonLd } from "@/lib/json-ld";
import { ADSENSE_CLIENT } from "@/lib/adsense";
import AdsLoader from "@/components/AdsLoader";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

// Message namespaces used by site-wide client components. Forms get theirs
// from a nested <ClientMessages> on their own page.
const CLIENT_NAMESPACES = ["Common", "Header", "LanguageSwitcher", "CookieConsent"] as const;

/** Site-wide default metadata for a language (pages override what they need). */
export async function buildLocaleMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const homeUrl = locale === "en" ? SITE_URL : `${SITE_URL}/${locale}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t("defaultTitle"),
      template: "%s | AlphaBes",
    },
    description: t("description"),
    openGraph: {
      type: "website",
      siteName: "AlphaBes",
      url: homeUrl,
      title: t("defaultTitle"),
      description: t("ogDescription"),
      locale: OG_LOCALE[locale],
    },
    // Pages complete these with their own title and description
    // (withSocialMetadata in lib/social-metadata.ts).
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("twitterDescription"),
    },
    robots: {
      index: true,
      follow: true,
    },
    // AdSense site verification: the loader (components/AdsLoader.tsx) only
    // runs in the browser, so the account meta tag is what AdSense's site
    // check reads.
    other: { "google-adsense-account": ADSENSE_CLIENT },
    // French pages always set their own canonical; this English default is
    // kept as it was before the French version existed.
    ...(locale === "en" && { alternates: { canonical: SITE_URL } }),
  };
}

/**
 * The whole page document: <html lang>, fonts, organization JSON-LD, skip
 * link, header, footer and cookie banner. Used by the [locale] layout and by
 * the root not-found page (which lives outside [locale]).
 */
export default async function LocaleDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const t = await getTranslations({ locale, namespace: "Metadata" });
  const tc = await getTranslations({ locale, namespace: "Common" });
  const messages = await getMessages({ locale });
  const clientMessages = Object.fromEntries(CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]));

  // One organization, the same @id in every language (lib/json-ld.ts).
  const orgJsonLd = buildOrganizationJsonLd(t("orgDescription"));

  return (
    // suppressHydrationWarning: on English pages the head script below may add
    // the "no-sound" class to <html> before React starts.
    <html lang={HTML_LANG[locale]} className={`${baloo.variable} ${nunito.variable}`} suppressHydrationWarning={locale === "en" || undefined}>
      {locale === "en" && (
        // The App Router allows <head> in the root layout; the rule is about the pages router.
        // eslint-disable-next-line @next/next/no-head-element
        <head>
          {/* "No sound needed" mode before the first paint (lib/no-sound-head.ts). English only. */}
          <script dangerouslySetInnerHTML={{ __html: NO_SOUND_HEAD_SCRIPT }} />
        </head>
      )}
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-crayon-yellow focus:px-4 focus:py-2 focus:rounded-block"
        >
          {tc("skipToContent")}
        </a>
        <IntlClientProvider locale={locale} messages={clientMessages} timeZone={TIME_ZONE}>
          <SiteHeader locale={locale} />
          {children}
          <Footer locale={locale} />
          <CookieConsent />
        </IntlClientProvider>
        {/* Google AdSense loader, skipped for Pro subscribers. Ad units are
            components/AdUnit.tsx, which tag every request for child treatment. */}
        <AdsLoader />
      </body>
    </html>
  );
}
