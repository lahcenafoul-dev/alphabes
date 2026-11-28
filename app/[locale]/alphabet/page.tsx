import type { Metadata } from "next";
import { byLocale } from "@/lib/i18n/routes";
import { initLocale, type LocaleParams } from "@/lib/i18n/server";
import AlphabetEn, { alphabetMetadataEn } from "./alphabet-en";
import AlphabetFr, { alphabetMetadataFr } from "./alphabet-fr";
import AlphabetEs, { alphabetMetadataEs } from "./alphabet-es";
import AlphabetPt, { alphabetMetadataPt } from "./alphabet-pt";
import { withSocialMetadata } from "@/lib/social-metadata";
import AdUnit from "@/components/AdUnit";
import { AD_SLOTS } from "@/lib/adsense";

async function pageMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = initLocale((await params).locale);
  return byLocale(locale, { en: alphabetMetadataEn, fr: alphabetMetadataFr, es: alphabetMetadataEs, pt: alphabetMetadataPt });
}

export default async function AlphabetPage({ params }: { params: LocaleParams }) {
  const locale = initLocale((await params).locale);
  const Page = byLocale(locale, { en: AlphabetEn, fr: AlphabetFr, es: AlphabetEs, pt: AlphabetPt });
  return (
    <>
      <Page />
      <AdUnit slot={AD_SLOTS.learning} />
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
