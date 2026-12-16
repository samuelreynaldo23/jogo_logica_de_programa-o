/* ==========================================================================
   CODE QUEST — fases.js
   Todo o conteúdo do jogo: mundos, história, lições, exemplos e desafios.
   Para mudar uma pergunta ou criar um desafio novo, é só editar este arquivo.

   Tipos de desafio (campo k):
     quiz    múltipla escolha            predict  prever a saída do código
     fill    completar código            order    organizar instruções
     sort    separar em caixas           bug      achar e corrigir o erro
     robot   labirinto com blocos        circuit  circuito lógico
     blitz   contra o tempo              trace    teste de mesa
     cells   tocar posições de listas    rule     montar regra de triagem
     lab     ajustar o range()           seq      completar sequência (enigma)
     write   escrever código de verdade
   Campos comuns: q = enunciado, p = raciocínio, d = dica, vs = variações.
   ========================================================================== */
"use strict";

const PERSONAGENS = {
  iris: { nome: "Íris", papel: "mentora da Rede Aurora" },
  bit: { nome: "Bit", papel: "robô de manutenção" },
  vega: { nome: "Vega", papel: "programadora rival" },
  guardiao: { nome: "Guardião das Condições", papel: "chefe do mundo 2" },
  serpente: { nome: "Serpente Loop", papel: "chefe do mundo 3" },
  mestre: { nome: "Mestre dos Algoritmos", papel: "criador da Rede Aurora" },
};

const MUNDOS = [
  { n: 1, nome: "Fundamentos da programação", lugar: "Laboratório Aurora", fragmento: "Fragmento da Sequência", desc: "Tanques de dados e máquinas paradas. É aqui que toda instrução nasce." },
  { n: 2, nome: "Tomando decisões", lugar: "Cidade Bivalente", fragmento: "Fragmento da Decisão", desc: "Uma metrópole onde cada porta só entende True ou False." },
  { n: 3, nome: "O poder dos laços", lugar: "Estação Órbita", fragmento: "Fragmento da Repetição", desc: "Anéis que giram sem descanso no vazio. Alguns já esqueceram como parar." },
  { n: 4, nome: "Dominando os algoritmos", lugar: "O Núcleo", fragmento: "Fragmento da Estrutura", desc: "O lugar onde o Código-Fonte da Rede foi escrito, e onde o Mestre espera." },
];

