import type { Metadata } from "next";
import { alternatesFor } from "@/lib/i18n/routes";
import CookiePreferencesButton from "@/components/CookiePreferencesButton";

export const cookiesMetadataPt: Metadata = {
  title: "Política de cookies",
  description: "Os cookies que o AlphaBes usa e como gerenciar as suas preferências.",
  alternates: alternatesFor("pt", "/cookies"),
};

export default function CookiesPt() {
  return (
    <main id="main-content" className="mx-auto max-w-2xl px-6 py-12">
      <h1 className="text-4xl font-extrabold">Política de cookies</h1>
      <p className="mt-2 text-sm text-chalkboard/50">Última atualização: 28 de novembro de 2026</p>

      <div className="mt-8 space-y-6 text-chalkboard/80 leading-relaxed">
        <section>
          <h2 className="font-display font-bold text-xl">Cookies necessários</h2>
          <p className="mt-2">
            Usamos um cookie de sessão para que as famílias continuem conectadas com segurança. Esse
            cookie é necessário para o site funcionar e não pode ser desativado.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Cookies de medição de audiência</h2>
          <p className="mt-2">
            Se você aceitar, usamos o Google Analytics para entender como o site é usado, melhorar
            as lições e corrigir problemas. Esses cookies são opcionais e só são instalados depois do
            seu consentimento, de acordo com a LGPD, o RGPD europeu e as normas equivalentes de
            outros países.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Cookies de publicidade (Google AdSense)</h2>
          <p className="mt-2">
            Mostramos anúncios do Google AdSense em algumas páginas de conteúdo pensadas para as
            famílias. Cada solicitação de anúncio é marcada para tratamento “infantil”, então o Google
            só mostra anúncios não personalizados, sem publicidade baseada em interesses nem
            remarketing. Mesmo assim, o Google pode usar cookies ou tecnologias parecidas para limitar
            quantas vezes um anúncio se repete, medir os anúncios e evitar fraudes, como explica em{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites?hl=pt-BR"
              className="font-bold text-crayon-blue"
            >
              policies.google.com/technologies/partner-sites
            </a>
            . Assinantes do AlphaBes Pro conectados não veem nenhum anúncio, e o código de
            publicidade do Google não é carregado para eles.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Como pedimos o seu consentimento</h2>
          <p className="mt-2">
            No Espaço Econômico Europeu, no Reino Unido e na Suíça, é a mensagem de consentimento do
            Google (uma plataforma de gestão de consentimento certificada, parte das ferramentas de
            Privacidade e mensagens do Google) que pede a sua permissão para os cookies de
            publicidade e de medição, e o nosso próprio aviso não aparece. Nos outros países, o nosso
            aviso pergunta se você aceita os cookies de medição de audiência.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Preferência de idioma</h2>
          <p className="mt-2">
            Se você trocar de idioma com os botões EN / FR / ES / PT, guardamos a sua escolha em um
            cookie (NEXT_LOCALE) por um ano, para que o site abra no seu idioma da próxima vez. Ele só
            é instalado quando você faz essa escolha e contém apenas o código do idioma.
          </p>
        </section>
        <section>
          <h2 className="font-display font-bold text-xl">Gerenciar os cookies</h2>
          <p className="mt-2">
            Você pode controlar ou apagar os cookies a qualquer momento nas configurações do seu
            navegador. Se bloquear os cookies necessários, talvez não consiga continuar conectado.
            Você pode mudar a sua escolha quando quiser com o botão aqui embaixo: no Espaço
            Econômico Europeu, no Reino Unido e na Suíça ele reabre a mensagem de consentimento do
            Google; nos outros países, mostra de novo o nosso aviso.
          </p>
          <CookiePreferencesButton />
        </section>
      </div>

      <p className="mt-10 text-sm text-chalkboard/50 border-t border-chalkboard/10 pt-4">
        Texto provisório: recomendamos que um advogado o revise antes do lançamento, em especial
        segundo a Lei Geral de Proteção de Dados brasileira (LGPD, Lei 13.709/2018), o RGPD europeu
        e a lei marroquina 09-08.
      </p>
    </main>
  );
}
