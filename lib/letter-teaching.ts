// "Comment apprendre la lettre X" / "Cómo enseñar la letra X" / "Como
// ensinar a letra X" on the French, Spanish and Portuguese letter pages
// (content-quality branch, 2026-12-09). For each letter: how to say its sound
// (what the mouth does), how to write the lowercase letter, and one activity
// to do at home with that language's words. Written directly in each
// language, like the rest of the site: French says vous, Spanish tú (neutral
// Latin American, with a word on Spain where the sound differs), Portuguese
// você (Brazilian). The English texts are in lib/letter-teaching-en.ts.
//
// Pure data with no imports.

export type LetterTeaching = {
  say: string;
  write: string;
  play: string;
};

/** Keyed by the letter's slug in lib/letters-fr.ts. */
export const LETTER_TEACHING_FR: Record<string, LetterTeaching> = {
  a: {
    say: "Ouvrez grand la bouche, la langue bien à plat : [a]. C'est le son que l'on fait chez le médecin quand il regarde la gorge.",
    write: "On fait un rond en partant du haut et en tournant vers la gauche, puis on ajoute une petite canne qui descend sur la droite.",
    play: "Faites voler un avion en papier : à chaque atterrissage, votre enfant dit un mot qui commence par [a] (avion, abeille, ananas, arbre).",
  },
  b: {
    say: "Lèvres fermées, on les ouvre d'un coup en faisant vibrer la voix : [b]. Dites « ba, bo, bi » plutôt que « beu », pour que l'enfant l'accroche tout de suite aux voyelles.",
    write: "On trace un grand trait qui descend, on remonte à mi-hauteur sans lever le crayon et on ferme un rond à droite.",
    play: "Lancez-vous un ballon : celui qui l'attrape dit une syllabe avec B (ba, bé, bi, bo, bu), puis un mot (banane, bateau, bonbon, bébé).",
  },
  c: {
    say: "Le C a deux sons. Devant a, o, u, il fait [k], un petit bruit sec au fond de la gorge (canard). Devant e et i, il fait [s], comme le serpent (citron). Commencez par [k].",
    write: "On part un peu sous le haut, à droite, et on tourne vers la gauche en arrondi, sans fermer : un rond qui reste ouvert.",
    play: "Préparez deux paniers, un « canard » et un « citron ». Votre enfant y range des objets ou des images selon le son qu'il entend : cube, cadeau, coq d'un côté ; cerise, cinéma de l'autre.",
  },
  d: {
    say: "Le bout de la langue tape derrière les dents du haut, avec la voix : [d]. Posez la main de votre enfant sur votre gorge : sur [d] ça vibre, sur [t] non.",
    write: "On fait un petit rond en tournant vers la gauche, puis on monte tout en haut et on redescend par un grand trait collé à droite du rond.",
    play: "Lancez un dé : votre enfant avance d'autant de pas qu'il y a de points et dit un mot avec [d] à chaque pas : dauphin, domino, doudou, dodo.",
  },
  e: {
    say: "Sans accent, le E se dit souvent [ə], lèvres arrondies et détendues, comme dans « le » ou « petit ». À la fin des mots, on ne l'entend souvent pas du tout (une pomme). Dans escargot, il se dit [ɛ].",
    write: "On trace un petit trait de gauche à droite au milieu, puis on remonte et on tourne vers la gauche, en laissant le rond ouvert en bas à droite.",
    play: "Jouez à « Où est le E ? » : écrivez quelques mots courts (le, de, petit, escargot, pomme) et coloriez les E. Puis lisez-les : le E s'entend-il, ou reste-t-il muet ?",
  },
  f: {
    say: "Les dents du haut se posent sur la lèvre du bas et on souffle, sans voix : [fff]. Ce son peut durer, comme un pneu qui se dégonfle.",
    write: "On commence par une petite canne en haut, on descend tout droit jusqu'à la ligne, puis on barre d'un petit trait au milieu.",
    play: "Soufflez sur une plume ou un mouchoir : il s'envole à chaque [fff]. Ensuite, cherchez au marché ou dans un livre des fruits et des fleurs en F : fraise, framboise, figue, fleur.",
  },
  g: {
    say: "Devant a, o, u, le G fait [g], un son de gorge avec la voix (gâteau). Devant e et i, il fait [ʒ], comme le J (girafe). Apprenez d'abord [g].",
    write: "On fait un petit rond en tournant vers la gauche, puis on descend sous la ligne et on termine par un crochet vers la gauche.",
    play: "Faites « glou-glou » comme une bouteille qui se vide : c'est le son [g]. Puis préparez un goûter des G avec ce que vous avez : gâteau, gaufre, une gorgée de lait.",
  },
  h: {
    say: "En français, le H ne se prononce pas : on lit directement la lettre qui suit (hibou se dit « ibou »). L'enfant apprend à le reconnaître et à l'écrire, sans lui chercher de son.",
    write: "On trace un grand trait qui descend, on remonte à mi-hauteur et on fait un pont vers la droite qui redescend jusqu'à la ligne.",
    play: "Écrivez hibou, hérisson et hôpital, puis demandez à votre enfant de lire chaque mot en cachant le H avec le doigt : ça se dit pareil, le H est bien muet. Plus tard, il découvrira CH, qui lui fait un son (chat).",
  },
  i: {
    say: "Lèvres étirées comme pour un grand sourire, bouche presque fermée : [i]. C'est un son aigu qui peut durer, iiii, comme une petite souris.",
    write: "On trace un petit trait qui descend du milieu jusqu'à la ligne, puis on pose le point au-dessus, toujours à la fin.",
    play: "Faites la souris : votre enfant couine « iii » chaque fois qu'il entend [i] dans un mot que vous dites (lit, souris, île, nid, mouton). Puis il pose une gommette sur le point de chaque i d'une phrase écrite.",
  },
  j: {
    say: "Lèvres avancées en petit museau, on fait vibrer la voix : [ʒ], comme dans jus. Le son peut durer, comme un moteur tout doux.",
    write: "On descend du milieu jusque sous la ligne, on termine par un crochet vers la gauche, puis on pose le point au-dessus.",
    play: "Pressez une orange pour faire un jus : à chaque tour de presse-agrumes, votre enfant dit un mot avec [ʒ] : jus, jaune, jardin, jupe, joue.",
  },
  k: {
    say: "Le K fait [k], le même son que le C de canard : un petit bruit sec au fond de la gorge, sans voix. On le trouve surtout dans des mots venus d'autres langues (koala, kayak, kiwi).",
    write: "On trace un grand trait qui descend puis, depuis le milieu à droite, une petite pointe qui touche le trait et repart jusqu'à la ligne.",
    play: "Montrez les trois façons d'écrire ce son : C, K et QU. Votre enfant range des images dans trois boîtes, canard, koala et quille, et découvre qu'un même son peut s'écrire de plusieurs façons.",
  },
  l: {
    say: "La pointe de la langue se pose derrière les dents du haut et la voix passe sur les côtés : [lll]. Ce son se chante : la, la, la.",
    write: "Une seule grande ligne qui descend du haut jusqu'à la ligne. Montrez qu'elle monte plus haut que le i et qu'elle n'a pas de point.",
    play: "Chantez une comptine que votre enfant connaît en remplaçant les paroles par « la, la, la », puis par des mots en L : lune, lait, lapin, lion. Le soir, cherchez la lune par la fenêtre.",
  },
  m: {
    say: "Lèvres fermées, on fait « mmm » comme quand c'est bon. Votre enfant sent le son vibrer sur ses lèvres. C'est souvent la première syllabe des bébés : maman.",
    write: "On descend un petit trait, on remonte et on fait deux ponts vers la droite, l'un après l'autre. Le m a deux ponts, le n n'en a qu'un.",
    play: "Pendant le goûter, dites « mmm » avant chaque bouchée et nommez des aliments en M : melon, miel, mangue, madeleine.",
  },
  n: {
    say: "La pointe de la langue derrière les dents du haut, le son sort par le nez : [nnn]. Pincez doucement le nez de votre enfant : le son s'arrête.",
    write: "On descend un petit trait, on remonte et on fait un seul pont vers la droite, jusqu'à la ligne.",
    play: "Fabriquez un nid avec une serviette et cachez-y des « œufs » en papier froissé : chaque œuf trouvé donne un mot en N : nez, nuage, neige, nuit.",
  },
  o: {
    say: "Lèvres bien arrondies, comme pour faire un bisou : [o]. Il y a un o fermé (vélo, olive) et un o plus ouvert (orange, porte) ; les deux s'écrivent O.",
    write: "On part du haut et on tourne vers la gauche pour faire un rond bien fermé, en revenant au point de départ.",
    play: "Formez des O avec la bouche, avec les doigts, avec de la pâte à modeler ou des céréales en anneaux. Puis faites « Oh ! » de surprise chaque fois que vous voyez un O écrit dans la rue.",
  },
  p: {
    say: "Lèvres fermées, on les ouvre avec un petit souffle, sans voix : [p]. Tenez un mouchoir devant la bouche : il bouge sur [p], beaucoup moins sur [b].",
    write: "On descend un trait sous la ligne, on remonte et on ferme un rond à droite, à hauteur du milieu.",
    play: "Faites éclater du papier bulle ou des bulles de savon en disant [p] à chaque « pop ». Puis préparez une salade de fruits en P : pomme, poire, pêche, prune.",
  },
  q: {
    say: "En français, Q est presque toujours suivi de U, et QU se dit [k] : quatre, quille. On apprend donc QU ensemble, comme un seul son.",
    write: "On fait un petit rond en tournant vers la gauche, puis on descend un trait droit sous la ligne, sans crochet. C'est l'inverse du p.",
    play: "Écrivez Q et U sur deux cartes qui se tiennent toujours par la main. Avec des bouteilles en plastique, jouez aux quilles : à chaque quille tombée, votre enfant dit un mot en QU (quatre, quille, quoi, qui).",
  },
  r: {
    say: "Le R français se fait au fond de la gorge, comme un petit ronronnement : [ʁ]. Faites ronronner le chat ou gronder doucement un moteur.",
    write: "On descend un petit trait, on remonte et on fait une petite vague vers la droite, qui s'arrête en haut.",
    play: "Faites rouler des petites voitures sur une route dessinée en disant « rrrr ». Puis cherchez dans la maison des choses rouges et dites leur nom.",
  },
  s: {
    say: "Les dents presque fermées, on laisse siffler l'air : [sss], comme un serpent. Entre deux voyelles, le S se dit [z] (rose, maison).",
    write: "On part en haut à droite, on tourne vers la gauche puis on repart vers la droite, comme un serpent qui ondule.",
    play: "Dessinez un grand S en forme de serpent sur une feuille et faites glisser une petite voiture dessus en sifflant. Ensuite, cherchez des mots en S : soleil, sac, souris, salade.",
  },
  t: {
    say: "La pointe de la langue tape derrière les dents du haut, sans voix : [t]. C'est un son court, comme le tic-tac d'une horloge.",
    write: "On descend un trait du haut jusqu'à la ligne, avec un petit crochet vers la droite à la fin, puis on le barre au milieu.",
    play: "Faites le tic-tac d'une horloge avec les bras et dites un mot en T à chaque tac : tortue, tomate, tapis, train. Construisez une tour de cubes et posez un T au sommet.",
  },
  u: {
    say: "Le U français se dit [y] : lèvres arrondies comme pour siffler, mais la langue en avant comme pour dire i. Ce son n'existe pas dans beaucoup de langues ; il demande un peu d'entraînement.",
    write: "On descend un petit trait, on tourne en bas vers la droite, on remonte, puis on redescend tout droit jusqu'à la ligne.",
    play: "Jouez à « on l'entend ou pas ? » : lune, tortue, rue, bateau, mur, chat. Votre enfant lève la main à chaque [y]. Attention au piège de « ou » (loup), qui est un autre son.",
  },
  v: {
    say: "Les dents du haut sur la lèvre du bas, comme pour F, mais avec la voix : [vvv]. La lèvre chatouille ! Si votre enfant dit F, mettez sa main sur votre gorge pour qu'il sente la vibration.",
    write: "On descend en biais de gauche à droite jusqu'à la ligne, puis on remonte en biais : une pointe vers le bas.",
    play: "Faites « vroum » avec un vélo ou une voiture en jouet en appuyant bien sur le [v]. Puis cherchez des mots en V : vache, vélo, vent, valise.",
  },
  w: {
    say: "Le W est rare en français. Il se dit [v] dans wagon et [w], comme dans « oui », dans kiwi ou week-end. Inutile de l'apprendre tôt : il viendra avec ces mots.",
    write: "On trace deux v collés : en bas, en haut, en bas, en haut.",
    play: "Construisez un petit train avec des boîtes à chaussures et appelez chaque boîte « wagon ». Coupez un kiwi en deux pour le goûter. Comptez les pointes du W : il y en a deux en bas, comme deux V collés.",
  },
  x: {
    say: "Le X se dit souvent [ks], comme dans taxi : un [k] et un [s] collés. Il est rare au début des mots, et souvent muet à la fin (deux, prix).",
    write: "On trace un trait en biais du haut à gauche vers le bas à droite, puis un autre du haut à droite vers le bas à gauche, qui le croise au milieu.",
    play: "Cachez un trésor et dessinez une carte où une croix X marque l'endroit. Quand votre enfant le trouve, dites ensemble taxi, boxe, Max, et écoutez le [ks].",
  },
  y: {
    say: "Le Y s'appelle « i grec ». Seul, il se lit souvent [i] (pyjama, stylo). Devant une voyelle, il se dit [j], comme dans yoyo ou les yeux.",
    write: "On trace un petit trait en biais vers le bas à droite, puis un grand trait en biais de l'autre côté, qui descend sous la ligne.",
    play: "Jouez au yoyo : à chaque descente, votre enfant dit un mot avec Y : yoyo, yeux, pyjama, crayon. Montrez-lui le Y caché au milieu de crayon.",
  },
  z: {
    say: "Comme le S, mais avec la voix : [zzz]. Ça bourdonne comme une abeille ; un doigt posé sur la gorge permet de sentir la vibration.",
    write: "On trace un trait en haut de gauche à droite, on descend en biais vers la gauche, puis on trace un trait en bas de gauche à droite.",
    play: "Volez en zigzag dans la pièce comme une abeille en faisant [zzz]. Puis comptez de zéro à dix et applaudissez au mot zéro.",
  },
  "e-accent-aigu": {
    say: "É se dit [e], bouche souriante et assez fermée : éléphant, étoile. L'accent aigu monte de gauche à droite, comme une petite flèche vers le haut.",
    write: "On trace le e comme d'habitude, puis on ajoute l'accent au-dessus : un petit trait qui monte vers la droite.",
    play: "Dites des mots à voix haute ; votre enfant lève les bras en étoile à chaque [e] : été, bébé, école, vélo. Écrivez-en un sans accent et laissez-le placer l'accent lui-même.",
  },
  "e-accent-grave": {
    say: "È se dit [ɛ], bouche un peu plus ouverte que pour é : chèvre, zèbre, mère. L'accent grave descend de gauche à droite.",
    write: "On trace le e, puis on ajoute l'accent au-dessus : un petit trait qui descend vers la droite.",
    play: "Faites trier des cartes en deux tas, É et È : bébé, élève, mère, flèche. Pour vérifier, dites les mots en exagérant : bouche plus fermée pour é, plus ouverte pour è.",
  },
  "e-accent-circonflexe": {
    say: "Ê se dit [ɛ], comme è : fête, forêt, tête. L'accent circonflexe ressemble à un petit chapeau ; il rappelle souvent un S disparu (forêt et forestier, fête et festin).",
    write: "On trace le e, puis le petit chapeau au-dessus : un trait qui monte et un trait qui redescend.",
    play: "Fabriquez un chapeau en papier et dessinez-y un grand ^. Votre enfant le porte et cherche des mots avec ê : fête, tête, bête, forêt.",
  },
  "c-cedille": {
    say: "Ç se dit toujours [s]. La cédille permet de garder le son [s] devant a, o, u, là où un C simple ferait [k] : garçon, glaçon, leçon.",
    write: "On trace le c, puis on ajoute la cédille dessous : une petite virgule accrochée au bas du c.",
    play: "Écrivez « garcon » sans cédille et faites-le lire : on entend « garkon » ! Ajoutez la cédille ensemble et relisez. Puis cherchez d'autres mots avec ç : glaçon, maçon, hameçon.",
  },
};