const FASES = [

/* ======================================================= MUNDO 1 */
{
  n: 1, mundo: 1, nome: "O primeiro código", dif: 1, tema: "Algoritmos",
  desc: "Descubra o que é lógica, o que é um algoritmo e coloque o Bit para andar.",
  inimigo: { nome: "Rascunho", forma: "gosma", cor: "#8f6bff" },
  intro: [
    ["iris", "{nome}? Que bom que o sinal chegou. Eu sou a Íris, e você acabou de entrar na Rede Aurora."],
    ["iris", "Ontem à noite a Rede travou. Cidades, trens, hospitais digitais: tudo repete o mesmo segundo, sem parar."],
    ["bit", "Bip! Eu sou o Bit. Eu sei andar, virar e pegar coisas. O que eu não sei é decidir. Preciso que alguém me diga o que fazer."],
    ["iris", "Só quem escreveu a Rede poderia consertá-la: o Mestre dos Algoritmos. Ele sumiu dentro do Núcleo. Vamos até lá, uma instrução de cada vez."],
  ],
  licao: [
    { t: "Lógica de programação", x: "**Lógica de programação** é organizar o pensamento para que uma máquina consiga seguir. A máquina não adivinha nada: ela faz exatamente o que está escrito, na ordem em que está escrito." },
    { t: "Algoritmo", x: "Um **algoritmo** é uma sequência de passos claros, em ordem e com fim, que resolve um problema. Uma receita de bolo é um algoritmo. “Cozinhe algo gostoso” não é: nenhum passo está definido." },
    { t: "Código", x: "**Código** é um algoritmo escrito numa linguagem que o computador entende. Aqui usamos **Python**, uma linguagem usada no mundo real. O comando `print()` mostra algo na tela, e as linhas são executadas de cima para baixo.", c: `print("Olá, Rede Aurora!")\nprint("Bit está online.")` },
  ],
  exemplo: { x: "Execute uma linha por vez e observe a tela. O computador nunca pula nem troca a ordem.", c: `print("Ligando motores")\nprint("Verificando energia")\nprint("Pronto para andar")` },
  desafios: [
    { vs: [
      { k: "quiz", q: "Qual destas opções é um algoritmo?", o: [
        ["Abra a torneira, encha o copo até a marca, feche a torneira.", "São passos claros, em ordem e com fim."],
        ["Tenha sede e resolva isso.", "É um desejo, não uma sequência de passos."],
        ["Água, copo, torneira.", "É uma lista de objetos. Falta dizer o que fazer com eles."],
        ["Encha o copo para sempre.", "Não tem fim. Um algoritmo precisa terminar."]],
        p: "Procure as três marcas de um algoritmo: passos claros, ordem definida e um fim.", d: "Qual das opções outra pessoa conseguiria seguir sem perguntar nada?" },
      { k: "quiz", q: "O que faz de uma sequência de passos um algoritmo?", o: [
        ["Os passos são claros, têm ordem e chegam ao fim.", "São as três marcas de um algoritmo."],
        ["Os passos estão escritos em inglês.", "O idioma não importa. Uma receita em português também é um algoritmo."],
        ["Os passos só funcionam em computadores.", "Pessoas seguem algoritmos todos os dias, sem computador nenhum."],
        ["Os passos são muitos e complicados.", "Um algoritmo pode ter dois passos simples."]],
        p: "Clareza, ordem e fim. O resto é detalhe.", d: "Pense em uma receita: o que ela precisa ter para dar certo?" }] },
    { k: "sort", q: "O Rascunho misturou tudo. Separe o que é algoritmo do que não é.", caixas: ["É algoritmo", "Não é algoritmo"], itens: [
      ["Digite a senha, aperte Entrar, aguarde a porta abrir", 0, "Passos claros, em ordem, com fim."],
      ["Seja feliz", 1, "Não diz que passos seguir."],
      ["Pegue o ônibus 12, desça no 3º ponto, vire à direita", 0, "Cada passo é preciso e o caminho termina."],
      ["Um céu cheio de estrelas", 1, "É uma descrição. Nada acontece."],
      ["Some os dois números e mostre o resultado", 0, "Dois passos claros, na ordem certa."]],
      p: "Pergunte: alguém conseguiria executar isso passo a passo e saber quando terminou?", d: "Se for uma ideia, um desejo ou uma descrição, não é algoritmo." },
    { k: "order", codigo: true, q: "Bit precisa avisar o que está fazendo. Organize o código para a tela mostrar: Ligando, Carregando, Pronto.", linhas: [`print("Ligando")`, `print("Carregando")`, `print("Pronto")`],
      p: "As linhas são executadas de cima para baixo, então a primeira mensagem vem da primeira linha.", d: "A ordem das linhas é igual à ordem das mensagens." },
    { k: "robot", q: "Escreva seu primeiro programa: leve o Bit até o portal.", mapa: ["S..#", "##.#", "##.G"], dir: "d", blocos: ["av", "dir", "esq"], max: 8, sol: ["av", "av", "dir", "av", "av", "esq", "av"],
      p: "Virar não move o Bit, só muda para onde ele olha. Por isso cada curva precisa de “virar” e depois “avançar”.", d: "Duas casas para a frente, vire à direita, e imagine-se no lugar do Bit para a próxima curva." },
  ],
  fim: "O Rascunho se desfez em linhas organizadas. Pela primeira vez desde a pane, uma porta do Laboratório se abriu.",
},
{
  n: 2, mundo: 1, nome: "Pensamento computacional", dif: 1, tema: "Pensamento computacional",
  desc: "Quebre problemas grandes, encontre padrões e ignore o que não importa.",
  inimigo: { nome: "Emaranhado", forma: "novelo", cor: "#5c7cff" },
  intro: [
    ["bit", "O corredor está cheio de cabos. São… muitos. Meu contador desistiu."],
    ["iris", "É o Emaranhado. Ele vence quem tenta resolver tudo de uma vez."],
    ["iris", "Respire. Vamos dividir, procurar o que se repete e jogar fora o que não importa."],
  ],
  licao: [
    { t: "Decomposição", x: "**Decompor** é quebrar um problema grande em partes pequenas. “Organizar uma festa” assusta. “Fazer a lista de convidados”, “escolher o local” e “comprar a comida” são três tarefas possíveis." },
    { t: "Reconhecimento de padrões", x: "**Reconhecer padrões** é perceber o que se repete. Na sequência 3, 6, 9, 12 cada número é o anterior mais 3. Quando você descobre a regra, sabe qualquer número da sequência sem decorar nada." },
    { t: "Abstração", x: "**Abstrair** é ficar só com o que importa para o problema. O mapa do metrô não mostra árvores nem prédios: só estações e linhas. Faltam detalhes de propósito." },
  ],
  exemplo: { x: "O computador também usa padrões. Aqui a regra “some 3” gera a sequência inteira. Veja o número mudar a cada linha.", c: `numero = 3\nprint(numero)\nnumero = numero + 3\nprint(numero)\nnumero = numero + 3\nprint(numero)` },
  desafios: [
    { k: "sort", q: "Que parte do pensamento computacional cada pessoa está usando?", caixas: ["Decomposição", "Padrões", "Abstração"], itens: [
      ["Dividir um trabalho em capa, pesquisa e conclusão", 0, "O trabalho virou partes menores."],
      ["Notar que o trem sempre atrasa às segundas", 1, "Algo que se repete é um padrão."],
      ["Desenhar um mapa só com as ruas principais", 2, "Os detalhes sem importância ficaram de fora."],
      ["Montar um móvel começando por cada gaveta", 0, "Cada gaveta é um problema menor."],
      ["Ver que toda conta de 10 em 10 termina em 0", 1, "É uma regularidade que vale sempre."],
      ["Representar uma pessoa só pelo número da matrícula", 2, "Para o sistema, só aquele dado importa."]],
      p: "Dividir é decomposição. Repetir é padrão. Simplificar é abstração.", d: "Procure o verbo escondido: dividir, repetir ou simplificar?" },
    { vs: [
      { k: "seq", q: "O cadeado pede os três próximos números.", mostra: [4, 7, 10, 13], resp: [16, 19, 22], p: "De um número para o outro soma-se sempre 3: 13 + 3 = 16, 16 + 3 = 19, 19 + 3 = 22.", d: "Quanto falta de 4 para 7? E de 7 para 10?" },
      { k: "seq", q: "O cadeado trocou de senha. Quais são os três próximos números?", mostra: [5, 9, 13, 17], resp: [21, 25, 29], p: "A regra agora é somar 4: 17 + 4 = 21, 21 + 4 = 25, 25 + 4 = 29.", d: "Calcule a diferença entre dois vizinhos." },
      { k: "seq", q: "Mais uma troca de senha. Quais são os três próximos números?", mostra: [30, 28, 26, 24], resp: [22, 20, 18], p: "Aqui a sequência diminui 2 por vez: 22, 20, 18.", d: "A sequência está subindo ou descendo?" }] },
    { k: "sort", q: "Você vai programar o Bit para achar o caminho mais curto até a saída. O que importa para esse problema?", caixas: ["Importa", "Pode ignorar"], itens: [
      ["Quais corredores estão bloqueados", 0, "Um corredor bloqueado muda o caminho."],
      ["A cor das paredes", 1, "Não muda nenhuma distância."],
      ["A distância entre as salas", 0, "É a informação central do problema."],
      ["O nome de quem construiu o prédio", 1, "Curioso, mas inútil para achar a saída."],
      ["Onde o Bit está agora", 0, "Todo caminho precisa de um ponto de partida."],
      ["A temperatura da sala", 1, "Não afeta o tamanho do caminho."]],
      p: "Isto é abstração. Teste cada item: se ele mudasse, a resposta mudaria? Se não, pode ignorar.", d: "Imagine trocar a informação por outra. O caminho mais curto continua o mesmo?" },
    { vs: [
      { k: "seq", q: "Enigma final: a regra deste cadeado não é uma soma. Complete.", mostra: [1, 2, 4, 8], resp: [16, 32, 64], p: "Cada número é o dobro do anterior: 8 × 2 = 16, 16 × 2 = 32, 32 × 2 = 64.", d: "As diferenças são 1, 2, 4… elas também crescem. Experimente multiplicar." },
      { k: "seq", q: "O cadeado mudou outra vez. Complete a sequência.", mostra: [1, 1, 2, 3, 5], resp: [8, 13, 21], p: "Cada número é a soma dos dois anteriores: 3 + 5 = 8, 5 + 8 = 13, 8 + 13 = 21. É a sequência de Fibonacci.", d: "Some os dois últimos números." },
      { k: "seq", q: "Último cadeado. Complete a sequência.", mostra: [2, 6, 18], resp: [54, 162, 486], p: "Cada número é o triplo do anterior: 18 × 3 = 54, 54 × 3 = 162, 162 × 3 = 486.", d: "Por quanto se multiplica 2 para chegar a 6?" }] },
  ],
  fim: "O Emaranhado se soltou fio por fio. Cada cabo era simples; só parecia impossível porque estavam todos juntos.",
},
{
  n: 3, mundo: 1, nome: "Algoritmos do cotidiano", dif: 1, tema: "Algoritmos",
  desc: "Coloque as instruções em ordem, porque trocar dois passos muda tudo.",
  inimigo: { nome: "Desordem", forma: "cubos", cor: "#4aa3ff" },
  intro: [
    ["iris", "Esta é a ala doméstica do Laboratório. Aqui os robôs faziam café, regavam plantas, trocavam lâmpadas."],
    ["bit", "Hoje cedo um deles tentou servir o café antes de pegar a xícara. O chão ainda está quente."],
    ["iris", "A Desordem troca passos de lugar. Cada instrução sozinha está certa. A sequência é que está errada."],
  ],
  licao: [
    { t: "Sequência lógica", x: "Muitos passos **dependem** de outros. Não dá para calçar o tênis e depois a meia. Ao montar um algoritmo, pergunte de cada passo: o que precisa ter acontecido antes?" },
    { t: "Instruções completas", x: "Um passo esquecido trava tudo. Se o algoritmo diz “regue a planta” mas nunca diz “encha o regador”, a máquina vai inclinar um regador vazio e achar que terminou." },
    { t: "Resolver problemas", x: "Um bom roteiro: **1.** entenda o que entra e o que deve sair. **2.** liste os passos. **3.** coloque em ordem. **4.** teste como se você fosse a máquina, sem completar nada por conta própria." },
  ],
  exemplo: { x: "Um algoritmo de café em forma de código. A água esquenta antes de passar pelo pó, e a xícara vem antes de servir.", c: `print("Ferver a água")\nprint("Colocar o pó no filtro")\nprint("Passar a água pelo pó")\nprint("Pegar a xícara")\nprint("Servir o café")` },
  desafios: [
    { k: "order", q: "Monte o algoritmo para regar uma planta.", linhas: ["Pegar o regador", "Encher o regador com água", "Ir até a planta", "Despejar a água na terra", "Guardar o regador"],
      regras: [[0, 1, "Não dá para encher o regador sem pegá-lo antes."], [1, 2, "Encha o regador antes de ir até a planta, senão você chega com ele vazio."], [2, 3, "É preciso estar junto da planta para regar."], [3, 4, "O regador só volta para o lugar depois do uso."], [1, 3, "Sem encher o regador, não há água para despejar."]],
      p: "Cada passo prepara o próximo: pegar, encher, chegar, regar, guardar.", d: "O que você precisa ter nas mãos antes de qualquer outra coisa?" },
    { k: "bug", simples: true, q: "Este algoritmo para atravessar a rua tem um passo perigoso. Encontre-o.", code: "Parar na calçada\nEsperar o sinal de pedestres abrir\nAtravessar a rua\nOlhar para os dois lados\nChegar à outra calçada", linha: 4, deve: "Uma travessia segura.",
      p: "Olhar para os dois lados só protege se acontecer antes de atravessar. O passo está certo, mas na posição errada.", fix: ["Mover para antes de “Atravessar a rua”", "Apagar o passo", "Mover para o fim"], fixp: ["", "Sem olhar, a travessia fica ainda mais perigosa.", "Olhar depois de atravessar não protege ninguém."], d: "Leia como uma máquina: em que momento ela olha para os lados?" },
    { k: "robot", q: "Pegue as duas células de energia e chegue ao portal. “Pegar” só funciona em cima da célula.", mapa: ["S.*.", "###.", "G*.."], dir: "d", blocos: ["av", "dir", "esq", "pegar"], max: 13, sol: ["av", "av", "pegar", "av", "dir", "av", "av", "dir", "av", "av", "pegar", "av"],
      p: "Pegar antes de chegar à célula falha, e sair sem pegar deixa a energia para trás. A ordem das instruções é o que faz funcionar.", d: "Ande até ficar em cima da célula, pegue, e só então continue." },
    { k: "order", q: "Organize a troca de uma lâmpada com segurança.", linhas: ["Desligar a energia no disjuntor", "Esperar a lâmpada esfriar", "Retirar a lâmpada queimada", "Encaixar a lâmpada nova", "Religar a energia", "Testar o interruptor"],
      regras: [[0, 1, "Primeiro desligue a energia. Segurança vem antes de tudo."], [0, 2, "Nunca mexa na lâmpada com a energia ligada."], [1, 2, "Uma lâmpada recém-apagada queima a mão. Espere esfriar."], [2, 3, "O soquete ainda está ocupado pela lâmpada velha."], [3, 4, "Religar a energia com o soquete aberto é perigoso."], [4, 5, "Sem energia, o teste não diz nada."]],
      p: "Segurança, espera, retirada, encaixe, energia, teste. Cada etapa só é possível ou segura depois da anterior.", d: "O primeiro passo protege você. O último confirma que deu certo." },
  ],
  fim: "Os robôs voltaram a trabalhar. O primeiro café saiu quente, na xícara, e no momento certo.",
},
{
  n: 4, mundo: 1, nome: "Variáveis e dados", dif: 2, tema: "Variáveis",
  desc: "Guarde informações em caixas com nome e conheça os tipos de dados.",
  inimigo: { nome: "Amnésia", forma: "fantasma", cor: "#7d8bff" },
  intro: [
    ["bit", "Oi! Eu sou o Bit. Prazer em… espera. A gente já se conhece?"],
    ["iris", "Cuidado, é a Amnésia. Ela apaga tudo o que não foi guardado com nome."],
    ["iris", "Programas lembram das coisas usando variáveis. Vamos dar ao Bit uma memória que ela não alcança."],
  ],
  licao: [
    { t: "O que é uma variável", x: "Uma **variável** é um espaço na memória com um nome. O sinal `=` **guarda** o valor da direita no nome da esquerda. Leia `energia = 80` como “energia recebe 80”.", c: `energia = 80\nprint(energia)` },
    { t: "O valor pode mudar", x: "Ao guardar um novo valor, o antigo desaparece. Por isso se chama variável. A conta à direita é feita primeiro, com o valor antigo, e só depois o resultado é guardado.", c: `energia = 80\nenergia = energia + 10\nprint(energia)` },
    { t: "Tipos de dados", x: "**int**: números inteiros, como `42`. **float**: números com casas decimais, como `3.5` (com ponto). **str**: textos, sempre entre aspas, como `\"Bit\"`. **bool**: só `True` ou `False`. Atenção: `\"42\"` com aspas é um texto, não um número." },
  ],
  exemplo: { x: "Acompanhe a memória ao lado. Repare que print(energia) mostra o valor guardado, e não a palavra “energia”.", c: `nome = "Bit"\nenergia = 50\nligado = True\nprint(nome)\nenergia = energia + 25\nprint(energia)` },
  desafios: [
    { k: "sort", mono: true, q: "Guarde cada valor na caixa do tipo certo.", caixas: ["int", "float", "str", "bool"], itens: [
      ["42", 0, "Número inteiro."], ["3.14", 1, "Tem casas decimais."], ['"Íris"', 2, "Está entre aspas, então é texto."], ["True", 3, "Verdadeiro ou falso é bool."],
      ['"100"', 2, "Parece número, mas as aspas fazem dele um texto."], ["-7", 0, "Números negativos também são inteiros."], ["2.0", 1, "O ponto decimal já faz dele um float."], ["False", 3, "É um dos dois únicos valores bool."]],
      p: "Com aspas é str. True ou False é bool. Com ponto decimal é float. Número sem ponto é int.", d: "Olhe primeiro as aspas, depois o ponto decimal." },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `moedas = 5\nmoedas = 8\nprint(moedas)`, p: "A segunda linha substitui o valor 5 por 8. Uma variável guarda só o último valor.", d: "Uma caixa, um valor. Qual foi o último a entrar?" },
      { k: "predict", q: "O que este código mostra?", code: `vidas = 3\nextra = 2\nvidas = vidas + extra\nprint(vidas)`, p: "À direita do = a conta usa o valor antigo: 3 + 2 = 5. Depois 5 é guardado em vidas.", d: "Faça a conta da direita antes de guardar." },
      { k: "predict", q: "O que este código mostra?", code: `a = 10\nb = a\na = 4\nprint(b)`, p: "b recebeu uma cópia do valor 10. Mudar a depois não muda b.", d: "O que b guardou no momento em que foi criado?" }] },
    { k: "fill", q: "Complete a ficha do Bit para a tela mostrar: Bit 100 True", code: `nome = ▢\nenergia = ▢\nativo = ▢\nprint(nome, energia, ativo)`, banco: [`"Bit"`, "Bit", "100", "True", `"energia"`], sol: [`"Bit"`, "100", "True"],
      p: "Textos precisam de aspas: Bit sem aspas seria procurado como nome de variável. Números e True vão sem aspas.", d: "Qual dos três é um texto?" },
    { k: "trace", q: "Este código troca os valores de a e b usando uma variável auxiliar. Faça o teste de mesa: preencha quanto vale cada variável depois de cada linha.", code: `a = 7\nb = 2\naux = a\na = b\nb = aux`, linhas: [3, 4, 5], cols: ["a", "b", "aux"],
      p: "aux guarda o 7 antes que a seja sobrescrita. Sem ela, o valor original de a se perderia.", d: "Uma linha muda só a variável à esquerda do =. As outras continuam iguais." },
  ],
  fim: "A Amnésia evaporou. Bit agora guarda o seu nome numa variável que ninguém apaga: amigo = \"{nome}\".",
},
{
  n: 5, mundo: 1, nome: "Operadores matemáticos", dif: 2, tema: "Operadores",
  desc: "Calcule, compare e descubra por que a ordem das contas importa.",
  inimigo: { nome: "Calculábio", forma: "prisma", cor: "#b36bff" },
  intro: [
    ["iris", "Esta é a última sala do Laboratório. O Calculábio guarda o primeiro fragmento do Código-Fonte."],
    ["bit", "Ele disse que 2 + 3 * 4 é 20. Eu quase acreditei. Ele falou com muita confiança."],
    ["iris", "Então mostre a ele como uma máquina calcula de verdade."],
  ],
  licao: [
    { t: "Fazendo contas", x: "`+` soma, `-` subtrai, `*` multiplica e `/` divide. A divisão com `/` sempre dá um float: `10 / 2` é `5.0`. Há mais dois operadores úteis: `//` dá só a parte inteira da divisão, e `%` dá o **resto**.", c: `print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)` },
    { t: "A ordem das contas", x: "Primeiro os **parênteses**, depois `*`, `/`, `//` e `%`, e por último `+` e `-`. Empatou? Da esquerda para a direita.", c: `print(2 + 3 * 4)\nprint((2 + 3) * 4)` },
    { t: "Comparando valores", x: "Os **operadores relacionais** fazem uma pergunta e respondem `True` ou `False`: `==` igual, `!=` diferente, `>` maior, `<` menor, `>=` maior ou igual, `<=` menor ou igual. Não confunda: `=` guarda um valor, `==` compara dois.", c: `print(5 > 3)\nprint(4 == 5)\nprint(6 != 5)` },
  ],
  exemplo: { x: "Um carregamento de 17 células em caixas de 5. Quantas caixas cheias e quantas células sobram?", c: `celulas = 17\ncaixas = celulas // 5\nsobra = celulas % 5\nprint(caixas)\nprint(sobra)\nprint(sobra == 0)` },
  desafios: [
    { vs: [
      { k: "predict", q: "Quanto dá?", code: `print(2 + 5 * 3)`, p: "A multiplicação vem antes: 5 * 3 = 15, e 2 + 15 = 17.", d: "Qual conta tem prioridade?" },
      { k: "predict", q: "Quanto dá?", code: `print((4 + 2) * 3 - 1)`, p: "Parênteses primeiro: 6. Depois 6 * 3 = 18. Por fim 18 - 1 = 17.", d: "Comece pelo que está entre parênteses." },
      { k: "predict", q: "Quanto dá?", code: `print(20 - 2 * 4 + 1)`, p: "2 * 4 = 8. Depois, da esquerda para a direita: 20 - 8 = 12 e 12 + 1 = 13.", d: "Resolva a multiplicação e depois siga da esquerda para a direita." }] },
    { vs: [
      { k: "predict", q: "Duas linhas de saída: escreva uma embaixo da outra.", code: `print(14 // 4)\nprint(14 % 4)`, p: "14 dividido por 4 cabe 3 vezes (12) e sobram 2.", d: "Quantos grupos de 4 cabem em 14? Quanto sobra?" },
      { k: "predict", q: "Duas linhas de saída: escreva uma embaixo da outra.", code: `print(23 // 5)\nprint(23 % 5)`, p: "23 dividido por 5 cabe 4 vezes (20) e sobram 3.", d: "Quantos grupos de 5 cabem em 23? Quanto sobra?" },
      { k: "predict", q: "Duas linhas de saída: escreva uma embaixo da outra.", code: `print(18 // 6)\nprint(18 % 6)`, p: "18 dividido por 6 cabe 3 vezes exatas, então o resto é 0.", d: "Se a divisão é exata, quanto sobra?" }] },
    { k: "fill", q: "Escolha os operadores para o resultado ser 14.", code: `print(8 ▢ 3 ▢ 2)`, banco: ["+", "-", "*", "//"], sol: ["+", "*"],
      p: "3 * 2 é feito primeiro e dá 6. Depois 8 + 6 = 14.", d: "Lembre que a multiplicação é feita antes da soma." },
    { k: "quiz", q: "Qual linha pergunta se a energia é igual a 100?", o: [["energia == 100", "Dois iguais comparam e respondem True ou False."], ["energia = 100", "Um igual só guarda 100 na variável. Não pergunta nada."], ["energia => 100", "Esta ordem não existe. Maior ou igual se escreve >=."], ['energia == "100"', "Compara com um texto. Um número nunca é igual a um texto."]], mono: true,
      p: "= guarda, == compara.", d: "Perguntar e guardar usam sinais diferentes." },
    { k: "blitz", q: "Verdadeiro ou falso? Acerte 8 comparações antes que o tempo acabe.", seg: 60, meta: 8, gerar: "rel", p: "Resolva a conta de cada lado e só depois compare. Em >= e <=, valores iguais também contam como True.", d: "Errar custa 3 segundos. Vale mais ler com calma do que chutar." },
  ],
  fim: "O Calculábio refez a conta, deu 14 e entregou o Fragmento da Sequência. As luzes do Laboratório acenderam uma a uma, na ordem certa.",
},

