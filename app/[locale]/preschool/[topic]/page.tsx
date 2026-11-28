import type { Metadata } from "next";
import SchoolTopicFr, { schoolTopicMetadataFr } from "@/components/ecole/SchoolTopicFr";
import SchoolTopicEs, { schoolTopicMetadataEs } from "@/components/escuela/SchoolTopicEs";
import SchoolTopicPt, { schoolTopicMetadataPt } from "@/components/escola/SchoolTopicPt";
import { topicsOf } from "@/lib/ecole-fr";
import { topicsOfEs } from "@/lib/escuela-es";
import { topicsOfPt } from "@/lib/escola-pt";
import { initLocale } from "@/lib/i18n/server";
import PreschoolTopicEn, { englishTopicParams, topicMetadataEn } from "./topic-en";
import { withSocialMetadata } from "@/lib/social-metadata";
import AdUnit from "@/components/AdUnit";
import { AD_SLOTS } from "@/lib/adsense";

type Props = { params: Promise<{ locale: string; topic: string }> };

// Every valid page is listed in generateStaticParams, so unknown params go
// straight to the 404 page. (Calling notFound() inside the page instead leaves
// an empty error shell in the server HTML with this Next.js version.)
export const dynamicParams = false;

// French, Spanish and Portuguese topics have their own slugs. Keep in sync with
// lib/i18n/known-params.ts.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const topics =
    params.locale === "fr"
      ? topicsOf("maternelle").map((t) => t.slug)
      : params.locale === "es"
        ? topicsOfEs("preescolar").map((t) => t.slug)
        : params.locale === "pt"
          ? topicsOfPt("educacao-infantil").map((t) => t.slug)
          : englishTopicParams();
  return topics.map((topic) => ({ topic }));
}

async function pageMetadata(props: Props): Promise<Metadata> {
  const { locale: param, topic } = await props.params;
  const locale = initLocale(param);
  if (locale === "fr") return schoolTopicMetadataFr("maternelle", topic);
  if (locale === "es") return schoolTopicMetadataEs("preescolar", topic);
  if (locale === "pt") return schoolTopicMetadataPt("educacao-infantil", topic);
  return topicMetadataEn(topic);
}

export default async function PreschoolTopicPage(props: Props) {
  const { locale: param, topic } = await props.params;
  const locale = initLocale(param);
  const ad = <AdUnit slot={AD_SLOTS.learning} />;
  const content =
    locale === "fr" ? (
      <SchoolTopicFr level="maternelle" slug={topic} />
    ) : locale === "es" ? (
      <SchoolTopicEs level="preescolar" slug={topic} />
    ) : locale === "pt" ? (
      <SchoolTopicPt level="educacao-infantil" slug={topic} />
    ) : (
      <PreschoolTopicEn slug={topic} />
    );
  return (
    <>
      {content}
      {ad}
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