/** Keyed by the letter's slug in lib/letters-es.ts. */
export const LETTER_TEACHING_ES: Record<string, LetterTeaching> = {
  a: {
    say: "Abre bien la boca, con la lengua quieta abajo: [a]. Es el sonido que haces cuando el doctor te pide mostrar la garganta.",
    write: "Se hace una bolita empezando arriba y girando hacia la izquierda, y luego un palito corto que baja por la derecha.",
    play: "Hagan volar un avión de papel: cada vez que aterriza, tu hijo dice una palabra que empieza con a (avión, abeja, árbol, agua).",
  },
  b: {
    say: "Labios juntos que se abren de golpe con la voz encendida: ba, be, bi, bo, bu. En español la b y la v suenan igual, así que es normal que dude cuál se escribe.",
    write: "Se baja un palo largo, se sube hasta la mitad sin levantar el lápiz y se cierra una pancita a la derecha.",
    play: "Jueguen con una pelota: quien la atrapa dice una sílaba con b (ba, be, bi, bo, bu) y luego una palabra: barco, bota, bebé, ballena.",
  },
  c: {
    say: "La c tiene dos sonidos. Con a, o, u suena [k], un golpecito seco en la garganta (casa, conejo). Con e, i suena como la s en Latinoamérica (cereza, cielo). Empieza por ca, co, cu.",
    write: "Se empieza un poco abajo del tope, a la derecha, y se gira hacia la izquierda en curva sin cerrar: una bolita abierta.",
    play: "Prepara dos canastas, una con un dibujo de conejo y otra de cereza. Tu hijo guarda objetos o dibujos según el sonido: casa, cama, cuchara en una; cebolla, cine en la otra.",
  },
  d: {
    say: "La punta de la lengua toca detrás de los dientes de arriba, con voz: da, de, di, do, du. Pon su mano en tu garganta: con la d vibra, con la t no.",
    write: "Se hace una bolita girando hacia la izquierda, luego se sube hasta arriba y se baja un palo largo pegado a la derecha.",
    play: "Tiren un dado y avancen tantos pasos como puntos salgan, diciendo una palabra con d en cada paso: dedo, dado, dulce, delfín.",
  },
  e: {
    say: "Boca entreabierta y una pequeña sonrisa: [e]. En español la e siempre suena igual, al principio o al final de la palabra (elefante, leche).",
    write: "Se traza una rayita en el medio de izquierda a derecha, luego se sube y se gira hacia la izquierda, dejando un huequito abajo a la derecha.",
    play: "Escribe palabras cortas (mesa, leche, elefante, pez) y que tu hijo encierre todas las e. Después lean cada palabra estirando la e, como cuando uno duda: eeeh.",
  },
  f: {
    say: "Los dientes de arriba sobre el labio de abajo y se sopla sin voz: [fff]. Puede durar mucho, como una llanta que se desinfla.",
    write: "Se empieza con un ganchito arriba, se baja derecho hasta el renglón y se cruza con una rayita a la mitad.",
    play: "Soplen una pluma o un papelito: con cada fff se mueve. Después busquen frutas y flores con f: fresa, frambuesa, flor.",
  },
  g: {
    say: "Con a, o, u la g suena suave en la garganta, con voz: ga, go, gu (gato). Con e, i suena fuerte como la j: ge, gi (girasol). Empieza por ga, go, gu.",
    write: "Se hace una bolita girando hacia la izquierda, se baja por debajo del renglón y se termina con un ganchito hacia la izquierda.",
    play: "Hagan glu-glu como una botella que se vacía: ese es el sonido de la g suave. Luego jueguen a ser gatos y gallinas, diciendo ga, go, gu en cada paso.",
  },
  h: {
    say: "La h es muda: no suena. En helado y huevo se lee directo la vocal que sigue. Tu hijo aprende a reconocerla y escribirla, sin buscarle sonido.",
    write: "Se baja un palo largo, se sube hasta la mitad y se hace un puente hacia la derecha que baja hasta el renglón.",
    play: "Escribe hola, helado y hormiga, y pide a tu hijo que tape la h con el dedo y lea: ¡suena igual! Más adelante conocerá la ch (chocolate), que sí suena.",
  },
  i: {
    say: "Labios estirados como en una sonrisa grande y la boca casi cerrada: [i]. Puede durar, iiii, como un ratoncito.",
    write: "Se baja una rayita corta del medio al renglón y, al final, se pone el punto encima.",
    play: "Jueguen a ser ratones: tu hijo chilla iii cada vez que oye la i en una palabra (isla, piña, iguana, niño). Luego pone calcomanías como puntos sobre las i de una frase escrita.",
  },
  j: {
    say: "La j suena fuerte, desde el fondo de la garganta, como cuando echas vaho a un espejo: ja, je, ji, jo, ju (jirafa, jabón).",
    write: "Se baja una rayita del medio hasta abajo del renglón, se termina con un ganchito a la izquierda y se pone el punto arriba.",
    play: "Echen vaho en un espejo y dibujen una j en el vapor. Después, con espuma de jabón en el lavabo, escriban juntos palabras con j: jugo, ajo, ojo, jabón.",
  },
  k: {
    say: "La k suena [k], igual que la c de casa o la qu de queso. Aparece en pocas palabras, casi todas de otros idiomas: koala, kayak, kiwi, kilo.",
    write: "Se baja un palo largo y, desde la mitad a la derecha, se hace un piquito que toca el palo y vuelve a bajar al renglón.",
    play: "Muestra las tres maneras de escribir ese sonido: c, qu y k. Tu hijo clasifica dibujos en tres cajas, casa, queso y koala, y descubre que un sonido puede escribirse de varias formas.",
  },
  l: {
    say: "La punta de la lengua arriba, detrás de los dientes, y la voz sale por los lados: la, le, li, lo, lu. Se puede cantar: la, la, la.",
    write: "Un solo palo largo que baja desde arriba hasta el renglón. Muéstrale que sube más alto que la i y que no lleva punto.",
    play: "Canten una canción que tu hijo conozca usando solo la, la, la; luego cambien la letra por palabras con l: luna, leche, limón, león. En la noche, busquen la luna por la ventana.",
  },
  m: {
    say: "Labios cerrados y se hace mmm, como cuando algo está rico. Tu hijo siente cosquillas en los labios. Es de las primeras sílabas que dicen los bebés: ma-má.",
    write: "Se baja una rayita corta, se sube y se hacen dos puentes hacia la derecha, uno detrás del otro. La m tiene dos puentes; la n, uno.",
    play: "En la merienda, digan mmm antes de cada bocado y nombren comidas con m: mango, manzana, miel, melón.",
  },
  n: {
    say: "La punta de la lengua detrás de los dientes de arriba y el sonido sale por la nariz: nnn. Si se tapa la nariz con suavidad, el sonido se corta.",
    write: "Se baja una rayita corta, se sube y se hace un solo puente hacia la derecha, hasta el renglón.",
    play: "Hagan un nido con una toalla y escondan pelotitas de papel: cada pelotita encontrada vale una palabra con n: nube, nariz, nuez, naranja.",
  },
  enie: {
    say: "La ñ suena [ɲ]: el centro de la lengua se pega al paladar mientras el sonido sale por la nariz, como en niño y araña. Es una letra muy nuestra: casi no existe en otros idiomas.",
    write: "Se escribe una n y encima se pone la virgulilla: una rayita ondulada, como una pequeña ola.",
    play: "Escribe pares como cana y caña, mono y moño. Léanlos en voz alta: la virgulilla cambia la palabra. Después busquen la ñ en uña, piña y año.",
  },
  o: {
    say: "Labios redondos, como para dar un beso: [o]. En español siempre suena igual (oso, oveja, ojo).",
    write: "Se empieza arriba y se gira hacia la izquierda hasta cerrar una bolita redonda, volviendo al punto de partida.",
    play: "Formen la o con la boca, con los dedos, con plastilina o con cereal de aritos. Cada vez que vean una o en un letrero, digan «¡oh!» de sorpresa.",
  },
  p: {
    say: "Labios cerrados que se abren con un soplito, sin voz: pa, pe, pi, po, pu. Pon un papelito frente a la boca: con la p se mueve, con la b casi no.",
    write: "Se baja un palo por debajo del renglón, se sube y se cierra una pancita a la derecha, a la altura de la mitad.",
    play: "Revienten burbujas de jabón o plástico de burbujas diciendo p en cada pop. Luego preparen una ensalada de frutas con p: papaya, pera, piña, plátano.",
  },
  q: {
    say: "La q siempre va con u, y juntas suenan [k] delante de e, i: que, qui (queso, mosquito). La u no se pronuncia: solo acompaña.",
    write: "Se hace una bolita girando hacia la izquierda y se baja un palo derecho por debajo del renglón, sin gancho. Es como la p al revés.",
    play: "Escribe Q y U en dos tarjetas que siempre van de la mano. Con ellas formen que y qui, y lean juntos queso, quince, mosquito. Si hay queso en casa, que sea el premio.",
  },
  r: {
    say: "La r tiene dos sonidos. Al principio de la palabra y con rr suena fuerte, con la lengua vibrando (ratón, perro). Entre vocales suena suave, un solo toque (pera). La fuerte cuesta: muchos niños la dominan hacia los 5 o 6 años.",
    write: "Se baja una rayita corta, se sube y se hace una pequeña ola hacia la derecha que se queda arriba.",
    play: "Hagan rodar carritos por una carretera dibujada imitando el motor: rrrr. Luego jueguen con pares como pero y perro, caro y carro, para escuchar la diferencia.",
  },
  s: {
    say: "Los dientes casi cerrados y el aire sale silbando: [sss], como una serpiente. En casi toda Latinoamérica la s, la z y la c de ce, ci suenan igual.",
    write: "Se empieza arriba a la derecha, se gira hacia la izquierda y luego hacia la derecha, como una serpiente que se mueve.",
    play: "Dibujen una serpiente en forma de S grande y deslicen un carrito encima silbando. Después busquen cosas con s: sol, sopa, silla, sandía.",
  },
  t: {
    say: "La punta de la lengua toca detrás de los dientes de arriba, sin voz: ta, te, ti, to, tu. Es un sonido cortito, como el tic tac del reloj.",
    write: "Se baja una rayita desde arriba hasta el renglón, con un ganchito a la derecha al final, y se cruza con una rayita en el medio.",
    play: "Hagan tic tac con los brazos como un reloj y digan una palabra con t en cada tac: tortuga, tomate, tren, taza. Armen una torre de cubos y pongan una t en la punta.",
  },
  u: {
    say: "Labios bien redondos y hacia adelante, como para silbar: [u]. Puede durar, uuu, como el viento o un búho.",
    write: "Se baja una rayita corta, se curva abajo hacia la derecha, se sube y se baja un palito derecho hasta el renglón.",
    play: "Hagan uuu como el viento y jueguen a «¿suena o no suena?»: uva, luna, mesa, pluma, sol. Tu hijo levanta la mano con cada u.",
  },
  v: {
    say: "En español la v suena igual que la b: labios juntos que se abren (vaca, volcán). Por eso hay que irse aprendiendo qué palabras llevan v.",
    write: "Se baja en diagonal de izquierda a derecha hasta el renglón y se vuelve a subir en diagonal: una punta hacia abajo.",
    play: "Haz tarjetas con dibujos de vaca, barco, volcán y ballena. Empiezan con el mismo sonido; tu hijo pinta de un color las de v y de otro las de b para fijarse en cómo se escriben.",
  },
  w: {
    say: "La w casi solo aparece en palabras de otros idiomas. Suele sonar como u o como gu: kiwi, sándwich, web. No hace falta enseñarla pronto: llega con esas palabras.",
    write: "Se trazan dos v juntas: abajo, arriba, abajo, arriba.",
    play: "Corten un kiwi a la mitad para la merienda y busquen la palabra en la etiqueta o en un dibujo. Cuenten las puntas de la w: tiene dos abajo, como dos v pegadas.",
  },
  x: {
    say: "La x suele sonar [ks], una k y una s pegadas (taxi, examen). En algunos nombres suena como j (México) o como s (xilófono).",
    write: "Se traza una rayita en diagonal de arriba a la izquierda hacia abajo a la derecha, y otra al revés que la cruza en el medio.",
    play: "Esconde un tesoro y dibuja un mapa con una X donde está. Cuando lo encuentre, digan juntos taxi, éxito, boxeo y escuchen la ks.",
  },
  y: {
    say: "Al principio de la sílaba la y suena como en yoyó y yate; según el país, más suave o más fuerte. Sola o al final de la palabra suena como i: y, rey, muy.",
    write: "Se traza una rayita en diagonal hacia abajo a la derecha y luego otra más larga del otro lado, que baja por debajo del renglón.",
    play: "Jueguen con un yoyó: en cada bajada, tu hijo dice una palabra con y: yoyó, yema, yate, rey. Fíjense que en rey suena como i.",
  },
  z: {
    say: "En Latinoamérica la z suena como la s (zapato, zorro). En España suena [θ], con la lengua entre los dientes. Las dos formas son correctas.",
    write: "Se traza una rayita arriba de izquierda a derecha, se baja en diagonal hacia la izquierda y se hace otra rayita abajo de izquierda a derecha.",
    play: "Busquen todos los zapatos de la casa y pónganlos en fila: cada vez que agregan uno, digan una palabra con z: zapato, zanahoria, zorro, azul. Al final, caminen en zigzag entre ellos.",
  },
};