/* ======================================================= MUNDO 2 */
{
  n: 6, mundo: 2, nome: "Entrada e saída de dados", dif: 2, tema: "Entrada e saída",
  desc: "Faça o programa conversar com as pessoas usando input() e print().",
  inimigo: { nome: "Mudo", forma: "gosma", cor: "#3fb6ff" },
  intro: [
    ["iris", "Bem-vindo à Cidade Bivalente. Todas as portas daqui perguntam alguma coisa antes de abrir."],
    ["vega", "E quase ninguém sabe responder. Oi. Eu sou a Vega. Também vou até o Núcleo, e pretendo chegar primeiro."],
    ["bit", "Ela parece legal."],
    ["iris", "Foco, Bit. O Mudo desligou os terminais da cidade. Vamos religar a conversa."],
  ],
  licao: [
    { t: "Saída de dados", x: "`print()` leva informação do programa para a pessoa. Você pode mostrar vários valores separados por vírgula, e o Python coloca um espaço entre eles.", c: `pontos = 30\nprint("Você fez", pontos, "pontos")` },
    { t: "Entrada de dados", x: "`input()` faz o contrário: **para** o programa, espera a pessoa digitar e entrega o que foi digitado. Guarde em uma variável para não perder." , c: `nome = input("Seu nome: ")\nprint("Olá,", nome)` },
    { t: "input() sempre entrega texto", x: "Mesmo que a pessoa digite 7, o programa recebe `\"7\"`, um **str**. Para fazer contas, converta com `int()`. Sem isso, `\"7\" + \"3\"` vira `\"73\"`, porque somar textos é colar um no outro.", c: `idade = int(input("Idade: "))\nprint(idade + 1)` },
  ],
  exemplo: { x: "A pessoa digitou Lia e depois 15. Veja a linha em que o texto vira número.", entradas: ["Lia", "15"], c: `nome = input("Nome: ")\nidade = int(input("Idade: "))\nproxima = idade + 1\nprint(nome, "fará", proxima, "anos")` },
  desafios: [
    { k: "order", codigo: true, entradas: [["Nina"], ["Caio"]], q: "Religue o terminal da portaria: ele pergunta o nome, guarda a resposta e dá boas-vindas.", linhas: [`print("Qual é o seu nome?")`, `nome = input()`, `print("Bem-vindo,", nome)`],
      p: "Primeiro a pergunta, depois a leitura, por último o uso. A variável nome só existe depois do input().", d: "Dá para usar o nome antes de ler?" },
    { vs: [
      { k: "predict", q: "A pessoa digita 4 e depois 5. O que aparece?", entradas: ["4", "5"], code: `a = input()\nb = input()\nprint(a + b)`, p: 'input() entrega textos. "4" + "5" cola os dois e dá 45.', d: "Que tipo de dado o input() entrega?" },
      { k: "predict", q: "A pessoa digita 4 e depois 5. O que aparece agora?", entradas: ["4", "5"], code: `a = int(input())\nb = int(input())\nprint(a + b)`, p: "Com int(), os textos viram números: 4 + 5 = 9.", d: "Repare no int() em volta do input()." },
      { k: "predict", q: "A pessoa digita 3. O que aparece?", entradas: ["3"], code: `x = input()\nprint(x * 2)`, p: 'x é o texto "3". Multiplicar um texto por 2 repete o texto: 33.', d: "x é número ou texto?" }] },
    { k: "fill", q: "Monte um terminal que lê um preço inteiro e mostra o dobro.", code: `preco = ▢(▢())\n▢("Dobro:", preco * 2)`, banco: ["int", "input", "print", "str"], sol: ["int", "input", "print"], entradas: [["7"], ["20"]],
      p: "De dentro para fora: input() lê o texto, int() converte em número, e print() mostra o resultado.", d: "A função de dentro é executada primeiro. Quem precisa vir antes: ler ou converter?" },
    { k: "bug", q: "O terminal deveria somar as vagas de dois andares. Encontre a linha com erro.", code: `print("Vagas por andar:")\nandar1 = int(input())\nandar2 = input()\nprint(andar1 + andar2)`, entradas: ["3", "2"], linha: 3, deve: "5",
      p: "andar2 ficou como texto, e não dá para somar um número com um texto. O erro aparece na linha 4, mas nasce na linha 3.", fix: ["andar2 = int(input())", "andar2 = print()", 'andar2 = "input()"'], fixp: ["", "print() mostra dados, não lê.", "Entre aspas, input() é só um texto e nada é lido."], d: "O computador reclama da soma, mas qual das duas variáveis não é número?" },
    { k: "write", q: "Sua vez de digitar. Leia o nome da pessoa e mostre: Olá, seguido do nome.", ini: "nome = input()\n", sol: `nome = input()\nprint("Olá,", nome)`, testes: [{ i: ["Lia"] }, { i: ["Davi"] }],
      p: "Use a variável nome sem aspas. Entre aspas, a tela mostraria a palavra “nome”.", d: "Use print() com dois itens separados por vírgula: o texto \"Olá,\" e a variável nome." },
  ],
  fim: "Os terminais acenderam de uma vez. A cidade inteira disse bom dia, inclusive uma máquina de refrigerante.",
},
{
  n: 7, mundo: 2, nome: "Operadores lógicos", dif: 2, tema: "Lógica booleana",
  desc: "Ligue circuitos com and, or e not para abrir as portas da cidade.",
  inimigo: { nome: "Curto", forma: "prisma", cor: "#26d3ff" },
  intro: [
    ["bit", "A usina da cidade. Faíscas. Adoro faíscas. Não adoro estas."],
    ["iris", "O Curto invadiu as portas lógicas. Cada uma recebe sinais e decide se deixa a energia passar."],
    ["vega", "Dica de graça: and é exigente, or é tranquilo e not é do contra."],
  ],
  licao: [
    { t: "and: todos precisam ser True", x: "`A and B` só é `True` quando **os dois** são `True`. Para entrar no cinema você precisa do ingresso **e** do documento.", c: `print(True and True)\nprint(True and False)` },
    { t: "or: basta um", x: "`A or B` é `True` quando **pelo menos um** é `True`. Só dá `False` se os dois forem `False`. Para pagar, serve cartão **ou** dinheiro, e ter os dois também serve.", c: `print(True or False)\nprint(False or False)` },
    { t: "not: inverte", x: "`not A` troca `True` por `False` e vice-versa. Quando aparecem juntos, a ordem é: `not`, depois `and`, depois `or`. Na dúvida, use parênteses.", c: `print(not True)\nprint(not False and True)` },
  ],
  exemplo: { x: "A porta abre para quem tem crachá e não está bloqueado.", c: `cracha = True\nbloqueado = False\npode = cracha and not bloqueado\nprint(pode)\nbloqueado = True\npode = cracha and not bloqueado\nprint(pode)` },
  desafios: [
    { k: "circuit", q: "Ligue e desligue as chaves para a energia chegar à lâmpada.", ent: ["A", "B"], saidas: [["Porta", "A and not B", true]], p: "and exige os dois lados True. Como B passa por um not, B precisa estar desligada para virar True.", d: "O que o not faz com uma chave desligada?" },
    { vs: [
      { k: "predict", q: "O que aparece na tela?", code: `sol = True\nchuva = False\nprint(sol and chuva)\nprint(sol or chuva)`, p: "and precisa dos dois: False. or precisa de um só: True.", d: "São duas linhas de saída, cada uma True ou False." },
      { k: "predict", q: "O que aparece na tela?", code: `a = False\nb = True\nprint(not a)\nprint(not a and not b)`, p: "not False é True. Depois, True and False é False.", d: "Resolva cada not antes do and." },
      { k: "predict", q: "O que aparece na tela?", code: `x = 7\nprint(x > 5 and x < 10)\nprint(x < 5 or x == 8)`, p: "7 > 5 e 7 < 10 são ambos True, então True. 7 < 5 e 7 == 8 são ambos False, então False.", d: "Resolva cada comparação e depois junte." }] },
    { k: "circuit", q: "Este tem três chaves. Faça a energia passar.", ent: ["A", "B", "C"], saidas: [["Elevador", "(A or B) and not A and C", true]], p: "not A exige A desligada. Com A desligada, o or precisa de B ligada. E o and final ainda exige C.", d: "Comece pelo not: ele já decide o valor de A." },
    { k: "circuit", q: "Agora acenda as duas lâmpadas ao mesmo tempo.", ent: ["A", "B", "C"], saidas: [["Trem", "(A and B) or C", true], ["Ponte", "not C", true]], p: "A Ponte exige C desligada. Sem C, o Trem depende de A e B ligadas.", d: "A Ponte tem só uma forma de acender. Resolva ela primeiro." },
    { k: "blitz", q: "Acerte 8 expressões lógicas antes que o Curto recarregue.", seg: 60, meta: 8, gerar: "log", p: "and: só True com tudo True. or: só False com tudo False. not: inverte.", d: "Num and, achou um False? A resposta é False. Num or, achou um True? A resposta é True." },
  ],
  fim: "A usina voltou. Da janela, a Vega acenou de um trem que você acabou de ligar.",
},
{
  n: 8, mundo: 2, nome: "Estruturas condicionais", dif: 2, tema: "Condicionais",
  desc: "Ensine o programa a escolher caminhos com if, elif e else.",
  inimigo: { nome: "Encruzilhada", forma: "cubos", cor: "#4f7bff" },
  intro: [
    ["iris", "Até aqui nossos programas seguiram em linha reta. Esta avenida tem bifurcações."],
    ["bit", "Ontem eu fiquei três horas parado num cruzamento. Ninguém me disse o que fazer se o sinal estivesse amarelo."],
    ["iris", "Hoje você vai dizer."],
  ],
  licao: [
    { t: "if: se", x: "O bloco recuado só é executado **se** a condição for `True`. Repare nos dois pontos no fim e nos espaços no começo da linha de dentro: é o **recuo** que diz o que pertence ao `if`.", c: `energia = 15\nif energia < 20:\n    print("Bateria fraca")\nprint("Fim")` },
    { t: "else: senão", x: "O `else` é o outro caminho. Ele não tem condição: pega **tudo o que sobrou**. Um dos dois blocos sempre é executado, nunca os dois.", c: `energia = 80\nif energia < 20:\n    print("Recarregar")\nelse:\n    print("Seguir viagem")` },
    { t: "elif: senão, se", x: "Em muitas linguagens escreve-se `else if`. Em Python é `elif`. As condições são testadas **de cima para baixo**, e só o **primeiro** bloco verdadeiro é executado. O resto é ignorado.", c: `sinal = "amarelo"\nif sinal == "verde":\n    print("Siga")\nelif sinal == "amarelo":\n    print("Atenção")\nelse:\n    print("Pare")` },
  ],
  exemplo: { x: "Passo a passo, veja quais linhas o programa visita e quais ele pula.", c: `nota = 7\nif nota >= 9:\n    print("Excelente")\nelif nota >= 6:\n    print("Aprovado")\nelse:\n    print("Tente de novo")\nprint("Fim da análise")` },
  desafios: [
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `senha = 1234\nif senha == 4321:\n    print("Aberto")\nelse:\n    print("Negado")`, p: "1234 == 4321 é False, então o programa pula o if e entra no else.", d: "A condição do if é True ou False?" },
      { k: "predict", q: "O que este código mostra?", code: `temp = 30\nif temp > 25:\n    print("Quente")\nprint("Fim")`, p: "30 > 25 é True, então mostra Quente. A última linha não está recuada, então sempre é executada.", d: "print(\"Fim\") está dentro ou fora do if?" },
      { k: "predict", q: "O que este código mostra?", code: `n = 10\nif n > 10:\n    print("A")\nelif n == 10:\n    print("B")\nelse:\n    print("C")`, p: "10 > 10 é False. 10 == 10 é True, então mostra B e ignora o resto.", d: "10 é maior que 10?" }] },
    { k: "fill", q: "Monte o semáforo: verde mostra Siga, amarelo mostra Atenção, qualquer outra cor mostra Pare.", code: `cor = input()\n▢ cor == "verde":\n    print("Siga")\n▢ cor == "amarelo":\n    print("Atenção")\n▢:\n    print("Pare")`, banco: ["if", "elif", "else", "while", "print"], sol: ["if", "elif", "else"], entradas: [["verde"], ["amarelo"], ["vermelho"]],
      p: "O primeiro teste é sempre if. Os testes seguintes são elif. O que sobra é else, que não leva condição.", d: "Só um deles não tem condição ao lado." },
    { k: "order", codigo: true, entradas: [["25"], ["5"]], q: "Organize: quem tem 12 anos ou mais entra; quem tem menos precisa de companhia.", linhas: [`idade = int(input())`, `if idade >= 12:`, `    print("Pode entrar")`, `else:`, `    print("Só com responsável")`],
      p: "Leia a idade, teste, e deixe cada mensagem recuada logo abaixo do caminho a que pertence.", d: "As linhas recuadas precisam ficar logo abaixo de um if ou de um else." },
    { k: "bug", q: "Quem tira 10 deveria receber “Excelente”, mas recebe “Aprovado”. Que linha precisa mudar?", code: `nota = 10\nif nota >= 6:\n    print("Aprovado")\nelif nota >= 9:\n    print("Excelente")\nelse:\n    print("Reprovado")`, linha: 2, deve: "Excelente",
      p: "10 já é maior que 6, então o primeiro teste pega todo mundo e o elif nunca é alcançado. A condição da linha 2 precisa deixar passar quem tirou 9 ou mais.", fix: ["if nota >= 6 and nota < 9:", "if nota > 6:", "if nota == 6:"], fixp: ["", "10 também é maior que 6. Nada muda.", "Agora quem tira 7 ou 8 cairia em Reprovado."], d: "Siga o 10 de cima para baixo. Em que linha ele para?" },
  ],
  fim: "Os cruzamentos voltaram a fluir. Bit atravessou a avenida quatro vezes só porque agora sabe como.",
},
{
  n: 9, mundo: 2, nome: "Tomada de decisão", dif: 3, tema: "Condicionais",
  desc: "Combine condições e programe a triagem da alfândega.",
  inimigo: { nome: "Burocrata", forma: "fantasma", cor: "#6f5bff" },
  intro: [
    ["vega", "A alfândega está parada. O Burocrata nega todo mundo, porque ninguém escreveu a regra direito."],
    ["iris", "Precisamos de condições que olhem mais de uma coisa ao mesmo tempo."],
    ["vega", "Vou dizer uma vez só: você até que é bom nisso."],
  ],
  licao: [
    { t: "Condições múltiplas", x: "Junte comparações com `and` e `or` para criar regras mais precisas. Para verificar uma **faixa**, use dois testes com `and`.", c: `idade = 15\nif idade >= 12 and idade <= 17:\n    print("Adolescente")` },
    { t: "Os limites importam", x: "`> 18` deixa o 18 de fora. `>= 18` inclui o 18. A maior parte dos erros em condições mora exatamente no limite. Teste sempre o valor da fronteira, um antes e um depois." },
    { t: "if dentro de if", x: "Um bloco pode ter outro `if` dentro. O de dentro só é avaliado quando o de fora é `True`.", c: `tem_convite = True\nidade = 10\nif tem_convite:\n    if idade >= 12:\n        print("Entra")\n    else:\n        print("Entra com adulto")\nelse:\n    print("Sem convite")` },
  ],
  exemplo: { x: "Um desconto vale para crianças e para quem tem 60 anos ou mais. Repare no uso do or.", c: `idade = 64\npreco = 40\nif idade < 12 or idade >= 60:\n    preco = preco // 2\nprint(preco)` },
  desafios: [
    { k: "rule", q: "Programe o portão: entra quem tem 16 anos ou mais e também tem crachá.", campos: [["idade", [15, 16, 18]], ["cracha", "bool"]], sol: ["idade", ">=", 16, "and", "cracha", "==", "True"], casos: [
      ["Lia", { idade: 16, cracha: true }, true], ["Davi", { idade: 15, cracha: true }, false], ["Sara", { idade: 22, cracha: false }, false], ["Otto", { idade: 40, cracha: true }, true], ["Nico", { idade: 12, cracha: false }, false]],
      p: "“E também” pede and. “16 ou mais” inclui o 16, então é >=.", d: "A Lia tem exatamente 16 anos e deve entrar." },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `idade = 18\nmulta = True\nif idade >= 18:\n    if multa:\n        print("Pague antes")\n    else:\n        print("Liberado")\nelse:\n    print("Menor")`, p: "18 >= 18 é True, então entra no if de fora. multa é True, então mostra Pague antes.", d: "18 satisfaz >= 18?" },
      { k: "predict", q: "O que este código mostra?", code: `peso = 23\nif peso > 23:\n    print("Excesso")\nelif peso > 10 and peso <= 23:\n    print("Despachar")\nelse:\n    print("Mão")`, p: "23 > 23 é False. 23 > 10 e 23 <= 23 são ambos True, então mostra Despachar.", d: "Olhe bem o limite 23 em cada comparação." },
      { k: "predict", q: "O que este código mostra?", code: `hora = 22\nvip = False\nif hora < 20 or vip:\n    print("Aberto")\nelse:\n    print("Fechado")`, p: "22 < 20 é False e vip é False. Um or com tudo False dá False, então vai para o else.", d: "Para o or ser True, basta um lado. Algum é True?" }] },
    { k: "rule", q: "Alarme da estufa: deve tocar quando a temperatura estiver abaixo de 10 ou acima de 30.", campos: [["temp", [10, 20, 30]]], sol: ["temp", "<", 10, "or", "temp", ">", 30], casos: [
      ["8 graus", { temp: 8 }, true], ["10 graus", { temp: 10 }, false], ["22 graus", { temp: 22 }, false], ["30 graus", { temp: 30 }, false], ["35 graus", { temp: 35 }, true]],
      p: "Nenhuma temperatura é menor que 10 e maior que 30 ao mesmo tempo, então and nunca tocaria. É or. E os limites 10 e 30 não disparam, então os sinais são < e >.", d: "Uma temperatura consegue estar nos dois extremos ao mesmo tempo?", rot: ["Toca", "Silêncio"] },
    { k: "fill", q: "Classifique a bagagem: até 10 kg é leve, acima de 10 até 23 kg é média, acima disso é pesada.", code: `peso = int(input())\nif peso ▢ 10:\n    print("leve")\nelif peso ▢ 23:\n    print("média")\n▢:\n    print("pesada")`, banco: ["<=", "<=", ">", "==", "else", "elif"], sol: ["<=", "<=", "else"], entradas: [["10"], ["11"], ["23"], ["24"], ["3"]],
      p: "“Até 10” inclui o 10, logo <=. No elif, já sabemos que o peso passou de 10, então basta testar <= 23. O que sobra é else.", d: "“Até” inclui o próprio número." },
  ],
  fim: "A fila andou. O Burocrata carimbou o próprio pedido de aposentadoria, com todos os campos preenchidos.",
},
{
  n: 10, mundo: 2, nome: "O Guardião das Condições", dif: 3, tema: "Condicionais", chefe: "guardiao", vidas: 4,
  desc: "Batalha contra um portão vivo que só aceita raciocínio exato.",
  inimigo: { nome: "Guardião das Condições", forma: "guardiao", cor: "#3d7bff" },
  intro: [
    ["guardiao", "EU SOU A PORTA. SE VOCÊ FOR DIGNO, PASSA. SENÃO, VOLTA."],
    ["bit", "Ele fala em if e else. Literalmente."],
    ["guardiao", "VARIÁVEIS, OPERADORES, CONDIÇÕES. SEIS PROVAS. CADA RESPOSTA EXATA QUEBRA UMA DAS MINHAS TRAVAS."],
    ["iris", "Você já sabe tudo o que ele vai perguntar. Leia devagar, teste os limites e confie no seu raciocínio."],
  ],
  licao: [
    { t: "Revisão antes da batalha", x: "**Variáveis** guardam o último valor recebido. **Operadores**: parênteses, depois multiplicação e divisão, depois soma e subtração, depois comparações, depois `not`, `and`, `or`." },
    { t: "Como ler uma condição", x: "**1.** Troque cada variável pelo seu valor. **2.** Resolva as contas. **3.** Resolva as comparações. **4.** Junte com `and` e `or`. **5.** Só então decida o caminho. Você tem **4 vidas** nesta batalha." },
  ],
  exemplo: { x: "Treino: uma condição com conta, comparação e operador lógico. Resolva de cabeça antes de executar.", c: `forca = 6\nbonus = 2\ntotal = forca * bonus\nif total > 10 and not total == 15:\n    print("Golpe certeiro")\nelse:\n    print("Defendido")` },
  desafios: [
    { vs: [
      { k: "predict", tema: "Variáveis", q: "Primeira trava. O que o código mostra?", code: `trava = 4\nchave = trava * 2\ntrava = chave - 1\nprint(trava + chave)`, p: "chave = 8. trava = 8 - 1 = 7. A soma é 15.", d: "Anote o valor de cada variável a cada linha." },
      { k: "predict", tema: "Variáveis", q: "Primeira trava. O que o código mostra?", code: `x = 3\ny = x + 4\nx = y\nprint(x * 2 - y)`, p: "y = 7, x passa a valer 7. 7 * 2 - 7 = 7.", d: "Anote o valor de cada variável a cada linha." }] },
    { k: "circuit", tema: "Lógica booleana", q: "Segunda trava. Alimente os dois olhos do Guardião.", ent: ["A", "B", "C"], saidas: [["Olho 1", "A and (B or C)", true], ["Olho 2", "not B", true]], p: "O Olho 2 exige B desligada. Com B desligada, o or precisa de C. E o and exige A.", d: "Comece pelo Olho 2, que depende de uma chave só." },
    { k: "rule", q: "Terceira trava. O portão abre para quem tem força acima de 50 ou carrega a chave.", campos: [["forca", [49, 50, 51]], ["chave", "bool"]], sol: ["forca", ">", 50, "or", "chave", "==", "True"], casos: [
      ["Ana", { forca: 50, chave: false }, false], ["Beto", { forca: 51, chave: false }, true], ["Cris", { forca: 20, chave: true }, true], ["Duda", { forca: 90, chave: true }, true], ["Edu", { forca: 10, chave: false }, false]],
      p: "Basta uma das duas coisas, então é or. “Acima de 50” não inclui o 50.", d: "A Ana tem exatamente 50 de força e deve ficar de fora." },
    { k: "fill", q: "Quarta trava. Dano zero se houver escudo; com ataque maior que 10, dano dobrado; senão, dano normal.", code: `ataque = int(input())\nescudo = input()\nif escudo ▢ "sim":\n    dano = 0\n▢ ataque ▢ 10:\n    dano = ataque * 2\nelse:\n    dano = ataque\nprint(dano)`, banco: ["==", "!=", ">", ">=", "elif", "else"], sol: ["==", "elif", ">"], entradas: [["12", "sim"], ["12", "não"], ["10", "não"], ["4", "não"]],
      p: "O escudo é testado com ==. O segundo teste só acontece se não há escudo, então é elif. “Maior que 10” não inclui o 10.", d: "O else não aceita condição. Então quem fica na segunda linha de teste?" },
    { k: "blitz", tema: "Operadores", q: "Quinta trava. O Guardião está acelerando: 10 acertos em 60 segundos.", seg: 60, meta: 10, gerar: "misto", p: "Resolva as contas, depois as comparações, depois and, or e not.", d: "Comece pelo lado mais fácil. Num and, um False já decide. Num or, um True já decide." },
    { k: "bug", q: "Última trava. O portão deveria abrir só para quem tem nível de 5 a 10. Com nível 12 ele abriu. Que linha está errada?", code: `nivel = 12\naberto = False\nif nivel >= 5 or nivel <= 10:\n    aberto = True\nprint(aberto)`, linha: 3, deve: "False",
      p: "Com or, qualquer número passa: 12 >= 5 já é True. Uma faixa exige que os dois limites sejam respeitados ao mesmo tempo, e isso é and.", fix: ["if nivel >= 5 and nivel <= 10:", "if nivel >= 5:", "if nivel > 5 or nivel < 10:"], fixp: ["", "12 também é maior ou igual a 5. O portão continuaria abrindo.", "O or continua deixando qualquer número passar."], d: "Pense no número 12. Qual das duas comparações deixou ele entrar?" },
  ],
  fim: "“CONDIÇÃO SATISFEITA.” O Guardião se abriu ao meio e, pela primeira vez em séculos, descansou. Atrás dele brilhava o Fragmento da Decisão.",
},

