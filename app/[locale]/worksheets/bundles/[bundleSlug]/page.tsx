import type { Metadata } from "next";
import { fichePacks } from "@/lib/fiches-fr";
import { fichaPacks } from "@/lib/fichas-es";
import { atividadePacks } from "@/lib/atividades-pt";
import { byLocale } from "@/lib/i18n/routes";
import { initLocale } from "@/lib/i18n/server";
import BundleEn, { bundleMetadataEn, englishBundleParams } from "./bundle-en";
import PackFr, { packMetadataFr } from "./pack-fr";
import PackEs, { packMetadataEs } from "./pack-es";
import PackPt, { packMetadataPt } from "./pack-pt";
import { withSocialMetadata } from "@/lib/social-metadata";
import ProPackPage, { isPackSlug, packMetadata, packParams } from "@/components/sheets/ProPacks";
import type { SheetLocale } from "@/lib/sheets/types";
import { isThinBundle, withThinRobots } from "@/lib/seo/thin-pages";

type Props = { params: Promise<{ locale: string; bundleSlug: string }> };

// Every valid page is listed in generateStaticParams, so unknown params go
// straight to the 404 page. (Calling notFound() inside the page instead leaves
// an empty error shell in the server HTML with this Next.js version.)
export const dynamicParams = false;

// French, Spanish and Portuguese packs have their own slugs. Keep in sync with
// lib/i18n/known-params.ts. The Pro packs (components/sheets/ProPacks.tsx)
// share the route, with slugs of their own in each language.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const slugs =
    params.locale === "fr"
      ? fichePacks.map((p) => p.slug)
      : params.locale === "es"
        ? fichaPacks.map((p) => p.slug)
        : params.locale === "pt"
          ? atividadePacks.map((p) => p.slug)
          : englishBundleParams();
  return [...slugs, ...packParams(params.locale as SheetLocale)].map((bundleSlug) => ({ bundleSlug }));
}

async function pageMetadata(props: Props): Promise<Metadata> {
  const { locale: param, bundleSlug } = await props.params;
  const locale = initLocale(param);
  const metadata = isPackSlug(locale, bundleSlug)
    ? packMetadata(locale, bundleSlug)
    : byLocale(locale, { en: bundleMetadataEn, fr: packMetadataFr, es: packMetadataEs, pt: packMetadataPt })(bundleSlug);
  // Packs that only list one type of sheet are noindex, follow (lib/seo/thin-pages.ts).
  return withThinRobots(metadata, isThinBundle(locale, bundleSlug));
}

export default async function BundleDetailPage(props: Props) {
  const { locale: param, bundleSlug } = await props.params;
  const locale = initLocale(param);
  if (isPackSlug(locale, bundleSlug)) return <ProPackPage locale={locale} slug={bundleSlug} />;
  const Page = byLocale(locale, { en: BundleEn, fr: PackFr, es: PackEs, pt: PackPt });
  return <Page slug={bundleSlug} />;
}

export const generateMetadata = withSocialMetadata(pageMetadata);
