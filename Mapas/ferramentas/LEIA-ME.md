# Mapas no Tiled → GDevelop

A cidade e os interiores das casas e lojas são editados no Tiled e mandados para o GDevelop com um script.

## Exportar

1. Salve o mapa no Tiled.
2. **Feche o GDevelop** (se ele estiver com o projeto aberto e você salvar lá depois, ele desfaz a exportação).
3. Na pasta do projeto:

```
python Mapas/ferramentas/exportar_mapas.py
```

Para exportar só uma cena: `python Mapas/ferramentas/exportar_mapas.py "Casa Rosa"`.
O script avisa (`AVISO:`) quando algo está errado: interação sem `tipo`, saída em cima de colisão, ponto de spawn que não existe...

> ⚠️ **Edite e salve só os `.tmj` de `Mapas/mapas_oficial/`.** Os arquivos de `Mapas/mapas_exportados/` são gerados
> pelo exportador no formato que o GDevelop entende (sem tilesets externos nem camadas de objetos). Se forem salvos pelo
> Tiled por cima (abrir e salvar, "Salvar como" ou "Exportar"), o mapa some no jogo. Por isso eles ficam somente
> leitura; se acontecer, é só rodar o exportador de novo.

## Quais mapas existem

A lista fica em [`mapas.json`](mapas.json): cada item liga um `.tmj` a uma cena do GDevelop.

| Cena | Mapa (abra no Tiled) |
|---|---|
| Cidade | `Mapas/mapas_oficial/cidade_compacta.tmj` |
| Casa Alvaro, Casa Rosa, Casa Benedito, Casa Irene | `Mapas/mapas_oficial/interiores/casa_*.tmj` |
| Loja Antiquario, Livraria, Quimica, Relojoaria, Molduras | `Mapas/mapas_oficial/interiores/loja_*.tmj` |

**Interior novo:** copie um `.tmj` de `interiores/`, edite e adicione uma linha no `mapas.json` com
`"modelo": "Cena Quarto"`. Se a cena não existir, o exportador cria (copiando o básico da Cena Quarto).

## Camadas

| Camada | Tipo | O que faz |
|---|---|---|
| **Chao**, **Tapetes**, **Detalhes** | tiles | O desenho, embaixo da Camila |
| **Acima** | tiles | Desenhado por cima de tudo (objeto `MapAcima`) |
| **Colisao** | tiles | Pinte o tile vermelho onde **não** se pode andar |
| **Predios** | objetos-tile | Casas, lojas, museu. Ficam sempre atrás da Camila |
| **Decoracao** | objetos-tile | Árvores e postes. **Ordenados pela base**: a Camila passa por trás e por frente certinho. Pinte colisão só na raiz/base |
| **NPCs** | objetos-tile | Os moradores e lojistas (tileset `npcs.tsx`), também ordenados pela base |
| **Interacoes** | retângulos | Viram `Interativo`. As propriedades viram variáveis: `tipo` (`local`, `placa`, `museu`...), `localId`, `recurso`, `falas`, `falasDepois`, `mensagem` |
| **Saidas** | retângulos | Viram `Transicao` (andou em cima, troca de cena). Propriedades: `destino` (cena) e `spawn` (nome de um ponto na camada Spawn do mapa de destino) |
| **Spawn** | pontos | Onde a Camila aparece. `inicio`/`entrada` = posição inicial da cena. Na cidade, `porta_<localId>` é a calçada em frente a cada porta e `spawn_quarto` a saída do quarto |

As conversas com os moradores e lojistas ficam **dentro** dos interiores: o retângulo `local` fica no NPC
(casas) ou no balcão na frente dele (lojas). As falas são editadas nas propriedades desse retângulo.

## Tilesets e gráficos

| Arquivo | O que é | Como refazer |
|---|---|---|
| `mapas_oficial/cidade_atlas.png` | Tiles da cidade (`Smaug 1/Tilemap/cidadePequena.png` + extras) | `python Mapas/ferramentas/tiles_extras.py` redesenha os extras: pista, meio-fio, bancos, canteiro orgânico (ids 520–662) |
| `mapas_oficial/interior_atlas.png` | Tiles dos interiores: em cima o tileset do museu (com textura e contorno no estilo Smaug), embaixo o do quarto (`Smaug 1/Tilemap/tileset_quarto_completo.png`), e à direita os tiles gerados: paredes de tijolo e pisos de madeira por cor (vinho, verde, menta, azul, ocre, pedra), tapetes persas, prateleiras de parede, luminária e caixa registradora | `python Mapas/ferramentas/atlas_interiores.py` (os ids dos gerados ficam em `interior_atlas_ids.json`) |
| `mapas_oficial/cidade_predios.tsx` | Prédios (`assets/cidade/`) | — |
| `mapas_oficial/cidade_decoracao.tsx` | Árvore, pinheiro e poste (`assets/cidade/deco_*.png`) | — |
| `mapas_oficial/npcs.tsx` | NPCs (`assets/npcs/`) | `python Mapas/ferramentas/gerar_npcs.py` (cores de cada um na tabela do script) |
| `mapas_oficial/colisao.tsx` | O tile vermelho de colisão | — |