/* ======================================================= MUNDO 3 */
{
  n: 11, mundo: 3, nome: "Introdução aos laços", dif: 2, tema: "Laços",
  desc: "Troque cem linhas iguais por duas e economize a bateria do Bit.",
  inimigo: { nome: "Eco", forma: "fantasma", cor: "#a05bff" },
  intro: [
    ["iris", "Estação Órbita. Cada anel daqui repete uma tarefa: girar, limpar, medir, girar de novo."],
    ["bit", "Um dos robôs tem um programa com oitocentas linhas escrito “avançar”. Oitocentas. Eu contei."],
    ["vega", "Quem copia e cola oitocentas vezes merece o Eco. Vamos ensinar a estação a repetir do jeito certo."],
  ],
  licao: [
    { t: "Repetir sem copiar", x: "Uma **estrutura de repetição**, ou **laço**, executa o mesmo bloco várias vezes. Você escreve a instrução uma vez e diz quantas vezes, ou até quando, ela se repete.", c: `for volta in range(3):\n    print("Girar anel")` },
    { t: "O que fica dentro do laço", x: "Só se repete o que está **recuado**. A linha sem recuo é executada uma única vez, depois que o laço termina. Cada repetição se chama **iteração**.", c: `for volta in range(2):\n    print("Limpar")\nprint("Fim")` },
    { t: "Dois jeitos de repetir", x: "`for` é para quando você **sabe quantas vezes**. `while` é para quando você repete **enquanto algo for verdade**, sem saber quantas vezes será. Vamos estudar cada um nas próximas fases." },
  ],
  exemplo: { x: "Acompanhe: o programa volta para a linha do for a cada iteração, até acabar.", c: `for volta in range(3):\n    print("Avançar")\n    print("Medir")\nprint("Relatório enviado")` },
  desafios: [
    { vs: [
      { k: "predict", q: "Escreva a saída, uma linha embaixo da outra.", code: `for i in range(2):\n    print("bip")\nprint("fim")`, p: "O bloco recuado se repete 2 vezes. O fim está fora do laço e aparece uma vez só.", d: "Qual dos print está dentro do laço?" },
      { k: "predict", q: "Escreva a saída, uma linha embaixo da outra.", code: `print("já")\nfor i in range(3):\n    print("gira")`, p: "Primeiro já, uma vez. Depois gira, três vezes.", d: "A primeira linha está antes do laço." }] },
    { k: "robot", q: "O portal está a 8 casas, e você só pode usar 2 blocos. Coloque “avançar” dentro do “repetir”.", mapa: ["S.......G"], dir: "d", blocos: ["av", "rep"], max: 2, sol: [["rep", 8, ["av"]]],
      p: "Um laço de 8 repetições com um avançar dentro faz o trabalho de 8 blocos.", d: "Adicione o “repetir”, ajuste o número e toque em “avançar” com o laço selecionado." },
    { k: "quiz", q: "Em qual situação um laço ajuda mais?", o: [["Enviar o mesmo aviso para 500 passageiros", "A mesma ação se repete 500 vezes. É trabalho para um laço."], ["Mostrar o nome da estação uma vez", "Acontece uma vez só. Não há o que repetir."], ["Escolher entre abrir ou fechar a porta", "Escolher entre caminhos é trabalho para o if."], ["Guardar a idade de uma pessoa", "Para guardar um dado basta uma variável."]],
      p: "Laço é para repetição, if é para escolha, variável é para memória.", d: "Procure a tarefa que se repete." },
    { k: "robot", q: "Uma escada. Encontre o pedaço que se repete e use no máximo 5 blocos.", mapa: ["S.###", "#..##", "##..#", "###..", "####G"], dir: "d", blocos: ["av", "dir", "esq", "rep"], max: 5, sol: [["rep", 4, ["av", "dir", "av", "esq"]]],
      p: "Cada degrau é igual: avançar, virar à direita, avançar, virar à esquerda. Repetindo o degrau 4 vezes, a escada acaba.", d: "Escreva só o primeiro degrau. No fim dele o Bit precisa olhar para a direita de novo." },
  ],
  fim: "O Eco repetiu o próprio nome cada vez mais baixo, até sumir. Um laço que sabe terminar.",
},
{
  n: 12, mundo: 3, nome: "While", dif: 3, tema: "Laços",
  desc: "Repita enquanto a condição for verdadeira, e garanta que ela mude.",
  inimigo: { nome: "Insônia", forma: "novelo", cor: "#7b4bff" },
  intro: [
    ["bit", "Este corredor tem quantos metros? O mapa diz “vários”."],
    ["iris", "Quando não sabemos quantas vezes repetir, usamos while. Enquanto houver caminho, ande."],
    ["iris", "A Insônia vive dos laços que nunca terminam. Não dê a ela nenhum."],
  ],
  licao: [
    { t: "while: enquanto", x: "O `while` testa a condição. Se for `True`, executa o bloco e **volta para testar de novo**. Quando der `False`, o programa segue adiante.", c: `energia = 3\nwhile energia > 0:\n    print(energia)\n    energia = energia - 1\nprint("Desligando")` },
    { t: "As três peças", x: "Todo `while` precisa de: **1.** um valor inicial antes do laço, **2.** uma condição, e **3.** algo **dentro** do laço que mude esse valor. Se faltar a terceira peça, a condição nunca vira `False` e o laço é infinito." },
    { t: "O bloco pode nem executar", x: "A condição é testada **antes** da primeira volta. Se ela já começa `False`, o bloco é pulado por completo.", c: `fila = 0\nwhile fila > 0:\n    print("Atender")\n    fila = fila - 1\nprint("Fila vazia")` },
  ],
  exemplo: { x: "O tanque enche de 4 em 4 até chegar a 10 ou mais. Repare que ele passa do 10: a condição só é verificada no começo de cada volta.", c: `tanque = 0\nwhile tanque < 10:\n    tanque = tanque + 4\n    print(tanque)\nprint("Cheio")` },
  desafios: [
    { vs: [
      { k: "predict", q: "Escreva a saída, uma linha por valor.", code: `x = 3\nwhile x > 0:\n    print(x)\n    x = x - 1`, p: "Mostra 3, 2, 1. Quando x chega a 0, a condição 0 > 0 é False e o laço para.", d: "O zero aparece na tela?" },
      { k: "predict", q: "Escreva a saída, uma linha por valor.", code: `x = 1\nwhile x < 10:\n    print(x)\n    x = x * 3`, p: "Mostra 1, 3, 9. Depois x vale 27, e 27 < 10 é False.", d: "x é multiplicado por 3 a cada volta." },
      { k: "predict", q: "Escreva a saída, uma linha por valor.", code: `x = 10\nwhile x >= 4:\n    x = x - 3\n    print(x)`, p: "x muda antes de ser mostrado: 7, depois 4, depois 1. Com 1 >= 4 False, o laço para.", d: "A conta acontece antes do print." }] },
    { k: "robot", q: "Os corredores têm tamanhos diferentes. Use “enquanto houver caminho” para atravessar todos.", mapa: ["S.....", "#####.", "#####.", "G....."], dir: "d", blocos: ["av", "dir", "enq_livre"], max: 8, sol: [["enq_livre", ["av"]], "dir", ["enq_livre", ["av"]], "dir", ["enq_livre", ["av"]]],
      p: "“Enquanto houver caminho: avançar” serve para qualquer corredor. O laço para sozinho na parede, e aí basta virar.", d: "Cada corredor é um laço com um avançar dentro. Entre eles, uma curva. Toque na linha “programa” para voltar a adicionar fora do laço." },
    { k: "fill", q: "Complete a contagem regressiva: a tela deve mostrar 5, 4, 3, 2, 1 e depois Decolar.", code: `t = ▢\nwhile t ▢ 0:\n    print(t)\n    t = t ▢ 1\nprint("Decolar")`, banco: ["5", "0", ">", ">=", "-", "+"], sol: ["5", ">", "-"],
      p: "Começa em 5, diminui 1 por volta e para quando t chega a 0. Com >= o zero também apareceria. Com + o laço não terminaria.", d: "O zero não pode aparecer. Que comparação deixa o zero de fora?" },
    { k: "trace", q: "Teste de mesa: quanto vale cada variável no fim de cada volta?", code: `n = 1\ntotal = 0\nwhile n <= 3:\n    total = total + n\n    n = n + 1`, volta: 3, cols: ["n", "total"],
      p: "total soma o n antigo, e só depois n aumenta. Volta 1: total 1, n 2. Volta 2: total 3, n 3. Volta 3: total 6, n 4.", d: "Primeiro some n em total. Depois aumente n." },
  ],
  fim: "A Insônia finalmente fechou os olhos. O corredor tinha 47 metros, e o seu programa nem precisou saber.",
},
{
  n: 13, mundo: 3, nome: "For", dif: 3, tema: "Laços",
  desc: "Controle começo, fim e passo do range() e acenda os painéis certos.",
  inimigo: { nome: "Passo em Falso", forma: "cubos", cor: "#c05bff" },
  intro: [
    ["vega", "Os painéis solares abrem em sequência. Um erro de um número e a estação apaga."],
    ["bit", "O erro de um número tem nome: erro por um. É o mais famoso de todos."],
    ["iris", "O range conta a partir do zero e para antes do fim. Guarde isso e o Passo em Falso não derruba você."],
  ],
  licao: [
    { t: "for com range(fim)", x: "`range(5)` gera 0, 1, 2, 3, 4. São **5 valores**, começando em **0** e parando **antes** do 5. A cada volta, a variável do laço recebe o próximo.", c: `for i in range(5):\n    print(i)` },
    { t: "range(início, fim)", x: "Com dois números você escolhe onde começa. O fim continua **de fora**: `range(2, 6)` gera 2, 3, 4, 5.", c: `for i in range(2, 6):\n    print(i)` },
    { t: "range(início, fim, passo)", x: "O terceiro número é o **passo**. `range(0, 10, 3)` gera 0, 3, 6, 9. Com passo negativo a contagem desce: `range(5, 0, -1)` gera 5, 4, 3, 2, 1.", c: `for i in range(6, 0, -2):\n    print(i)` },
  ],
  exemplo: { x: "A variável i muda sozinha a cada volta. Você não precisa somar 1 como no while.", c: `for i in range(1, 4):\n    print("Painel", i, "aberto")\nprint("Todos abertos")` },
  desafios: [
    { k: "lab", q: "Ajuste o range() para abrir os painéis marcados, na ordem.", n: 12, ini: [0, 3, 1], sol: [3, 8, 1], p: "O primeiro painel é o 3. O último é o 7, e como o fim fica de fora, o segundo número é 8.", d: "Para incluir o 7, o fim precisa ser o número seguinte." },
    { vs: [
      { k: "predict", q: "Escreva a saída, um valor por linha.", code: `for i in range(2, 5):\n    print(i)`, p: "Começa em 2 e para antes do 5: 2, 3, 4.", d: "O 5 entra ou fica de fora?" },
      { k: "predict", q: "Escreva a saída, um valor por linha.", code: `for i in range(3):\n    print(i * 2)`, p: "i vale 0, 1, 2. O dobro é 0, 2, 4.", d: "Com um número só, onde o range começa?" },
      { k: "predict", q: "Escreva a saída, um valor por linha.", code: `for i in range(1, 10, 4):\n    print(i)`, p: "De 4 em 4 a partir do 1: 1, 5, 9. O próximo seria 13, que passa do limite.", d: "O terceiro número é o tamanho do pulo." }] },
    { k: "lab", q: "Agora os painéis estão espaçados. Descubra o passo.", n: 12, ini: [0, 12, 1], sol: [2, 12, 3], p: "Os painéis são 2, 5, 8 e 11: começa em 2 e pula de 3 em 3. O fim pode ser 12.", d: "Qual é a distância entre um painel marcado e o próximo?" },
    { k: "lab", q: "Desta vez é preciso fechar de trás para a frente: 10, 8, 6, 4.", n: 12, ini: [10, 0, -1], sol: [10, 3, -2], p: "Começa em 10 e desce de 2 em 2, então o passo é -2. Para incluir o 4 e deixar o 2 de fora, o fim pode ser 3 ou 2.", d: "Para descer, o passo é negativo. O fim precisa ser menor que 4." },
    { k: "order", codigo: true, q: "Monte a tabuada do 3, de 3 x 1 até 3 x 4, com um título antes e “Fim” depois.", linhas: [`print("Tabuada do 3")`, `for i in range(1, 5):`, `    print("3 x", i, "=", 3 * i)`, `print("Fim")`],
      p: "O título fica antes do laço e o Fim depois, ambos sem recuo, porque aparecem uma vez só. A conta fica dentro.", d: "O que deve aparecer uma única vez fica fora do laço." },
  ],
  fim: "Doze painéis se abriram em sequência perfeita. A luz entrou na estação como se fosse a primeira manhã.",
},
{
  n: 14, mundo: 3, nome: "Contadores e acumuladores", dif: 3, tema: "Contadores e acumuladores",
  desc: "Conte, some e diminua dentro de laços para descobrir totais.",
  inimigo: { nome: "Vazamento", forma: "gosma", cor: "#8a4dff" },
  intro: [
    ["bit", "O reator perde energia. Entra um tanto, sai outro tanto, e o total não fecha."],
    ["iris", "O programa dele esquece a soma a cada volta. Precisamos de um acumulador que lembre."],
    ["vega", "Trouxe café. Para a Íris. Está bem, para você também."],
  ],
  licao: [
    { t: "Contador", x: "Um **contador** aumenta de valor fixo a cada vez que algo acontece. Isso se chama **incremento**. `cont += 1` é o mesmo que `cont = cont + 1`.", c: `cont = 0\nfor i in range(4):\n    cont += 1\nprint(cont)` },
    { t: "Decremento", x: "Quando o valor diminui, é um **decremento**: `vidas -= 1`. É o que acontece com as suas vidas quando você erra.", c: `vidas = 3\nvidas -= 1\nprint(vidas)` },
    { t: "Acumulador", x: "Um **acumulador** soma valores que podem ser diferentes a cada volta. Ele começa em 0 **antes** do laço. Se você o zerar dentro do laço, ele esquece tudo a cada volta.", c: `soma = 0\nfor i in range(1, 5):\n    soma += i\nprint(soma)` },
  ],
  exemplo: { x: "Contador e acumulador juntos: quantas leituras foram altas e qual é a soma delas?", c: `altas = 0\nsoma = 0\nfor leitura in [3, 9, 7]:\n    if leitura > 5:\n        altas += 1\n        soma += leitura\nprint(altas)\nprint(soma)` },
  desafios: [
    { k: "trace", q: "Teste de mesa: quanto valem i e soma no fim de cada volta?", code: `soma = 0\nfor i in range(2, 6):\n    soma += i`, volta: 2, cols: ["i", "soma"],
      p: "i vai de 2 a 5. soma acumula: 2, depois 2 + 3 = 5, depois 5 + 4 = 9, depois 9 + 5 = 14.", d: "Cada nova soma começa do total anterior." },
    { k: "bug", q: "O reator deveria mostrar 6 (1 + 2 + 3), mas mostra 3. Que linha está errada?", code: `for i in range(1, 4):\n    soma = 0\n    soma += i\nprint(soma)`, linha: 2, deve: "6",
      p: "A linha 2 está dentro do laço, então a soma volta a 0 em toda iteração e só o último valor sobrevive.", fix: ["Mover soma = 0 para antes do for", "Trocar soma = 0 por soma = 1", "Apagar a linha soma = 0"], fixp: ["", "A soma continuaria sendo apagada a cada volta.", "Sem valor inicial, soma += i falha: a variável ainda não existe."], d: "Quantas vezes a linha que zera a soma é executada?" },
    { k: "fill", q: "Conte quantos números pares existem de 1 a 10.", code: `pares = ▢\nfor n in range(1, ▢):\n    if n % 2 ▢ 0:\n        pares ▢ 1\nprint(pares)`, banco: ["0", "1", "10", "11", "==", "+=", "="], sol: ["0", "11", "==", "+="],
      p: "O contador começa em 0. Para incluir o 10, o fim é 11. Número par tem resto 0 na divisão por 2. E += 1 conta mais um; com = 1 o contador travaria em 1.", d: "O fim do range fica de fora, e o 10 precisa entrar." },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `total = 20\nfor i in range(3):\n    total -= 4\nprint(total)`, p: "São 3 decrementos de 4: 20 - 12 = 8.", d: "Quantas voltas o laço dá?" },
      { k: "predict", q: "O que este código mostra?", code: `p = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)`, p: "Acumulador de multiplicação: 1 × 1 × 2 × 3 × 4 = 24. Ele começa em 1, porque começar em 0 zeraria tudo.", d: "p multiplica por 1, 2, 3 e 4." }] },
    { k: "write", q: "Escreva o programa do reator: leia um número n e mostre a soma de 1 até n. Para n = 4, a resposta é 10.", ini: `n = int(input())\nsoma = 0\n`, sol: `n = int(input())\nsoma = 0\nfor i in range(1, n + 1):\n    soma += i\nprint(soma)`, testes: [{ i: ["4"] }, { i: ["1"] }, { i: ["10"] }], usa: [["\\b(for|while)\\b", "Use um laço (for ou while) para somar."]],
      p: "O laço vai de 1 até n, então o range termina em n + 1. O print fica fora do laço para mostrar só o total.", d: "Use for i in range(1, n + 1): e, dentro dele, soma += i. Depois, sem recuo, print(soma)." },
  ],
  fim: "O total fechou, até a última gota. O reator voltou a brilhar e a estação inteira parou de tremer.",
},
{
  n: 15, mundo: 3, nome: "O labirinto infinito", dif: 4, tema: "Laços", chefe: "serpente", vidas: 4,
  desc: "Enfrente a Serpente Loop, o laço que engoliu a própria saída.",
  inimigo: { nome: "Serpente Loop", forma: "serpente", cor: "#b04bff" },
  intro: [
    ["serpente", "Bem-vindo de volta. Bem-vindo de volta. Bem-vindo de volta."],
    ["bit", "Nós… já passamos por aqui?"],
    ["vega", "Eu estou presa neste corredor há duas horas. Ou dois minutos. Não dá para saber: ela não tem condição de parada."],
    ["iris", "Todo laço termina quando algo dentro dele muda. Encontre o que precisa mudar e a Serpente solta a própria cauda."],
  ],
  licao: [
    { t: "Loop infinito", x: "Um laço é **infinito** quando a condição nunca vira `False`. Causas comuns: esquecer de atualizar a variável, atualizar na **direção errada**, ou pular o valor exato em uma condição com `!=`.", c: `# Este laço nunca termina:\n# x = 1\n# while x > 0:\n#     x = x + 1\nprint("Ainda bem que era só um comentário")` },
    { t: "Como investigar", x: "**1.** Que variável está na condição? **2.** Ela muda dentro do laço? **3.** Ela caminha **em direção** ao fim? Se alguma resposta for não, você encontrou uma Serpente. Você tem **4 vidas** nesta batalha." },
  ],
  exemplo: { x: "Um laço saudável: x caminha em direção ao limite e o programa termina.", c: `x = 10\nwhile x > 4:\n    x = x - 2\nprint("Saí com x =", x)` },
  desafios: [
    { k: "sort", mono: true, q: "Primeiro anel. Quais destes laços terminam e quais são infinitos?", caixas: ["Termina", "Infinito"], itens: [
      ["x = 1\nwhile x < 5:\n    x = x + 1", 0, "x cresce até 5 e a condição vira False."],
      ["x = 1\nwhile x < 5:\n    print(x)", 1, "x nunca muda."],
      ["x = 9\nwhile x > 0:\n    x = x + 1", 1, "x cresce, então sempre será maior que 0."],
      ["x = 6\nwhile x != 0:\n    x = x - 2", 0, "6, 4, 2, 0: chega exatamente no zero."],
      ["x = 5\nwhile x != 0:\n    x = x - 2", 1, "5, 3, 1, -1: pula o zero e segue para sempre."]],
      p: "Siga a variável da condição por algumas voltas. Ela chega ao valor que faz o laço parar?", d: "Escreva os três primeiros valores de x em cada laço." },
    { k: "robot", q: "Segundo anel. O labirinto só vira para a direita. Saia dele com no máximo 4 blocos.", mapa: ["S.....", "#####.", "...G#.", ".####.", "......"], dir: "d", blocos: ["av", "dir", "enq_nao", "se_livre"], max: 4, sol: [["enq_nao", [["se_livre", ["av"], ["dir"]]]]],
      p: "Enquanto não chegou: se há caminho, avança; senão, vira. O mesmo programa resolve um labirinto de qualquer tamanho.", d: "Tudo fica dentro de “enquanto não chegou”. Lá dentro, uma decisão: há caminho à frente?" },
    { k: "bug", tema: "Laços", q: "Terceiro anel. A contagem deveria mostrar 3, 2, 1, mas a Serpente a tornou infinita. Que linha mudou?", code: `x = 3\nwhile x > 0:\n    print(x)\n    x = x + 1\nprint("Livre")`, linha: 4, deve: "3, 2, 1, Livre",
      p: "x precisa diminuir para chegar a 0. Somando, ele se afasta do fim para sempre.", fix: ["x = x - 1", "x = x * 1", "x = 3"], fixp: ["", "Multiplicar por 1 não muda nada. O laço continua infinito.", "x volta para 3 em toda volta e nunca chega a 0."], d: "A condição para quando x chega a 0. Em que direção x está indo?" },
    { vs: [
      { k: "predict", tema: "Contadores e acumuladores", q: "Quarto anel. O que o código mostra?", code: `soma = 0\nfor i in range(1, 6):\n    if i % 2 == 1:\n        soma += i\nprint(soma)`, p: "Só os ímpares entram na soma: 1 + 3 + 5 = 9.", d: "Quais valores de i, de 1 a 5, têm resto 1?" },
      { k: "predict", tema: "Contadores e acumuladores", q: "Quarto anel. O que o código mostra?", code: `cont = 0\nx = 20\nwhile x > 1:\n    x = x // 2\n    cont += 1\nprint(cont)`, p: "20, 10, 5, 2, 1: são 4 divisões até x deixar de ser maior que 1.", d: "Anote x a cada volta e conte as voltas." }] },
    { k: "lab", q: "Quinto anel. Solte as escamas 11, 8, 5 e 2, nesta ordem.", n: 12, ini: [0, 12, 1], sol: [11, 1, -3], p: "Começa em 11 e desce de 3 em 3. Para incluir o 2, o fim precisa ser menor que 2.", d: "Descendo, o passo é negativo. Quanto se pula de 11 para 8?" },
    { k: "robot", q: "Última volta! Corredores de tamanhos diferentes, mas com um padrão. Use no máximo 7 blocos.", mapa: ["S..#####", "##.#####", "##.....#", "######.#", "######.G"], dir: "d", blocos: ["av", "dir", "esq", "rep", "enq_livre"], max: 7, sol: [["rep", 3, [["enq_livre", ["av"]], "dir", ["enq_livre", ["av"]], "esq"]]],
      p: "O padrão é: andar até a parede, virar à direita, andar até a parede, virar à esquerda. Um laço dentro do outro cuida dos tamanhos diferentes.", d: "Monte um “repetir” com dois “enquanto houver caminho” dentro, separados por uma curva para cada lado." },
  ],
  fim: "A Serpente soltou a cauda, olhou em volta e viu, pela primeira vez, uma saída. Onde ela girava ficou o Fragmento da Repetição.",
},

