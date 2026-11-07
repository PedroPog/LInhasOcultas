"""Gera o mapa de cidade pequena Mapas/mapas_oficial/CidadePequena.tmj.

Cidade pequena: rua principal Oeste <-> Leste, uma rua para o Norte e uma rua sem saida
para o Sul (onde mora a protagonista). Predios espalhados pelos quarteiroes:

    5 lojas tematicas : Antiquario, Livraria/Arquivo, Molduras, Quimico/Ferragens, Relojoeiro
    4 casas de moradores
    1 casa da protagonista (no fim da rua sem saida)

Saidas pela rua: Oeste -> Faculdade, Leste -> Museu, Norte -> livre (para o futuro).
Colisao em volta do mapa (menos nas saidas), nos objetos de rua e nos predios.

Tilesets:
    gid   1-70   TimeMap Street  (Smaug 1/Tilemap/TimeMap Street.png)
    gid  71-106  Sidewalk        (Smaug 1/Tilemap/Sidewalk.png)
    gid 107      colisao         (Mapas/mapas_oficial/colisao.png, classe "Colisao")
    gid 108+     predios         (colecao de imagens em Mapas/assets/predios, gerar_predios.py)

Camadas:
    Chao      grama, ruas, calcadas
    Detalhes  faixas, faixa de pedestre, bueiros, caminhos
    Objetos   postes, semaforos, hidrantes, lixeiras, bancos, cones
    Predios   (objetos-tile) as lojas, casas e placas; mova a vontade no Tiled
    Colisao   tiles com a classe "Colisao" (oculta). A colisao dos predios e criada na exportacao
    Portas    (retangulos) o tile na frente de cada porta, para os gatilhos de entrada
    Saidas    (retangulos) Saida_Faculdade, Saida_Museu, Saida_Norte

Saidas do script:
    Mapas/mapas_oficial/CidadePequena.tmj          -> para editar no Tiled
    Mapas/mapas_exportados/cidade_pequena.json     -> para o GDevelop (exportar_gdevelop.py)
    Mapas/mapas_oficial/cidade_pequena_atlas.png   -> atlas unico usado pelo GDevelop

Uso:
    python Mapas/ferramentas/gerar_predios.py
    python Mapas/ferramentas/gerar_cidade_pequena.py
Depois de editar o mapa no Tiled, exporte de novo para o GDevelop com:
    python Mapas/ferramentas/exportar_gdevelop.py Mapas/mapas_oficial/CidadePequena.tmj Mapas/mapas_exportados/cidade_pequena.json Mapas/mapas_oficial/cidade_pequena_atlas.png
"""
import json, os, random
from PIL import Image, ImageDraw

import exportar_gdevelop
from gerar_predios import PREDIOS

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OFICIAL = os.path.join(ROOT, 'Mapas', 'mapas_oficial')
EXPORT = os.path.join(ROOT, 'Mapas', 'mapas_exportados')
PREDIOS_DIR = os.path.join(ROOT, 'Mapas', 'assets', 'predios')

W, H, T = 80, 56, 16
DIAG = 0x20000000             # flag do Tiled: tile transposto (gira a faixa de pedestre)
TAG = 'Colisao'

# ruas: (x0, y0, x1, y1) inclusivo, 5 tiles de largura
RUA_PRINCIPAL = (0, 24, W - 1, 28)    # saidas Faculdade (oeste) e Museu (leste)
RUA_NORTE = (38, 0, 42, 23)           # saida Norte
RUA_SUL = (38, 29, 42, 45)            # sem saida: termina nos cones

random.seed(1987)

# --- TimeMap Street -------------------------------------------------------
ASFALTO = 51
GRAMADO = [23, 23, 23, 13, 22, 24, 33]
LINHA_H, LINHA_H_GASTA = 61, [63, 64, 65]
LINHA_V, LINHA_V_GASTA = 68, [69]
FAIXA_PEDESTRE = 52
BUEIRO, BURACOS = 55, [53, 54]
POSTE = [9, 19, 29]           # cima -> base
SEMAFORO = [20, 30]
LIXEIRA, HIDRANTE, CONE = 39, 49, 46
BANCO = [58, 59, 60]
GRAMA = dict(tl=1, t=[2, 3, 4], tr=5, l=[11, 21, 31], c=GRAMADO,
             r=[15, 25, 35], bl=41, b=[42, 43, 44], br=45)
# --- Sidewalk -------------------------------------------------------------
PISO = 90
MATO = [94, 100]
# --- colisao e predios ----------------------------------------------------
COLISAO = 107
PRIMEIRO_PREDIO = 108
NOMES = list(PREDIOS)

def layer():
    return [[0] * W for _ in range(H)]

