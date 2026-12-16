# Code Quest: A Jornada do Programador

Jogo educacional de lógica de programação e algoritmos, com 20 fases, em HTML5, CSS3 e JavaScript puro. Não usa bibliotecas nem precisa de instalação ou internet.

## Estrutura

```
code-quest/
├── index.html            página do jogo
├── style.css             visual, animações e responsividade
├── script.js             motor: salvamento, telas, batalhas, recompensas
├── js/
│   ├── interpretador.js  executa os códigos Python do jogo
│   ├── fases.js          história, lições e desafios das 20 fases
│   ├── audio.js          música e efeitos gerados por código
│   ├── cenarios.js       cenários, personagens, ícones e partículas
│   └── desafios.js       os 15 tipos de desafio
└── fonts/                fontes do jogo e suas licenças (OFL)
```

## Como executar no VS Code

1. Extraia o `.zip`.
2. No VS Code, abra **Arquivo > Abrir pasta** e escolha `code-quest`.
3. Escolha uma opção:
   - **Mais simples:** no explorador de arquivos do computador, dê dois cliques em `index.html`.
   - **Para editar vendo o resultado:** instale a extensão **Live Server**, clique com o botão direito em `index.html` e escolha **Open with Live Server**.

O progresso fica no navegador (LocalStorage). Abrir pelo arquivo e pelo Live Server gera dois salvamentos separados, então use sempre o mesmo jeito.

## Como jogar

- Cada fase tem história, lição, exemplo executável passo a passo e de 4 a 10 desafios.
- Cada acerto tira energia do inimigo. Cada erro custa 1 vida e mostra o motivo, a resposta e o raciocínio.
- Nos desafios de montar e executar, os primeiros testes são grátis.
- **3 estrelas:** nenhum erro e no máximo 1 dica. **2 estrelas:** no máximo 1 erro, ou mais de 1 dica. **1 estrela:** fase concluída.
- A primeira dica de cada fase é grátis. As outras custam 15 moedas.
- Concluir uma fase libera a próxima.

## As 20 fases

| Mundo | Fase | Nome |
|---|---|---|
| 1. Fundamentos da programação | 1 | O primeiro código |
| | 2 | Pensamento computacional |
| | 3 | Algoritmos do cotidiano |
| | 4 | Variáveis e dados |
| | 5 | Operadores matemáticos |
| 2. Tomando decisões | 6 | Entrada e saída de dados |
| | 7 | Operadores lógicos |
| | 8 | Estruturas condicionais |
| | 9 | Tomada de decisão |
| | 10 | O Guardião das Condições (chefe) |
| 3. O poder dos laços | 11 | Introdução aos laços |
| | 12 | While |
| | 13 | For |
| | 14 | Contadores e acumuladores |
| | 15 | O labirinto infinito (chefe) |
| 4. Dominando os algoritmos | 16 | Vetores e arrays |
| | 17 | Matrizes |
| | 18 | Funções e procedimentos |
| | 19 | Depuração e resolução de problemas |
| | 20 | O chefe final: Mestre dos Algoritmos |

## Como criar ou mudar desafios

Tudo fica em `js/fases.js`. Exemplo de um desafio de prever a saída:

```js
{ k: "predict", q: "O que este código mostra?", code: `print(2 + 3)`,
  p: "2 + 3 é 5.", d: "Faça a soma." }
```

`q` é o enunciado, `p` a explicação e `d` a dica. A resposta certa é calculada pelo interpretador, então não precisa ser escrita. Use `vs: [...]` para dar variações, usadas em sequência a cada nova tentativa.
