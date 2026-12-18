import { getTranslations } from "next-intl/server";
import Link from "next/link";
import type { Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/i18n/routes";
import { siteNav } from "@/lib/site-nav";
import { OwlMark } from "./home/Owl";
import LanguageSwitcher from "./LanguageSwitcher";
import MobileMenu from "./MobileMenu";
import NoSoundToggle from "./NoSoundToggle";

// Site-wide header: logo, main sections (lib/site-nav.ts, shared with the home
// page header), parent account link, language switch.
// The section links show inline from 1024 px (between 768 and 1023 px they
// didn't fit next to the switcher) and in the menu below that. Below 390 px
// the spacing and logo shrink so it fits a 320 px phone.
// Static (no session lookup) so every page stays prerenderable; "My Account"
// leads to the dashboard, which sends signed-out visitors to the login page.
// Links are built from the locale prop rather than next-intl's <Link>, so the
// header never depends on the request locale (it also renders in
// app/global-not-found.tsx, outside [locale]).
export default async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "Header" });
  const items = siteNav(locale, t);

  return (
    <header data-site-header className="relative border-b border-chalkboard/10 bg-paper print:hidden">
      {/* English: a little wider from 1440 px, where the "No sound needed" label shows. */}
      <div className={`mx-auto max-w-6xl ${locale === "en" ? "min-[1440px]:max-w-7xl " : ""}px-6 py-3 flex items-center justify-between gap-4 max-[389px]:px-4 max-[389px]:gap-2`}>
        <Link href={localizedPath(locale, "/")} aria-label={t("homeLabel")} className="flex items-center gap-2 shrink-0">
          <OwlMark className="h-9 w-9" />
          <span className="font-display text-2xl font-extrabold max-[389px]:text-xl">AlphaBes</span>
        </Link>

        <nav aria-label={t("mainNav")} className="hidden lg:block">
          {/* English has one more button (No sound needed), so its links sit a little closer from 1024 to 1279 px. */}
          <ul className={`flex items-center ${locale === "en" ? "gap-3 xl:gap-7" : "gap-5 xl:gap-7"} font-display font-bold`}>
            {items.map((item) =>
              item.children ? (
                // Opens on hover and while any of its links has focus, so it
                // works from the keyboard without JavaScript.
                <li key={item.key} className="group relative">
                  <Link href={item.href} className="inline-flex items-center gap-1 hover:text-crayon-blue transition-colors">
                    {item.label}
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3 w-3 transition-transform group-hover:rotate-180 group-focus-within:rotate-180">
                      <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-40 -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <ul className="w-60 rounded-block border border-chalkboard/10 bg-paper p-2 shadow-block">
                      {item.children.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="block rounded-block px-3 py-2 hover:bg-crayon-blue/10 focus-visible:bg-crayon-blue/10">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    rel={item.nofollow ? "nofollow" : undefined}
                    className="hover:text-crayon-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3 max-[389px]:gap-1.5">
          <Link
            href={localizedPath(locale, "/dashboard")}
            className="hidden sm:inline-block whitespace-nowrap rounded-block bg-crayon-yellow px-4 py-2 font-display font-bold shadow-block hover:shadow-blockHover transition"
          >
            {t("account")}
          </Link>
          {/* "No sound needed" mode is English only (lib/no-sound.ts). */}
          {locale === "en" && <NoSoundToggle />}
          <LanguageSwitcher />
          <MobileMenu
            items={items
              .filter((item) => !item.desktopOnly)
              .map(({ href, label, children }) => ({ href, label, ...(children && { children: children.slice(1) }) }))}
            sectionLabel={t.raw("openSection")}
            account={{ href: localizedPath(locale, "/dashboard"), label: t("account") }}
            menuLabel={t("menu")}
            closeLabel={t("closeMenu")}
            navLabel={t("mainNav")}
            extra={locale === "en" ? <NoSoundToggle variant="row" /> : undefined}
          />
        </div>
      </div>
    </header>
  );
}