/** Keyed by the letter's slug in lib/letters-pt.ts. */
export const LETTER_TEACHING_PT: Record<string, LetterTeaching> = {
  a: {
    say: "Abra bem a boca, com a língua quietinha embaixo: [a]. É o som que a gente faz quando o médico olha a garganta.",
    write: "Faça uma bolinha começando em cima e girando para a esquerda; depois, uma perninha curta que desce do lado direito.",
    play: "Façam um avião de papel voar: a cada pouso, a criança fala uma palavra que começa com a (avião, abelha, árvore, anel).",
  },
  b: {
    say: "Lábios fechados, que se abrem de uma vez com a voz ligada: ba, be, bi, bo, bu. Fale as sílabas em vez de \"bê\": é assim que ela vai juntar as letras para ler.",
    write: "Desça um traço comprido, suba até a metade sem tirar o lápis do papel e feche uma barriguinha para a direita.",
    play: "Brinquem com uma bola: quem pega fala uma sílaba com b (ba, be, bi, bo, bu) e depois uma palavra: bola, boneca, banana, balão.",
  },
  c: {
    say: "O c tem dois sons. Com a, o, u faz [k], um estalinho no fundo da garganta (casa). Com e, i faz [s], como em cebola e cinema. Comece por ca, co, cu.",
    write: "Comece um pouco abaixo do topo, à direita, e gire para a esquerda numa curva aberta: uma bolinha que não se fecha.",
    play: "Separe duas cestas, uma com o desenho de uma casa e outra de uma cebola. A criança guarda objetos ou figuras pelo som: copo, cama, cubo numa; cenoura, cinto na outra.",
  },
  "c-cedilha": {
    say: "O ç sempre faz [s]. A cedilha existe para o c continuar com som de s antes de a, o, u, onde ele faria [k]: maçã, palhaço, açúcar. Nenhuma palavra começa com ç.",
    write: "Escreva o c e, embaixo dele, a cedilha: uma voltinha pequena, como uma vírgula presa ao c.",
    play: "Escreva \"cabeca\" sem cedilha e leiam: soa \"cabeka\"! Coloquem a cedilha juntos e leiam de novo: cabeça. Depois procurem o ç no pacote de açúcar e na palavra maçã.",
  },
  d: {
    say: "A ponta da língua toca atrás dos dentes de cima, com voz: da, de, di, do, du. Em boa parte do Brasil, di soa \"dji\" (dia, dinossauro); é a pronúncia normal.",
    write: "Faça uma bolinha girando para a esquerda, suba até o alto e desça um traço comprido colado à direita.",
    play: "Joguem um dado e andem tantos passos quanto os pontinhos, falando uma palavra com d a cada passo: dado, dedo, dente, doce.",
  },
  e: {
    say: "O e tem dois sons: fechado [e], como em elefante, e aberto [ɛ], como em café e pé. No fim da palavra, muitas vezes soa como i (leite, tomate).",
    write: "Faça um tracinho no meio, da esquerda para a direita, depois suba e gire para a esquerda, deixando uma aberturinha embaixo à direita.",
    play: "Brinquem de \"é ou ê?\": você fala café, você, pé, ipê, e a criança abre os braços para o é aberto e junta as mãos para o ê fechado.",
  },
  f: {
    say: "Os dentes de cima encostam no lábio de baixo e você sopra, sem voz: [fff]. O som pode durar, como um pneu esvaziando.",
    write: "Comece com um ganchinho em cima, desça reto até a linha e corte com um tracinho no meio.",
    play: "Soprem uma pena ou um pedacinho de papel: a cada fff ele voa. Depois procurem frutas e flores com f: figo, framboesa, flor.",
  },
  g: {
    say: "Com a, o, u, o g faz um som suave na garganta, com voz: ga, go, gu (gato). Com e, i, soa como j: ge, gi (girafa). Comece por ga, go, gu.",
    write: "Faça uma bolinha girando para a esquerda, desça abaixo da linha e termine com um gancho para a esquerda.",
    play: "Façam glu-glu como uma garrafa esvaziando: esse é o som do g. Depois brinquem de gato e galinha, falando ga, go, gu a cada passo.",
  },
  h: {
    say: "Sozinho, o h não tem som: em helicóptero e hipopótamo, lê-se direto a vogal. Ele aparece também em ch, lh e nh, que têm som próprio (chuva, palhaço, ninho).",
    write: "Desça um traço comprido, suba até a metade e faça uma ponte para a direita que desce até a linha.",
    play: "Escreva hora, hipopótamo e homem, e peça que a criança tampe o h com o dedo e leia: soa igual! Depois mostre ch, lh e nh e descubram juntos chuva, olho, ninho.",
  },
  i: {
    say: "Lábios esticados como num sorriso grande, boca quase fechada: [i]. O som pode durar, iii, como um ratinho.",
    write: "Desça um tracinho curto do meio até a linha e, no fim, coloque o pingo em cima.",
    play: "Brinquem de ratinho: a criança faz iii toda vez que ouvir o i numa palavra (ilha, pipoca, sino, igreja). Depois ela coloca os pingos nos is de uma frase com adesivos.",
  },
  j: {
    say: "Lábios um pouco para a frente e a voz ligada: [ʒ], como em janela e jacaré. É o mesmo som do g de girafa.",
    write: "Desça um tracinho do meio até abaixo da linha, faça um gancho para a esquerda e coloque o pingo em cima.",
    play: "Abram a janela e falem o que veem lá fora que começa com j: jardim, janela, jarra. Depois brinquem de jacaré: as mãos abrem e fecham como uma boca a cada palavra com j (jogo, joelho, jantar).",
  },
  k: {
    say: "O k faz [k], o mesmo som do c de casa e do qu de queijo. Aparece em poucas palavras, quase todas de outras línguas: kiwi, karaokê, ketchup.",
    write: "Desça um traço comprido e, da metade à direita, faça um biquinho que encosta no traço e volta a descer até a linha.",
    play: "Mostre as três formas de escrever esse som: c, qu e k. A criança separa figuras em três caixas, casa, queijo e kiwi, e descobre que um som pode ser escrito de jeitos diferentes.",
  },
  l: {
    say: "A ponta da língua encosta atrás dos dentes de cima e a voz passa pelos lados: la, le, li, lo, lu. No fim da sílaba, o l soa como u no Brasil (sol, Brasil).",
    write: "Um só traço comprido, que desce do alto até a linha. Mostre que ele sobe mais que o i e não tem pingo.",
    play: "Cantem uma música conhecida só com la, la, la; depois troquem a letra por palavras com l: lua, leite, leão, lápis. À noite, procurem a lua pela janela.",
  },
  m: {
    say: "Lábios fechados e um mmm, como quando a comida está gostosa. A criança sente cócegas nos lábios. É uma das primeiras sílabas dos bebês: ma-mãe.",
    write: "Desça um tracinho curto, suba e faça duas pontes para a direita, uma depois da outra. O m tem duas pontes; o n, uma.",
    play: "Na hora do lanche, falem mmm antes de cada mordida e digam comidas com m: manga, mamão, melancia, mel.",
  },
  n: {
    say: "A ponta da língua atrás dos dentes de cima e o som sai pelo nariz: nnn. Tapando o nariz com cuidado, o som para. Depois de vogal, ele deixa o som nasal (canto, ponte).",
    write: "Desça um tracinho curto, suba e faça uma só ponte para a direita, até a linha.",
    play: "Façam um ninho com uma toalha e escondam bolinhas de papel: cada bolinha achada vale uma palavra com n: nuvem, nariz, navio, neve.",
  },
  o: {
    say: "Lábios arredondados, como para dar um beijo. O o tem dois sons: fechado [o] (ovo, avô) e aberto [ɔ] (ovos, avó). No fim da palavra, muitas vezes soa como u (gato).",
    write: "Comece em cima e gire para a esquerda até fechar uma bolinha redonda, voltando ao ponto de partida.",
    play: "Formem o o com a boca, com os dedos, com massinha ou com cereal de argolinha. Brinquem de \"avô ou avó?\" para ouvir o o fechado e o aberto.",
  },
  p: {
    say: "Lábios fechados que se abrem com um soprinho, sem voz: pa, pe, pi, po, pu. Segure um papelzinho na frente da boca: com p ele balança, com b quase não.",
    write: "Desça um traço abaixo da linha, suba e feche uma barriguinha à direita, na altura do meio.",
    play: "Estourem plástico-bolha ou bolhas de sabão falando p a cada estalo. Depois montem uma salada de frutas com p: pera, pêssego, pitanga, pitaia.",
  },
  q: {
    say: "O q quase sempre vem com u. Em que e qui, o u não soa e o som é [k] (queijo, quilo). Em qua e quo, o u soa: quatro, quadro.",
    write: "Faça uma bolinha girando para a esquerda e desça um traço reto abaixo da linha, sem gancho. É como um p ao contrário.",
    play: "Escreva Q e U em dois cartões que andam sempre de mãos dadas. Com eles montem que, qui e qua, e leiam juntos queijo, quiabo, quatro.",
  },
  r: {
    say: "O r tem dois sons. No começo da palavra e com rr, é forte, no fundo da garganta (rato, carro). Entre vogais, é fraco, um toque rápido da língua (pera). Muitas crianças só acertam o r fraco por volta dos 5 ou 6 anos.",
    write: "Desça um tracinho curto, suba e faça uma ondinha para a direita que fica lá em cima.",
    play: "Passem carrinhos por uma estrada desenhada imitando o motor. Depois brinquem com pares como caro e carro, era e erra, para ouvir a diferença.",
  },
  s: {
    say: "Dentes quase fechados e o ar sai assobiando: [sss], como uma cobra. Entre duas vogais, o s soa [z] (rosa, casa); com ss, volta a ser [s] (pássaro).",
    write: "Comece em cima à direita, gire para a esquerda e depois para a direita, como uma cobra.",
    play: "Desenhem uma cobra em forma de S grande e passem um carrinho por cima assobiando. Depois comparem rosa e pássaro: um s que zumbe e dois s que assobiam.",
  },
  t: {
    say: "A ponta da língua toca atrás dos dentes de cima, sem voz: ta, te, ti, to, tu. Em boa parte do Brasil, ti soa \"tchi\" (tia, tomate); é a pronúncia normal.",
    write: "Desça um traço do alto até a linha com um ganchinho para a direita no fim, e corte com um tracinho no meio.",
    play: "Façam tique-taque com os braços, como um relógio, e falem uma palavra com t a cada taque: tatu, tomate, tartaruga, tambor. Montem uma torre de blocos e ponham um t no topo.",
  },
  u: {
    say: "Lábios bem redondos e para a frente, como para assobiar: [u]. O som pode durar, uuu, como o vento ou uma coruja.",
    write: "Desça um tracinho curto, faça a curva embaixo para a direita, suba e desça uma perninha reta até a linha.",
    play: "Façam uuu como o vento e brinquem de \"tem ou não tem?\": uva, lua, mesa, urso, sol. A criança levanta a mão a cada u.",
  },
  v: {
    say: "Os dentes de cima no lábio de baixo, como no f, mas com voz: [vvv]. O lábio faz cócegas! Se a criança falar f, ponha a mão dela na sua garganta para sentir vibrar.",
    write: "Desça na diagonal da esquerda para a direita até a linha e suba de novo na diagonal: uma ponta para baixo.",
    play: "Façam vrum-vrum com um carrinho, caprichando no v. Depois procurem palavras com v: vaca, vela, vento, vovó.",
  },
  w: {
    say: "O w aparece em nomes e palavras de outras línguas. Soa como u em kiwi e waffle, e como v em alguns nomes (Wagner). Não precisa ser ensinado cedo.",
    write: "Faça dois v colados: embaixo, em cima, embaixo, em cima.",
    play: "Cortem um kiwi ao meio no lanche e procurem a palavra na embalagem. Contem as pontas do w: são duas embaixo, como dois v juntinhos.",
  },
  x: {
    say: "O x é a letra com mais sons do português: [ʃ] em xícara e abacaxi, [ks] em táxi, [z] em exemplo e [s] em próximo. Comece pelo som de xícara, o mais comum.",
    write: "Faça um traço na diagonal de cima à esquerda até embaixo à direita, e outro ao contrário, cruzando no meio.",
    play: "Façam xiii com o dedo na boca, como para pedir silêncio: é o som de xícara. Depois procurem esse som em abacaxi, peixe e caixa.",
  },
  y: {
    say: "O y aparece em nomes e palavras de outras línguas e soa como i: yoga, Yasmin. Voltou oficialmente ao alfabeto com o Acordo Ortográfico, junto com k e w.",
    write: "Faça um tracinho na diagonal para baixo à direita e depois um traço mais comprido do outro lado, que desce abaixo da linha.",
    play: "Procurem nomes com y entre amigos, parentes e personagens (Yuri, Yasmin). Façam juntos uma posição de yoga, falando o som de i bem comprido.",
  },
  z: {
    say: "Como o s, mas com voz: [zzz]. Zumbe como uma abelha; com um dedo na garganta, a criança sente a vibração. No fim da palavra, soa como s (luz, feliz).",
    write: "Faça um traço em cima, da esquerda para a direita, desça na diagonal para a esquerda e faça outro traço embaixo, da esquerda para a direita.",
    play: "Andem em zigue-zague pela casa zumbindo como abelhas. Depois contem de zero a dez e batam palmas no zero.",
  },
};
