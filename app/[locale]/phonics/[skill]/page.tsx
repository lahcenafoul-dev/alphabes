import type { Metadata } from "next";
import { frenchSounds } from "@/lib/sons-fr";
import { spanishSyllablePages } from "@/lib/silabas-es";
import { portugueseSyllablePages } from "@/lib/silabas-pt";
import { byLocale } from "@/lib/i18n/routes";
import { initLocale } from "@/lib/i18n/server";
import SkillEn, { englishSkillParams, skillMetadataEn } from "./skill-en";
import SoundFr, { soundMetadataFr } from "./sound-fr";
import SilabaEs, { syllableMetadataEs } from "./silaba-es";
import SilabaPt, { syllableMetadataPt } from "./silaba-pt";
import { withSocialMetadata } from "@/lib/social-metadata";
import AdUnit from "@/components/AdUnit";
import { AD_SLOTS } from "@/lib/adsense";

type Props = { params: Promise<{ locale: string; skill: string }> };

// Every valid page is listed in generateStaticParams, so unknown params go
// straight to the 404 page. (Calling notFound() inside the page instead leaves
// an empty error shell in the server HTML with this Next.js version.)
export const dynamicParams = false;

// French has its own sound pages (ou, on, la syllabe…), Spanish and
// Portuguese their own syllable pages (sílabas directas, famílias silábicas,
// ch, rr…), unrelated to the English phonics skills. Keep in sync with
// lib/i18n/known-params.ts.
export function generateStaticParams({ params }: { params: { locale: string } }) {
  const skills =
    params.locale === "fr"
      ? frenchSounds.map((s) => s.slug)
      : params.locale === "es"
        ? spanishSyllablePages.map((p) => p.slug)
        : params.locale === "pt"
          ? portugueseSyllablePages.map((p) => p.slug)
          : englishSkillParams();
  return skills.map((skill) => ({ skill }));
}

async function pageMetadata(props: Props): Promise<Metadata> {
  const { locale: param, skill } = await props.params;
  const locale = initLocale(param);
  return byLocale(locale, { en: skillMetadataEn, fr: soundMetadataFr, es: syllableMetadataEs, pt: syllableMetadataPt })(skill);
}

export default async function PhonicsSkillPage(props: Props) {
  const { locale: param, skill } = await props.params;
  const locale = initLocale(param);
  const Page = byLocale(locale, { en: SkillEn, fr: SoundFr, es: SilabaEs, pt: SilabaPt });
  // Only the English skill pages: the French, Spanish and Portuguese ones are
  // interactive (sound hunts, syllable and word builders, listen buttons).
  const ad = locale === "en" ? <AdUnit slot={AD_SLOTS.learning} /> : null;
  return (
    <>
      <Page slug={skill} />
      {ad}
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