chao, det, obj, col = layer(), layer(), layer(), layer()
ocupado = [[False] * W for _ in range(H)]     # predios + caminhos (para nao por poste em cima)

def put(grid, x, y, gid):
    if 0 <= x < W and 0 <= y < H:
        grid[y][x] = gid

def pick(v):
    return random.choice(v) if isinstance(v, list) else v

def fill(grid, x0, y0, x1, y1, gid):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            put(grid, x, y, pick(gid))

def marcar(x0, y0, x1, y1):
    for y in range(max(0, y0), min(H, y1 + 1)):
        for x in range(max(0, x0), min(W, x1 + 1)):
            ocupado[y][x] = True

def nine_slice(x0, y0, x1, y1, s):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            top, bot, lef, rig = y == y0, y == y1, x == x0, x == x1
            k = ('tl' if top and lef else 'tr' if top and rig else 'bl' if bot and lef else
                 'br' if bot and rig else 't' if top else 'b' if bot else 'l' if lef else
                 'r' if rig else 'c')
            put(chao, x, y, pick(s[k]))

def solido(x, y, gid):
    put(obj, x, y, gid)
    put(col, x, y, COLISAO)

def poste(x, y):
    for i, g in enumerate(POSTE):
        put(obj, x, y - 2 + i, g)
    put(col, x, y, COLISAO)

def semaforo(x, y):
    put(obj, x, y - 1, SEMAFORO[0])
    solido(x, y, SEMAFORO[1])

def banco(x, y):
    for k, g in enumerate(BANCO):
        solido(x + k, y, g)

# --- chao: grama, quarteiroes, ruas ---------------------------------------
fill(chao, 0, 0, W - 1, H - 1, GRAMADO)
QUARTEIROES = {'NO': (3, 3, 37, 23), 'NE': (43, 3, 76, 23),
               'SO': (3, 29, 37, 52), 'SE': (43, 29, 76, 52)}
for q in QUARTEIROES.values():
    nine_slice(*q, GRAMA)
for r in (RUA_PRINCIPAL, RUA_NORTE, RUA_SUL):
    fill(chao, *r, ASFALTO)

cy = RUA_PRINCIPAL[1] + 2
for x in range(W):
    if not 36 <= x <= 44:
        put(det, x, cy, LINHA_H if random.random() > 0.15 else pick(LINHA_H_GASTA))
cx = RUA_NORTE[0] + 2
for y in list(range(0, 22)) + list(range(31, 45)):
    put(det, cx, y, LINHA_V if random.random() > 0.15 else pick(LINHA_V_GASTA))

for x in (36, 37, 43, 44):
    fill(det, x, RUA_PRINCIPAL[1], x, RUA_PRINCIPAL[3], FAIXA_PEDESTRE)
for y in (22, 23, 29, 30):
    fill(det, RUA_NORTE[0], y, RUA_NORTE[2], y, FAIXA_PEDESTRE | DIAG)

for _ in range(18):
    x, y = random.randrange(W), random.randrange(H)
    if chao[y][x] == ASFALTO and det[y][x] == 0:
        put(det, x, y, BUEIRO if random.random() < 0.4 else pick(BURACOS))

for x in range(RUA_SUL[0], RUA_SUL[2] + 1):     # fim da rua sul
    solido(x, RUA_SUL[3], CONE)

# --- predios ---------------------------------------------------------------
# (nome, x, y) canto superior esquerdo em tiles; a porta fica sempre embaixo
PRACA_NE = (45, 5, 53, 11)
PRACA_SE = (57, 31, 63, 38)
JARDIM_SO = (12, 46, 22, 50)
LOCAIS = [
    # norte da rua principal: caminho desce direto ate a calcada
    ('casa_morador_1', 5, 5), ('antiquario', 12, 13), ('livraria', 24, 10),
    ('molduras', 46, 14), ('quimico', 56, 11), ('relojoeiro', 67, 14),
    # sul: porta para baixo, caminho ate a calcadinha interna (y 43-44) que leva a rua sul
    ('casa_morador_2', 6, 31), ('casa_morador_3', 22, 34),
    ('casa_protagonista', 45, 32), ('casa_morador_4', 66, 33),
]
CALCADINHA_Y = (43, 44)

