// Texto de acompañamiento de las categorías de fichas en español (/es/fichas/<categoría>),
// content-quality paso 6 (2026-12-09): para qué sirve la ficha, a qué edad, cómo
// usarla en 10 minutos, los errores frecuentes y qué sigue. Escrito para familias
// de Latinoamérica (tuteo, español neutro, método silábico). Lo muestra
// components/GuideBlocks.tsx desde category-es.tsx.
import type { Block } from "@/lib/guide-blocks";
import { localizedPath } from "@/lib/i18n/routes";

const cat = (slug: string, text: string) => ({ href: localizedPath("es", "/worksheets/[category]", { category: slug }), text });
const page = (path: "/alphabet" | "/phonics" | "/stories" | "/parent-guide" | "/numbers" | "/games", text: string) => ({ href: localizedPath("es", path), text });

export const CATEGORY_GUIDES_ES: Record<string, Block[]> = {
  "trazo-de-letras": [
    {
      id: "what",
      heading: "Por qué repasar las letras",
      paragraphs: [
        ["Repasar una letra enseña su movimiento: dónde se empieza, hacia dónde se va y cuándo se levanta el lápiz. Un niño que aprende bien el trazo desde el principio escribe después más rápido y con letra más clara, sin malos hábitos que corregir en primero. Estas fichas traen la mayúscula y la minúscula script de cada letra para repasar y luego escribir solo."],
        ["En preescolar se empieza por las mayúsculas, sobre todo las del propio nombre. En kínder se suman las minúsculas, antes de la cursiva."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Primero traza la letra en grande con el dedo, en la ficha o en arena, diciendo el movimiento: «empiezo arriba, bajo, subo»."],
        ["Después repásala con un crayón grueso. Dos renglones bastan a los 4 años."],
        ["Deja que tu hijo escriba una letra solo al final del renglón y encierren juntos la que salió mejor."],
        ["Paren antes del cansancio: un último renglón hecho a la carrera no enseña nada."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Empezar las letras desde abajo es el hábito más común y el más difícil de corregir después: fíjate en el punto de partida más que en el resultado. Una mano apretada o el lápiz agarrado con todo el puño suelen indicar un lápiz demasiado delgado o un niño cansado."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Cuando el trazo esté firme, pasa a la ", cat("letra-cursiva", "letra cursiva"), " si tu escuela la usa. Cada ", page("/alphabet", "página de letra"), " muestra también el orden del trazo, y la ", page("/parent-guide", "guía para familias"), " propone un plan por edades."]],
    },
  ],
  "letra-cursiva": [
    {
      id: "what",
      heading: "La letra cursiva de la escuela",
      paragraphs: [
        ["Muchas escuelas de Latinoamérica enseñan la letra cursiva, o ligada, en kínder o en primero. Estas fichas usan renglones de doble raya, como el cuaderno: un modelo, letras grises para repasar y un renglón para escribir solo. Primero va la minúscula, que es la que más se usa, luego la mayúscula y al final una palabra."],
        ["Empieza cuando tu hijo ya traza bien la letra script y toma el lápiz con los dedos, por lo general entre los 5 y los 6 años. Si su escuela solo usa letra de molde, quédate con el ", cat("trazo-de-letras", "trazo de letras"), "."],
      ],
    },
    {
      id: "routine",
      heading: "Cómo hacerlo",
      list: [
        ["Mira en el modelo qué letras se quedan entre las dos rayas y cuáles suben (l, b, d) o bajan (g, j, p)."],
        ["Repasa despacio, sin levantar el lápiz donde el modelo no lo levanta."],
        ["Escribe un renglón solo y encierra la letra mejor hecha."],
        ["Termina con la palabra de la ficha, uniendo todas las letras."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Las letras que «flotan» entre las rayas, los bucles demasiado grandes y las uniones olvidadas son lo más común. Corrige una sola cosa por vez. Sigue el orden de la maestra: si empieza por las letras redondas (a, c, d, o), haz lo mismo en casa."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Cuando las letras salgan seguras, pasa a ", cat("escribir-palabras", "escribir palabras"), " y a las ", cat("palabras-frecuentes", "palabras frecuentes"), "."]],
    },
  ],
  "reconocer-letras": [
    {
      id: "what",
      heading: "Reconocer una letra en todas sus formas",
      paragraphs: [
        ["Tu hijo ve cada letra de varias maneras: la mayúscula (A), la minúscula de los libros (a) y la cursiva del cuaderno. Estas fichas mezclan las tres, junto con letras que se parecen, como b, d, p y q. Así tiene que mirar bien la forma en lugar de adivinar, y eso prepara directamente la lectura."],
        ["En preescolar se empieza con las mayúsculas, y al terminar kínder se espera que reconozca casi todas las letras en sus distintas formas, incluida la ñ."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Digan juntos el nombre y el sonido de la letra, y escúchenla en su ", page("/alphabet", "página del abecedario"), "."],
        ["Miren las tres formas arriba de la ficha y busquen en qué se parecen."],
        ["Deja que encierre todas las letras que encuentre, diciendo su nombre cada vez."],
        ["Cuéntenlas juntos y luego busquen la misma letra en una caja de cereal o en un cuento."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Confundir b y d, p y q, o m y n es normal hasta los 6 o 7 años. No enseñes las dos letras de un par al mismo tiempo: trabaja una, espera una semana y luego suma la otra. Muestra también las letras desordenadas: algunos niños solo las conocen en el orden de la canción."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Cuando reconozca la letra, trabaja sus sílabas con las fichas de ", cat("silabas", "sílabas"), " y su trazo con el ", cat("trazo-de-letras", "trazo de letras"), "."]],
    },
  ],
  "primera-silaba": [
    {
      id: "what",
      heading: "Escuchar la primera sílaba",
      paragraphs: [
        ["En español, los niños oyen con facilidad las sílabas de una palabra: ma-ri-po-sa. Por eso la escuela usa la sílaba como puente hacia la lectura. En cada ficha hay cuatro dibujos con su palabra incompleta: falta la primera sílaba. Tu hijo dice la palabra en voz alta, aplaude sus sílabas y escribe la primera en el recuadro."],
        ["Es un ejercicio para kínder y primero, de los 5 a los 7 años, cuando ya conoce las vocales y algunas consonantes."],
      ],
    },
    {
      id: "routine",
      heading: "Cómo usar la ficha",
      list: [
        ["Nombren todos los dibujos antes de empezar, para estar de acuerdo con las palabras."],
        ["Digan cada palabra aplaudiendo una vez por sílaba."],
        ["Pregunta «¿Con qué sílaba empieza?» antes de que la escriba."],
        ["Al final, busquen otra palabra que empiece igual: mesa, mano, mamá."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["A veces el niño escribe solo la consonante (m en lugar de ma) o solo la vocal. Repite la palabra despacio y separa la sílaba completa: «ma… ri… po… sa». Las palabras que empiezan con sílaba trabada (bra, pla) son más difíciles; déjalas para después."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Sigue con las fichas de ", cat("silabas", "sílabas"), ", que leen la familia completa (ma, me, mi, mo, mu), y escucha las sílabas en las ", page("/phonics", "páginas de sílabas"), "."]],
    },
  ],
  "colorear-letras": [
    {
      id: "what",
      heading: "Colorear también es aprender",
      paragraphs: [
        ["Colorear es un juego, pero también fortalece la mano y enseña a controlar el movimiento, algo que tu hijo necesitará para escribir. Cada ficha trae una letra grande y un dibujo cuyo nombre empieza con esa letra: la forma y el sonido de la letra se quedan mientras colorea."],
        ["Sirven desde los 3 años, mucho antes de pedirle que escriba. A los más grandes también les gustan como actividad tranquila después de una ficha más difícil."],
      ],
    },
    {
      id: "routine",
      heading: "Para sacarle provecho",
      list: [
        ["Platiquen mientras colorea: el nombre de la letra, su sonido, la palabra del dibujo."],
        ["Propón un color para la letra y otros para el dibujo."],
        ["Recorran con el dedo el contorno de la letra grande, antes o después de colorear."],
        ["Peguen la ficha en la pared y digan la letra cada vez que pasen."],
      ],
    },
    {
      id: "mistakes",
      heading: "Lo que no importa",
      paragraphs: [["Salirse de la raya es normal a los 3 y 4 años, y un plátano morado también: lo importante es el movimiento y la conversación, no un dibujo realista. Si se aburre a la mitad, dejen ahí; una sesión corta y alegre vale más que una ficha terminada a la fuerza."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Cuando ya colorea dentro de una figura, prueba las fichas de ", cat("figuras", "figuras"), " y luego el ", cat("trazo-de-letras", "trazo de letras"), ". También pueden leer uno de nuestros ", page("/stories", "cuentos"), " y buscar en él la letra coloreada."]],
    },
  ],
  "escribir-palabras": [
    {
      id: "what",
      heading: "De la letra a la palabra",
      paragraphs: [
        ["En primero, el niño pasa de las letras sueltas a las palabras. Estas fichas traen dos o tres palabras con dibujo por letra, para escribir en cursiva sobre doble raya: se lee el modelo, se repasa la palabra gris y después se escribe sola. Tu hijo aprende a enlazar las letras y a mantener el mismo tamaño de principio a fin."],
        ["Son para niños de 6 a 7 años que ya forman bien las letras una por una."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Lean la palabra juntos separándola en sílabas y miren el dibujo para comprobarla."],
        ["Cuenten las letras y fíjense cuáles suben y cuáles bajan."],
        ["Repasen la palabra gris de un solo trazo y luego escríbanla solos."],
        ["Para terminar, dicten la palabra sin mirar el modelo."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Son comunes las letras pegadas sin unión, las sílabas que se pierden (pelta por pelota) y las palabras que suben como escalera. Decir la palabra en sílabas mientras se escribe ayuda a no saltarse ninguna. Primero la forma, la ortografía después. Y deja espacio entre palabra y palabra: un dedo de distancia es una buena medida."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Continúa con las ", cat("palabras-frecuentes", "palabras frecuentes"), " y con las ", cat("silabas-trabadas", "sílabas trabadas"), " (bla, tra, pre)."]],
    },
  ],
  numeros: [
    {
      id: "what",
      heading: "Entender un número, no solo escribirlo",
      paragraphs: [
        ["Recitar «uno, dos, tres…» no basta: el niño tiene que entender que un número representa una cantidad. Cada ficha une el número, la cantidad (dibujos para contar), los dedos de la mano y la palabra escrita, y después hace repasar el número y su nombre. Van del cero al veinte."],
        ["En preescolar se trabaja hasta el 5 o el 10; en kínder hasta el 20; en primero se escriben los números con letras."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Cuenten objetos de verdad antes de la ficha: cinco cucharas, cinco botones."],
        ["Cuenten los dibujos de la ficha tocándolos uno por uno."],
        ["Muestren el número con los dedos y repasen el número diciendo su nombre."],
        ["Busquen ese número en la casa: en un reloj, en el control remoto, en una puerta."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Escribir números en espejo (2, 3, 7, 9) es común hasta los 6 años: señala el modelo en lugar de corregir cada vez. Otro error frecuente es contar dos veces el mismo objeto; enséñale a mover o tocar cada cosa que cuenta. Del 11 al 15 los nombres son irregulares (once, doce, trece): practícalos aparte."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["La ", page("/numbers", "página de los números"), " tiene juegos para contar, y el cuento de Bruno y las diez cerezas, en nuestros ", page("/stories", "cuentos"), ", hace contar hasta diez."]],
    },
  ],
  figuras: [
    {
      id: "what",
      heading: "Las figuras preparan la escritura",
      paragraphs: [
        ["Todas las letras están hechas de pocos movimientos: líneas rectas, inclinadas, círculos y curvas. Repasar figuras practica esos movimientos sin la presión de «hacer bien la letra». Estas fichas traen ocho figuras para repasar siguiendo los puntos, una grande y varias pequeñas, y su nombre para escribir."],
        ["Sirven desde los 3 años y ayudan también a aprender el nombre de las figuras, que aparecen después en matemáticas."],
      ],
    },
    {
      id: "routine",
      heading: "Cómo usar las fichas",
      list: [
        ["Busquen la figura a su alrededor: un plato redondo, una ventana cuadrada, una señal triangular."],
        ["Recórranla con el dedo contando sus lados y sus esquinas."],
        ["Repásenla con crayón desde el punto de inicio, siempre en el mismo sentido."],
        ["Dibújenla solos y conviértanla en otra cosa: el círculo se vuelve un sol."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["A los 3 años un cuadrado parece un círculo con esquinas, y es normal. Las líneas inclinadas del triángulo y del rombo son las más difíciles: déjalas para el final. Felicita el esfuerzo más que lo derecho de las líneas. Si el crayón se resbala, pega la hoja a la mesa con un poco de cinta."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Cuando las rectas y los círculos salgan firmes, pasa al ", cat("trazo-de-letras", "trazo de letras"), ": la O es un círculo y la L, dos líneas rectas."]],
    },
  ],
  colores: [
    {
      id: "what",
      heading: "Aprender los colores",
      paragraphs: [
        ["Rojo como la manzana, amarillo como el sol: cada ficha une un color con algo que suele tenerlo, un dibujo para colorear y el nombre del color para leer y escribir. Los colores se aprenden sobre todo hablando de ellos todos los días; la ficha da un momento tranquilo para fijarlos."],
        ["La mayoría de los niños conoce algunos colores a los 3 años y los principales a los 4."],
      ],
    },
    {
      id: "routine",
      heading: "Cómo usar las fichas",
      list: [
        ["Antes de colorear, encuentren tres cosas de ese color en el cuarto."],
        ["Coloreen juntos repitiendo seguido el nombre del color."],
        ["Señala la palabra escrita y léanla juntos, aunque tu hijo todavía no lea."],
        ["Más tarde, jueguen a «Veo, veo una cosa de color rojo»."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Confundir colores parecidos (azul y morado, naranja y rojo) es normal: empieza por colores muy distintos. Si tu hijo siempre confunde el rojo y el verde, coméntalo con el pediatra: las diferencias en la visión de los colores son frecuentes y fáciles de revisar. Al principio, tampoco importa que use un solo color para todo el dibujo: lo que cuenta es nombrarlo."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Los colores aparecen en nuestros ", page("/stories", "cuentos"), ": el globo rojo de Coco, la pintura verde de Mía. Para colorear con letras, mira ", cat("colorear-letras", "colorear letras"), "."]],
    },
  ],
  "palabras-frecuentes": [
    {
      id: "what",
      heading: "Las palabras que más se repiten",
      paragraphs: [
        ["Hay palabras que aparecen en casi todas las oraciones: el, la, de, que, y, en, un, es… Como se repiten tanto, conviene que tu hijo las reconozca de un vistazo, para poner su atención en el resto de la oración. Cada ficha trae cuatro: se leen en script, se repasan en cursiva, se escriben solas y se encuentran en una oración."],
        ["Se trabajan en primero, junto con la lectura por sílabas."],
      ],
    },
    {
      id: "routine",
      heading: "Una rutina de 5 minutos",
      list: [
        ["Aprendan dos o tres palabras por semana, no toda la lista."],
        ["Lee la palabra, deletréenla, repásenla y luego escríbanla de memoria."],
        ["Búsquenla en un cuento: a los niños les sorprende cuántas veces aparece «el»."],
        ["Escríbela en una nota pegada donde tu hijo la vea todos los días."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Es común confundir palabras cortas parecidas (el y le, en y un, se y es). Ponlas en oraciones cortas en vez de repetirlas solas. Y como en español casi todas se leen por sílabas, deja que tu hijo las lea también así: es buena práctica. Repasa cada semana las palabras ya aprendidas, para que no se olviden."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Encuentra estas palabras en nuestros ", page("/stories", "cuentos"), " de nivel 2 y 3, y sigue con las ", cat("silabas-trabadas", "sílabas trabadas"), "."]],
    },
  ],
  silabas: [
    {
      id: "what",
      heading: "El método silábico, consonante por consonante",
      paragraphs: [
        ["En la mayoría de las escuelas de habla hispana se aprende a leer uniendo consonante y vocal: m con a, ma. Cada ficha trabaja una consonante en el orden del método silábico: la tabla de sílabas para leer (ma, me, mi, mo, mu), las mismas sílabas en desorden, palabras con dibujo partidas en sílabas y sílabas para escribir en cursiva. También hay fichas para ch, ll, rr, que y qui, gue y gui."],
        ["Es el trabajo central de kínder y primero, de los 5 a los 7 años."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Alarga la consonante y desliza hacia la vocal: «mmmma»."],
        ["Lean la tabla en orden y luego en desorden, señalando al azar."],
        ["Lean las palabras con dibujo sílaba por sílaba, aplaudiendo."],
        ["Escriban dos o tres sílabas diciéndolas en voz alta."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Muchos niños dicen «eme-a» en vez de «ma»: el nombre de la letra impide unir los sonidos. Usa el sonido corto o alargado, nunca el nombre. No pases a otra consonante hasta que la anterior se lea sin dudar, y repasa las anteriores cada semana."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Después de las sílabas directas vienen las ", cat("silabas-trabadas", "sílabas trabadas"), " (bra, pla). Escucha cada sílaba en las ", page("/phonics", "páginas de sílabas"), "."]],
    },
  ],
  "silabas-trabadas": [
    {
      id: "what",
      heading: "Qué son las sílabas trabadas",
      paragraphs: [
        ["Una sílaba trabada tiene dos consonantes seguidas antes de la vocal: bla, cre, tri, plo. Son las más difíciles de leer en primero, porque el niño tiene que unir tres sonidos en lugar de dos. Cada ficha trabaja un grupo (bl, cl, fl, gl, pl, br, cr, dr, fr, gr, pr, tr): la tabla de sílabas, palabras con dibujo partidas en sílabas y sílabas para escribir en cursiva."],
        ["Se ven en la segunda mitad de primero, de los 6 a los 7 años, cuando las sílabas simples ya se leen con soltura."],
      ],
    },
    {
      id: "routine",
      heading: "Una sesión de 10 minutos",
      list: [
        ["Compara una sílaba simple con su trabada: pa y pla, ta y tra."],
        ["Lee despacio la tabla, uniendo primero las dos consonantes: «pl… pla»."],
        ["Lean las palabras con dibujo y aplaudan sus sílabas: pla-ta-no."],
        ["Escriban dos palabras diciendo cada sílaba al escribirla."],
      ],
    },
    {
      id: "mistakes",
      heading: "Errores frecuentes",
      paragraphs: [["Lo más común es omitir la segunda consonante (pato por plato) o meter una vocal entre las dos (palato). Alarga la sílaba y señala las dos letras con el dedo. Trabaja las de l y las de r en semanas distintas, porque se confunden (pla y pra)."]],
    },
    {
      id: "next",
      heading: "¿Qué sigue?",
      paragraphs: [["Con las sílabas trabadas, tu hijo ya puede leer casi cualquier palabra. Es el momento de leer ", page("/stories", "cuentos"), " completos; la ", page("/parent-guide", "guía para familias"), " explica cómo leer juntos."]],
    },
  ],
};
