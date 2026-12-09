// Texte d'accompagnement des catégories de fiches françaises (/fr/fiches/<catégorie>),
// content-quality étape 6 (2026-12-09) : à quoi sert la fiche, à quel âge, comment
// l'utiliser en 10 minutes, les erreurs fréquentes et la suite. Écrit pour les
// familles qui suivent l'école française (maternelle, CP), au vouvoiement.
// Rendu par components/GuideBlocks.tsx depuis category-fr.tsx.
import type { Block } from "@/lib/guide-blocks";
import { localizedPath } from "@/lib/i18n/routes";

const cat = (slug: string, text: string) => ({ href: localizedPath("fr", "/worksheets/[category]", { category: slug }), text });
const page = (path: "/alphabet" | "/phonics" | "/stories" | "/parent-guide" | "/numbers" | "/games", text: string) => ({ href: localizedPath("fr", path), text });

export const CATEGORY_GUIDES_FR: Record<string, Block[]> = {
  "trace-des-lettres": [
    {
      id: "what",
      heading: "Pourquoi repasser les lettres",
      paragraphs: [
        ["Repasser une lettre, c'est apprendre son geste : où l'on commence, dans quel sens on tourne, quand on lève le crayon. Un enfant qui prend le bon geste tôt écrira plus vite et plus lisiblement, et n'aura pas de mauvaises habitudes à corriger au CP. Ces fiches présentent la capitale et la script de chaque lettre, à repasser puis à écrire seul."],
        ["En moyenne section, on travaille surtout les capitales, celles du prénom d'abord. En grande section, on ajoute la script, avant que l'école ne passe à la cursive."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Tracez d'abord la lettre en grand avec le doigt, sur la fiche ou dans le sable, en décrivant le geste : « je pars d'en haut, je descends, je remonte »."],
        ["Repassez ensuite au gros crayon ou au feutre. Deux lignes suffisent à 4 ans."],
        ["Laissez votre enfant écrire une lettre seul en fin de ligne, puis entourez ensemble la plus réussie."],
        ["Arrêtez avant la fatigue : une dernière ligne bâclée n'apprend rien."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Commencer les lettres par le bas est l'habitude la plus courante, et la plus difficile à corriger ensuite : regardez le point de départ plutôt que le résultat. Une main crispée ou un crayon tenu à pleine main indiquent souvent un crayon trop fin ou un enfant fatigué."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Quand le tracé est sûr, passez aux fiches d'", cat("ecriture-cursive", "écriture cursive"), ", comme à l'école. Chaque ", page("/alphabet", "page de lettre"), " montre aussi le sens du tracé, et le ", page("/parent-guide", "guide pour les parents"), " propose un programme par âge."]],
    },
  ],
  "ecriture-cursive": [
    {
      id: "what",
      heading: "L'écriture cursive, comme dans le cahier",
      paragraphs: [
        ["En France, l'école apprend à écrire en cursive, les lettres attachées, à partir de la grande section et surtout au CP. Ces fiches reprennent les grands carreaux Seyès du cahier : un modèle, des lettres grises à repasser, puis la ligne à écrire seul. La minuscule vient d'abord, parce qu'elle sert le plus, puis la majuscule et un mot."],
        ["Commencez quand votre enfant trace déjà bien les lettres script et tient son crayon entre les doigts, en général vers 5 ans et demi."],
      ],
    },
    {
      id: "routine",
      heading: "Comment s'y prendre",
      list: [
        ["Repérez sur le modèle les « étages » : les petites lettres restent entre les deux premières lignes, les boucles du l et du b montent jusqu'à la troisième."],
        ["Repassez lentement, sans lever le crayon là où le modèle ne le lève pas."],
        ["Écrivez une ligne seul et entourez la lettre la mieux formée."],
        ["Finissez par un mot de la fiche, en attachant toutes les lettres."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Les lettres qui « flottent » entre les lignes, les boucles trop grandes et les ponts oubliés entre deux lettres sont classiques. Corrigez une seule chose à la fois. Suivez la façon de faire de la maîtresse : si elle commence par les lettres rondes (c, a, d, o), faites de même."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Quand les lettres sont sûres, passez à ", cat("ecrire-des-mots", "écrire des mots"), " puis aux ", cat("mots-outils", "mots-outils"), " du CP."]],
    },
  ],
  "reconnaissance-des-lettres": [
    {
      id: "what",
      heading: "Reconnaître une lettre dans les trois écritures",
      paragraphs: [
        ["À l'école, votre enfant rencontre chaque lettre sous trois formes : la capitale (A), la script des livres (a) et la cursive du cahier. Ces fiches mélangent les trois, avec des lettres qui se ressemblent comme b, d, p et q. L'enfant doit regarder la forme de près au lieu de deviner, ce qui prépare directement la lecture."],
        ["On commence en moyenne section avec les capitales, et en grande section on attend que l'enfant reconnaisse la plupart des lettres dans les trois écritures."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Dites ensemble le nom et le son de la lettre, puis écoutez-la sur sa ", page("/alphabet", "page de l'alphabet"), "."],
        ["Montrez les trois formes en haut de la fiche et cherchez ce qu'elles ont en commun."],
        ["Laissez votre enfant entourer toutes les lettres qu'il trouve, en disant leur nom à chaque fois."],
        ["Comptez-les ensemble, puis cherchez la même lettre sur une boîte de céréales ou dans un album."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Confondre b et d, p et q, ou m et n est normal jusqu'à 6 ou 7 ans. N'apprenez pas les deux lettres d'une paire en même temps : travaillez-en une, attendez une semaine, puis ajoutez l'autre. Pensez aussi à montrer les lettres dans le désordre : certains enfants ne les connaissent que dans l'ordre de la comptine."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Une fois la lettre reconnue, travaillez son son avec les fiches « ", cat("son-des-lettres", "le son de la lettre"), " », puis son tracé avec le ", cat("trace-des-lettres", "tracé des lettres"), "."]],
    },
  ],
  "son-des-lettres": [
    {
      id: "what",
      heading: "Entendre le son d'une lettre",
      paragraphs: [
        ["Avant de lire, un enfant doit entendre les sons à l'intérieur des mots : c'est la conscience phonologique, travaillée tout au long de la grande section. Sur ces fiches, il nomme neuf images à voix haute et entoure celles qui commencent par le son de la lettre. Il n'a pas besoin de savoir lire : c'est un exercice d'écoute."],
        ["Votre enfant est prêt quand il entend que « moto » et « maman » commencent pareil, en général vers 5 ans."],
      ],
    },
    {
      id: "routine",
      heading: "Comment utiliser la fiche",
      list: [
        ["Nommez toutes les images ensemble avant de commencer, pour vous mettre d'accord sur les mots (« lapin » et non « lièvre »)."],
        ["Pour chaque image, dites le mot lentement en allongeant le premier son : « mmmoto »."],
        ["Demandez « Est-ce que ça commence comme [m] ? » avant que votre enfant entoure."],
        ["Prolongez par un jeu : « Je pense à quelque chose dans la cuisine qui commence par [s] »."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["L'enfant entoure parfois un mot qui contient le son sans commencer par lui (« ananas » pour [n]). Redites le mot lentement et demandez quel son on entend en premier. Dites aussi le son de la lettre, pas son nom : [f] et non « effe »."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Au CP viennent les syllabes (ma, mi, mo) avec les fiches de ", cat("syllabes", "syllabes"), ", puis les sons à deux lettres comme ou ou on sur les ", page("/phonics", "pages des sons"), "."]],
    },
  ],
  "coloriage-des-lettres": [
    {
      id: "what",
      heading: "Le coloriage, un vrai apprentissage",
      paragraphs: [
        ["Colorier, c'est jouer, mais c'est aussi muscler la main et apprendre à contrôler son geste, ce dont l'enfant aura besoin pour écrire. Chaque fiche présente une grande lettre et un dessin dont le nom commence par cette lettre : la forme et le son de la lettre s'installent pendant que l'enfant colorie."],
        ["Ces fiches conviennent dès la petite section, vers 3 ans, bien avant qu'on demande à l'enfant d'écrire. Les plus grands les apprécient aussi comme activité calme après une fiche plus difficile."],
      ],
    },
    {
      id: "routine",
      heading: "Pour en tirer le meilleur",
      list: [
        ["Parlez pendant que votre enfant colorie : le nom de la lettre, son son, le mot du dessin."],
        ["Proposez une couleur pour la lettre et d'autres pour le dessin."],
        ["Faites suivre le contour de la grande lettre avec le doigt, avant ou après le coloriage."],
        ["Affichez la fiche et redites la lettre chaque fois que vous passez devant."],
      ],
    },
    {
      id: "mistakes",
      heading: "Ce qui n'est pas grave",
      paragraphs: [["Dépasser est normal à 3 et 4 ans, et une banane violette aussi : le but est le geste et la conversation, pas un dessin réaliste. Si votre enfant se lasse à la moitié, arrêtez-vous ; une séance courte et joyeuse vaut mieux qu'une fiche terminée à contrecœur."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Quand votre enfant colorie à l'intérieur d'une forme, essayez les fiches de ", cat("formes", "formes"), " puis le ", cat("trace-des-lettres", "tracé des lettres"), ". Lisez aussi une de nos ", page("/stories", "histoires"), " en y cherchant la lettre coloriée."]],
    },
  ],
  "ecrire-des-mots": [
    {
      id: "what",
      heading: "Passer de la lettre au mot",
      paragraphs: [
        ["Au CP, l'enfant passe des lettres isolées aux mots. Ces fiches proposent deux ou trois mots illustrés par lettre, à écrire en cursive sur lignes Seyès : on lit le modèle, on repasse le mot en gris, puis on l'écrit seul. L'enfant apprend à enchaîner les lettres sans lever le crayon et à garder la même hauteur d'un bout à l'autre du mot."],
        ["Elles conviennent à partir de 6 ans, quand les lettres cursives sont à peu près en place."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Lisez le mot ensemble et regardez le dessin pour vérifier."],
        ["Comptez les lettres et repérez celles qui montent (l, b, d) ou descendent (p, g)."],
        ["Repassez le mot gris d'un seul geste, puis écrivez-le seul."],
        ["Pour finir, épelez le mot sans le regarder."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Les lettres collées sans pont, l'oubli d'une lettre muette et les mots qui montent en escalier sont fréquents. Une petite croix en début de ligne aide à bien démarrer. Ne demandez pas tout à la fois : la forme d'abord, l'orthographe ensuite."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Continuez avec les ", cat("mots-outils", "mots-outils"), " et les fiches de ", cat("sons", "sons"), ", qui font écrire des mots de chaque son étudié au CP."]],
    },
  ],
  nombres: [
    {
      id: "what",
      heading: "Comprendre un nombre, pas seulement l'écrire",
      paragraphs: [
        ["Savoir réciter la comptine « un, deux, trois… » ne suffit pas : l'enfant doit comprendre qu'un nombre désigne une quantité. Chaque fiche relie le chiffre, la quantité (des dessins à compter), les doigts de la main et le mot écrit en lettres, puis fait repasser le chiffre et le mot. C'est exactement ce que l'école travaille de la moyenne section au CP."],
        ["En moyenne section, on va jusqu'à 5 ou 6 ; en grande section jusqu'à 10 ; au CP on écrit les nombres en lettres."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Comptez de vrais objets avant la fiche : cinq cuillères, cinq boutons."],
        ["Comptez les dessins de la fiche en les pointant un par un."],
        ["Montrez le nombre avec les doigts, puis repassez le chiffre en disant son nom."],
        ["Cherchez ce chiffre dans la maison : sur une horloge, une porte, une télécommande."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Les chiffres écrits en miroir (2, 3, 7, 9) sont fréquents jusqu'à 6 ans : montrez le modèle plutôt que de corriger chaque fois. Autre erreur courante : compter deux fois le même objet. Apprenez à votre enfant à déplacer ou à toucher chaque objet compté."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["La ", page("/numbers", "page des nombres"), " propose des jeux pour compter, et l'histoire de Titou et ses dix cerises, dans nos ", page("/stories", "histoires"), ", fait compter jusqu'à dix."]],
    },
  ],
  formes: [
    {
      id: "what",
      heading: "Les formes, première étape du graphisme",
      paragraphs: [
        ["Toutes les lettres sont faites de quelques gestes simples : des traits droits, des obliques, des ronds et des boucles. En maternelle, on prépare l'écriture par le graphisme, et les formes en sont une étape. Ces fiches font repasser huit formes en suivant les pointillés, une grande puis des petites, et écrire leur nom."],
        ["Elles conviennent dès la petite section, vers 3 ans, et aident aussi à apprendre le nom des formes, qu'on retrouve ensuite en mathématiques."],
      ],
    },
    {
      id: "routine",
      heading: "Comment utiliser les fiches",
      list: [
        ["Cherchez la forme autour de vous : une assiette ronde, une fenêtre carrée, un panneau triangulaire."],
        ["Suivez-la avec le doigt en comptant ses côtés et ses coins."],
        ["Repassez-la au crayon en partant du point de départ, toujours dans le même sens."],
        ["Dessinez-la seul et transformez-la en dessin : le rond devient un soleil."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["À 3 ans, un carré ressemble souvent à un rond avec des coins, et c'est normal. Les obliques du triangle et du losange sont les plus difficiles : gardez-les pour la fin. Félicitez le geste plutôt que la régularité du trait."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Quand les traits droits et les ronds sont sûrs, passez au ", cat("trace-des-lettres", "tracé des lettres"), " : le O est un rond, le L deux traits droits."]],
    },
  ],
  couleurs: [
    {
      id: "what",
      heading: "Apprendre les couleurs",
      paragraphs: [
        ["Rouge comme la fraise, jaune comme le soleil : chaque fiche associe une couleur à un objet qui la porte, avec un dessin à colorier et le nom de la couleur à lire et à écrire. Les couleurs s'apprennent surtout en en parlant au quotidien ; la fiche offre un moment calme pour les fixer."],
        ["La plupart des enfants connaissent quelques couleurs vers 3 ans et les principales vers 4 ans, en petite et moyenne section."],
      ],
    },
    {
      id: "routine",
      heading: "Comment utiliser les fiches",
      list: [
        ["Avant de colorier, trouvez trois objets de cette couleur dans la pièce."],
        ["Coloriez ensemble en répétant souvent le nom de la couleur."],
        ["Montrez le mot écrit et lisez-le ensemble, même si votre enfant ne sait pas encore lire."],
        ["Plus tard, jouez à « Je vois quelque chose de rouge »."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Confondre des couleurs proches (bleu et violet, orange et rouge) est normal : commencez par des couleurs très différentes. Si votre enfant confond toujours le rouge et le vert, parlez-en au médecin : les différences de vision des couleurs sont fréquentes et faciles à vérifier."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Les couleurs reviennent dans nos ", page("/stories", "histoires"), " : le ballon rouge de Nina, la peinture verte de Moustache. Pour colorier avec des lettres, voyez le ", cat("coloriage-des-lettres", "coloriage des lettres"), "."]],
    },
  ],
  "mots-outils": [
    {
      id: "what",
      heading: "Les mots-outils du CP",
      paragraphs: [
        ["Les mots-outils sont les petits mots qu'on retrouve dans presque toutes les phrases : le, la, un, et, est, dans, avec… Certains se déchiffrent mal au début du CP (« est », « les »), et tous reviennent si souvent qu'il faut les reconnaître d'un coup d'œil. Chaque fiche en propose quatre : on les lit en script, on les repasse en cursive, on les écrit seul, puis on les retrouve dans une phrase."],
        ["On les travaille au CP, en parallèle du déchiffrage."],
      ],
    },
    {
      id: "routine",
      heading: "Une routine de 5 minutes",
      list: [
        ["Apprenez deux ou trois mots par semaine, pas toute la liste."],
        ["Lisez le mot, épelez-le, repassez-le, puis écrivez-le de mémoire."],
        ["Cherchez-le dans un livre : les enfants sont surpris de voir combien « et » revient souvent."],
        ["Écrivez-le sur un post-it collé là où votre enfant le verra chaque jour."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Les enfants confondent souvent des mots courts qui se ressemblent (le et la, un et une, il et ils). Mettez-les dans de petites phrases plutôt que de les répéter seuls. Et quand un mot se déchiffre facilement (« il », « sur »), faites-le déchiffrer : c'est aussi un bon entraînement."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Retrouvez ces mots dans nos ", page("/stories", "histoires"), " des niveaux 2 et 3, et travaillez les sons du CP avec les fiches de ", cat("sons", "sons"), "."]],
    },
  ],
  syllabes: [
    {
      id: "what",
      heading: "Lire des syllabes, le cœur du CP",
      paragraphs: [
        ["Pour lire, l'enfant apprend à assembler une consonne et une voyelle : m et a font « ma ». C'est la combinatoire, travaillée en fin de grande section et surtout au CP. Chaque fiche porte sur une consonne : le tableau des syllabes à lire (ma, me, mi, mo, mu, mé), des mots illustrés découpés en syllabes, et des syllabes à écrire en cursive."],
        ["Les consonnes qui se prolongent (l, m, r, s, f, v, n) sont proposées d'abord, parce qu'elles s'assemblent plus facilement que p, t ou d."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Faites durer la consonne et glissez vers la voyelle : « mmmmma »."],
        ["Lisez le tableau dans l'ordre, puis dans le désordre en pointant au hasard."],
        ["Lisez les mots illustrés syllabe par syllabe, en tapant dans les mains."],
        ["Écrivez deux ou trois syllabes en les disant à voix haute."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["Beaucoup d'enfants disent « meu-a » au lieu de « ma » : la consonne isolée avec un « e » empêche la fusion. Gardez la consonne courte ou prolongée, sans voyelle ajoutée. Ne passez pas à une nouvelle consonne tant que la précédente n'est pas lue sans hésiter."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Après les syllabes simples viennent les sons à plusieurs lettres (ou, on, an, ch) des fiches de ", cat("sons", "sons"), " et des ", page("/phonics", "pages des sons"), ", à écouter."]],
    },
  ],
  sons: [
    {
      id: "what",
      heading: "Les sons du CP, une fiche par son",
      paragraphs: [
        ["Au CP, après les voyelles et les syllabes simples, l'enfant apprend les sons qui s'écrivent avec plusieurs lettres : ou, on, an, in, oi, ch, gn, eu… et les lettres qui changent de son (c et g doux ou durs, s ou ss). Chaque fiche accompagne une page de sons du site : des mots illustrés où entourer le son, une phrase à lire, et des mots à écrire en cursive."],
        ["Suivez l'ordre de la classe : chaque méthode de lecture a sa progression, et la fiche du son étudié en classe sera toujours la plus utile."],
      ],
    },
    {
      id: "routine",
      heading: "Une séance de 10 minutes",
      list: [
        ["Écoutez le son sur sa ", page("/phonics", "page des sons"), " et cherchez des mots qui le contiennent."],
        ["Sur la fiche, entourez le son dans chaque mot, puis lisez le mot."],
        ["Lisez la phrase en pointant chaque mot avec le doigt."],
        ["Écrivez deux mots en cursive en prononçant le son au moment de l'écrire."],
      ],
    },
    {
      id: "mistakes",
      heading: "Les erreurs fréquentes",
      paragraphs: [["L'enfant lit souvent les lettres une à une (« o-u ») au lieu du son [u]. Entourez les deux lettres ensemble pour montrer qu'elles font un seul son. Les sons proches (an/on, ou/on, f/v) se confondent souvent : travaillez-les à quelques jours d'écart."]],
    },
    {
      id: "next",
      heading: "Et ensuite ?",
      paragraphs: [["Lisez des textes courts : nos ", page("/stories", "histoires"), " de niveau 2 et 3 réutilisent ces sons. Le ", page("/parent-guide", "guide pour les parents"), " explique comment lire ensemble sans transformer la lecture en exercice."]],
    },
  ],
};
