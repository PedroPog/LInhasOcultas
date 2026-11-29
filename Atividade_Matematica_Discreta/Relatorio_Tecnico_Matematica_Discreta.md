# ATIVIDADE DE EXTENSÃO CURRICULARIZADA
## RELATÓRIO TÉCNICO — MATEMÁTICA DISCRETA NO PROJETO SMAUG (*LINHAS OCULTAS*)

---

**Instituição:** Faculdade de Tecnologia (FATEC)  
**Disciplina:** Matemática Discreta  
**Projeto (SMAUG):** *Linhas Ocultas — Uma investigação entre a arte e o além*  
**Engine Utilizada:** GDevelop 5 (JavaScript / HTML5)  
**Equipe:**
- **Pedro Henrique Vieira** — Desenvolvimento e Programação
- **Guilherme Fabiano** — Design e Level Design
- **Rawany** — Roteiro e Narrativa
- **João Victor Leal** — Design e Arte

**Data:** Novembro de 2026

---

## SUMÁRIO

1. [Introdução](#1-introdução)
2. [Desenvolvimento Teórico](#2-desenvolvimento-teórico)
   - 2.1 Relações e Funções (e Função Composta)
   - 2.2 Lógica Proposicional
   - 2.3 Teoria de Conjuntos
3. [Implementação no SMAUG (*Linhas Ocultas*)](#3-implementação-no-smaug-linhas-ocultas)
   - 3.1 Funções Compostas no *Puzzle Criptex*
   - 3.2 Lógica Proposicional na Escolha dos 3 Finais
   - 3.3 Teoria de Conjuntos no Inventário e no Progresso dos Puzzles
4. [Análise de Resultados](#4-análise-de-resultados)
5. [Conclusão](#5-conclusão)
6. [Referências Bibliográficas](#6-referências-bibliográficas)

---

## 1. INTRODUÇÃO

No desenvolvimento de jogos digitais, cada regra que o jogador vê na tela — como abrir uma porta, resolver um enigma ou alcançar um final diferente — depende de estruturas lógicas e matemáticas por trás do código. A Matemática Discreta fornece exatamente essas ferramentas para organizar dados, tomar decisões e evitar erros de lógica no jogo.

### 1.1 Resumo do Projeto SMAUG (*Linhas Ocultas*)

O jogo desenvolvido pela nossa equipe no projeto SMAUG chama-se ***Linhas Ocultas***, um jogo 2D de investigação, furtividade e *puzzles* com elementos de *visual novel*, criado na engine **GDevelop 5** (com compilação para JavaScript/HTML5).

A história acompanha **Camila**, uma estudante de Artes Visuais que está prestes a entregar seu TCC. Após o desaparecimento de seu avô **Henrique**, um pintor recluso, ela entra no Museu da Cidade durante a noite para investigar obras de arte, escapar do vigia noturno e das câmeras, conversar com espíritos e resolver 10 enigmas até conseguir abrir o **Criptex** deixado pelo avô na Reserva Técnica.

### 1.2 Justificativa da Escolha dos Tópicos

Ao analisar o funcionamento de *Linhas Ocultas*, escolhemos **três tópicos de Matemática Discreta** que aparecem de forma direta e clara no jogo:

1. **Relação e Função:** usado no *Puzzle Criptex*, onde o jogador precisa resolver funções compostas $h(f(g(x)))$ para descobrir a combinação dos 6 anéis, além de mapear o nível de dificuldade para as regras do jogo.
2. **Lógica Proposicional:** usada na árvore de decisão que escolhe qual dos **3 finais** o jogador vai receber, além de controlar quando o jogador pode interagir com personagens e objetos.
3. **Teoria de Conjuntos:** usada para organizar os itens do **Inventário**, as **Pistas**, os **Puzzles resolvidos** e os **Espíritos conhecidos**, permitindo verificar rapidamente o que o jogador já conquistou.

---

## 2. DESENVOLVIMENTO TEÓRICO

### 2.1 Relações e Funções (e Função Composta)

Dados dois conjuntos $A$ e $B$, uma **função** $f: A \to B$ é uma regra que associa cada elemento $x$ do conjunto de entrada $A$ (**domínio**) a um único elemento $y = f(x)$ do conjunto de saída $B$ (**contradomínio**).

Quando aplicamos uma função sobre o resultado de outra, temos uma **função composta**. Dadas três funções $g$, $f$ e $h$, a composição é escrita como:

$$(h \circ f \circ g)(x) = h(f(g(x)))$$

Na prática, o cálculo é feito sempre **de dentro para fora**: primeiro calculamos $v = g(x)$, depois $w = f(v)$ e, por fim, o resultado final $y = h(w)$.

Na computação, também é muito comum usar o operador de **resto da divisão (módulo)**, escrito como $a \bmod n$. Ele garante que um número sempre fique dentro de um intervalo fechado, como de $0$ a $9$ (usando $\bmod 10$) ou de $0$ a $5$ (usando $\bmod 6$), criando um ciclo contínuo.

### 2.2 Lógica Proposicional

Uma **proposição** é uma afirmação que só pode ser **Verdadeira (V)** ou **Falsa (F)**. Podemos combinar proposições usando **conectivos lógicos**:

| Conectivo | Símbolo | Significado | Quando é Verdadeiro? |
| :--- | :---: | :--- | :--- |
| Negação | $\neg P$ | "não $P$" | Quando $P$ é falso |
| Conjunção (E) | $P \land Q$ | "$P$ e $Q$" | Apenas quando $P$ e $Q$ são ambos verdadeiros |
| Disjunção (OU) | $P \lor Q$ | "$P$ ou $Q$" | Quando pelo menos um deles é verdadeiro |

Para analisar todas as possibilidades de uma regra lógica, usamos a **Tabela-Verdade**. Com $n$ proposições, existem $2^n$ combinações possíveis.

Também usamos as **Leis de De Morgan**, que mostram como negar expressões compostas:

$$\neg(P \land Q) \equiv \neg P \lor \neg Q$$

Ou seja, dizer que "não cumpriu $P$ e $Q$ ao mesmo tempo" é o mesmo que dizer "falhou em $P$ ou falhou em $Q$".

### 2.3 Teoria de Conjuntos

Um **conjunto** é uma coleção de elementos distintos dentro de um **conjunto universo** $U$ (todos os itens possíveis do sistema). As ideias principais aplicadas em jogos são:

- **Pertinência ($x \in A$):** verifica se o item $x$ está no conjunto $A$ (por exemplo, se a `Lanterna` está no `Inventario`).
- **União ($A \cup B$):** junta elementos de dois conjuntos (por exemplo, adicionar um novo item coletado ao inventário: $I_{\text{novo}} = I \cup \{\text{item}\}$).
- **Cardinalidade ($|A|$):** indica **quantos elementos** existem dentro do conjunto $A$ (por exemplo, quantos puzzles o jogador já resolveu).

No código de um jogo, é muito prático representar um conjunto com uma lista de chaves ligadas a valores `true` (está no conjunto) ou `false` (não está no conjunto).

---

## 3. IMPLEMENTAÇÃO NO SMAUG (*LINHAS OCULTAS*)

A seguir, mostramos exatamente como cada conceito acima foi programado dentro do projeto *Linhas Ocultas* (`LinhasOcultas.json` e código JavaScript gerado em `build/`).

### 3.1 Funções Compostas no *Puzzle Criptex*

O **Criptex** (cena `Puzzle Criptex`, compilada em `build/code13.js`) é o enigma final do jogo. Ele tem **6 anéis giratórios** (números de $0$ a $9$), e cada anel corresponde a uma das 6 salas do museu (*Ponto de Fuga*, *Impressionismo*, *Barroco*, *Arte Moderna*, *Arte Sacra* e *Esculturas*).

Em cada sala, o jogador encontra um código de 3 dígitos (por exemplo, `583`). No Criptex, o **"Bilhete do Vô Henrique"** mostra três etapas de funções que transformam esse código no número correto do anel (no nível Médio):

- **Função interna $g(x)$:** extrai um valor do código de 3 dígitos:
  - $g_1(x)$ = soma dos algarismos de $x$
  - $g_2(x)$ = primeiro algarismo de $x$
  - $g_3(x)$ = algarismo do meio de $x$
  - $g_4(x)$ = último algarismo de $x$
- **Função intermediária $f(v)$:** aplica uma conta simples:
  - $f_1(v) = v + 1$, $\; f_2(v) = v + 2$, $\; f_3(v) = 2v$, $\; f_4(v) = v + 5$
- **Função externa $h(w)$:** pega apenas o último algarismo usando resto da divisão por $10$:
  - $h(w) = w \bmod 10$

**Exemplo prático do próprio jogo:** se o código da sala *Barroco* for `583` e o anel pedir $h(f_3(g_1(583)))$:
1. $g_1(583) = 5 + 8 + 3 = 16$
2. $f_3(16) = 2 \times 16 = 32$
3. $h(32) = 32 \bmod 10 = 2$

Portanto, o número correto para esse anel é **2**.

#### Trecho de Código Comentado (`Puzzle Criptex` — lógica dos eventos e `build/code13.js`)

```javascript
// 1. Aplica g(x) sobre o codigo de 3 digitos da sala (CodK)
if (B == 0) v = Number(CodK[0]) + Number(CodK[1]) + Number(CodK[2]); // g1: soma dos digitos
if (B == 1) v = Number(CodK[0]);                                     // g2: 1º digito
if (B == 2) v = Number(CodK[1]);                                     // g3: digito do meio
if (B == 3) v = Number(CodK[2]);                                     // g4: ultimo digito

// 2. Aplica f(v) no resultado anterior (Nivel Medio)
if (A == 0) w = v + 1;   // f1
if (A == 1) w = v + 2;   // f2
if (A == 2) w = 2 * v;   // f3
if (A == 3) w = v + 5;   // f4

// 3. Aplica h(w): pega o ultimo algarismo (sempre entre 0 e 9)
Resp["r" + k] = ((w % 10) + 10) % 10;

// 4. Controles ciclicos dos aneis usando modulo (resto da divisao)
// Se estiver no anel 5 e apertar Direita, volta para o 0: (5 + 1) % 6 = 0
if (teclaDireita) Sel = (Sel + 1) % 6;
if (teclaEsquerda) Sel = (Sel + 5) % 6;

// Se estiver no digito 9 e apertar Cima, volta para o 0: (9 + 1) % 10 = 0
if (teclaCima)  Roda["r" + Sel] = (Roda["r" + Sel] + 1) % 10;
if (teclaBaixo) Roda["r" + Sel] = (Roda["r" + Sel] + 9) % 10;
```

Além disso, a variável global `DificuldadePuzzle` ($1$ = Fácil, $2$ = Médio, $3$ = Difícil) funciona como entrada de uma função que ajusta o nível de desafio em vários puzzles (por exemplo, mudando o número de tentativas no *Brasão de Entrada* ou a tolerância de erro no *Ponto de Fuga*).

---

### 3.2 Lógica Proposicional na Escolha dos 3 Finais

No encerramento do jogo (cena `Narrativa`, compilada em `build/code2.js`), o sistema usa **Lógica Proposicional** para decidir qual dos 3 finais Camila vai alcançar, com base em 4 proposições:

- **$P$:** Camila resolveu o Criptex (`Puzzles["criptex01"].Resolvido == true`)
- **$Q$:** Camila resolveu pelo menos 8 puzzles (`PuzzlesFeitos >= 8`)
- **$R$:** Camila conheceu pelo menos 5 espíritos (`EspiritosConhecidos >= 5`)
- **$S$:** Camila aceitou o convite secreto dos espíritos (`ConviteAceito == true`)

As regras lógicas de cada final são:

1. **Final 3 — *O Abandono*:** ocorre quando $S$ é verdadeiro (tem prioridade sobre os outros).
2. **Final 1 — *Clássico* (Sucesso no TCC):** ocorre quando $\neg S \land (P \land Q \land R)$ é verdadeiro.
3. **Final 2 — *A Grande Incógnita* (Fracasso):** ocorre quando $\neg S \land \neg(P \land Q \land R)$, que pela **Lei de De Morgan** equivale a $\neg S \land (\neg P \lor \neg Q \lor \neg R)$ — basta não aceitar o convite e falhar em pelo menos um dos três objetivos.

```mermaid
flowchart TD
    A["Fim da Noite"] --> B{"S: Aceitou o convite dos espíritos?"}
    B -- "Sim (V)" --> F3["Final 3: O Abandono"]
    B -- "Não (F)" --> C{"P ∧ Q ∧ R?<br/>(Criptex E ≥8 Puzzles E ≥5 Espíritos)"}
    C -- "Sim (V)" --> F1["Final 1: Clássico (Vitória)"]
    C -- "Não (F)" --> F2["Final 2: A Grande Incógnita (Derrota)"]
```

#### Tabela-Verdade Resumida dos Casos Principais

| $P$ (Criptex) | $Q$ ($\ge 8$ Puzzles) | $R$ ($\ge 5$ Espíritos) | $S$ (Convite) | Final Ativado |
| :-: | :-: | :-: | :-: | :--- |
| Qualquer | Qualquer | Qualquer | **V** | **Final 3 — O Abandono** |
| **V** | **V** | **V** | **F** | **Final 1 — Clássico** |
| F | V | V | F | **Final 2 — A Grande Incógnita** |
| V | F | V | F | **Final 2 — A Grande Incógnita** |
| V | V | F | F | **Final 2 — A Grande Incógnita** |
| F | F | F | F | **Final 2 — A Grande Incógnita** |

#### Trecho de Código Comentado (`Narrativa` — baseado em `build/code2.js`, linhas 948–995)

```javascript
// Comeca assumindo o final padrao (caso falhe em algum requisito)
RoteiroId = "final_incognita";

// Verifica a conjuncao: P ∧ Q ∧ R
if (Puzzles["criptex01"].Resolvido == true &&
    PuzzlesFeitos >= 8 &&
    EspiritosConhecidos >= 5) {
    RoteiroId = "final_classico";
}

// Verifica a proposicao S (tem prioridade maxima)
if (ConviteAceito == true) {
    RoteiroId = "final_abandono";
}

// Salva o final escolhido na variavel global
FinalJogo = RoteiroId;
```

A Lógica Proposicional também controla a interação com espíritos (`SistemaEspiritos`): o jogador só pode iniciar uma conversa quando **não** está em diálogo, **não** está trocando de cena, **não** está andando **e** está a até 44 pixels de distância do espírito.

---

### 3.3 Teoria de Conjuntos no Inventário e no Progresso dos Puzzles

No arquivo principal do projeto (`LinhasOcultas.json`), os itens e o progresso do jogador são organizados em conjuntos bem definidos:

- **Conjunto `Inventario` (5 itens):** $\{\text{AmuletoAntigo}, \text{ChaveDourada}, \text{Criptex}, \text{Lanterna}, \text{Mapa}\}$
- **Conjunto `Pistas` (3 pistas):** $\{\text{brasao\_compasso}, \text{brasao\_norte}, \text{brasao\_triade}\}$
- **Conjunto `Puzzles` (10 enigmas):** $\{\text{brasao01}, \text{quadro01}, \text{sacra01}, \text{barroco01}, \text{esculturas01}, \text{impressionismo01}, \text{moderna01}, \text{restauracao01}, \text{registro01}, \text{criptex01}\}$

No código do jogo, usamos três operações de conjuntos o tempo todo:

1. **União (adicionar item ao conjunto):** quando Camila resolve um puzzle e ganha um item (evento externo `SistemaPuzzle`):
   ```javascript
   // Adiciona o item ao conjunto Inventario (Inventario = Inventario ∪ {item})
   Inventario[PuzzleAtual.ResultadoValor] = true;
   ```
2. **Pertinência ($x \in A$):** no caderno do *Puzzle Criptex*, o código da sala só aparece se ela pertencer ao conjunto de puzzles resolvidos:
   ```javascript
   // Verifica se a sala pertence ao conjunto de puzzles resolvidos
   if (Puzzles[idSala].Resolvido == true) {
       Caderno += nomeSala + ": " + codigoSala + "\n";
   } else {
       Caderno += nomeSala + ": ???\n";
   }
   ```
3. **Cardinalidade ($|A|$):** antes de escolher o final na cena `Narrativa`, o jogo conta quantos elementos estão marcados como `true` no conjunto `Puzzles`, guardando o total em `PuzzlesFeitos` (de $0$ a $10$).

---

## 4. ANÁLISE DE RESULTADOS

Aplicar esses três conceitos de Matemática Discreta de forma consciente trouxe benefícios claros para *Linhas Ocultas*:

1. **Código mais limpo e fácil de manter:** em vez de escrever dezenas de regras separadas para cada combinação possível do Criptex, separar o cálculo em três funções simples ($g$, $f$ e $h$) permitiu gerar várias combinações diferentes com poucas linhas de código.
2. **Rejogabilidade natural:** como o Criptex sorteia quais funções $g$ e $f$ entram em cada anel, o enigma muda a cada partida, mantendo o desafio interessante.
3. **Zero erros nos finais do jogo:** montar a lógica proposicional e conferir a tabela-verdade garantiu que **todas** as situações possíveis levam a exatamente um dos 3 finais — o jogador nunca fica preso sem final nem dispara dois finais ao mesmo tempo.
4. **Verificação rápida do inventário:** organizar `Inventario`, `Pistas` e `Puzzles` como conjuntos chave-valor permite checar instantaneamente se o jogador tem um item ou pista, mantendo o jogo leve e fluido.

---

## 5. CONCLUSÃO

Com esta atividade, ficou claro que a Matemática Discreta não é apenas teoria de sala de aula: ela está presente diretamente na lógica de qualquer jogo ou software. Em *Linhas Ocultas*, funções compostas deram vida ao enigma final, a lógica proposicional estruturou os três desfechos da história e a teoria de conjuntos organizou todo o inventário e progresso da protagonista.

Entender esses conceitos permite programar com mais segurança, reduzir bugs lógicos e transformar boas ideias de *game design* em mecânicas funcionais e bem estruturadas.

---

## 6. REFERÊNCIAS BIBLIOGRÁFICAS

- GERSTING, Judith L. **Fundamentos Matemáticos para a Ciência da Computação**. 5. ed. Rio de Janeiro: LTC, 2004.
- ROSEN, Kenneth H. **Matemática Discreta e suas Aplicações**. 6. ed. São Paulo: McGraw-Hill, 2009.
- SCHEINERMAN, Edward R. **Matemática Discreta: Uma Introdução**. 3. ed. São Paulo: Cengage Learning, 2016.
- GDEVELOP DOCUMENTATION. **Events, Variables and Expressions**. Disponível em: https://wiki.gdevelop.io/gdevelop5/. Acesso em: nov. 2026.
- PROJETO SMAUG — *Linhas Ocultas*. Arquivos do projeto (`LinhasOcultas.json`, `build/code2.js`, `build/code13.js`). FATEC, 2026.
