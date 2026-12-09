import type { Metadata } from "next";
import { absoluteUrl, alternatesFor } from "@/lib/i18n/routes";
import JsonLd from "@/components/JsonLd";
import GuideBlocks from "@/components/GuideBlocks";
import { buildLocaleBreadcrumbJsonLd } from "@/lib/json-ld";
import { initLocale, type LocaleParams } from "@/lib/i18n/server";
import { PARENT_GUIDE } from "@/lib/parent-guide";
import { withSocialMetadata } from "@/lib/social-metadata";

// The parent guide (content-quality branch): how to use the site at home,
// written per language in lib/parent-guide.ts. Linked from the footer.
async function pageMetadata({ params }: { params: LocaleParams }): Promise<Metadata> {
  const locale = initLocale((await params).locale);
  const g = PARENT_GUIDE[locale];
  return { title: g.title, description: g.description, alternates: alternatesFor(locale, "/parent-guide") };
}

export default async function ParentGuidePage({ params }: { params: LocaleParams }) {
  const locale = initLocale((await params).locale);
  const g = PARENT_GUIDE[locale];
  const url = absoluteUrl(locale, "/parent-guide");
  return (
    <>
      <JsonLd data={[buildLocaleBreadcrumbJsonLd(locale, [{ name: g.h1, url }])]} />
      <main id="main-content" className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="text-4xl font-extrabold">{g.h1}</h1>
        <p className="mt-2 text-sm text-chalkboard/60">{g.updated}</p>
        <p className="mt-6 text-lg leading-relaxed text-chalkboard/80">{g.intro}</p>
        <GuideBlocks blocks={g.blocks} className="mt-10 space-y-8 leading-relaxed" />
      </main>
    </>
  );
}

export const generateMetadata = withSocialMetadata(pageMetadata);
