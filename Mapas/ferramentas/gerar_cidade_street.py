"""Gera a cidade do mapa oficial Mapas/mapas_oficial/Street.tmj.

Usa os dois tilesets do projeto (16x16):
    gid  1-70   TimeMap Street  (Smaug 1/Tilemap/TimeMap Street.png)
    gid 71-106  Sidewalk        (Smaug 1/Tilemap/Sidewalk.png)

Saidas:
    Mapas/mapas_oficial/Street.tmj            -> para editar no Tiled (2 tilesets)
    Mapas/mapas_oficial/street_atlas.png      -> atlas unico (Street + Sidewalk)
    Mapas/mapas_exportados/street_oficial.json -> para o GDevelop (1 tileset = atlas)

O GDevelop so le o PRIMEIRO tileset de um TileMap, por isso a versao exportada usa o atlas.

Camadas:
    Chao      ruas, calcadas, gramados
    Detalhes  faixas, faixa de pedestre, bueiros, buracos, ralos
    Objetos   postes, semaforos, hidrantes, lixeiras, bancos
    Lotes     (objetos) retangulos onde as casas podem ser colocadas depois

Uso (com o Tiled fechado ou recarregando o mapa depois):
    python Mapas/ferramentas/gerar_cidade_street.py
"""
import json, os, random
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OFICIAL = os.path.join(ROOT, 'Mapas', 'mapas_oficial')
EXPORT = os.path.join(ROOT, 'Mapas', 'mapas_exportados')

W, H, T = 100, 66, 16
ROAD = 5                      # largura das ruas (a linha amarela fica no meio)
V_ROADS = [0, 32, 63, 95]     # x inicial das ruas verticais
H_ROADS = [0, 30, 61]         # y inicial das ruas horizontais
DIAG = 0x20000000             # flag do Tiled: tile transposto (gira a faixa de pedestre)

random.seed(1985)

# --- TimeMap Street -------------------------------------------------------
ASFALTO = 51
LINHA_H, LINHA_H_GASTA = 61, [63, 64, 65]
LINHA_V, LINHA_V_GASTA = 68, [69]
FAIXA_PEDESTRE = 52
BUEIRO, BURACOS = 55, [53, 54]
POSTE = [9, 19, 29]           # cima -> base
SEMAFORO = [20, 30]
LIXEIRA, HIDRANTE = 39, 49
PLACA_PARE = [56, 66]
BANCO = [58, 59, 60]
# gramado com borda de calcada (9-slice)
GRAMA = dict(tl=1, t=[2, 3, 4], tr=5, l=[11, 21, 31], c=[12, 13, 14, 22, 23, 24, 32, 33, 34],
             r=[15, 25, 35], bl=41, b=[42, 43, 44], br=45)
# --- Sidewalk -------------------------------------------------------------
CALCADA = dict(tl=71, t=[72, 72, 72, 73, 74], tr=75, l=[89, 89, 89, 77, 83], c=[90],
               r=[93, 93, 93, 81, 87], bl=95, b=[96, 96, 96, 97, 98], br=99)
RALOS, MATO = [76, 82, 88], [94, 100]

def layer():
    return [[0] * W for _ in range(H)]

chao, det, obj = layer(), layer(), layer()

def put(grid, x, y, gid):
    if 0 <= x < W and 0 <= y < H:
        grid[y][x] = gid

def pick(v):
    return random.choice(v) if isinstance(v, list) else v

def nine_slice(x0, y0, x1, y1, s):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            top, bot, lef, rig = y == y0, y == y1, x == x0, x == x1
            k = ('tl' if top and lef else 'tr' if top and rig else 'bl' if bot and lef else
                 'br' if bot and rig else 't' if top else 'b' if bot else 'l' if lef else
                 'r' if rig else 'c')
            put(chao, x, y, pick(s[k]))

# --- ruas -----------------------------------------------------------------
def in_v(x): return any(r <= x < r + ROAD for r in V_ROADS)
def in_h(y): return any(r <= y < r + ROAD for r in H_ROADS)

for y in range(H):
    for x in range(W):
        if in_v(x) or in_h(y):
            put(chao, x, y, ASFALTO)

for ry in H_ROADS:
    for x in range(W):
        if not in_v(x):
            put(det, x, ry + 2, LINHA_H if random.random() > 0.12 else pick(LINHA_H_GASTA))
for rx in V_ROADS:
    for y in range(H):
        if not in_h(y):
            put(det, rx + 2, y, LINHA_V if random.random() > 0.12 else pick(LINHA_V_GASTA))

