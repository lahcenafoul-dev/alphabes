import type { Metadata } from "next";
import { byLocale } from "@/lib/i18n/routes";
import { initLocale, type LocaleParams } from "@/lib/i18n/server";
import StoriesEn, { storiesMetadataEn } from "./stories-en";
import StoriesFr, { storiesMetadataFr } from "./stories-fr";
import StoriesEs, { storiesMetadataEs } from "./stories-es";
import StoriesPt, { storiesMetadataPt } from "./stories-pt";
import { withSocialMetadata } from "@/lib/social-metadata";
import JsonLd from "@/components/JsonLd";
import { buildStoriesBreadcrumbJsonLd } from "@/lib/json-ld";
import AdUnit from "@/components/AdUnit";
import { AD_SLOTS } from "@/lib/adsense";

async function pageMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = initLocale((await params).locale);
  return byLocale<Metadata>(locale, { en: storiesMetadataEn, fr: storiesMetadataFr, es: storiesMetadataEs, pt: storiesMetadataPt });
}

// Static: the list comes from prisma/stories-v2 (components/stories/StoryShelf.tsx).
export default async function StoriesPage({ params }: { params: LocaleParams }) {
  const locale = initLocale((await params).locale);
  const Stories = byLocale(locale, { en: StoriesEn, fr: StoriesFr, es: StoriesEs, pt: StoriesPt });
  return (
    <>
      <JsonLd data={buildStoriesBreadcrumbJsonLd(locale)} />
      <Stories />
      <AdUnit slot={AD_SLOTS.reading} />
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