/* ======================================================= MUNDO 4 */
{
  n: 16, mundo: 4, nome: "Vetores e arrays", dif: 3, tema: "Vetores",
  desc: "Guarde muitos valores em uma só variável e ache cada um pelo índice.",
  inimigo: { nome: "Traça", forma: "novelo", cor: "#2fc4ff" },
  intro: [
    ["iris", "O Núcleo. Cada bloco destas paredes guarda um pedaço do Código-Fonte."],
    ["vega", "Proponho uma trégua. O que está lá embaixo é grande demais para uma pessoa só."],
    ["bit", "A Traça está comendo o arquivo. Ela começa sempre pela posição errada, porque conta a partir do 1."],
  ],
  licao: [
    { t: "Vários valores, um nome", x: "Um **vetor** (ou array; em Python, **lista**) guarda vários valores em ordem, dentro de colchetes.", c: `pontos = [40, 25, 90]\nprint(pontos)` },
    { t: "Índices começam em 0", x: "Cada posição tem um **índice**, e o primeiro é o **0**. Em uma lista de 3 itens, os índices são 0, 1 e 2. Pedir o índice 3 causa erro: ele não existe.", c: `pontos = [40, 25, 90]\nprint(pontos[0])\nprint(pontos[2])\npontos[1] = 70\nprint(pontos)` },
    { t: "Percorrendo a lista", x: "`len(lista)` diz quantos itens há. Com `for i in range(len(lista))` você passa por todos os índices. Se só precisar dos valores, use `for valor in lista`.", c: `pontos = [40, 25, 90]\nfor i in range(len(pontos)):\n    print(i, pontos[i])` },
  ],
  exemplo: { x: "Como achar o maior valor: guarde o primeiro e troque sempre que aparecer um maior.", c: `notas = [6, 9, 4, 10]\nmaior = notas[0]\nfor n in notas:\n    if n > maior:\n        maior = n\nprint("Maior:", maior)` },
  desafios: [
    { vs: [
      { k: "cells", q: "Toque nos blocos que este código mostra.", m: [12, 7, 30, 5, 18, 9], nome: "dados", code: `dados = [12, 7, 30, 5, 18, 9]\nprint(dados[0])\nprint(dados[3])`, alvo: [0, 3], p: "O índice 0 é o primeiro bloco (12) e o índice 3 é o quarto (5).", d: "Conte a partir do zero." },
      { k: "cells", q: "Toque nos blocos que este código mostra.", m: [8, 15, 4, 21, 6, 33], nome: "dados", code: `dados = [8, 15, 4, 21, 6, 33]\nprint(dados[2])\nprint(dados[5])`, alvo: [2, 5], p: "O índice 2 é o terceiro bloco (4) e o índice 5 é o último (33).", d: "O primeiro bloco é o índice 0." }] },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `v = [5, 8, 2]\nv[1] = v[0] + v[2]\nprint(v[1])\nprint(len(v))`, p: "v[0] + v[2] = 5 + 2 = 7, guardado no índice 1. A lista continua com 3 itens.", d: "Trocar um valor não muda o tamanho da lista." },
      { k: "predict", q: "O que este código mostra?", code: `v = [3, 6, 9, 12]\nprint(v[len(v) - 1])\nprint(v[0] * v[1])`, p: "len(v) é 4, então v[3] é o último: 12. Depois 3 * 6 = 18.", d: "Quanto é len(v) - 1?" }] },
    { k: "cells", ordem: true, q: "Senha do cofre: toque nos blocos na ordem em que o laço os visita.", m: ["R", "E", "D", "E", "X", "A", "S"], nome: "letras", code: `letras = ["R", "E", "D", "E", "X", "A", "S"]\nfor i in range(6, -1, -2):\n    print(letras[i])`, alvo: [6, 4, 2, 0], p: "O range desce de 2 em 2 a partir do 6: índices 6, 4, 2, 0. O -1 fica de fora, então o 0 entra.", d: "Primeiro escreva os valores de i. Depois toque nos blocos." },
    { k: "fill", q: "Some todas as cargas da lista. A tela deve mostrar 60.", code: `cargas = [10, 20, 30]\ntotal = 0\nfor i in range(▢(cargas)):\n    total += cargas▢\nprint(▢)`, banco: ["len", "sum", "[i]", "[0]", "(i)", "total", "cargas"], sol: ["len", "[i]", "total"],
      p: "len(cargas) dá 3, então i vai de 0 a 2. cargas[i] pega um item por volta. Com [0], o laço somaria o primeiro item três vezes.", d: "Colchetes acessam uma posição. Qual variável muda a cada volta?" },
    { k: "trace", q: "Teste de mesa da busca do menor valor. Preencha n e menor no fim de cada volta.", code: `menor = 50\nfor n in [30, 42, 18]:\n    if n < menor:\n        menor = n`, volta: 2, cols: ["n", "menor"],
      p: "30 < 50 troca para 30. 42 < 30 é False, mantém 30. 18 < 30 troca para 18.", d: "menor só muda quando n é menor que o valor atual." },
  ],
  fim: "A Traça fechou o livro com cuidado. Agora ela é a bibliotecária, e conta a partir do zero.",
},
{
  n: 17, mundo: 4, nome: "Matrizes", dif: 4, tema: "Matrizes",
  desc: "Navegue por linhas e colunas na grade de memória do Núcleo.",
  inimigo: { nome: "Mosaico", forma: "cubos", cor: "#3f8cff" },
  intro: [
    ["iris", "Aqui a memória não é uma fila. É um piso inteiro, com linhas e colunas."],
    ["bit", "Uma lista… de listas?"],
    ["vega", "Exato. E o Mosaico troca linha por coluna sempre que você se distrai."],
  ],
  licao: [
    { t: "Linhas e colunas", x: "Uma **matriz** organiza dados em linhas e colunas. Em Python, é uma lista em que cada item é outra lista: uma **linha** da matriz.", c: `mapa = [\n    [1, 2, 3],\n    [4, 5, 6]]\nprint(len(mapa))\nprint(len(mapa[0]))` },
    { t: "Dois índices", x: "`mapa[linha][coluna]`: primeiro a **linha**, depois a **coluna**. Ambos começam em 0.", c: `mapa = [\n    [1, 2, 3],\n    [4, 5, 6]]\nprint(mapa[0][2])\nprint(mapa[1][0])` },
    { t: "Percorrendo tudo", x: "Use um laço dentro do outro. O de fora escolhe a linha, e o de dentro passa por todas as colunas dela antes de ir para a próxima.", c: `mapa = [[1, 2], [3, 4]]\nfor i in range(2):\n    for j in range(2):\n        print(mapa[i][j])` },
  ],
  exemplo: { x: "Somando só a coluna 1: a linha muda a cada volta e a coluna fica parada.", c: `m = [[4, 7], [2, 5], [9, 1]]\nsoma = 0\nfor i in range(3):\n    soma += m[i][1]\nprint(soma)` },
  desafios: [
    { vs: [
      { k: "cells", q: "Toque no bloco que este código mostra.", m: [[3, 8, 1, 6], [9, 2, 7, 4], [5, 0, 11, 12]], nome: "m", code: `print(m[1][2])`, alvo: [[1, 2]], p: "Linha 1 é a segunda linha. Coluna 2 é a terceira coluna. O valor é 7.", d: "Primeiro a linha, depois a coluna, sempre a partir do zero." },
      { k: "cells", q: "Toque no bloco que este código mostra.", m: [[3, 8, 1, 6], [9, 2, 7, 4], [5, 0, 11, 12]], nome: "m", code: `print(m[2][1])`, alvo: [[2, 1]], p: "Linha 2 é a terceira linha. Coluna 1 é a segunda coluna. O valor é 0.", d: "Primeiro a linha, depois a coluna, sempre a partir do zero." }] },
    { k: "cells", q: "Que blocos este laço visita?", m: [[2, 9, 4, 7], [6, 1, 8, 3], [5, 0, 2, 9], [7, 3, 6, 4]], nome: "m", code: `for i in range(4):\n    print(m[i][i])`, alvo: [[0, 0], [1, 1], [2, 2], [3, 3]], p: "Linha e coluna são iguais em toda volta: (0,0), (1,1), (2,2), (3,3). É a diagonal principal.", d: "Quando i vale 0, o bloco é m[0][0]. E quando vale 1?" },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `m = [[1, 2], [3, 4]]\ntotal = 0\nfor i in range(2):\n    for j in range(2):\n        total += m[i][j]\nprint(total)`, p: "Os dois laços passam pelos quatro valores: 1 + 2 + 3 + 4 = 10.", d: "Quantos blocos são visitados no total?" },
      { k: "predict", q: "O que este código mostra?", code: `m = [[5, 1], [2, 6], [3, 4]]\nsoma = 0\nfor i in range(3):\n    soma += m[i][0]\nprint(soma)`, p: "A coluna fica em 0: 5 + 2 + 3 = 10.", d: "Qual dos dois índices muda?" }] },
    { k: "fill", q: "Some apenas a linha 1 da matriz. O resultado deve ser 15.", code: `m = [[1, 2, 3], [4, 5, 6], [7, 0, 9]]\nsoma = 0\nfor j in range(▢):\n    soma += m▢▢\nprint(soma)`, banco: ["3", "1", "[1]", "[j]", "[0]"], sol: ["3", "[1]", "[j]"],
      p: "A linha fica parada em 1 e a coluna j varia de 0 a 2: 4 + 5 + 6 = 15. Com os índices trocados, você somaria a coluna 1: 2 + 5 + 0 = 7.", d: "A linha vem primeiro e fica fixa." },
    { k: "cells", ordem: true, q: "Toque nos blocos na ordem em que o código os mostra.", m: [[4, 1, 7], [8, 3, 5], [2, 9, 6]], nome: "m", code: `for j in range(3):\n    print(m[2][j])\nprint(m[0][2])`, alvo: [[2, 0], [2, 1], [2, 2], [0, 2]], p: "O laço percorre a linha 2 da esquerda para a direita: 2, 9, 6. Depois vem m[0][2], que é 7.", d: "No laço, a linha está fixa em 2." },
  ],
  fim: "O piso do Núcleo se alinhou, linha por linha, coluna por coluna. Embaixo dele havia uma escada.",
},
{
  n: 18, mundo: 4, nome: "Funções e procedimentos", dif: 4, tema: "Funções",
  desc: "Dê nome às suas soluções e use-as quantas vezes quiser.",
  inimigo: { nome: "Monólito", forma: "prisma", cor: "#5a5bff" },
  intro: [
    ["iris", "Este programa tem nove mil linhas e nenhum nome. Ninguém consegue consertar o que não consegue ler."],
    ["bit", "Ele se chama Monólito. Ele é pesado até de olhar."],
    ["vega", "Então vamos quebrar em pedaços com nome. É assim que gente de verdade programa."],
  ],
  licao: [
    { t: "Modularizar", x: "Uma **função** é um bloco de código com nome. `def` cria a função, mas **não a executa**. Ela só roda quando é **chamada** pelo nome com parênteses. Dividir o programa em funções se chama **modularizar**.", c: `def saudar():\n    print("Bem-vindo ao Núcleo")\n\nsaudar()\nsaudar()` },
    { t: "Parâmetros", x: "**Parâmetros** são os dados que a função recebe. Assim a mesma função serve para muitos casos. O valor enviado na chamada é o **argumento**.", c: `def saudar(nome):\n    print("Olá,", nome)\n\nsaudar("Vega")\nsaudar("Bit")` },
    { t: "Retorno", x: "`return` **devolve** um resultado para quem chamou, e a função termina ali. Funções que só executam ações, sem devolver valor, também são chamadas de **procedimentos**. Cuidado: `print` mostra na tela, `return` entrega para o programa usar.", c: `def dobro(x):\n    return x * 2\n\nr = dobro(5) + 1\nprint(r)` },
  ],
  exemplo: { x: "O programa pula para dentro da função, calcula e volta com a resposta.", c: `def area(largura, altura):\n    return largura * altura\n\nsala = area(4, 3)\npatio = area(10, 2)\nprint(sala + patio)` },
  desafios: [
    { k: "sort", mono: true, q: "Que papel cada trecho tem no código abaixo?", code: `def soma(a, b):\n    return a + b\n\nprint(soma(2, 5))`, caixas: ["Parâmetro", "Argumento", "Retorno"], itens: [
      ["a", 0, "É um nome criado na definição da função."], ["2", 1, "É um valor enviado na chamada."], ["a + b", 2, "É o que a função devolve."], ["5", 1, "É um valor enviado na chamada."], ["b", 0, "É um nome criado na definição da função."]],
      p: "Parâmetro é o nome na definição. Argumento é o valor na chamada. Retorno é o que vem depois de return.", d: "Na linha do def ficam os nomes. Na chamada ficam os valores." },
    { vs: [
      { k: "predict", q: "O que este código mostra?", code: `def calc(x):\n    return x * 3\n\nprint(calc(2) + calc(4))`, p: "calc(2) devolve 6 e calc(4) devolve 12. 6 + 12 = 18.", d: "Troque cada chamada pelo valor que ela devolve." },
      { k: "predict", q: "O que este código mostra?", code: `def teste(n):\n    if n > 5:\n        return "alto"\n    return "baixo"\n\nprint(teste(3))\nprint(teste(8))`, p: "3 > 5 é False, então chega ao segundo return: baixo. 8 > 5 é True: devolve alto e a função termina ali.", d: "Depois de um return, o resto da função é ignorado." },
      { k: "predict", q: "O que este código mostra?", code: `def f(a, b):\n    return a - b\n\nprint(f(3, 10))\nprint(f(10, 3))`, p: "Os argumentos são ligados na ordem. Na primeira chamada a = 3 e b = 10: -7. Na segunda, 7.", d: "A ordem dos argumentos importa." }] },
    { k: "robot", q: "Agora você pode criar uma função. Monte a “rotina” e use a mesma função nos três degraus, com no máximo 8 blocos.", mapa: ["S*##", "#.*#", "##.*", "###G"], dir: "d", blocos: ["av", "dir", "esq", "pegar", "rotina"], max: 8, sol: ["rotina", "rotina", "rotina"], solF: ["av", "pegar", "dir", "av", "esq"],
      p: "Cada degrau pede os mesmos 5 passos: avançar, pegar, virar à direita, avançar, virar à esquerda. Escritos uma vez na função, eles são usados 3 vezes.", d: "Toque na linha def rotina() para adicionar blocos nela. O degrau termina com o Bit olhando para a direita." },
    { k: "order", codigo: true, q: "Organize o código para a tela mostrar 12: a função calcula o perímetro de um quadrado de lado 3.", linhas: [`def perimetro(lado):`, `    total = lado * 4`, `    return total`, `resultado = perimetro(3)`, `print(resultado)`],
      p: "A função precisa ser definida antes de ser chamada. Dentro dela, calcule antes de devolver. O print vem depois que o resultado existe.", d: "O computador precisa conhecer a função antes de usá-la." },
    { k: "write", q: "Escreva a função maior(a, b), que devolve o maior dos dois números. Os testes vão chamá-la por você.", ini: `def maior(a, b):\n    `, sol: `def maior(a, b):\n    if a > b:\n        return a\n    return b`, testes: [{ x: "print(maior(3, 9))" }, { x: "print(maior(12, 5))" }, { x: "print(maior(-4, -1))" }, { x: "print(maior(7, 7))" }], usa: [["\\breturn\\b", "A função precisa devolver o resultado com return, e não mostrar com print."]],
      p: "Compare os dois e devolva um deles. Se a > b é False, o segundo return devolve b, o que também funciona no empate.", d: "Dentro da função: if a > b: return a. Fora do if, ainda dentro da função: return b." },
  ],
  fim: "O Monólito virou quarenta e duas funções, cada uma com um nome claro. A menor delas se chama bit().",
},
{
  n: 19, mundo: 4, nome: "Depuração e resolução de problemas", dif: 4, tema: "Depuração",
  desc: "Cace erros de escrita, de execução e de lógica antes da batalha final.",
  inimigo: { nome: "Enxame de Bugs", forma: "enxame", cor: "#7a6bff" },
  intro: [
    ["bit", "Vejo a porta do Mestre. Vejo também uns… trezentos bugs."],
    ["iris", "Errar faz parte. O que diferencia quem programa é saber encontrar o erro com calma."],
    ["vega", "Leia a mensagem, ache a linha, forme uma hipótese, teste. Eu cuido dos da esquerda."],
  ],
  licao: [
    { t: "Três tipos de erro", x: "**De sintaxe**: o código está mal escrito e nem começa, como um `:` esquecido. **De execução**: o programa começa e quebra no meio, como um índice que não existe. **De lógica**: roda até o fim, mas a resposta está errada. Este é o mais traiçoeiro." },
    { t: "Depurar com método", x: "**1.** Leia a mensagem de erro e a linha indicada. **2.** Compare o que aconteceu com o que deveria acontecer. **3.** Faça o teste de mesa. **4.** Mude **uma coisa** por vez e teste de novo." },
    { t: "O erro nem sempre está onde aparece", x: "A mensagem mostra onde o programa **quebrou**. A causa pode estar antes. Pergunte de onde veio aquele valor e siga para trás.", c: `# total deveria ser 30\npreco = 10\nquantidade = 2\ntotal = preco * quantidade\nprint(total)` },
  ],
  exemplo: { x: "Execute até o fim e leia a mensagem: ela diz a linha e o motivo do problema.", c: `notas = [7, 8, 9]\nsoma = 0\nfor i in range(4):\n    soma += notas[i]\nprint(soma)` },
  desafios: [
    { k: "bug", q: "Erro de sintaxe: o programa nem começa. Em que linha está o problema?", code: `energia = 40\nif energia > 30\n    print("Escudo ligado")\nprint("Fim")`, linha: 2, deve: "Escudo ligado, Fim",
      p: "Toda linha de if, elif, else, for, while e def termina com dois pontos.", fix: ["if energia > 30:", "if energia > 30;", "if (energia > 30)"], fixp: ["", "Ponto e vírgula não abre um bloco em Python.", "Os parênteses são opcionais. O que falta é o sinal no fim."], d: "Compare o fim de cada linha com os exemplos que você já viu." },
    { k: "bug", q: "Erro de execução: o programa quebra no meio. Que linha causa o problema?", code: `itens = ["cabo", "chip", "lente"]\nultimo = len(itens)\nprint("Total:", ultimo)\nprint("Último:", itens[ultimo])`, linha: 4, deve: "Total: 3 e Último: lente",
      p: "len(itens) é 3, mas os índices vão de 0 a 2. O último item fica sempre em len(lista) - 1.", fix: ['print("Último:", itens[ultimo - 1])', 'print("Último:", itens[ultimo + 1])', 'print("Último:", itens(ultimo))'], fixp: ["", "O índice 4 está ainda mais longe do fim.", "Parênteses chamam funções. Para listas, use colchetes."], d: "A linha 3 funciona e mostra 3. Existe itens[3]?" },
    { k: "bug", q: "Erro de lógica: a média de 6 e 8 deveria ser 7.0, mas aparece 10.0. Que linha está errada?", code: `def media(a, b):\n    return a + b / 2\n\nprint(media(6, 8))`, linha: 2, deve: "7.0",
      p: "A divisão vem antes da soma: 8 / 2 = 4 e 6 + 4 = 10. Os parênteses obrigam a soma a acontecer primeiro.", fix: ["return (a + b) / 2", "return a / 2 + b", "return (a + b) * 2"], fixp: ["", "Agora só o a é dividido: 3 + 8 = 11.", "Multiplicar dobra a soma em vez de dividir."], d: "Faça a conta como o computador: qual operador ele resolve primeiro?" },
    { vs: [
      { k: "quiz", q: "O código mostra 4 em vez de 5. O que está acontecendo?", code: `# contar os números de 1 a 5\ncont = 0\nfor i in range(1, 5):\n    cont += 1\nprint(cont)`, o: [["range(1, 5) para no 4, então faltou uma volta", "O fim do range fica de fora. Para incluir o 5, use range(1, 6)."], ["cont deveria começar em 1", "O resultado até daria 5, mas por acaso. O laço continuaria sem visitar o 5."], ["cont += 1 deveria ser cont = 1", "Assim o contador ficaria parado em 1."], ["print está fora do laço", "É o lugar certo: ele mostra só o total."]], p: "É o erro por um: o laço dá uma volta a menos do que o esperado.", d: "Escreva os valores que i recebe." },
      { k: "quiz", q: "A função deveria dizer se um número é par, mas mostra None. Por quê?", code: `def par(n):\n    resultado = n % 2 == 0\n\nprint(par(4))`, o: [["Faltou return resultado no fim da função", "Sem return, a função calcula, mas não entrega nada: devolve None."], ["n % 2 deveria ser n / 2", "O resto da divisão é justamente o teste certo para par."], ["par não pode ser nome de função", "É um nome válido."], ["4 não é par", "4 % 2 é 0, então 4 é par."]], p: "Calcular não basta. Para o resultado sair da função, é preciso devolvê-lo com return.", d: "O que a função entrega para quem chamou?" }] },
    { k: "write", q: "Conserte este programa. Ele deveria somar só os números positivos da lista e mostrar 18. Há dois erros.", ini: `nums = [5, -3, 9, -1, 4]\nsoma = 0\nfor n in nums:\n    if n < 0:\n        soma = n\nprint(soma)`, sol: `nums = [5, -3, 9, -1, 4]\nsoma = 0\nfor n in nums:\n    if n > 0:\n        soma += n\nprint(soma)`, testes: [{}], usa: [["\\bfor\\b|\\bwhile\\b", "Mantenha o laço: a soma precisa vir da lista."]],
      p: "A comparação estava invertida (n < 0 escolhe os negativos) e soma = n apagava o total. O certo é n > 0 e soma += n: 5 + 9 + 4 = 18.", d: "Um erro está na comparação. O outro está na linha que deveria acumular." },
  ],
  fim: "O último bug pousou na sua mão, piscou e se apagou. Adiante só existe uma porta. Ela está aberta.",
},
{
  n: 20, mundo: 4, nome: "O chefe final: Mestre dos Algoritmos", dif: 5, tema: "Avaliação final", chefe: "mestre", vidas: 5,
  desc: "Três etapas, tudo o que você aprendeu e a verdade sobre a pane.",
  inimigo: { nome: "Mestre dos Algoritmos", forma: "mestre", cor: "#2fe0ff" },
  intro: [
    ["mestre", "Vinte salas. Ninguém chegava tão longe há muito tempo."],
    ["iris", "Mestre… foi você quem parou a Rede?"],
    ["mestre", "Eu escrevi a Rede. E vi todos usarem sem que ninguém mais a entendesse. Copiavam, colavam, rezavam para funcionar."],
    ["mestre", "Então a congelei, até aparecer alguém que compreendesse. Não que decorasse. Que compreendesse."],
    ["bit", "{nome} me ensinou a decidir. Eu aposto toda a minha bateria."],
    ["mestre", "Três etapas, {nome}. Mostre-me como você pensa."],
  ],
  licao: [
    { t: "As três etapas", x: "**Etapa 1, Fundamentos:** variáveis, operadores e condições. **Etapa 2, Movimento:** laços, contadores e depuração. **Etapa 3, Estrutura:** vetores, matrizes e funções. São 10 rodadas e você tem **5 vidas**." },
    { t: "Seu método", x: "Leia o objetivo. Anote os valores. Teste os limites. Desconfie do primeiro e do último caso. No fim, você recebe um **boletim** com o seu desempenho em cada assunto." },
  ],
  exemplo: { x: "Tudo junto: função, laço, condição, acumulador e vetor em um só programa.", c: `def soma_pares(lista):\n    total = 0\n    for n in lista:\n        if n % 2 == 0:\n            total += n\n    return total\n\nprint(soma_pares([3, 4, 7, 10]))` },
  etapas: [[0, "Etapa 1: Fundamentos", "Comecemos pela base. Toda torre cai se a base mente."], [3, "Etapa 2: Movimento", "Muito bem. Agora faça as coisas andarem… e pararem."], [7, "Etapa 3: Estrutura", "Ninguém chegou até aqui. Mostre-me algo que eu não escrevi."]],
  desafios: [
    { vs: [
      { k: "predict", tema: "Operadores", q: "O que este código mostra?", code: `a = 9\nb = a // 2\na = a % 2 + b * 3\nprint(a)\nprint(a > 10 and b != 4)`, p: "b = 4. a = 1 + 12 = 13. Depois, 13 > 10 é True, mas 4 != 4 é False, então o and dá False.", d: "Resolva // e % antes da soma. A segunda linha de saída é True ou False." },
      { k: "predict", tema: "Operadores", q: "O que este código mostra?", code: `a = 11\nb = a % 4\na = a - b * 2\nprint(a)\nprint(a == 5 or b > 3)`, p: "b = 3. a = 11 - 6 = 5. 5 == 5 é True, então o or já é True.", d: "Resolva % e a multiplicação antes da subtração." }] },
    { k: "circuit", tema: "Lógica booleana", q: "O Mestre ergue um escudo. Acenda os três pontos para quebrá-lo.", ent: ["A", "B", "C", "D"], saidas: [["Alfa", "(A or B) and not A", true], ["Beta", "B and (C or D)", true], ["Gama", "not C", true]], p: "Alfa exige A desligada e B ligada. Gama exige C desligada. Então Beta precisa de D.", d: "Alfa e Gama decidem A, B e C. Sobra uma chave." },
    { k: "rule", tema: "Condicionais", q: "Aceite no Núcleo apenas níveis de 10 a 20, incluindo os dois extremos.", campos: [["nivel", [9, 10, 20, 21]]], sol: ["nivel", ">=", 10, "and", "nivel", "<=", 20], casos: [
      ["Nível 9", { nivel: 9 }, false], ["Nível 10", { nivel: 10 }, true], ["Nível 15", { nivel: 15 }, true], ["Nível 20", { nivel: 20 }, true], ["Nível 21", { nivel: 21 }, false]],
      p: "Uma faixa exige os dois limites ao mesmo tempo: and. Como os extremos entram, os sinais são >= e <=.", d: "Dentro de uma faixa, as duas condições valem juntas." },
    { k: "robot", tema: "Laços", q: "Recolha a energia dos três cantos e chegue ao portal com no máximo 7 blocos.", mapa: ["S...*", "####.", "G###.", "*...*"], dir: "d", blocos: ["av", "dir", "esq", "pegar", "rep", "enq_livre"], max: 7, sol: [["rep", 3, [["enq_livre", ["av"]], "pegar", "dir"]], ["enq_livre", ["av"]]],
      p: "Três vezes o mesmo padrão: andar até a parede, pegar, virar. O último trecho não tem célula, então fica fora do repetir.", d: "Um “repetir 3” com andar até a parede, pegar e virar. Depois dele, só falta andar." },
    { k: "trace", tema: "Contadores e acumuladores", q: "Teste de mesa: n e passos no fim de cada volta.", code: `n = 6\npassos = 0\nwhile n != 1:\n    if n % 2 == 0:\n        n = n // 2\n    else:\n        n = n - 1\n    passos += 1`, volta: 3, cols: ["n", "passos"],
      p: "6 é par: vira 3. 3 é ímpar: vira 2. 2 é par: vira 1 e o laço para. São 3 passos.", d: "Par divide por 2. Ímpar subtrai 1." },
    { k: "bug", tema: "Depuração", q: "Este programa deveria contar quantas notas são 7 ou mais. Deveria mostrar 3, mas mostra 1. Que linha está errada?", code: `notas = [7, 4, 9, 8]\ncont = 0\nfor n in notas:\n    if n >= 7:\n        cont = 1\nprint(cont)`, linha: 5, deve: "3",
      p: "cont = 1 guarda sempre o mesmo valor. Para contar, é preciso somar ao valor anterior.", fix: ["cont += 1", "cont = n", "cont == 1"], fixp: ["", "Isso guarda a última nota, não a quantidade.", "== compara e não altera a variável."], d: "Quantas vezes essa linha roda? E quanto cont vale depois de cada uma?" },
    { k: "lab", tema: "Laços", q: "Desative os selos 1, 5 e 9 com um único laço.", n: 12, ini: [0, 12, 1], sol: [1, 10, 4], p: "Começa em 1 e pula de 4 em 4: 1, 5, 9. O fim pode ser qualquer número de 10 a 13, porque o próximo seria 13.", d: "Meça a distância entre os selos." },
    { k: "cells", tema: "Matrizes", ordem: true, q: "Toque nos blocos na ordem em que o código os mostra.", m: [[6, 2, 9], [1, 7, 4], [8, 5, 3]], nome: "m", code: `for i in range(3):\n    if m[i][0] > 5:\n        print(m[i][2])\n    else:\n        print(m[i][1])`, alvo: [[0, 2], [1, 1], [2, 2]], p: "Linha 0: 6 > 5, mostra a coluna 2 (9). Linha 1: 1 > 5 é False, mostra a coluna 1 (7). Linha 2: 8 > 5, mostra a coluna 2 (3).", d: "Em cada linha, olhe primeiro a coluna 0 para decidir." },
    { k: "fill", tema: "Vetores", q: "Complete a função que encontra o maior valor de uma lista. A tela deve mostrar 31.", code: `def maior(lista):\n    m = lista▢\n    for x in lista:\n        ▢ x > m:\n            m = ▢\n    ▢ m\n\nprint(maior([14, 31, 8]))`, banco: ["[0]", "[3]", "if", "while", "x", "lista", "return", "print"], sol: ["[0]", "if", "x", "return"],
      p: "Comece pelo primeiro item, índice 0. Se x for maior, ele vira o novo maior. No fim, return entrega a resposta.", d: "A lista tem 3 itens, então o índice 3 não existe." },
    { k: "write", tema: "Funções", q: "O golpe final é seu. Escreva a função contar(lista, limite), que devolve quantos valores da lista são maiores que o limite.", ini: `def contar(lista, limite):\n    `, sol: `def contar(lista, limite):\n    cont = 0\n    for x in lista:\n        if x > limite:\n            cont += 1\n    return cont`, testes: [{ x: "print(contar([5, 12, 8, 20], 10))" }, { x: "print(contar([1, 2, 3], 5))" }, { x: "print(contar([7, 7, 8], 7))" }], usa: [["\\b(for|while)\\b", "Use um laço para percorrer a lista."], ["\\breturn\\b", "Devolva o resultado com return."]],
      p: "Um contador começa em 0, o laço percorre a lista, o if escolhe quem conta e o return entrega o total. Variáveis, laço, condição, vetor e função em seis linhas.", d: "cont = 0, depois for x in lista:, dentro dele if x > limite: e cont += 1. No fim, alinhado com o for, return cont." },
  ],
  fim: "O Mestre baixou as mãos. Em todas as cidades, o relógio andou um segundo. Depois outro.",
  epilogo: [
    ["mestre", "Você não repetiu o que eu escrevi. Você entendeu, e fez o seu."],
    ["vega", "Olha lá fora. Os trens. As luzes. Está tudo andando."],
    ["mestre", "O Código-Fonte precisa de alguém que saiba lê-lo. E de alguém que ensine os próximos. Este teclado agora é seu, {nome}."],
    ["iris", "Aprendiz não é mais a palavra certa, é?"],
    ["bit", "while True: festejar()… desta vez pode ser infinito?"],
  ],
},
];
