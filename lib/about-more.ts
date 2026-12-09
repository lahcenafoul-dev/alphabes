// What the About pages say after their opening paragraphs (content-quality
// branch, 2026-12-09): what is on the site, how the content is made, and how
// to reach us. Facts only: the sections that exist, the 24 stories in three
// levels, Free and Pro, the contact address used in the Terms. Rendered by
// components/GuideBlocks.tsx from app/[locale]/about/about-*.tsx.
import type { Locale } from "@/i18n/routing";
import { localizedPath } from "@/lib/i18n/routes";
import type { Block } from "@/lib/guide-blocks";

const EMAIL = "hello@alphabes.com";
const mail = { href: `mailto:${EMAIL}`, text: EMAIL };
const p = (locale: Locale, path: Parameters<typeof localizedPath>[1]) => ({ href: localizedPath(locale, path) });

export const ABOUT_MORE: Record<Locale, Block[]> = {
  en: [
    {
      id: "inside",
      heading: "What you'll find on AlphaBes",
      list: [
        [{ ...p("en", "/alphabet"), text: "The alphabet" }, ": a page for each letter, with its sound, example words, how to write it and a short guide for teaching it at home."],
        [{ ...p("en", "/phonics"), text: "Phonics" }, ": letter sounds, beginning sounds, CVC words and blending, in the order children usually learn them."],
        [{ ...p("en", "/stories"), text: "Stories" }, ": 24 illustrated stories in three levels, from repeating picture books for 3-year-olds to longer stories for early readers, each with questions and ideas for parents."],
        [{ ...p("en", "/games"), text: "Games" }, ": short letter, sound and number games that a child can play in a few minutes."],
        [{ ...p("en", "/worksheets"), text: "Printable worksheets" }, ": tracing, letter recognition and early math sheets in Letter and A4 size."],
      ],
    },
    {
      id: "how",
      heading: "How the content is made",
      paragraphs: [
        ["Each language is written for the families who speak it, not translated word for word: French follows the French école maternelle and its cursive, Spanish the syllable method (ma, me, mi, mo, mu), Brazilian Portuguese the famílias silábicas. The stories are written for each age level and illustrated for the site."],
        ["Most of AlphaBes is free. A Pro plan adds whole printable bundles and a few extra games; it is what keeps the site running. Our ", { ...p("en", "/parent-guide"), text: "parent guide" }, " explains how to use all of it at home."],
      ],
    },
    {
      id: "reach",
      heading: "Get in touch",
      paragraphs: [["Questions, ideas or a mistake to report? Write to us at ", mail, " or use the ", { ...p("en", "/contact"), text: "contact form" }, "."]],
    },
  ],
  fr: [
    {
      id: "inside",
      heading: "Ce que vous trouverez sur AlphaBes",
      list: [
        [{ ...p("fr", "/alphabet"), text: "L'alphabet" }, " : une page par lettre, avec son son, des mots d'exemple, son écriture et un petit guide pour l'enseigner à la maison."],
        [{ ...p("fr", "/phonics"), text: "Les sons" }, " : ou, on, ch, an… les sons du français, dans l'ordre où on les apprend en grande section et au CP."],
        [{ ...p("fr", "/stories"), text: "Les histoires" }, " : 24 histoires illustrées en trois niveaux, des albums à phrases répétées pour les 3 ans aux histoires plus longues pour les jeunes lecteurs, chacune avec des questions et des idées pour les parents."],
        [{ ...p("fr", "/games"), text: "Les jeux" }, " : de courts jeux de lettres, de sons et de nombres, à faire en quelques minutes."],
        [{ ...p("fr", "/worksheets"), text: "Les fiches à imprimer" }, " : tracé en script et en cursive, reconnaissance des lettres et premiers calculs, au format A4."],
      ],
    },
    {
      id: "how",
      heading: "Comment le contenu est fait",
      paragraphs: [
        ["Chaque langue est écrite pour les familles qui la parlent, pas traduite mot à mot. Les histoires sont écrites pour chaque niveau d'âge et illustrées pour le site."],
        ["L'essentiel d'AlphaBes est gratuit. L'offre Pro ajoute des packs complets de fiches et quelques jeux ; c'est elle qui fait vivre le site. Notre ", { ...p("fr", "/parent-guide"), text: "guide pour les parents" }, " explique comment utiliser tout cela à la maison."],
      ],
    },
    {
      id: "reach",
      heading: "Nous écrire",
      paragraphs: [["Une question, une idée, une erreur à signaler ? Écrivez-nous à ", mail, " ou passez par le ", { ...p("fr", "/contact"), text: "formulaire de contact" }, "."]],
    },
  ],
  es: [
    {
      id: "inside",
      heading: "Lo que vas a encontrar en AlphaBes",
      list: [
        [{ ...p("es", "/alphabet"), text: "El abecedario" }, ": una página por letra, con su sonido, sus sílabas, palabras de ejemplo, cómo se escribe y una pequeña guía para enseñarla en casa."],
        [{ ...p("es", "/phonics"), text: "Las sílabas" }, ": ma, me, mi, mo, mu y las demás, en el orden en que se aprenden en preescolar y en primer grado."],
        [{ ...p("es", "/stories"), text: "Los cuentos" }, ": 24 cuentos ilustrados en tres niveles, desde cuentos con frases que se repiten para los más chiquitos hasta cuentos más largos para los que empiezan a leer, cada uno con preguntas e ideas para las familias."],
        [{ ...p("es", "/games"), text: "Los juegos" }, ": juegos cortos de letras, sílabas y números, para unos pocos minutos."],
        [{ ...p("es", "/worksheets"), text: "Las fichas para imprimir" }, ": trazos en letra de molde y cursiva, reconocimiento de letras y primeros números, en tamaño carta y A4."],
      ],
    },
    {
      id: "how",
      heading: "Cómo se hace el contenido",
      paragraphs: [
        ["Cada idioma está escrito para las familias que lo hablan, no traducido palabra por palabra. Los cuentos están escritos para cada nivel de edad e ilustrados para el sitio."],
        ["Casi todo AlphaBes es gratis. El plan Pro suma paquetes completos de fichas y algunos juegos más; es lo que mantiene el sitio. Nuestra ", { ...p("es", "/parent-guide"), text: "guía para familias" }, " explica cómo usar todo esto en casa."],
      ],
    },
    {
      id: "reach",
      heading: "Escríbenos",
      paragraphs: [["¿Una pregunta, una idea, un error para avisarnos? Escríbenos a ", mail, " o usa el ", { ...p("es", "/contact"), text: "formulario de contacto" }, "."]],
    },
  ],
  pt: [
    {
      id: "inside",
      heading: "O que você encontra no AlphaBes",
      list: [
        [{ ...p("pt", "/alphabet"), text: "O alfabeto" }, ": uma página por letra, com o som, a família silábica, palavras de exemplo, como se escreve e um pequeno guia para ensinar em casa."],
        [{ ...p("pt", "/phonics"), text: "As sílabas" }, ": as famílias silábicas, os dígrafos e os sons nasais, na ordem da alfabetização."],
        [{ ...p("pt", "/stories"), text: "As histórias" }, ": 24 histórias ilustradas em três níveis, de histórias com frases que se repetem para os pequenos a histórias mais longas para quem está começando a ler, cada uma com perguntas e ideias para as famílias."],
        [{ ...p("pt", "/games"), text: "Os jogos" }, ": jogos curtos de letras, sílabas e números, para poucos minutos."],
        [{ ...p("pt", "/worksheets"), text: "As atividades para imprimir" }, ": letra bastão, de forma e cursiva, reconhecimento de letras e primeiros números, em tamanho A4."],
      ],
    },
    {
      id: "how",
      heading: "Como o conteúdo é feito",
      paragraphs: [
        ["Cada idioma é escrito para as famílias que o falam, e não traduzido palavra por palavra. As histórias são escritas para cada faixa de idade e ilustradas para o site."],
        ["Quase tudo no AlphaBes é gratuito. O plano Pro acrescenta pacotes completos de atividades e alguns jogos a mais; é ele que mantém o site. O nosso ", { ...p("pt", "/parent-guide"), text: "guia para as famílias" }, " explica como usar tudo isso em casa."],
      ],
    },
    {
      id: "reach",
      heading: "Fale com a gente",
      paragraphs: [["Uma dúvida, uma ideia, um erro para avisar? Escreva para ", mail, " ou use o ", { ...p("pt", "/contact"), text: "formulário de contato" }, "."]],
    },
  ],
};

