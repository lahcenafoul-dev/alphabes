// Texto de apoio das categorias de atividades em português (/pt/atividades/<categoria>),
// content-quality etapa 6 (2026-12-09): para que serve a atividade, com que idade,
// como usar em 10 minutos, os erros comuns e o que vem depois. Escrito para famílias
// do Brasil (você, educação infantil, alfabetização, letra bastão primeiro).
// Mostrado por components/GuideBlocks.tsx a partir de category-pt.tsx.
import type { Block } from "@/lib/guide-blocks";
import { localizedPath } from "@/lib/i18n/routes";

const cat = (slug: string, text: string) => ({ href: localizedPath("pt", "/worksheets/[category]", { category: slug }), text });
const page = (path: "/alphabet" | "/phonics" | "/stories" | "/parent-guide" | "/numbers" | "/games", text: string) => ({ href: localizedPath("pt", path), text });

export const CATEGORY_GUIDES_PT: Record<string, Block[]> = {
  "letra-bastao": [
    {
      id: "what",
      heading: "Por que começar pela letra bastão",
      paragraphs: [
        ["No Brasil, a criança costuma aprender primeiro a letra bastão, as maiúsculas de forma, feitas só de retas e curvas simples. É com ela que escreve o próprio nome na educação infantil. Cada atividade traz a letra para cobrir seguindo o contorno, uma palavra em maiúsculas e linhas para escrever sozinha."],
        ["A maioria das crianças está pronta entre 4 e 5 anos, quando já segura o lápis com os dedos e não com a mão inteira."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Primeiro faça a letra bem grande com o dedo, na folha ou na areia, falando o movimento: \"começo em cima, desço, faço a barriguinha\"."],
        ["Depois cubra com giz de cera grosso. Duas linhas bastam aos 4 anos."],
        ["Deixe a criança escrever uma letra sozinha no fim da linha e circulem juntos a mais bonita."],
        ["Parem antes do cansaço: uma última linha feita com pressa não ensina nada."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Começar as letras por baixo é o hábito mais comum e o mais difícil de corrigir depois: olhe o ponto de partida mais do que o resultado. Letras espelhadas (o N e o S virados) são normais até uns 6 anos; mostre o modelo em vez de corrigir toda vez."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando a letra bastão estiver firme, passe para a ", cat("letra-de-forma", "letra de forma"), " minúscula, que é a dos livros. Cada ", page("/alphabet", "página de letra"), " mostra a ordem do traçado, e o ", page("/parent-guide", "guia para as famílias"), " traz um plano por idade."]],
    },
  ],
  "letra-de-forma": [
    {
      id: "what",
      heading: "A letra dos livros",
      paragraphs: [
        ["Depois da letra bastão vem a letra de forma minúscula, a que a criança encontra nos livros e nas placas. Ela é mais difícil de traçar: tem mais curvas, letras que sobem (b, d, l) e descem (g, p, q) e letras parecidas, como b e d. Cada atividade traz a letra para cobrir, numa palavra e sozinha nas linhas."],
        ["Costuma entrar na pré-escola e no 1º ano, entre 5 e 6 anos."],
      ],
    },
    {
      id: "routine",
      heading: "Como usar a atividade",
      list: [
        ["Compare a minúscula com a letra bastão que a criança já conhece: o que muda?"],
        ["Mostre onde a letra começa: muitas começam com uma curva no meio da linha (a, c, d, g, o, q)."],
        ["Cubra devagar, depois escreva uma linha sozinho e circule a melhor letra."],
        ["Procure a letra num livro que vocês estão lendo juntos."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Trocar b por d e p por q é normal até uns 7 anos. Não ensine as duas letras do par na mesma semana: trabalhe uma, espere alguns dias e depois a outra. Misturar maiúsculas no meio das palavras também é comum no começo; elogie quando a palavra sair toda em minúsculas."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando a escola começar a cursiva, use as atividades de ", cat("letra-cursiva", "letra cursiva"), ". Para ler as primeiras palavras, siga com as ", cat("familias-silabicas", "famílias silábicas"), "."]],
    },
  ],
  "letra-cursiva": [
    {
      id: "what",
      heading: "A letra cursiva da escola",
      paragraphs: [
        ["Muitas escolas brasileiras ensinam a letra cursiva, a letra emendada, a partir do 1º ano. Estas atividades usam as linhas do caderno de caligrafia: um modelo, letras cinza para cobrir e a linha para escrever sozinho. Primeiro vem a minúscula, que é a mais usada, depois a maiúscula e uma palavra."],
        ["Comece quando a criança já escreve bem a letra de forma, em geral entre 6 e 7 anos. Se a escola ainda está na letra bastão, espere: aprender duas letras novas ao mesmo tempo confunde."],
      ],
    },
    {
      id: "routine",
      heading: "Como praticar",
      list: [
        ["Olhe no modelo quais letras ficam no meio da linha e quais sobem (l, b, d) ou descem (g, j, p)."],
        ["Cubra devagar, sem levantar o lápis onde o modelo não levanta."],
        ["Escreva uma linha sozinho e circule a letra mais caprichada."],
        ["Termine com a palavra da atividade, emendando todas as letras."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Letras que \"flutuam\" entre as linhas, laçadas grandes demais e ligações esquecidas são o mais comum. Corrija uma coisa de cada vez. Siga a ordem da professora: se ela começa pelas letras redondas (a, c, d, o), faça igual em casa."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando as letras saírem firmes, passe para ", cat("escrever-palavras", "escrever palavras"), " e para as ", cat("palavras-frequentes", "palavras frequentes"), "."]],
    },
  ],
  "reconhecer-letras": [
    {
      id: "what",
      heading: "Reconhecer a letra em todos os tipos",
      paragraphs: [
        ["A criança encontra cada letra de quatro jeitos: a letra bastão (A), a letra de forma minúscula (a) e a cursiva maiúscula e minúscula. Estas atividades misturam os quatro tipos com letras parecidas, como b, d, p e q. Assim a criança precisa olhar bem a forma em vez de adivinhar, o que prepara a leitura."],
        ["Na educação infantil começa-se pela letra bastão; no fim do 1º ano espera-se que a criança reconheça quase todas as letras nos quatro tipos."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Falem juntos o nome e o som da letra e ouçam na ", page("/alphabet", "página do alfabeto"), "."],
        ["Olhem os quatro tipos no alto da folha e procurem o que eles têm em comum."],
        ["Deixe a criança circular todas as letras que encontrar, falando o nome de cada uma."],
        ["Contem juntos e depois procurem a mesma letra numa embalagem ou num livro."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Confundir b e d, p e q ou m e n é normal até uns 7 anos. Não ensine as duas letras do par juntas. Mostre também as letras fora de ordem: algumas crianças só conhecem as letras na ordem da música do alfabeto."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando a criança reconhecer a letra, trabalhe a família silábica dela nas ", cat("familias-silabicas", "famílias silábicas"), " e o traçado na ", cat("letra-bastao", "letra bastão"), "."]],
    },
  ],
  "silaba-inicial": [
    {
      id: "what",
      heading: "Ouvir a primeira sílaba",
      paragraphs: [
        ["Em português, a criança ouve com facilidade as sílabas das palavras: bor-bo-le-ta. Por isso a alfabetização usa a sílaba como ponte para a leitura. Em cada atividade há quatro figuras com a palavra incompleta: falta a primeira sílaba. A criança fala a palavra em voz alta, bate palmas para as sílabas e escreve a primeira no quadrinho."],
        ["É uma atividade para a pré-escola e o 1º ano, entre 5 e 7 anos, quando a criança já conhece as vogais e algumas consoantes."],
      ],
    },
    {
      id: "routine",
      heading: "Como usar a atividade",
      list: [
        ["Falem o nome de todas as figuras antes de começar, para combinar as palavras."],
        ["Digam cada palavra batendo uma palma por sílaba."],
        ["Pergunte \"Com que sílaba começa?\" antes de a criança escrever."],
        ["No fim, procurem outra palavra que comece igual: bola, boca, boneca."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Às vezes a criança escreve só a consoante (b em vez de bo) ou só a vogal. É uma fase normal da alfabetização. Repita a palavra devagar, separando a sílaba inteira. Palavras que começam com sílaba complexa (bra, pla) são mais difíceis; deixe para depois."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Siga com as ", cat("familias-silabicas", "famílias silábicas"), ", que leem a família inteira (ba, be, bi, bo, bu), e ouça as sílabas nas ", page("/phonics", "páginas de sílabas"), "."]],
    },
  ],
  "colorir-letras": [
    {
      id: "what",
      heading: "Colorir também é aprender",
      paragraphs: [
        ["Colorir é brincadeira, mas também fortalece a mão e ensina a controlar o movimento, o que a criança vai precisar para escrever. Cada atividade traz uma letra grande e uma figura cujo nome começa com essa letra: a forma e o som da letra ficam enquanto a criança pinta."],
        ["Servem a partir dos 3 anos, muito antes de pedir que a criança escreva. Os maiores também gostam, como atividade tranquila depois de uma mais difícil."],
      ],
    },
    {
      id: "routine",
      heading: "Para aproveitar melhor",
      list: [
        ["Conversem enquanto ela pinta: o nome da letra, o som, a palavra da figura."],
        ["Sugira uma cor para a letra e outras para a figura."],
        ["Passem o dedo pelo contorno da letra grande, antes ou depois de colorir."],
        ["Pendurem a folha na parede e falem a letra sempre que passarem por ela."],
      ],
    },
    {
      id: "mistakes",
      heading: "O que não tem problema",
      paragraphs: [["Pintar fora da linha é normal aos 3 e 4 anos, e uma banana roxa também: o objetivo é o movimento e a conversa, não um desenho realista. Se a criança cansar no meio, parem; uma sessão curta e alegre vale mais que uma folha terminada à força."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando a criança já pinta dentro de uma figura, experimente as ", cat("formas", "formas"), " e depois a ", cat("letra-bastao", "letra bastão"), ". Leiam também uma das nossas ", page("/stories", "histórias"), " procurando a letra pintada."]],
    },
  ],
  "escrever-palavras": [
    {
      id: "what",
      heading: "Da letra à palavra",
      paragraphs: [
        ["No 1º ano, a criança passa das letras soltas às palavras. Estas atividades trazem duas ou três palavras com figura para cada letra, para escrever em letra cursiva nas linhas de caligrafia: lê-se o modelo, cobre-se a palavra cinza e depois escreve-se sozinho. A criança aprende a emendar as letras e a manter o mesmo tamanho do começo ao fim."],
        ["São para crianças de 6 a 7 anos que já fazem bem as letras uma a uma."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Leiam a palavra juntos separando as sílabas e olhem a figura para conferir."],
        ["Contem as letras e vejam quais sobem e quais descem."],
        ["Cubram a palavra cinza de uma vez só e depois escrevam sozinhos."],
        ["Para terminar, dite a palavra sem olhar o modelo."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["São comuns as letras grudadas sem ligação, as sílabas que somem (bnca por boneca) e as palavras que sobem em escadinha. Falar a palavra em sílabas enquanto escreve ajuda a não pular nenhuma. Primeiro a forma, a ortografia depois. Deixe também um espaço entre uma palavra e outra: a largura de um dedo é uma boa medida."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Continue com as ", cat("palavras-frequentes", "palavras frequentes"), " e com os ", cat("digrafos", "dígrafos"), " (ch, lh, nh)."]],
    },
  ],
  numeros: [
    {
      id: "what",
      heading: "Entender o número, não só escrever",
      paragraphs: [
        ["Recitar \"um, dois, três…\" não basta: a criança precisa entender que o número representa uma quantidade. Cada atividade liga o número, a quantidade (desenhos para contar), os dedos da mão e o nome por extenso, e depois pede para cobrir o número e a palavra. Vão do zero ao vinte."],
        ["Na educação infantil trabalha-se até 10; no 1º ano, até 20 ou mais, e os números por extenso."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Contem objetos de verdade antes da atividade: cinco colheres, cinco botões."],
        ["Contem os desenhos da folha tocando um por um."],
        ["Mostrem o número com os dedos e cubram o número falando o nome dele."],
        ["Procurem esse número pela casa: no relógio, no controle remoto, numa porta."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Números espelhados (2, 3, 7, 9) são comuns até os 6 anos: mostre o modelo em vez de corrigir toda vez. Outro erro frequente é contar o mesmo objeto duas vezes; ensine a criança a afastar ou tocar cada coisa contada. Dois e doze, seis e dezesseis: os nomes parecidos também confundem."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["A ", page("/numbers", "página dos números"), " tem jogos para contar, e a história do Beto e as dez cerejas, nas nossas ", page("/stories", "histórias"), ", faz contar até dez."]],
    },
  ],
  formas: [
    {
      id: "what",
      heading: "As formas preparam a escrita",
      paragraphs: [
        ["Todas as letras são feitas de poucos movimentos: retas, linhas inclinadas, círculos e curvas. Cobrir formas treina esses movimentos sem a pressão de \"acertar a letra\". Estas atividades trazem oito formas para cobrir seguindo os pontinhos, uma grande e várias pequenas, e o nome para escrever."],
        ["Servem a partir dos 3 anos e ajudam também a aprender o nome das formas, que voltam depois na matemática."],
      ],
    },
    {
      id: "routine",
      heading: "Como usar as atividades",
      list: [
        ["Procurem a forma ao redor: um prato redondo, uma janela quadrada, uma placa triangular."],
        ["Passem o dedo por ela contando os lados e os cantos."],
        ["Cubram com giz de cera a partir do ponto de início, sempre no mesmo sentido."],
        ["Desenhem sozinhos e transformem em outra coisa: o círculo vira um sol."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Aos 3 anos, um quadrado parece um círculo com cantos, e isso é normal. As linhas inclinadas do triângulo e do losango são as mais difíceis: deixe para o fim. Elogie o esforço mais do que as linhas retinhas. Se o giz escorregar, prenda a folha na mesa com um pedaço de fita adesiva."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Quando as retas e os círculos estiverem firmes, passe para a ", cat("letra-bastao", "letra bastão"), ": o O é um círculo e o L, duas retas."]],
    },
  ],
  cores: [
    {
      id: "what",
      heading: "Aprender as cores",
      paragraphs: [
        ["Vermelho como a maçã, amarelo como o sol: cada atividade liga uma cor a algo que costuma ter essa cor, com uma figura para colorir e o nome da cor para ler e escrever. As cores se aprendem principalmente conversando sobre elas no dia a dia; a atividade dá um momento tranquilo para fixar."],
        ["A maioria das crianças conhece algumas cores aos 3 anos e as principais aos 4."],
      ],
    },
    {
      id: "routine",
      heading: "Como usar as atividades",
      list: [
        ["Antes de pintar, achem três coisas dessa cor no cômodo."],
        ["Pintem juntos repetindo bastante o nome da cor."],
        ["Mostre a palavra escrita e leiam juntos, mesmo que a criança ainda não leia."],
        ["Mais tarde, brinquem de \"Estou vendo uma coisa vermelha\"."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Confundir cores parecidas (azul e roxo, laranja e vermelho) é normal: comece por cores bem diferentes. Se a criança sempre confunde vermelho e verde, comente com o pediatra: diferenças na visão das cores são comuns e fáceis de verificar. No começo, também não tem problema se a criança usar uma cor só para o desenho todo: o importante é falar o nome dela. Aos poucos, peça duas ou três cores diferentes."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["As cores aparecem nas nossas ", page("/stories", "histórias"), ": o balão vermelho da Lulu, a tinta verde da Mimi. Para colorir com letras, veja ", cat("colorir-letras", "colorir letras"), "."]],
    },
  ],
  "palavras-frequentes": [
    {
      id: "what",
      heading: "As palavras que mais aparecem",
      paragraphs: [
        ["Algumas palavras aparecem em quase todas as frases: o, a, de, que, e, um, é, com… Como se repetem tanto, vale a pena a criança reconhecê-las de olhada, para concentrar a atenção no resto da frase. Cada atividade traz quatro: lidas em letra de forma, cobertas em letra cursiva, escritas sozinho e encontradas numa frase."],
        ["São trabalhadas no 1º ano, junto com a leitura por sílabas."],
      ],
    },
    {
      id: "routine",
      heading: "Uma rotina de 5 minutos",
      list: [
        ["Aprendam duas ou três palavras por semana, não a lista inteira."],
        ["Leia a palavra, soletrem, cubram e depois escrevam de memória."],
        ["Procurem num livro: as crianças se surpreendem com quantas vezes aparece \"que\"."],
        ["Escreva a palavra num bilhete colado onde a criança veja todo dia."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["É comum confundir palavras curtas parecidas (do e de, no e na, os e as). Coloque-as em frases curtas em vez de repetir sozinhas. E como quase todas se leem por sílabas, deixe a criança decifrar também: é um bom treino. Revise toda semana as palavras já aprendidas, para que não sejam esquecidas, e comemore quando a criança achar uma delas sozinha num livro."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Encontre essas palavras nas nossas ", page("/stories", "histórias"), " dos níveis 2 e 3 e siga com os ", cat("digrafos", "dígrafos"), "."]],
    },
  ],
  "familias-silabicas": [
    {
      id: "what",
      heading: "As famílias silábicas, uma por vez",
      paragraphs: [
        ["Na alfabetização, a criança aprende a ler juntando consoante e vogal: b com a, ba. As famílias silábicas organizam esse trabalho: ba, be, bi, bo, bu. Cada atividade traz uma família na ordem usada na escola: a tabela para ler, as mesmas sílabas fora de ordem, palavras com figura separadas em sílabas e sílabas para escrever em cursiva. Há também ca, co, cu e ce, ci, ça, ço, çu, ga, go, gu e ge, gi."],
        ["É o trabalho central da pré-escola e do 1º ano, entre 5 e 7 anos."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Prolongue a consoante quando ela deixa (m, s, f, v) e deslize para a vogal: \"mmmma\"."],
        ["Leiam a tabela em ordem e depois fora de ordem, apontando ao acaso."],
        ["Leiam as palavras com figura sílaba por sílaba, batendo palmas."],
        ["Escrevam duas ou três sílabas falando em voz alta."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Muitas crianças falam \"bê-a\" em vez de \"ba\": o nome da letra atrapalha a junção. Use o som, nunca o nome. O c e o g mudam de som antes de e e i (casa, cebola; gato, girafa): trabalhe essas famílias separadas. Revise as famílias anteriores toda semana."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Depois das sílabas simples vêm os ", cat("digrafos", "dígrafos"), ", os ", cat("sons-nasais", "sons nasais"), " e as ", cat("silabas-complexas", "sílabas complexas"), ". Ouça cada família nas ", page("/phonics", "páginas de sílabas"), "."]],
    },
  ],
  digrafos: [
    {
      id: "what",
      heading: "O que são dígrafos",
      paragraphs: [
        ["Um dígrafo são duas letras que fazem um som só: ch (chuva), lh (palha), nh (ninho), rr (carro), ss (pássaro), qu (queijo) e gu (guitarra). A criança que lê letra por letra tropeça nessas palavras, por isso elas têm atividades próprias: palavras com figura para ler, sílabas para separar e para escrever em cursiva."],
        ["Os dígrafos entram no 1º ano, entre 6 e 7 anos, depois das famílias silábicas simples."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Circule as duas letras juntas na palavra, para mostrar que formam um som só."],
        ["Leiam a palavra devagar, dizendo o som do dígrafo e não o nome das letras."],
        ["Separem as sílabas batendo palmas: ca-ri-nho, car-ro."],
        ["Escrevam duas palavras e inventem uma frase com elas."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["Na leitura, é comum ler o lh como l (pala por palha). Na escrita, as trocas mais frequentes são ch e x, e r e rr. Atenção à separação de sílabas: o rr e o ss se dividem (car-ro, pás-sa-ro), enquanto ch, lh e nh ficam juntos (ca-cho). Trabalhe um dígrafo por semana e revise os anteriores antes de começar o próximo."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Continue com os ", cat("sons-nasais", "sons nasais"), " e as ", cat("silabas-complexas", "sílabas complexas"), ". As ", page("/phonics", "páginas de sílabas"), " deixam ouvir cada dígrafo."]],
    },
  ],
  "sons-nasais": [
    {
      id: "what",
      heading: "Os sons que passam pelo nariz",
      paragraphs: [
        ["O português tem vogais nasais, que soam diferentes das vogais orais: ã, õ, an, en, in, on, un, am, em… São escritas de três jeitos: com til (maçã, leão), com n depois da vogal (anjo, dente) ou com m antes de p e b (pomba, tambor). As três atividades trabalham uma forma cada, com palavras com figura para ler e escrever."],
        ["Os sons nasais entram no 1º ano, entre 6 e 7 anos."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Compare pares de palavras: lá e lã, mata e manta, cata e canta. Peça para a criança sentir o ar saindo pelo nariz."],
        ["Leiam as palavras da atividade circulando o til ou a letra n ou m."],
        ["Separem as sílabas batendo palmas: man-ta, pom-ba."],
        ["Escrevam duas palavras falando o som nasal em voz alta."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["O erro mais comum na escrita é esquecer a marca nasal (lao por leão, mata por manta). Outro é usar n antes de p e b (ponba). A regra do m antes de p e b é simples de ensinar com exemplos: pombo, campo, bambu."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Siga com as ", cat("silabas-complexas", "sílabas complexas"), " e leia histórias curtas: as nossas ", page("/stories", "histórias"), " estão cheias de sons nasais (balão, leãozinho, maçã)."]],
    },
  ],
  "silabas-complexas": [
    {
      id: "what",
      heading: "O que são sílabas complexas",
      paragraphs: [
        ["Sílabas complexas são as que fogem do padrão consoante-vogal: os encontros consonantais (bra, pra, tra, bla, fla) e as sílabas terminadas em r, s ou l (bar-co, es-co-la, a-nel). São as mais difíceis da alfabetização, porque a criança precisa juntar três sons. Cada atividade traz a tabela de sílabas, palavras com figura separadas em sílabas e sílabas para escrever em cursiva."],
        ["Entram no fim do 1º ano e no 2º ano, entre 6 e 8 anos."],
      ],
    },
    {
      id: "routine",
      heading: "Uma sessão de 10 minutos",
      list: [
        ["Compare uma sílaba simples com a complexa: pa e pra, ta e tra."],
        ["Leiam a tabela devagar, juntando primeiro as duas consoantes: \"pr… pra\"."],
        ["Leiam as palavras com figura e batam palmas para as sílabas: pra-to, bar-co."],
        ["Escrevam duas palavras falando cada sílaba enquanto escrevem."],
      ],
    },
    {
      id: "mistakes",
      heading: "Erros comuns",
      paragraphs: [["O mais comum é pular a segunda consoante (pato por prato), colocar uma vogal entre as duas (parato) ou trocar a ordem (porto por proto). Mostre as duas letras com o dedo e prolongue a sílaba. Trabalhe as sílabas com l e com r em semanas diferentes, porque se confundem."]],
    },
    {
      id: "next",
      heading: "E depois?",
      paragraphs: [["Com as sílabas complexas, a criança já consegue ler quase qualquer palavra. É hora de ler ", page("/stories", "histórias"), " inteiras; o ", page("/parent-guide", "guia para as famílias"), " explica como ler juntos."]],
    },
  ],
};
