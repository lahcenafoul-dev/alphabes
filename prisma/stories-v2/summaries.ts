import type { Lang } from "./types";

// "For parents" additions under each story (content-quality branch,
// 2026-12-09): what happens in the story, for a grown-up deciding whether to
// read it (spoilers allowed), and one thing to do together after reading.
// Written per language with each language's character names (Hazel is
// Noisette, Tina and Bia; Milo is Moustache, Mía and Mimi; Ollie is Hugo,
// Tito and Juju…). French says vous, Spanish tú, Portuguese você, as in
// parents.ts. Shown by components/stories/StorySections.tsx.

export type StorySummary = { summary: string; activity: string };

export const STORY_SUMMARIES: Record<string, Record<Lang, StorySummary>> = {
  apple: {
    EN: {
      summary: "Hazel spots a shiny red apple high in a tree. She hops, stretches and shakes the trunk, and each time the line \"no apple!\" comes back. In the end the wind does the job, and Hazel shares her apple with her friend Boo.",
      activity: "Act it out: hop, stretch and shake with your child each time Hazel tries, and let them say \"no apple!\". Afterwards, share a real apple and cut it across the middle to find the star of seeds inside.",
    },
    FR: {
      summary: "Noisette voit une belle pomme rouge tout en haut d'un arbre. Elle saute, s'étire, secoue le tronc, et chaque fois revient la même phrase : « … pas de pomme ! ». C'est finalement le vent qui la fait tomber, et Noisette la partage avec son ami Titou.",
      activity: "Jouez l'histoire : sautez, étirez-vous et secouez avec votre enfant à chaque essai de Noisette, et laissez-le dire « pas de pomme ! ». Ensuite, partagez une vraie pomme, coupée en travers pour découvrir l'étoile de pépins.",
    },
    ES: {
      summary: "Tina ve una manzana roja en lo alto del árbol. Salta, se estira, sacude el tronco, y cada vez vuelve la misma frase: «… ¡no hay manzana!». Al final es el viento el que la hace caer, y Tina la comparte con su amigo Bruno.",
      activity: "Actúen el cuento: salten, estírense y sacudan con tu hijo en cada intento de Tina, y deja que él diga «¡no hay manzana!». Después compartan una manzana de verdad, cortada por la mitad a lo ancho para descubrir la estrella de semillas.",
    },
    PT: {
      summary: "A Bia vê uma maçã vermelha lá no alto da árvore. Ela pula, se estica, sacode o tronco, e toda vez volta a mesma frase: “… e nada de maçã!”. No fim, é o vento que derruba a maçã, e a Bia divide com o amigo Beto.",
      activity: "Encenem a história: pulem, se estiquem e sacudam junto com a criança a cada tentativa da Bia, e deixe que ela diga “e nada de maçã!”. Depois dividam uma maçã de verdade, cortada ao meio na horizontal para achar a estrela de sementes.",
    },
  },
  dog: {
    EN: {
      summary: "Rex has lost his red ball in the park. He finds round things that are not his ball, an orange, a ball of yarn and a balloon, before he spots it under the big tree. A short search story for naming colors and shapes.",
      activity: "Hide a ball or a small toy in one room and give clues with colors and places: \"It's under something green.\" Then let your child hide it and give the clues to you.",
    },
    FR: {
      summary: "Filou a perdu sa balle rouge au parc. Il trouve des choses rondes qui ne sont pas sa balle, une orange, une pelote de laine, un ballon, avant de l'apercevoir sous le grand arbre. Une courte histoire de recherche pour nommer les couleurs et les formes.",
      activity: "Cachez une balle ou un petit jouet dans une pièce et donnez des indices avec les couleurs et les lieux : « Elle est sous quelque chose de vert. » Puis c'est à votre enfant de cacher et de vous guider.",
    },
    ES: {
      summary: "Canelo no encuentra su pelota roja en el parque. Encuentra cosas redondas que no son su pelota, una naranja, un ovillo de lana, un globo, hasta que la ve debajo del árbol grande. Un cuento corto de búsqueda para nombrar colores y formas.",
      activity: "Esconde una pelota o un juguete pequeño en un cuarto y da pistas con colores y lugares: «Está debajo de algo verde». Después le toca a tu hijo esconderla y darte las pistas a ti.",
    },
    PT: {
      summary: "O Totó perdeu a bola vermelha no parque. Ele acha coisas redondas que não são a bola, uma laranja, um novelo de lã, um balão, até encontrá-la embaixo da árvore grande. Uma história curta de busca para nomear cores e formas.",
      activity: "Esconda uma bola ou um brinquedo pequeno num cômodo e dê pistas com cores e lugares: “Está embaixo de uma coisa verde.” Depois é a vez da criança esconder e dar as pistas para você.",
    },
  },
  fish: {
    EN: {
      summary: "Finn the little fish wants someone to play with. Snail is asleep and Starfish is busy, but Finn keeps asking kindly, until a little crab peeks out of a shell and says yes.",
      activity: "Practice Finn's question with two toys: one asks \"Play with me?\" and the other answers, sometimes \"Not now\", sometimes \"Yes!\". It is a gentle way to rehearse asking, and hearing no without giving up.",
    },
    FR: {
      summary: "Pilou le petit poisson cherche un ami pour jouer. L'escargot dort, l'étoile de mer est occupée, mais Pilou continue de demander gentiment, jusqu'à ce qu'un petit crabe sorte d'un coquillage et dise oui.",
      activity: "Rejouez la question de Pilou avec deux jouets : l'un demande « Tu joues avec moi ? », l'autre répond tantôt « Pas maintenant », tantôt « Oui ! ». Une façon douce de s'entraîner à demander, et à entendre non sans se décourager.",
    },
    ES: {
      summary: "Burbujas, el pececito, quiere un amigo para jugar. El caracol duerme y la estrella de mar está ocupada, pero Burbujas sigue preguntando con cariño, hasta que un cangrejito se asoma de una concha y dice que sí.",
      activity: "Practiquen la pregunta de Burbujas con dos juguetes: uno pregunta «¿Juegas conmigo?» y el otro contesta a veces «Ahora no» y a veces «¡Sí!». Es una forma suave de ensayar cómo pedir, y cómo escuchar un no sin rendirse.",
    },
    PT: {
      summary: "O Bolinha, o peixinho, quer um amigo para brincar. O caracol está dormindo e a estrela-do-mar está ocupada, mas o Bolinha continua perguntando com carinho, até que um caranguejinho sai de uma concha e diz sim.",
      activity: "Pratiquem a pergunta do Bolinha com dois brinquedos: um pergunta “Brinca comigo?” e o outro responde às vezes “Agora não”, às vezes “Sim!”. É um jeito tranquilo de treinar como pedir, e como ouvir um não sem desistir.",
    },
  },
  puddles: {
    EN: {
      summary: "On a rainy day, Daisy the duckling looks for the biggest puddle. One, two, three and four puddles are all too small, until puddle number five makes a big SPLASH, and a muddy duckling ends the day in a warm bubble bath.",
      activity: "Count the puddles on each page with your finger. Then draw five puddles of different sizes, cut them out and put them in order from the smallest to the biggest.",
    },
    FR: {
      summary: "Un jour de pluie, Coline la petite cane cherche la plus grosse flaque. Une, deux, trois, quatre flaques : trop petites ! La cinquième fait un grand PLOUF, et la petite cane toute crottée finit la journée dans un bon bain moussant.",
      activity: "Comptez les flaques de chaque page avec le doigt. Puis dessinez cinq flaques de tailles différentes, découpez-les et rangez-les de la plus petite à la plus grande.",
    },
    ES: {
      summary: "Un día de lluvia, Lupita, la patita, busca el charco más grande. Uno, dos, tres, cuatro charcos: ¡muy chiquitos! El quinto hace un gran ¡CHAPUZÓN!, y la patita llena de lodo termina el día en un baño calentito con burbujas.",
      activity: "Cuenten los charcos de cada página con el dedo. Después dibujen cinco charcos de distintos tamaños, recórtenlos y ordénenlos del más chico al más grande.",
    },
    PT: {
      summary: "Num dia de chuva, a Lili, a patinha, procura a maior poça. Uma, duas, três, quatro poças: pequenas demais! A quinta faz um grande TCHIBUM, e a patinha toda enlameada termina o dia num banho quentinho de espuma.",
      activity: "Contem as poças de cada página com o dedo. Depois desenhem cinco poças de tamanhos diferentes, recortem e coloquem em ordem, da menor para a maior.",
    },
  },
  paint: {
    EN: {
      summary: "Milo paints a picture for Mama: a red apple, a blue sky and a yellow sun. When he steps in green paint by accident, his paw prints become the grass, and Mama loves the picture.",
      activity: "Paint or print with fingers, a cork or half a potato, and name each color as you use it. If something goes \"wrong\", look together for a way to turn it into part of the picture, as Milo did.",
    },
    FR: {
      summary: "Moustache peint un tableau pour Maman : une pomme rouge, un ciel bleu, un soleil jaune. Quand il marche par accident dans la peinture verte, ses empreintes deviennent l'herbe, et Maman adore le tableau.",
      activity: "Peignez avec les doigts, un bouchon ou une demi-pomme de terre, en nommant chaque couleur. Si quelque chose « rate », cherchez ensemble comment en faire une partie du dessin, comme Moustache.",
    },
    ES: {
      summary: "Mía pinta un dibujo para mamá: una manzana roja, un cielo azul, un sol amarillo. Cuando pisa sin querer la pintura verde, sus huellitas se convierten en el pasto, y a mamá le encanta el dibujo.",
      activity: "Pinten con los dedos, con un corcho o con media papa, y digan el nombre de cada color. Si algo «sale mal», busquen juntos cómo convertirlo en parte del dibujo, como hizo Mía.",
    },
    PT: {
      summary: "A Mimi pinta um desenho para a mamãe: uma maçã vermelha, um céu azul, um sol amarelo. Quando ela pisa sem querer na tinta verde, as patinhas viram a grama, e a mamãe adora o desenho.",
      activity: "Pintem com os dedos, uma rolha ou meia batata, falando o nome de cada cor. Se alguma coisa “der errado”, procurem juntos um jeito de transformar isso em parte do desenho, como a Mimi fez.",
    },
  },
  taste: {
    EN: {
      summary: "Bibi only likes carrots. Little by little, with just one small bite each time, she tries broccoli, corn and a plum, and finds out she likes them too.",
      activity: "Put one new food on the plate next to a favorite one and offer \"just one little bite\", without pressure. Name its color and its crunch together, as the story does.",
    },
    FR: {
      summary: "Nina n'aime que les carottes. Petit à petit, une petite bouchée à la fois, elle goûte le brocoli, le maïs et une prune, et découvre qu'elle les aime aussi.",
      activity: "Posez un aliment nouveau dans l'assiette, à côté d'un aliment que votre enfant aime, et proposez « juste une petite bouchée », sans insister. Nommez ensemble sa couleur et son bruit, comme dans l'histoire.",
    },
    ES: {
      summary: "A Coco solo le gusta la zanahoria. Poco a poco, con un bocadito cada vez, prueba el brócoli, el maíz y una ciruela, y descubre que también le gustan.",
      activity: "Pon un alimento nuevo en el plato, junto a uno que a tu hijo le guste, y ofrécele «solo un bocadito», sin presionar. Digan juntos su color y cómo suena al morderlo, como en el cuento.",
    },
    PT: {
      summary: "A Lulu só gosta de cenoura. Aos pouquinhos, uma mordidinha de cada vez, ela prova brócolis, milho e uma ameixa, e descobre que gosta deles também.",
      activity: "Coloque um alimento novo no prato, ao lado de um que a criança já gosta, e ofereça “só uma mordidinha”, sem pressão. Falem juntos a cor e o barulho que ele faz, como na história.",
    },
  },
  home: {
    EN: {
      summary: "Pepper the mouse needs a home. A nest, a hive, a pond and a burrow all belong to someone else, until she finds an old boot by the garden gate that is just right for her.",
      activity: "Ask who lives where: a bird, a bee, a frog, a rabbit… and your child. Then make a little home for a toy from a shoe box, with a door and a bed.",
    },
    FR: {
      summary: "Praline la souris cherche une maison. Le nid, la ruche, la mare et le terrier sont déjà habités, jusqu'à ce qu'elle trouve une vieille botte près de la barrière du jardin, juste à sa taille.",
      activity: "Demandez qui habite où : l'oiseau, l'abeille, la grenouille, le lapin… et votre enfant. Puis fabriquez une petite maison pour un jouet dans une boîte à chaussures, avec une porte et un lit.",
    },
    ES: {
      summary: "Pepa, la ratoncita, busca una casita. El nido, la colmena, el estanque y la madriguera ya tienen dueño, hasta que encuentra una bota vieja junto a la puerta del jardín, justo de su tamaño.",
      activity: "Pregunten quién vive dónde: el pájaro, la abeja, la rana, el conejo… y tu hijo. Después hagan una casita para un juguete con una caja de zapatos, con puerta y camita.",
    },
    PT: {
      summary: "A Pipoca, a ratinha, procura uma casinha. O ninho, a colmeia, a lagoa e a toca já têm dono, até que ela acha uma bota velha perto do portão do jardim, do tamanho certinho.",
      activity: "Perguntem quem mora onde: o passarinho, a abelha, o sapo, o coelho… e a criança. Depois façam uma casinha para um brinquedo com uma caixa de sapatos, com porta e caminha.",
    },
  },
  hill: {
    EN: {
      summary: "Tess the tortoise wants to climb a hill. She slides and rolls back down, until she goes slow and steady, one step at a time, and reaches the top, where she can see far away.",
      activity: "Build a small hill with cushions and climb it slowly, counting each step. Talk about something your child finds hard, and what \"one step at a time\" could look like for it.",
    },
    FR: {
      summary: "Lola la tortue veut monter en haut de la colline. Elle glisse, elle roule jusqu'en bas, puis elle avance doucement, un pas après l'autre, et arrive au sommet, d'où elle voit très loin.",
      activity: "Faites une petite colline avec des coussins et grimpez-la doucement en comptant les pas. Parlez d'une chose qui est difficile pour votre enfant, et de ce que serait « un pas après l'autre » pour elle.",
    },
    ES: {
      summary: "Tula, la tortuga, quiere subir a la colina. Se resbala y rueda hasta abajo, hasta que va despacito, paso a paso, y llega a la cima, desde donde ve muy lejos.",
      activity: "Armen una colinita con cojines y súbanla despacio, contando los pasos. Hablen de algo que a tu hijo le cuesta, y de cómo sería hacerlo «paso a paso».",
    },
    PT: {
      summary: "A Tati, a tartaruga, quer subir o morro. Ela escorrega e rola até embaixo, até que vai devagarinho, um passo de cada vez, e chega lá em cima, de onde vê bem longe.",
      activity: "Façam um morrinho com almofadas e subam devagar, contando os passos. Conversem sobre algo que é difícil para a criança e sobre como seria fazer isso “um passo de cada vez”.",
    },
  },
  duck: {
    EN: {
      summary: "Daisy is too shy to swim with the other ducklings and keeps saying \"maybe tomorrow\". A little frog who is shy too offers to jump in with her, and on three she does it: \"Not tomorrow… today!\"",
      activity: "Think together of something small your child would like to try, and agree on a first step you will take side by side, counting to three like Daisy and her friend.",
    },
    FR: {
      summary: "Coline est trop timide pour nager avec les autres canetons et répète « peut-être demain ». Une petite grenouille, timide elle aussi, lui propose de sauter ensemble, et à trois, elle se lance : « Pas demain… aujourd'hui ! »",
      activity: "Cherchez ensemble une petite chose que votre enfant aimerait essayer, et choisissez un premier pas à faire côte à côte, en comptant jusqu'à trois comme Coline et son amie.",
    },
    ES: {
      summary: "Lupita es demasiado tímida para nadar con los otros patitos y repite «tal vez mañana». Un sapito, tímido también, le propone saltar juntos, y a la de tres se anima: «¡Mañana no… hoy!».",
      activity: "Piensen juntos en algo pequeño que tu hijo quiera probar y elijan un primer paso para darlo lado a lado, contando hasta tres como Lupita y su amigo.",
    },
    PT: {
      summary: "A Lili é tímida demais para nadar com os outros patinhos e repete “quem sabe amanhã”. Um sapinho, tímido também, propõe pularem juntos, e no três ela vai: “Amanhã não… hoje!”",
      activity: "Pensem juntos em algo pequeno que a criança gostaria de tentar e combinem um primeiro passo para dar lado a lado, contando até três como a Lili e o amigo.",
    },
  },
  lion: {
    EN: {
      summary: "Leo the lion cub wants a nap, but the birds sing too loudly. He covers his ears and hides under a bush; then, instead of roaring, he takes a deep breath and asks politely. The birds sing softly, and Leo sleeps.",
      activity: "Play \"loud and soft\": sing a song very loudly, then in a whisper. Then practice Leo's polite question with your child: \"Could you…, please?\"",
    },
    FR: {
      summary: "Léon le lionceau veut faire la sieste, mais les oiseaux chantent trop fort. Il se bouche les oreilles, se cache sous un buisson, puis, au lieu de rugir, il respire un grand coup et demande poliment. Les oiseaux chantent tout doucement, et Léon s'endort.",
      activity: "Jouez à « fort et doux » : chantez une chanson très fort, puis en chuchotant. Entraînez-vous ensuite à la question polie de Léon : « Est-ce que tu pourrais…, s'il te plaît ? »",
    },
    ES: {
      summary: "Leo, el leoncito, quiere dormir la siesta, pero los pajaritos cantan muy fuerte. Se tapa las orejas, se esconde bajo un arbusto y, en vez de rugir, respira hondo y pide por favor. Los pajaritos cantan bajito, y Leo se duerme.",
      activity: "Jueguen a «fuerte y suave»: canten una canción muy fuerte y luego en susurros. Después practiquen la pregunta amable de Leo: «¿Podrías…, por favor?».",
    },
    PT: {
      summary: "O Leo, o leãozinho, quer tirar uma soneca, mas os passarinhos cantam alto demais. Ele tapa as orelhas, se esconde atrás de um arbusto e, em vez de rugir, respira fundo e pede com educação. Os passarinhos cantam baixinho, e o Leo dorme.",
      activity: "Brinquem de “alto e baixinho”: cantem uma música bem alto e depois sussurrando. Depois treinem o pedido educado do Leo: “Você pode…, por favor?”",
    },
  },
  bear: {
    EN: {
      summary: "Boo the bear cub is scared of the dark forest. When his friend Milo calls for help, Boo takes his lantern, tells himself to be brave, finds Milo stuck in a tree and helps him down.",
      activity: "Take a flashlight on a short walk through a dark room and name the shapes you see. Ask your child what helps them feel brave: a light, a hand to hold, a friend nearby.",
    },
    FR: {
      summary: "Titou l'ourson a peur de la forêt la nuit. Quand son ami Moustache appelle à l'aide, Titou prend sa petite lanterne, se répète « Courage, Titou », trouve Moustache coincé dans un arbre et l'aide à descendre.",
      activity: "Faites une petite promenade avec une lampe de poche dans une pièce sombre, en nommant les formes que vous voyez. Demandez à votre enfant ce qui l'aide à être courageux : une lumière, une main à tenir, un ami tout près.",
    },
    ES: {
      summary: "Bruno, el osito, le tiene miedo al bosque oscuro. Cuando su amiga Mía pide ayuda, Bruno toma su farolito, se dice «valor, Bruno», la encuentra atrapada en un árbol y la ayuda a bajar.",
      activity: "Den un paseíto con una linterna por un cuarto oscuro y nombren las formas que ven. Pregúntale a tu hijo qué lo ayuda a sentirse valiente: una luz, una mano, un amigo cerca.",
    },
    PT: {
      summary: "O Beto, o ursinho, tem medo da floresta escura. Quando a amiga Mimi pede ajuda, o Beto pega a lanterna, diz para si mesmo que precisa ser corajoso, encontra a Mimi presa numa árvore e ajuda a descer.",
      activity: "Façam um passeio com uma lanterna por um cômodo escuro e falem o nome das formas que aparecem. Pergunte à criança o que ajuda a ter coragem: uma luz, uma mão para segurar, um amigo por perto.",
    },
  },
  bedtime: {
    EN: {
      summary: "At bedtime, Pepper keeps asking Papa for just one more thing: a drink of water, a story, a kiss, a song. Each one makes her a little sleepier, until she falls fast asleep.",
      activity: "Read it at bedtime and let your child say \"just one more\" with Pepper. Then decide together on your own bedtime steps and count them on your fingers.",
    },
    FR: {
      summary: "À l'heure du coucher, Praline demande encore et encore une dernière chose à Papa : un verre d'eau, une histoire, un bisou, une chanson. Chaque fois, elle a un peu plus sommeil, jusqu'à s'endormir pour de bon.",
      activity: "Lisez-la au moment du coucher et laissez votre enfant dire « encore un » avec Praline. Puis décidez ensemble des étapes de votre propre coucher, et comptez-les sur vos doigts.",
    },
    ES: {
      summary: "A la hora de dormir, Pepa le pide a papi una cosa más, y otra, y otra: agua, un cuento, un beso, una canción. Con cada una tiene un poco más de sueño, hasta que se queda bien dormida.",
      activity: "Léanlo a la hora de dormir y deja que tu hijo diga «¡una más!» con Pepa. Después decidan juntos los pasos de su propia rutina de la noche y cuéntenlos con los dedos.",
    },
    PT: {
      summary: "Na hora de dormir, a Pipoca pede ao papai só mais uma coisa, e mais outra: água, uma história, um beijo, uma música. A cada pedido ela fica com mais sono, até que adormece de vez.",
      activity: "Leiam na hora de dormir e deixe a criança dizer “só mais um” junto com a Pipoca. Depois combinem os passos da rotina de vocês antes de dormir e contem nos dedos.",
    },
  },
  angry: {
    EN: {
      summary: "Rex's tall block tower crashes and he feels a big, hot GRRR inside. Stomping doesn't help, but slow breaths with Mama do, and together they build a new, stronger tower.",
      activity: "Try Mama's trick together: smell the flower (breathe in through the nose), blow out the candle (breathe out through the mouth). Then build a tower with the big blocks at the bottom.",
    },
    FR: {
      summary: "La grande tour de cubes de Filou s'écroule et il sent monter un gros GRRR tout chaud. Taper des pieds ne sert à rien, mais respirer lentement avec Maman, si : ensemble, ils construisent une tour plus solide.",
      activity: "Essayez l'astuce de Maman : sentir la fleur (inspirer par le nez), souffler la bougie (expirer par la bouche). Puis construisez une tour avec les gros cubes en bas.",
    },
    ES: {
      summary: "La torre altísima de Canelo se derrumba y siente un GRRR grande y caliente por dentro. Pisotear no sirve, pero respirar despacio con mamá sí, y juntos construyen una torre nueva y más fuerte.",
      activity: "Prueben el truco de mamá: oler la flor (tomar aire por la nariz) y soplar la vela (soltarlo por la boca). Después armen una torre con los bloques grandes abajo.",
    },
    PT: {
      summary: "A torre altíssima do Totó desaba e ele sente um GRRR grande e quente por dentro. Bater os pés não resolve, mas respirar devagar com a mamãe ajuda, e juntos eles montam uma torre nova e mais forte.",
      activity: "Experimentem o truque da mamãe: cheirar a flor (puxar o ar pelo nariz) e soprar a vela (soltar pela boca). Depois montem uma torre com os blocos grandes embaixo.",
    },
  },
  helping: {
    EN: {
      summary: "Hazel wants to help Grandma get ready for lunch, but the eggs crack and the sweeping makes dust everywhere. Grandma helps her find the right jobs, washing carrots and setting the table, and Hazel is proud.",
      activity: "Give your child a real job before a meal, like putting one spoon and one cup at each place. Counting places at the table is early math, too.",
    },
    FR: {
      summary: "Noisette veut aider Mamie à préparer le repas, mais les œufs se cassent et le balai soulève de la poussière partout. Mamie l'aide à trouver les bonnes tâches, laver les carottes et mettre la table, et Noisette est fière.",
      activity: "Confiez à votre enfant une vraie tâche avant un repas, comme poser une cuillère et un verre à chaque place. Compter les couverts, c'est déjà des maths.",
    },
    ES: {
      summary: "Tina quiere ayudar a la abuela a preparar la comida, pero los huevos se rompen y la escoba levanta polvo por todas partes. La abuela la ayuda a encontrar las tareas justas, lavar zanahorias y poner la mesa, y Tina se siente orgullosa.",
      activity: "Dale a tu hijo una tarea de verdad antes de comer, como poner una cuchara y un vaso en cada lugar. Contar los lugares de la mesa también es matemática.",
    },
    PT: {
      summary: "A Bia quer ajudar a vovó a preparar o almoço, mas os ovos quebram e a vassoura levanta poeira para todo lado. A vovó ajuda a Bia a encontrar as tarefas certas, lavar as cenouras e pôr a mesa, e ela fica orgulhosa.",
      activity: "Dê à criança uma tarefa de verdade antes de uma refeição, como colocar uma colher e um copo em cada lugar. Contar os lugares da mesa também é matemática.",
    },
  },
  snow: {
    EN: {
      summary: "Milo has never seen snow. Through spring petals, summer dandelion fluff and autumn leaves he asks \"Is it snow?\", until one winter morning everything is soft and white.",
      activity: "Talk about the seasons where you live and what falls from the sky or the trees in each one. Make \"snow\" from torn white paper or cotton balls and build a snow cat like Milo's.",
    },
    FR: {
      summary: "Moustache n'a jamais vu la neige. Pétales du printemps, aigrettes de pissenlit en été, feuilles d'automne : chaque fois il demande « C'est la neige ? », jusqu'à un matin d'hiver où tout est blanc et doux.",
      activity: "Parlez des saisons là où vous vivez et de ce qui tombe du ciel ou des arbres à chaque saison. Faites de la « neige » avec du papier blanc déchiré ou du coton, et construisez un chat de neige comme Moustache.",
    },
    ES: {
      summary: "Mía nunca vio la nieve. Pétalos en primavera, pelusas de diente de león en verano, hojas en otoño: cada vez pregunta «¿Es nieve?», hasta que una mañana de invierno todo está blanco y suave.",
      activity: "Hablen de las estaciones donde viven y de lo que cae del cielo o de los árboles en cada una. Hagan «nieve» con papel blanco rasgado o algodón y armen una gatita de nieve como la de Mía.",
    },
    PT: {
      summary: "A Mimi nunca viu neve. Pétalas na primavera, plumas de dente-de-leão no verão, folhas no outono: toda vez ela pergunta “É neve?”, até que numa manhã de inverno tudo fica branco e macio.",
      activity: "Conversem sobre as estações onde vocês moram e sobre o que cai do céu ou das árvores em cada uma. Façam “neve” com papel branco rasgado ou algodão e montem uma gatinha de neve como a da Mimi.",
    },
  },
  sharing: {
    EN: {
      summary: "Bibi and Leo both want the one red swing, and pulling it gets them nowhere. Leo's idea, \"Your turn first, I'll push you!\", turns the fight into a game for two.",
      activity: "Take turns with a toy using a sand timer or by counting to twenty, and push each other on a swing at the park. Ask: what else is more fun with two?",
    },
    FR: {
      summary: "Nina et Léon veulent tous les deux l'unique balançoire rouge, et à force de tirer, personne ne s'amuse. L'idée de Léon, « À toi d'abord, je te pousse ! », transforme la dispute en jeu à deux.",
      activity: "Jouez chacun votre tour avec un jouet, à l'aide d'un sablier ou en comptant jusqu'à vingt, et poussez-vous à tour de rôle sur la balançoire du parc. Demandez : qu'est-ce qui est plus drôle à deux ?",
    },
    ES: {
      summary: "Coco y Leo quieren el único columpio rojo, y de tanto jalar nadie se divierte. La idea de Leo, «Primero tú, ¡yo te empujo!», convierte la pelea en un juego de dos.",
      activity: "Túrnense con un juguete usando un reloj de arena o contando hasta veinte, y empújense en el columpio del parque. Pregunta: ¿qué otras cosas son más divertidas entre dos?",
    },
    PT: {
      summary: "A Lulu e o Leo querem o único balanço vermelho, e de tanto puxar ninguém se diverte. A ideia do Leo, “Você primeiro, eu empurro!”, transforma a briga numa brincadeira a dois.",
      activity: "Revezem um brinquedo com uma ampulheta ou contando até vinte, e empurrem um ao outro no balanço do parque. Pergunte: o que mais fica mais divertido a dois?",
    },
  },
  cat: {
    EN: {
      summary: "Milo the kitten is asked not to open a big box. He takes \"just one tiny peek\", and soon the yarn inside is everywhere, with Milo tangled in the middle. The yarn was for his new hat, and he learns that some surprises are worth waiting for.",
      activity: "Wrap a small box with something inside and agree on when it will be opened. Talk about what makes waiting hard and what helps: singing, counting, doing something else.",
    },
    FR: {
      summary: "On demande à Moustache le chaton de ne pas ouvrir un grand carton. Il jette « juste un tout petit coup d'œil », et bientôt la laine est partout, avec Moustache emmêlé au milieu. La laine était pour son nouveau bonnet : certaines surprises valent la peine d'attendre.",
      activity: "Emballez une petite boîte avec quelque chose dedans et convenez ensemble du moment où on l'ouvrira. Parlez de ce qui rend l'attente difficile et de ce qui aide : chanter, compter, faire autre chose.",
    },
    ES: {
      summary: "A Mía, la gatita, le piden que no abra una caja grande. Echa «solo una miradita», y al rato la lana está por todas partes, con Mía enredada en el medio. La lana era para su gorro nuevo: hay sorpresas que vale la pena esperar.",
      activity: "Envuelvan una cajita con algo adentro y acuerden cuándo se va a abrir. Hablen de lo difícil que es esperar y de lo que ayuda: cantar, contar, hacer otra cosa.",
    },
    PT: {
      summary: "A mamãe pede para a Mimi, a gatinha, não abrir uma caixa grande. Ela dá “só uma espiadinha”, e logo a lã está por toda parte, com a Mimi enrolada no meio. A lã era para o gorro novo dela: tem surpresa que vale a pena esperar.",
      activity: "Embrulhem uma caixinha com alguma coisa dentro e combinem quando ela vai ser aberta. Conversem sobre o que torna a espera difícil e o que ajuda: cantar, contar, fazer outra coisa.",
    },
  },
  owl: {
    EN: {
      summary: "Pepper the mouse is lost at night. Ollie the owl helps her by asking good questions about her home, until the clue of the tall yellow sunflowers leads them back to her old boot.",
      activity: "Play the question game: think of a place in your home and let your child find it by asking questions (\"Is it near the window?\"). It is also a good moment to practice saying your address.",
    },
    FR: {
      summary: "Praline la souris s'est perdue la nuit. Hugo le hibou l'aide en lui posant de bonnes questions sur sa maison, jusqu'à ce que l'indice des grands tournesols jaunes les ramène à sa vieille botte.",
      activity: "Jouez aux questions : pensez à un endroit de la maison et laissez votre enfant le trouver en posant des questions (« C'est près de la fenêtre ? »). C'est aussi le bon moment pour apprendre votre adresse.",
    },
    ES: {
      summary: "Pepa, la ratoncita, se perdió de noche. Tito, el búho, la ayuda haciéndole buenas preguntas sobre su casa, hasta que la pista de los girasoles amarillos los lleva a su bota vieja.",
      activity: "Jueguen a las preguntas: piensa en un lugar de la casa y deja que tu hijo lo encuentre preguntando («¿Está cerca de la ventana?»). También es un buen momento para practicar su dirección.",
    },
    PT: {
      summary: "A Pipoca, a ratinha, se perdeu à noite. A Juju, a coruja, ajuda fazendo boas perguntas sobre a casa dela, até que a pista dos girassóis amarelos leva as duas de volta à bota velha.",
      activity: "Brinquem de perguntas: pense num lugar da casa e deixe a criança descobrir perguntando (“É perto da janela?”). Também é uma boa hora para treinar o endereço de casa.",
    },
  },
  letters: {
    EN: {
      summary: "Ollie must bring a treasure for each of the letters A, B, E, L, T and U. Friends help him find an airplane, a ball, an elephant, a lion and a tomato, and Grandpa Owl's ukulele solves the hardest letter.",
      activity: "Make your own letter box: choose three letters, maybe from your child's name, and look around the house for a small object that starts with each one.",
    },
    FR: {
      summary: "Hugo doit apporter un trésor pour chacune des lettres A, B, E, L, T et U. Ses amis l'aident à trouver un avion, un ballon, un éléphant, un lion et une tomate, et le ukulélé de Papi Hibou sauve la lettre la plus difficile.",
      activity: "Faites votre propre boîte à lettres : choisissez trois lettres, par exemple celles du prénom de votre enfant, et cherchez dans la maison un petit objet qui commence par chacune.",
    },
    ES: {
      summary: "Tito tiene que llevar un tesoro para cada letra: A, B, E, L, T y U. Sus amigos lo ayudan a encontrar un avión, un balón, un elefante, un león y un tomate, y el ukelele del abuelo búho resuelve la letra más difícil.",
      activity: "Armen su propia caja de letras: elijan tres letras, por ejemplo del nombre de tu hijo, y busquen por la casa un objeto pequeño que empiece con cada una.",
    },
    PT: {
      summary: "A Juju precisa levar um tesouro para cada letra: A, B, E, L, T e U. Os amigos ajudam a achar um avião, uma bola, um elefante, um leão e um tomate, e o ukulele do vovô coruja resolve a letra mais difícil.",
      activity: "Façam a sua própria caixa de letras: escolham três letras, quem sabe do nome da criança, e procurem pela casa um objeto pequeno que comece com cada uma.",
    },
  },
  cherries: {
    EN: {
      summary: "Boo has to bring ten cherries to the picnic, but he keeps eating them as he counts. When his friends count while he picks, they finally reach ten, and Boo gets the very first cherry.",
      activity: "Count ten small things (grapes, buttons, blocks) into a bowl. Take one away and ask how many are left, just like Boo's \"Oops… two\".",
    },
    FR: {
      summary: "Titou doit apporter dix cerises au pique-nique, mais il en mange en comptant. Quand ses amies comptent pendant qu'il cueille, ils arrivent enfin à dix, et Titou a la toute première cerise.",
      activity: "Comptez dix petites choses (raisins, boutons, cubes) dans un bol. Retirez-en une et demandez combien il en reste, comme le « Oups… deux » de Titou.",
    },
    ES: {
      summary: "Bruno tiene que llevar diez cerezas al pícnic, pero se las va comiendo mientras cuenta. Cuando sus amigas cuentan mientras él recoge, por fin llegan a diez, y Bruno se come la primera.",
      activity: "Cuenten diez cositas (uvas, botones, bloques) dentro de un tazón. Saquen una y pregunta cuántas quedan, como el «Uy… dos» de Bruno.",
    },
    PT: {
      summary: "O Beto precisa levar dez cerejas para o piquenique, mas vai comendo enquanto conta. Quando as amigas contam enquanto ele colhe, eles finalmente chegam a dez, e o Beto ganha a primeira cereja.",
      activity: "Contem dez coisinhas (uvas, botões, blocos) dentro de uma tigela. Tirem uma e pergunte quantas sobraram, como no “Opa… duas” do Beto.",
    },
  },
  balloon: {
    EN: {
      summary: "Bibi's red balloon flies away and she feels sad. Rex's joke and Daisy's dance don't help, but Tess, who simply sits beside her and holds her paw, does. \"It's okay to be sad,\" says Tess.",
      activity: "Talk about a time your child felt sad and what helped. Point out that staying close and listening is a way to help a friend, even without words.",
    },
    FR: {
      summary: "Le ballon rouge de Nina s'envole et elle a beaucoup de chagrin. La blague de Filou et la danse de Coline n'y font rien, mais Lola, qui s'assoit simplement à côté d'elle et lui tient la patte, l'aide vraiment. « C'est normal d'être triste », dit Lola.",
      activity: "Parlez d'un moment où votre enfant a été triste et de ce qui l'a aidé. Montrez que rester près de quelqu'un et l'écouter, c'est déjà l'aider, même sans rien dire.",
    },
    ES: {
      summary: "El globo rojo de Coco sale volando y se pone muy triste. El chiste de Canelo y el baile de Lupita no sirven, pero Tula, que solo se sienta a su lado y le toma la patita, sí. «Está bien estar triste», dice Tula.",
      activity: "Hablen de una vez en que tu hijo estuvo triste y de lo que lo ayudó. Muéstrale que quedarse cerca y escuchar es una forma de ayudar a un amigo, aunque no se diga nada.",
    },
    PT: {
      summary: "O balão vermelho da Lulu sai voando e ela fica triste. A piada do Totó e a dança da Lili não adiantam, mas a Tati, que só senta do lado dela e segura a sua patinha, ajuda de verdade. “Tudo bem ficar triste”, diz a Tati.",
      activity: "Conversem sobre uma vez em que a criança ficou triste e sobre o que ajudou. Mostre que ficar perto e ouvir é um jeito de ajudar um amigo, mesmo sem dizer nada.",
    },
  },
  bat: {
    EN: {
      summary: "Juno the bat sleeps all day and plays all night, so she can never play with her new friends. Milo has an idea: meet at sunset, when everyone is awake. It becomes everyone's favorite time of day.",
      activity: "Watch a sunset together, or draw one, and talk about what changes between day and night. Ask how friends who are different from each other can find a time and a way to play.",
    },
    FR: {
      summary: "Zoé la chauve-souris dort le jour et joue la nuit : impossible de jouer avec ses nouveaux amis. Moustache a une idée : se retrouver au coucher du soleil, quand tout le monde est réveillé. C'est devenu le moment préféré de tous.",
      activity: "Regardez un coucher de soleil ensemble, ou dessinez-en un, et parlez de ce qui change entre le jour et la nuit. Demandez comment des amis très différents peuvent trouver un moment et une façon de jouer.",
    },
    ES: {
      summary: "Luna, la murcielaguita, duerme de día y juega de noche: no hay forma de jugar con sus nuevos amigos. Mía tiene una idea: encontrarse al atardecer, cuando todos están despiertos. Se vuelve el momento favorito de todos.",
      activity: "Miren juntos un atardecer, o dibujen uno, y hablen de lo que cambia entre el día y la noche. Pregunta cómo pueden jugar dos amigos que son muy distintos.",
    },
    PT: {
      summary: "A Nina, a morceguinha, dorme de dia e brinca de noite: não tem como brincar com os amigos novos. A Mimi tem uma ideia: se encontrar no pôr do sol, quando todo mundo está acordado. Vira a hora preferida de todos.",
      activity: "Vejam um pôr do sol juntos, ou desenhem um, e conversem sobre o que muda entre o dia e a noite. Pergunte como dois amigos bem diferentes podem achar um jeito de brincar.",
    },
  },
  bike: {
    EN: {
      summary: "Rex gets a new bike for his birthday and falls again and again, until he wants to give up. Tess's advice, \"slow and steady\", helps him pedal all the way around the park.",
      activity: "Remember with your child something they couldn't do before and can do now. Try a small new skill together, one step at a time, and cheer every try, not only the success.",
    },
    FR: {
      summary: "Filou reçoit un vélo pour son anniversaire et tombe encore et encore, au point de vouloir abandonner. Le conseil de Lola, « doucement, un pas après l'autre », l'aide à faire tout le tour du parc.",
      activity: "Rappelez à votre enfant une chose qu'il ne savait pas faire avant et qu'il sait faire maintenant. Essayez ensemble quelque chose de nouveau, petit à petit, et applaudissez chaque essai, pas seulement la réussite.",
    },
    ES: {
      summary: "Canelo recibe una bici de cumpleaños y se cae una y otra vez, hasta que quiere rendirse. El consejo de Tula, «despacito, paso a paso», lo ayuda a dar toda la vuelta al parque.",
      activity: "Recuerden algo que tu hijo antes no sabía hacer y ahora sí. Prueben juntos algo nuevo, poco a poco, y aplaudan cada intento, no solo cuando sale bien.",
    },
    PT: {
      summary: "O Totó ganha uma bicicleta de aniversário e cai de novo e de novo, até querer desistir. O conselho da Tati, “devagar e sempre”, ajuda o Totó a dar a volta inteira no parque.",
      activity: "Lembrem juntos de algo que a criança não sabia fazer antes e agora sabe. Tentem algo novo, aos pouquinhos, e comemorem cada tentativa, não só quando dá certo.",
    },
  },
  school: {
    EN: {
      summary: "Daisy is nervous about her first day at school. A pebble from Mama in her pocket helps, and so does Pepper, a little mouse who is new too. Painting side by side, they forget their butterflies.",
      activity: "Before a new start, give your child a small object to keep in a pocket, like Daisy's pebble. Role-play saying hello to a new child: \"Are you new too? Shall we play together?\"",
    },
    FR: {
      summary: "Coline appréhende son premier jour d'école. Le petit caillou que Maman glisse dans sa poche l'aide, et Praline aussi, une petite souris nouvelle comme elle. En peignant côte à côte, elles oublient leurs papillons dans le ventre.",
      activity: "Avant une rentrée, donnez à votre enfant un petit objet à garder dans sa poche, comme le caillou de Coline. Entraînez-vous à aborder un nouvel enfant : « Tu es nouveau toi aussi ? On joue ensemble ? »",
    },
    ES: {
      summary: "Lupita está nerviosa por su primer día de escuela. La piedrita que mamá le da para el bolsillo la ayuda, y también Pepa, una ratoncita que es nueva como ella. Pintando juntas, se olvidan de las mariposas en la panza.",
      activity: "Antes de un comienzo nuevo, dale a tu hijo un objeto pequeño para llevar en el bolsillo, como la piedrita de Lupita. Ensayen cómo saludar a un niño nuevo: «¿Tú también eres nuevo? ¿Jugamos juntos?».",
    },
    PT: {
      summary: "A Lili está nervosa com o primeiro dia de escola. A pedrinha que a mamãe coloca no bolso dela ajuda, e a Pipoca também, uma ratinha que é nova como ela. Pintando lado a lado, as duas esquecem o frio na barriga.",
      activity: "Antes de um começo novo, dê à criança um objeto pequeno para guardar no bolso, como a pedrinha da Lili. Treinem como cumprimentar uma criança nova: “Você também é novo? Vamos brincar juntos?”",
    },
  },
};