// Under the contact form: what people write about, and a word for children.
export const CONTACT_MORE: Record<Locale, Block[]> = {
  en: [
    {
      id: "topics",
      heading: "What you can write to us about",
      list: [
        ["A mistake you spotted: a wrong sound, a typo in a story, a worksheet that doesn't print well."],
        ["A letter, sound or theme you would like us to add."],
        ["Your Pro subscription or your account."],
        ["Using AlphaBes in a classroom."],
      ],
      paragraphs: [["You can also email ", mail, "."]],
    },
    {
      id: "children",
      heading: "A note for children",
      paragraphs: [["If you are a child, please ask a grown-up to write to us for you."]],
    },
  ],
  fr: [
    {
      id: "topics",
      heading: "Pourquoi nous écrire",
      list: [
        ["Une erreur repérée : un son faux, une faute dans une histoire, une fiche qui s'imprime mal."],
        ["Une lettre, un son ou un thème que vous aimeriez voir sur le site."],
        ["Votre abonnement Pro ou votre compte."],
        ["L'utilisation d'AlphaBes en classe."],
      ],
      paragraphs: [["Vous pouvez aussi écrire à ", mail, "."]],
    },
    {
      id: "children",
      heading: "Un mot pour les enfants",
      paragraphs: [["Si tu es un enfant, demande à un adulte de nous écrire pour toi."]],
    },
  ],
  es: [
    {
      id: "topics",
      heading: "Sobre qué puedes escribirnos",
      list: [
        ["Un error que encontraste: un sonido equivocado, una falta en un cuento, una ficha que no se imprime bien."],
        ["Una letra, una sílaba o un tema que te gustaría ver en el sitio."],
        ["Tu suscripción Pro o tu cuenta."],
        ["El uso de AlphaBes en el salón de clases."],
      ],
      paragraphs: [["También puedes escribir a ", mail, "."]],
    },
    {
      id: "children",
      heading: "Un mensaje para los niños",
      paragraphs: [["Si eres un niño o una niña, pídele a un adulto que nos escriba por ti."]],
    },
  ],
  pt: [
    {
      id: "topics",
      heading: "Sobre o que você pode escrever",
      list: [
        ["Um erro que você encontrou: um som errado, um erro numa história, uma atividade que não imprime bem."],
        ["Uma letra, uma sílaba ou um tema que você gostaria de ver no site."],
        ["A sua assinatura Pro ou a sua conta."],
        ["O uso do AlphaBes na sala de aula."],
      ],
      paragraphs: [["Você também pode escrever para ", mail, "."]],
    },
    {
      id: "children",
      heading: "Um recado para as crianças",
      paragraphs: [["Se você é criança, peça para um adulto escrever para a gente."]],
    },
  ],
};
