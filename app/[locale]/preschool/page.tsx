import type { Metadata } from "next";
import SchoolHubFr, { schoolHubMetadataFr } from "@/components/ecole/SchoolHubFr";
import SchoolHubEs, { schoolHubMetadataEs } from "@/components/escuela/SchoolHubEs";
import SchoolHubPt, { schoolHubMetadataPt } from "@/components/escola/SchoolHubPt";
import { byLocale } from "@/lib/i18n/routes";
import { initLocale, type LocaleParams } from "@/lib/i18n/server";
import PreschoolEn, { preschoolMetadataEn } from "./preschool-en";
import { withSocialMetadata } from "@/lib/social-metadata";
import AdUnit from "@/components/AdUnit";
import { AD_SLOTS } from "@/lib/adsense";

// /fr/maternelle and /es/preescolar: their own hubs (lib/ecole-fr.ts,
// lib/escuela-es.ts), not translations.
async function pageMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = initLocale((await params).locale);
  return byLocale(locale, { en: preschoolMetadataEn, fr: schoolHubMetadataFr("maternelle"), es: schoolHubMetadataEs("preescolar"), pt: schoolHubMetadataPt("educacao-infantil") });
}

export default async function PreschoolPage({ params }: { params: LocaleParams }) {
  const locale = initLocale((await params).locale);
  const ad = <AdUnit slot={AD_SLOTS.learning} />;
  const content =
    locale === "fr" ? (
      <SchoolHubFr level="maternelle" />
    ) : locale === "es" ? (
      <SchoolHubEs level="preescolar" />
    ) : locale === "pt" ? (
      <SchoolHubPt level="educacao-infantil" />
    ) : (
      <PreschoolEn />
    );
  return (
    <>
      {content}
      {ad}
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