Objeto-tile novo (prédio, decoração, NPC): adicione a imagem ao tileset (Tileset > Add Tiles) e crie no tile
as propriedades `anim` (nome da animação) e, se quiser, `objeto` (nome do objeto no GDevelop) e `quadros`
(várias imagens separadas por `;` para animar). O exportador cria o objeto e a animação.

`exportar_cidade.py` continua funcionando: é um atalho para `exportar_mapas.py Cidade`.

## Retrato da Camila nos diálogos

O retrato aparece (acima da caixa, à direita) quando a fala começa com `CAMILA` ou com uma emoção entre
colchetes, que some do texto:

```
[feliz]CAMILA: Achei!          [preocupada]Não posso sair sem a lanterna...
```

Emoções: `normal`, `feliz`, `triste`, `surpresa`, `preocupada`, `brava`, `pensativa`, `determinada`.
Vale para filas (`Fila`, separadas por `|`), `mensagem` de placas e `falas` dos Interativos.
Na Narrativa, use no campo do retrato `camila_feliz`, `camila_triste`... (`camila` = normal).
Os desenhos são gerados por `python Mapas/ferramentas/gerar_retratos.py` (saem em `assets/retratos/`).

## Vigia: navegação e ronda (museu)

O vigia não anda mais em linha reta: ele segue uma rede de pontos que contorna as paredes, tanto na ronda quanto
quando a câmera te vê. A rede é calculada a partir dos tilemaps do museu (tiles com tipo `Colisao`):

```
python Mapas/ferramentas/gerar_navegacao.py
```

Rode de novo **sempre que mudar as paredes/móveis do museu** (feche o GDevelop antes). O script também refaz a ronda:
um ponto `PontoRota` por sala (as salas dos enigmas inclusive) e três na galeria do meio. O vigia sorteia o próximo
ponto e para olhando em volta em cada um. As salas onde a Camila chega no andar (Saguão de Entrada, Patamar da Escada)
ficam fora da ronda; para mudar isso, edite `ANDARES` no começo do script.

Para uma ronda fixa (na ordem 0, 1, 2...), desmarque a variável `aleatorio` da instância do Vigia.

## Barulho (museu)

Correr (Shift) faz barulho; andar quase não faz. O medidor aparece no HUD ("Barulho NN%") e baixa sozinho.

| Barulho | O vigia que estiver perto (alcance = barulho × 4 px) |
|---|---|
| 40% ou mais | faz "hm?" (`Sons/vigia_ouviu.wav`) e vem **andando** até onde a Camila estava |
| 80% ou mais | **apita** (`Sons/apito.wav`) e **persegue correndo** (2,6× a velocidade), atualizando o alvo a cada 0,5 s |

Ele sempre anda pela rede de navegação (não atravessa parede). Os números (barulho por passo, queda por segundo,
limiares, alcance e velocidades) estão no comentário do começo do evento externo `SistemaBarulho`.
Passos: `Sons/passo.wav` (andando) e `Sons/passo_corrida.wav` (correndo) — `python Mapas/ferramentas/gerar_sons_barulho.py Sons` refaz os 4 sons.

## Luz do museu

O luar (objeto `Luar`) só entra por janelas da **parede externa** (a parede de cima das salas de cima), um facho por
janela. Os corredores são iluminados pelas arandelas. `python Mapas/ferramentas/luz_museu.py` arruma isso: troca
janelas de parede interna por parede + arandela, põe até 2 janelas em vãos livres das salas de cima e recria os fachos.
Janela e parede são colisão, então a navegação do vigia não muda.

## HUD do museu

Evento externo `SistemaHUD` (ligado nos dois andares, depois do `SistemaNoite`): painel da esquerda com o relógio dos
portões, 10 molduras que ficam douradas a cada enigma resolvido e o contador de espíritos; painel da direita com o
medidor de barulho (marcas em 40% e 80%) e um aviso. Ícones em `assets/hud/` — `python Mapas/ferramentas/gerar_hud.py`
refaz os ícones e a escuridão do Puzzle Impressionismo (`assets/puzzles/pi_escuro.png`, origem no centro: 900, 550).

## Mapa Antigo (tecla M)

Só abre se a Camila pegou o mapa no quarto (`Inventario.Mapa`). Evento externo `SistemaMapa` (Cidade e os dois
andares do museu). Na cidade marca as portas onde ela já conversou; no museu, cada enigma cuja pista ela ouviu na cidade
(`Recursos[recurso]` do Interativo do enigma) ganha uma estrela no mapa e a dica (variável `dica` do Interativo) na
lista; enigma resolvido aparece como "(resolvido)". Enquanto o mapa está aberto a Camila não anda.
Desenhos em `assets/mapa/` — `python Mapas/ferramentas/gerar_minimapa.py` refaz os pergaminhos a partir dos mapas
reais (rode de novo se mudar a cidade ou o museu) e grava a escala/posições em `minimapa.json`.
