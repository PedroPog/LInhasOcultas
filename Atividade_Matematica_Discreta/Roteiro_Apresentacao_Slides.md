# ROTEIRO SIMPLIFICADO DE APRESENTAÇÃO
## Matemática Discreta no Projeto SMAUG (*Linhas Ocultas*)

**Tempo total:** ~10 a 12 minutos (cerca de 2 a 2,5 minutos por integrante)  
**Regra importante:** Todos os 5 integrantes apresentam para garantir a nota completa da apresentação.

---

## DIVISÃO DA EQUIPE

| Integrante | O que vai apresentar | Slides |
| :--- | :--- | :---: |
| **Rawany Fernandes Sena Silva Moreti** | Apresentação do jogo *Linhas Ocultas* e explicação dos 3 finais | Slides 1, 2 e 6 |
| **João Victor Leal Almeida de Melo** | Desenvolvimento Teórico: Funções Compostas e Resto da Divisão (`mod`) | Slide 3 |
| **Joan Victor Cardoso Doras** | Desenvolvimento Teórico: Lógica Proposicional e Teoria de Conjuntos | Slide 4 |
| **Pedro Henrique Vieira de Freitas** | Código comentado + **Demonstração ao vivo** no jogo (*Puzzle Criptex*) | Slide 5 + Demo |
| **Guilherme Fabiano Gomes dos Santos** | Teoria de Conjuntos no Inventário/Puzzles, Resultados e Conclusão | Slides 7 e 8 |

---

## ROTEIRO DOS SLIDES (8 SLIDES)

### Slide 1 — Capa
- **Na tela:** Título (*Matemática Discreta em Linhas Ocultas*), disciplina, FATEC e nome dos 4 integrantes.
- **O que falar (Rawany):** Bom dia/boa noite! Hoje vamos mostrar como usamos conceitos reais de Matemática Discreta no desenvolvimento do nosso jogo do SMAUG, o *Linhas Ocultas*.

---

### Slide 2 — O Projeto *Linhas Ocultas*
- **Na tela:** Print do menu/jogo + 3 tópicos curtos:
  - Jogo 2D de investigação e *puzzles* feito na engine **GDevelop 5** (JavaScript).
  - História: Camila investiga o desaparecimento do avô Henrique no Museu da Cidade durante a noite.
  - **3 conceitos escolhidos:** Funções Compostas, Lógica Proposicional e Teoria de Conjuntos.
- **O que falar (Rawany):** Resume a história em 30 segundos e explica que escolhemos esses 3 tópicos porque eles estão no coração do jogo: no enigma final (Criptex), nos 3 finais da história e no inventário.

---

### Slide 3 — Teoria: Funções Compostas e Resto da Divisão (`mod`)
- **Na tela:**
  - Função: liga cada entrada $x$ a uma saída $f(x)$.
  - Função composta: $h(f(g(x)))$ — resolve sempre **de dentro para fora**.
  - Resto da divisão ($\bmod 10$): pega só o último dígito (mantém sempre de $0$ a $9$).
- **O que falar (João Victor Leal):** Explica de forma direta que, na função composta, a saída de uma conta vira a entrada da próxima, e o `mod` serve para fazer os números "darem a volta" de 9 para 0 nos anéis do puzzle.

---

### Slide 4 — Teoria: Lógica Proposicional e Teoria de Conjuntos
- **Na tela:**
  - **Lógica Proposicional:** afirmações Verdadeiras/Falsas ligadas por **E** ($\land$), **OU** ($\lor$) e **NÃO** ($\neg$) + Lei de De Morgan: $\neg(P \land Q) \equiv \neg P \lor \neg Q$.
  - **Teoria de Conjuntos:** agrupar itens e checar **pertinência** (o item está lá?), **união** (adicionar item) e **cardinalidade** (quantos itens existem?).
- **O que falar (João Victor Leal):** Explica que no código a lógica proposicional vira os `if / else` de decisão, e os conjuntos viram o inventário e a lista de puzzles resolvidos.

---

### Slide 5 — Na Prática 1: *Puzzle Criptex* + DEMO AO VIVO
- **Na tela:** Print do *Puzzle Criptex* + exemplo rápido:
  - Código da sala *Barroco* = `583`
  - $g_1(583) = 5 + 8 + 3 = 16$ $\to$ $f_3(16) = 2 \times 16 = 32$ $\to$ $h(32) = 32 \bmod 10 = \mathbf{2}$
  - Trecho curto de código do cálculo (`v`, `w` e `((w % 10) + 10) % 10`) e do giro dos anéis (`(Roda + 1) % 10`).
- **O que fazer (Pedro Henrique Vieira):**
  1. Explica o trecho de código em 1 minuto.
  2. **Abre o jogo ao vivo** na cena `Puzzle Criptex`.
  3. Mostra o "Bilhete do Vô Henrique" com as funções $g$, $f$ e $h$.
  4. Aperta **`N`** para abrir o Caderno (mostrando que só os puzzles resolvidos exibem o código).
  5. Calcula **1 anel ao vivo** junto com a turma e gira o anel nas setas para mostrar o ciclo `9 → 0`.

---

### Slide 6 — Na Prática 2: Lógica Proposicional nos 3 Finais
- **Na tela:** Fluxograma simples dos 3 finais + trecho curto do `if`:
  - $P$: Resolveu o Criptex | $Q$: $\ge 8$ Puzzles | $R$: $\ge 5$ Espíritos | $S$: Aceitou convite dos espíritos
  - Se $S$ $\to$ **Final 3 (O Abandono)**
  - Senão, se $P \land Q \land R$ $\to$ **Final 1 (Clássico — Vitória)**
  - Senão ($\neg P \lor \neg Q \lor \neg R$) $\to$ **Final 2 (A Grande Incógnita — Derrota)**
- **O que falar (Rawany):** Explica como as escolhas do jogador definem o final e mostra que, com essa lógica, não existe chance de bug ou de cair em dois finais ao mesmo tempo.

---

### Slide 7 — Na Prática 3: Teoria de Conjuntos no Inventário e Puzzles
- **Na tela:**
  - Conjuntos do jogo: `Inventario` (5 itens), `Pistas` (3 pistas) e `Puzzles` (10 enigmas).
  - **União:** `Inventario[item] = true` (quando coleta um item).
  - **Pertinência:** `if (Puzzles[id].Resolvido == true)` (checa se já resolveu).
  - **Cardinalidade:** `PuzzlesFeitos` (conta quantos puzzles estão resolvidos).
- **O que falar (Guilherme Fabiano):** Mostra como organizar os itens e puzzles em conjuntos deixou o jogo mais organizado e fácil de controlar conforme o jogador explora o museu.

---

### Slide 8 — Resultados e Conclusão
- **Na tela:**
  - **Resultados:** código mais limpo, puzzles que variam a cada partida, finais sem bugs lógicos e checagem rápida do inventário.
  - **Conclusão:** a Matemática Discreta é a base prática que transforma ideias de *game design* em um jogo funcional.
  - *"Obrigado! Alguma pergunta?"*
- **O que falar (Guilherme Fabiano):** Fecha destacando o que melhorou no jogo na prática e abre para perguntas do professor.