predios, portas = [], []
for nome, x, y in LOCAIS:
    w, h = PREDIOS[nome]
    marcar(x, y, x + w - 1, y + h - 1)
    loja = not nome.startswith('casa')
    porta_px = x * T + (w * T - 23 if loja else w * T // 2)   # centro da porta (gerar_predios)
    px = round(porta_px / T) - 1
    yb = y + h
    ate = 22 if y < 24 else CALCADINHA_Y[0] - 1
    fill(det, px, yb, px + 1, ate, PISO)
    marcar(px, yb, px + 1, ate)
    predios.append((nome, x, y, w, h))
    portas.append(('Porta_' + nome, px, yb, 2, 1))

# calcadinhas internas do sul, abertas para a calcada da rua sul
fill(det, 4, CALCADINHA_Y[0], 37, CALCADINHA_Y[1], PISO)
fill(det, 43, CALCADINHA_Y[0], 75, CALCADINHA_Y[1], PISO)
marcar(4, CALCADINHA_Y[0], 75, CALCADINHA_Y[1])

# placas nas saidas
predios.append(('placa_faculdade', 3, 21, 2, 2))
predios.append(('placa_museu', 75, 21, 2, 2))

# pracinhas e jardim
fill(chao, *PRACA_NE, PISO)
fill(chao, 49, 12, 50, 13, PISO)
banco(46, 7); banco(50, 7); poste(53, 10)
put(det, 45, 11, MATO[0]); put(det, 53, 5, MATO[1])
fill(chao, *PRACA_SE, PISO)
fill(chao, 59, 39, 61, 42, PISO)
banco(58, 33); poste(63, 36); solido(57, 37, LIXEIRA)
fill(chao, *JARDIM_SO, PISO)
fill(chao, 16, 45, 17, 45, PISO)
banco(14, 48); banco(18, 48); poste(12, 50)
for q in (PRACA_NE, PRACA_SE, JARDIM_SO):
    marcar(*q)

# --- objetos de rua -------------------------------------------------------
def livre(x, y0, y1):
    return all(not ocupado[y][x] for y in range(y0, y1 + 1))

for x in range(6, 76, 6):                      # calcada norte: cabeca do poste sobre a grama
    if not 36 <= x <= 44 and livre(x, 21, 23) and livre(x - 1, 23, 23) and livre(x + 1, 23, 23):
        poste(x, 23)
for x in range(9, 76, 8):                      # calcada sul: cabeca sobre a rua
    if not 36 <= x <= 44 and livre(x, 29, 29):
        poste(x, 29)
for x, y in ((37, 23), (43, 23), (37, 29), (43, 29)):
    semaforo(x, y)
for x, y, g in ((35, 23, HIDRANTE), (20, 29, LIXEIRA), (50, 29, HIDRANTE),
                (37, 12, HIDRANTE), (43, 40, LIXEIRA), (70, 23, LIXEIRA)):
    if not ocupado[y][x]:
        solido(x, y, g)

# --- colisao em volta do mapa (menos nas 3 saidas) ------------------------
saidas = {'Saida_Faculdade': (0, RUA_PRINCIPAL[1], 1, 5),
          'Saida_Museu': (W - 1, RUA_PRINCIPAL[1], 1, 5),
          'Saida_Norte': (RUA_NORTE[0], 0, 5, 1)}

def na_saida(x, y):
    return any(sx <= x < sx + sw and sy <= y < sy + sh for sx, sy, sw, sh in saidas.values())

for x in range(W):
    for y in range(H):
        if (x in (0, W - 1) or y in (0, H - 1)) and not na_saida(x, y):
            put(col, x, y, COLISAO)

# --- saida ----------------------------------------------------------------
def flat(g): return [v for row in g for v in row]

def tile_layer(lid, name, grid, visible=True):
    return {"data": flat(grid), "height": H, "id": lid, "name": name, "opacity": 1,
            "type": "tilelayer", "visible": visible, "width": W, "x": 0, "y": 0}

proximo_id = [1]
def novo_id():
    proximo_id[0] += 1
    return proximo_id[0] - 1

def rect_layer(lid, name, rects, tipo):
    objs = [{"id": novo_id(), "name": nome, "type": tipo, "x": x * T, "y": y * T,
             "width": w * T, "height": h * T, "rotation": 0, "visible": True}
            for nome, x, y, w, h in rects]
    return {"draworder": "topdown", "id": lid, "name": name, "objects": objs, "opacity": 1,
            "type": "objectgroup", "visible": True, "x": 0, "y": 0}

def predios_layer(lid):
    objs = []
    for nome, x, y, w, h in predios:
        objs.append({"gid": PRIMEIRO_PREDIO + NOMES.index(nome), "id": novo_id(), "name": nome,
                     "type": "placa" if nome.startswith('placa') else "predio",
                     "x": x * T, "y": (y + h) * T,      # objeto-tile: ancora embaixo a esquerda
                     "width": w * T, "height": h * T, "rotation": 0, "visible": True})
    return {"draworder": "topdown", "id": lid, "name": "Predios", "objects": objs, "opacity": 1,
            "type": "objectgroup", "visible": True, "x": 0, "y": 0}

layers = [tile_layer(1, "Chao", chao), tile_layer(2, "Detalhes", det),
          tile_layer(3, "Objetos", obj), predios_layer(7),
          tile_layer(4, "Colisao", col, visible=False),
          rect_layer(8, "Portas", portas, "porta"),
          rect_layer(6, "Saidas", [(n,) + r for n, r in saidas.items()], "saida")]

tile_col = Image.new('RGBA', (T, T), (220, 30, 30, 110))
d = ImageDraw.Draw(tile_col)
d.rectangle([0, 0, T - 1, T - 1], outline=(255, 60, 60, 220))
d.line([0, 0, T - 1, T - 1], fill=(255, 60, 60, 220))
d.line([0, T - 1, T - 1, 0], fill=(255, 60, 60, 220))
tile_col.save(os.path.join(OFICIAL, 'colisao.png'))

colecao = []
for i, nome in enumerate(NOMES):
    w, h = PREDIOS[nome]
    colecao.append({"id": i, "image": "../assets/predios/%s.png" % nome,
                    "imagewidth": w * T, "imageheight": h * T})

mapa = {"compressionlevel": -1, "height": H, "infinite": False, "layers": layers,
        "nextlayerid": 9, "nextobjectid": proximo_id[0], "orientation": "orthogonal",
        "renderorder": "right-down", "tiledversion": "1.12.2", "tileheight": T,
        "tilesets": [
            {"columns": 10, "firstgid": 1, "image": "../../Smaug 1/Tilemap/TimeMap Street.png",
             "imageheight": 112, "imagewidth": 160, "margin": 0, "name": "TimeMap Street",
             "spacing": 0, "tilecount": 70, "tileheight": 16, "tilewidth": 16},
            {"columns": 6, "firstgid": 71, "image": "../../Smaug 1/Tilemap/Sidewalk.png",
             "imageheight": 96, "imagewidth": 96, "margin": 0, "name": "Sidewalk", "spacing": 0,
             "tilecount": 36, "tileheight": 16, "tilewidth": 16},
            {"columns": 1, "firstgid": COLISAO, "image": "colisao.png", "imageheight": 16,
             "imagewidth": 16, "margin": 0, "name": "colisao", "spacing": 0, "tilecount": 1,
             "tileheight": 16, "tilewidth": 16, "tiles": [{"id": 0, "type": TAG}]},
            {"columns": 0, "firstgid": PRIMEIRO_PREDIO,
             "grid": {"height": 1, "orientation": "orthogonal", "width": 1}, "margin": 0,
             "name": "predios", "spacing": 0, "tilecount": len(NOMES),
             "tileheight": max(h for _, h in PREDIOS.values()) * T,
             "tilewidth": max(w for w, _ in PREDIOS.values()) * T, "tiles": colecao}],
        "tilewidth": T, "type": "map", "version": "1.10", "width": W}

tmj = os.path.join(OFICIAL, 'CidadePequena.tmj')
with open(tmj, 'w', encoding='utf-8') as f:
    json.dump(mapa, f, indent=1)

saida = os.path.join(EXPORT, 'cidade_pequena.json')
atlas = os.path.join(OFICIAL, 'cidade_pequena_atlas.png')
n_tiles, n_col = exportar_gdevelop.exportar(tmj, saida, atlas)

# preview a partir da versao exportada (o que o GDevelop vai desenhar) + colisao e portas
gd = json.load(open(saida, encoding='utf-8'))
img_atlas = Image.open(atlas)
prev = Image.new('RGBA', (W * T, H * T), (40, 40, 40, 255))
for l in gd['layers']:
    if l['type'] != 'tilelayer' or not l['visible']:
        continue
    for k, g in enumerate(l['data']):
        if not g:
            continue
        i = (g & 0x0FFFFFFF) - 1
        tile = img_atlas.crop(((i % 10) * T, (i // 10) * T, (i % 10) * T + T, (i // 10) * T + T))
        if g & DIAG:
            tile = tile.transpose(Image.TRANSPOSE)
        prev.alpha_composite(tile, ((k % W) * T, (k // W) * T))
d = ImageDraw.Draw(prev)
for nome, x, y, w, h in portas:
    d.rectangle([x * T, y * T, (x + w) * T - 1, (y + h) * T - 1], outline=(255, 220, 0), width=2)
for nome, (x, y, w, h) in saidas.items():
    d.rectangle([x * T, y * T, (x + w) * T - 1, (y + h) * T - 1], outline=(0, 200, 255), width=2)
prev.save(os.path.join(HERE, 'preview_cidade_pequena.png'))
print('ok: %dx%d tiles, %d predios, %d saidas, atlas com %d tiles, %d tiles de colisao de predio'
      % (W, H, len(LOCAIS), len(saidas), n_tiles, n_col))