# faixas de pedestre (2 tiles de largura) ao lado de cada cruzamento
for rx in V_ROADS:
    for ry in H_ROADS:
        for x in (rx - 2, rx - 1, rx + ROAD, rx + ROAD + 1):      # atravessando a rua horizontal
            if 0 <= x < W and not in_v(x):
                for y in range(ry, ry + ROAD):
                    put(det, x, y, FAIXA_PEDESTRE)
        for y in (ry - 2, ry - 1, ry + ROAD, ry + ROAD + 1):      # atravessando a rua vertical
            if 0 <= y < H and not in_h(y):
                for x in range(rx, rx + ROAD):
                    put(det, x, y, FAIXA_PEDESTRE | DIAG)

# bueiros e buracos espalhados pelo asfalto livre
for _ in range(60):
    x, y = random.randrange(W), random.randrange(H)
    if chao[y][x] == ASFALTO and det[y][x] == 0:
        put(det, x, y, BUEIRO if random.random() < 0.35 else pick(BURACOS))

# --- quarteiroes ----------------------------------------------------------
def gaps(starts, size):
    out, prev = [], 0
    for s in starts + [size]:
        if s > prev:
            out.append((prev, s - 1))
        prev = s + ROAD
    return out

COLS, ROWS = gaps(V_ROADS, W), gaps(H_ROADS, H)
TIPOS = [['residencial', 'praca', 'residencial'],
         ['comercial', 'residencial', 'residencial']]
lotes = []

def lixo_e_hidrante(x0, y0, x1, y1):
    for _ in range(4):
        x = random.randrange(x0 + 2, x1 - 1)
        y = random.choice((y0, y1))
        if obj[y][x] == 0:
            put(obj, x, y, LIXEIRA if random.random() < 0.6 else HIDRANTE)

def postes(x0, y0, x1, y1):
    # base na borda de cima do quarteirao: o braco do poste fica sobre a rua
    for x in range(x0 + 4, x1 - 2, 8):
        for i, g in enumerate(POSTE):
            put(obj, x, y0 - 2 + i, g)
    for x in range(x0 + 8, x1 - 2, 8):
        for i, g in enumerate(POSTE):
            put(obj, x, y1 - 2 + i, g)

def semaforos(x0, y0, x1, y1):
    for x, y in ((x0, y0), (x1, y0), (x0, y1), (x1, y1)):
        put(obj, x, y - 1, SEMAFORO[0])
        put(obj, x, y, SEMAFORO[1])

for j, (y0, y1) in enumerate(ROWS):
    for i, (x0, x1) in enumerate(COLS):
        tipo = TIPOS[j][i]
        if tipo == 'comercial':
            nine_slice(x0, y0, x1, y1, CALCADA)
            for _ in range(40):
                x, y = random.randrange(x0 + 1, x1), random.randrange(y0 + 1, y1)
                put(det, x, y, pick(MATO) if random.random() < 0.7 else pick(RALOS))
            # lotes comerciais: 3 em cima e 3 embaixo, com calcada larga no meio
            lw = (x1 - x0 - 3) // 3
            for k in range(3):
                lx = x0 + 2 + k * (lw + 1)
                lotes.append(('comercial', lx, y0 + 2, lw, 9))
                lotes.append(('comercial', lx, y1 - 10, lw, 9))
        elif tipo == 'praca':
            nine_slice(x0, y0, x1, y1, GRAMA)
            cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            for y in range(y0 + 1, y1):                       # caminhos em cruz
                for x in range(cx - 1, cx + 2):
                    put(chao, x, y, 90)
            for x in range(x0 + 1, x1):
                for y in range(cy - 1, cy + 2):
                    put(chao, x, y, 90)
            for x in range(cx - 3, cx + 4):                   # pracinha central
                for y in range(cy - 3, cy + 4):
                    put(chao, x, y, 90)
            for bx in (cx - 9, cx + 7):                       # bancos ao longo do caminho
                for k, g in enumerate(BANCO):
                    put(obj, bx + k, cy - 2, g)
            for px, py in ((cx - 3, cy - 3), (cx + 3, cy - 3), (cx - 3, cy + 3), (cx + 3, cy + 3)):
                for k, g in enumerate(POSTE):
                    put(obj, px, py - 2 + k, g)
            lotes.append(('praca', cx - 3, cy - 3, 7, 7))
        else:
            nine_slice(x0, y0, x1, y1, GRAMA)
            # 4 lotes em cima e 4 embaixo, com um respiro de grama no meio
            n = 4
            lw = (x1 - x0 - 1 - (n + 1)) // n
            lh = (y1 - y0 - 1 - 3) // 2
            for k in range(n):
                lx = x0 + 2 + k * (lw + 1)
                lotes.append(('residencial', lx, y0 + 2, lw, lh))
                lotes.append(('residencial', lx, y1 - 1 - lh, lw, lh))
        postes(x0, y0, x1, y1)
        semaforos(x0, y0, x1, y1)
        lixo_e_hidrante(x0, y0, x1, y1)

