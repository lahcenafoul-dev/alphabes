import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";

export const cookiesMetadataFr: Metadata = {
  title: "Politique de cookies",
  description: "Les cookies utilisés par AlphaBes et comment gérer vos choix.",
  alternates: alternatesFor("fr", "/cookies"),
};

export default function CookiesFr() {
  return (
    <main id="main-content" className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-4xl font-extrabold">Politique de cookies</h1>
      <p className="mt-2 text-sm text-chalkboard/50">Dernière mise à jour : 28 novembre 2026</p>

      <div className="mt-8 space-y-6 text-chalkboard/80 leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-xl">Cookies indispensables</h2>
          <p className="mt-2">
            Nous utilisons un cookie de session pour que les parents restent connectés en toute
            sécurité. Ce cookie est nécessaire au fonctionnement du site et ne peut pas être
            désactivé.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Cookies de mesure d&apos;audience</h2>
          <p className="mt-2">
            Avec votre accord, nous utilisons Google Analytics pour comprendre comment le site
            est utilisé, afin d&apos;améliorer les leçons et de corriger les problèmes. Ces cookies
            sont facultatifs et ne sont déposés qu&apos;après votre consentement, conformément au
            RGPD et aux règles équivalentes dans les autres pays.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Cookies publicitaires (Google AdSense)</h2>
          <p className="mt-2">
            Nous affichons des annonces Google AdSense sur certaines pages de contenu destinées
            aux parents. Chaque demande d&apos;annonce est marquée pour un traitement « enfant » :
            Google ne diffuse alors que des annonces non personnalisées, sans ciblage par centres
            d&apos;intérêt ni remarketing. Google peut toutefois utiliser des cookies ou des
            technologies similaires pour limiter la répétition des annonces, mesurer leur
            diffusion et lutter contre la fraude, comme expliqué sur{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites?hl=fr"
              className="font-bold text-crayon-blue"
            >
              policies.google.com/technologies/partner-sites
            </a>
            . Les abonnés AlphaBes Pro connectés ne voient aucune publicité, et le code
            publicitaire de Google n&apos;est pas chargé pour eux.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Comment nous recueillons votre consentement</h2>
          <p className="mt-2">
            Dans l&apos;Espace économique européen, au Royaume-Uni et en Suisse, c&apos;est le
            message de consentement de Google (une plateforme de gestion du consentement
            certifiée, issue des outils Confidentialité et messages de Google) qui vous demande
            votre accord pour les cookies publicitaires et de mesure d&apos;audience ; notre propre
            bandeau n&apos;apparaît pas. Partout ailleurs, notre bandeau vous demande si vous
            acceptez les cookies de mesure d&apos;audience.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Préférence de langue</h2>
          <p className="mt-2">
            Si vous changez de langue avec les boutons EN / FR / ES / PT, nous retenons votre
            choix dans un cookie (NEXT_LOCALE) pendant un an, pour que le site s&apos;ouvre
            dans votre langue la prochaine fois. Il n&apos;est déposé que lorsque vous faites ce
            choix et ne contient que le code de la langue.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Gérer les cookies</h2>
          <p className="mt-2">
            Vous pouvez contrôler ou supprimer les cookies à tout moment dans les réglages de
            votre navigateur. Bloquer les cookies indispensables peut vous empêcher de rester
            connecté. Vous pouvez modifier votre choix à tout moment avec le bouton ci-dessous :
            dans l&apos;Espace économique européen, au Royaume-Uni et en Suisse, il rouvre le
            message de consentement de Google ; ailleurs, il affiche de nouveau notre bandeau.
          </p>
          <CookiePreferencesButton />
        </section>
      </div>

      <p className="mt-10 text-sm text-chalkboard/50 border-t border-chalkboard/10 pt-4">
        Texte provisoire : nous recommandons de le faire relire par un juriste avant le
        lancement, notamment au regard du RGPD, des recommandations de la CNIL et de la loi
        marocaine 09-08.
      </p>
    </main>
  );
}