# placas de PARE nas ruas de baixo (bairro residencial)
for x0, x1 in COLS[1:]:
    y = ROWS[1][0]
    if obj[y][x0 + 2] == 0 and obj[y - 1][x0 + 2] == 0:
        put(obj, x0 + 2, y - 1, PLACA_PARE[0])
        put(obj, x0 + 2, y, PLACA_PARE[1])

# --- saida ----------------------------------------------------------------
def flat(g): return [v for row in g for v in row]

def tile_layer(lid, name, grid):
    return {"data": flat(grid), "height": H, "id": lid, "name": name, "opacity": 1,
            "type": "tilelayer", "visible": True, "width": W, "x": 0, "y": 0}

def lotes_layer():
    objs = []
    for n, (tipo, x, y, w, h) in enumerate(lotes, start=1):
        objs.append({"id": n, "name": "Lote_%02d" % n, "type": tipo, "x": x * T, "y": y * T,
                     "width": w * T, "height": h * T, "rotation": 0, "visible": True})
    return {"draworder": "topdown", "id": 4, "name": "Lotes", "objects": objs, "opacity": 1,
            "type": "objectgroup", "visible": True, "x": 0, "y": 0}

def make_map(layers, tilesets):
    return {"compressionlevel": -1, "height": H, "infinite": False, "layers": layers,
            "nextlayerid": 5, "nextobjectid": len(lotes) + 1, "orientation": "orthogonal",
            "renderorder": "right-down", "tiledversion": "1.12.2", "tileheight": T,
            "tilesets": tilesets, "tilewidth": T, "type": "map", "version": "1.10", "width": W}

def save(path, data):
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=1)

layers = [tile_layer(1, "Chao", chao), tile_layer(2, "Detalhes", det),
          tile_layer(3, "Objetos", obj), lotes_layer()]
save(os.path.join(OFICIAL, 'Street.tmj'), make_map(layers, [
    {"columns": 10, "firstgid": 1, "image": "../../Smaug 1/Tilemap/TimeMap Street.png",
     "imageheight": 112, "imagewidth": 160, "margin": 0, "name": "TimeMap Street", "spacing": 0,
     "tilecount": 70, "tileheight": 16, "tilewidth": 16},
    {"columns": 6, "firstgid": 71, "image": "../../Smaug 1/Tilemap/Sidewalk.png",
     "imageheight": 96, "imagewidth": 96, "margin": 0, "name": "Sidewalk", "spacing": 0,
     "tilecount": 36, "tileheight": 16, "tilewidth": 16}]))

# atlas unico para o GDevelop: Street nas linhas 0-6, Sidewalk nas linhas 7-12 (colunas 0-5)
street = Image.open(os.path.join(ROOT, 'Smaug 1/Tilemap/TimeMap Street.png')).convert('RGBA')
side = Image.open(os.path.join(ROOT, 'Smaug 1/Tilemap/Sidewalk.png')).convert('RGBA')
atlas = Image.new('RGBA', (10 * T, 13 * T), (0, 0, 0, 0))
atlas.paste(street, (0, 0))
atlas.paste(side, (0, 7 * T))
atlas.save(os.path.join(OFICIAL, 'street_atlas.png'))

def to_atlas(g):
    flags, gid = g & 0xF0000000, g & 0x0FFFFFFF
    if gid >= 71:
        i = gid - 71
        gid = 71 + (i // 6) * 10 + i % 6
    return gid | flags if gid else 0

gd_layers = [dict(l, data=[to_atlas(v) for v in l["data"]]) if l["type"] == "tilelayer" else l
             for l in layers]
os.makedirs(EXPORT, exist_ok=True)
save(os.path.join(EXPORT, 'street_oficial.json'), make_map(gd_layers, [
    {"columns": 10, "firstgid": 1, "image": "../mapas_oficial/street_atlas.png",
     "imageheight": 13 * T, "imagewidth": 10 * T, "margin": 0, "name": "street_atlas",
     "spacing": 0, "tilecount": 130, "tileheight": 16, "tilewidth": 16}]))

# preview
prev = Image.new('RGBA', (W * T, H * T), (40, 40, 40, 255))
for grid in (chao, det, obj):
    for y in range(H):
        for x in range(W):
            g = grid[y][x]
            if not g:
                continue
            gid = to_atlas(g) & 0x0FFFFFFF
            k = gid - 1
            tile = atlas.crop(((k % 10) * T, (k // 10) * T, (k % 10) * T + T, (k // 10) * T + T))
            if g & DIAG:
                tile = tile.transpose(Image.TRANSPOSE)
            prev.alpha_composite(tile, (x * T, y * T))
prev.save(os.path.join(HERE, 'preview_street_oficial.png'))
print('ok: %dx%d tiles, %d lotes' % (W, H, len(lotes)))
