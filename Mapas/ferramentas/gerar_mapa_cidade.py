"""Gera um mapa grande de bairro (Mapas/mapa_cidade.tmj) com o tileset do bairro NY anos 80.

Grade de quarteiroes separados por ruas. Cada quarteirao recebe um tipo:
    residencial / comercial  -> fileira de predios virados para a rua de baixo, beco nos fundos
    parque                   -> grama, caminhos de terra, arvores, bancos
    terreno                  -> terreno baldio com alambrado, entulho e muro grafitado
    praca                    -> praca com entrada do metro e banca de jornal

Uso (depois de gerar_tileset_bairro.py; o montar_atlas.py embute o tileset no mapa):
    python Mapas/ferramentas/gerar_mapa_cidade.py [semente] [quarteiroes_x] [quarteiroes_y]
    python Mapas/ferramentas/montar_atlas.py
"""
import json, os, random, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
SEED = int(sys.argv[1]) if len(sys.argv) > 1 else 1980
NX = int(sys.argv[2]) if len(sys.argv) > 2 else 4
NY = int(sys.argv[3]) if len(sys.argv) > 3 else 3
r = random.Random(SEED)

meta = json.load(open(os.path.join(HERE, 'bairro_tiles.json'), encoding='utf-8'))
FIRST = 241
G = {}
for t in meta['tiles']:
    G.setdefault(t['nome'], FIRST + t['id'])
def g(n): return G[n]
FLIP_H = 0x80000000

# tiles de outros tilesets do atlas
ROAD, LINE, CROSS = 121, 131, 122           # TimeMap Street
BENCH = (128, 129)
GRASS = [1, 1, 1, 1, 2, 3, 5, 6, 11, 12]    # TileMap Floor
FLOWERS = [17, 18, 19, 20, 9, 10]
BUSH = [21, 22]
DIRT = 44

BW, BH = 30, 19          # quarteirao com calcada
RV, RH = 4, 5            # largura das ruas vertical / horizontal
W = RV + NX * (BW + RV)
H = RH + NY * (BH + RH)
LAYERS = ('Chao', 'Predios', 'Detalhes', 'Topo')
L = {k: [0] * (W * H) for k in LAYERS}
OBJS = []

def put(layer, x, y, gid):
    if 0 <= x < W and 0 <= y < H:
        L[layer][y * W + x] = gid
def get(layer, x, y):
    return L[layer][y * W + x] if 0 <= x < W and 0 <= y < H else -1
def block(layer, x, y, nome, w, h, flip=False):
    for dy in range(h):
        for dx in range(w):
            sx = (w - 1 - dx) if flip else dx
            put(layer, x + dx, y + dy, g(f'{nome}_{sx}_{dy}') | (FLIP_H if flip else 0))
def free(layer, x, y, w, h):
    return all(get(layer, x + dx, y + dy) == 0 for dx in range(w) for dy in range(h))
def obj(nome, classe, x, y, w=1, h=1, **props):
    OBJS.append({"name": nome, "type": classe, "x": x * 16, "y": y * 16, "width": w * 16, "height": h * 16,
                 "props": props})

# ---------------------------------------------------------------- ruas
for y in range(H):
    for x in range(W):
        put('Chao', x, y, ROAD)
for j in range(NY + 1):
    ly = j * (BH + RH) + 2
    for x in range(W):
        put('Chao', x, ly, LINE)

def block_origin(i, j):
    return RV + i * (BW + RV), RH + j * (BH + RH)

for j in range(NY):
    for i in range(NX):
        bx, by = block_origin(i, j)
        for band_y in (by - RH, by + BH):                       # faixas de pedestre nas pontas do quarteirao
            for cx in (bx + 1, bx + 2, bx + BW - 3, bx + BW - 2):
                for yy in range(band_y, band_y + RH):
                    put('Chao', cx, yy, CROSS)

# ---------------------------------------------------------------- calcadas
def sidewalk_tile():
    return r.choice([g('calcada')] * 18 + [g('calcada_rachada'), g('calcada_manchada')])

def sidewalk_ring(bx, by):
    for y in range(by, by + BH):
        for x in range(bx, bx + BW):
            put('Chao', x, y, sidewalk_tile())
    for x in range(bx, bx + BW):
        col = 'esq' if x == bx else 'dir' if x == bx + BW - 1 else 'meio'
        put('Chao', x, by, g(f'calcada_sup_{col}'))
        put('Chao', x, by + BH - 1, g(f'calcada_inf_{col}'))
    for y in range(by + 1, by + BH - 1):
        put('Chao', bx, y, g('calcada_meio_esq'))
        put('Chao', bx + BW - 1, y, g('calcada_meio_dir'))

# area interna do quarteirao (sem calcada)
def inner(bx, by):
    return bx + 2, by + 3, BW - 4, BH - 6      # x, y, w, h

# ---------------------------------------------------------------- predios
MATS = ['brownstone', 'tijolo', 'amarelo', 'cinza']
WINS = ['janela'] * 4 + ['janela_acesa'] * 3 + ['janela_arcondicionado', 'janela_floreira', 'janela_floreira', 'janela_tabuas']
SHOPS = [('vermelho', 'pizza'), ('verde', 'bodega'), ('azul', 'deli'), ('azul', 'laundry'), ('vermelho', 'bar'),
         ('verde', 'deli'), ('vermelho', None), ('azul', None)]
ROOF_PROPS = ['chamine', 'telhado_arcondicionado', 'respiro', 'claraboia', 'antena_tv', 'pombos']

def building(x0, w, base, floors, mat, shop=None, stoop=False):
    top = base - floors - 4                      # 3 linhas de telhado + cornija
    for dy, part in enumerate(('sup', 'meio', 'inf')):
        for dx in range(w):
            col = 'esq' if dx == 0 else 'dir' if dx == w - 1 else 'meio'
            put('Predios', x0 + dx, top + dy, g(f'telhado_{part}_{col}'))
    cy = top + 3
    for dx in range(w):
        put('Predios', x0 + dx, cy, g(f'{mat}_cornija_{"esq" if dx == 0 else "dir" if dx == w - 1 else "meio"}'))
    for y in range(cy + 1, base):
        for dx in range(w):
            if dx == 0: n = f'{mat}_parede_esq'
            elif dx == w - 1: n = f'{mat}_parede_dir'
            elif dx % 2 == 1: n = f'{mat}_' + r.choice(WINS)
            else: n = f'{mat}_parede_meio'
            put('Predios', x0 + dx, y, g(n))
    for dx in range(w):
        n = f'{mat}_base_esq' if dx == 0 else f'{mat}_base_dir' if dx == w - 1 else \
            (f'{mat}_base_porao' if r.random() < 0.3 else f'{mat}_base_meio')
        put('Predios', x0 + dx, base, g(n))
    reserved = set()
    if shop:
        cor, placa = shop
        px = x0 + 1
        for dx in range(3):
            put('Predios', px + dx, base, g(f'vitrine_{dx}_0'))
            put('Detalhes', px + dx, base - 1, g(f'toldo_{cor}_{dx}_0'))
        put('Predios', px + 3, base, g('loja_porta'))
        reserved |= {px + 3}
        if base - 1 > cy:
            put('Detalhes', px + 3, base - 1, g('neon_open') if r.random() < 0.6 else 0)
        if placa and base - 2 > cy:
            for dx in range(2):
                put('Detalhes', px + dx, base - 2, g(f'placa_{placa}_{dx}_0'))
        obj(f'Loja_{placa or cor}', 'Interacao', px + 3, base, tipo='loja')
        if w >= 7 and r.random() < 0.5:                          # segunda porta: entrada dos apartamentos
            dxp = x0 + w - 2
            put('Predios', dxp, base - 1, g(f'{mat}_porta_topo')); put('Predios', dxp, base, g(f'{mat}_porta_base'))
            reserved |= {dxp}
            obj('PortaPredio', 'Interacao', dxp, base, tipo='porta')
    else:
        dxp = x0 + r.randint(1, w - 2)
        put('Predios', dxp, base - 1, g(f'{mat}_porta_topo')); put('Predios', dxp, base, g(f'{mat}_porta_base'))
        reserved |= {dxp}
        obj('PortaPredio', 'Interacao', dxp, base, tipo='porta')
        if stoop:
            put('Detalhes', dxp, base + 1, g('stoop_topo')); put('Detalhes', dxp, base + 2, g('stoop_degraus'))
    # escada de incendio no lado direito, longe do terreo
    if floors >= 3 and w >= 5 and r.random() < 0.6:
        fx = x0 + w - 4
        for y in range(cy + 1, base - 2, 2):
            for dx, part in enumerate(('esq', 'meio', 'dir')):
                put('Topo', fx + dx, y, g(f'escada_incendio_plataforma_{part}'))
            if y + 1 < base - 2:
                put('Topo', fx + 2, y + 1, g('escada_incendio_escada'))
    if r.random() < 0.4:
        put('Topo', x0 + r.randint(0, w - 1), cy + 1 + r.randint(0, max(0, floors - 2)),
            g(r.choice(['cartaz', 'luminaria_parede', 'numero_predio'])))
    # telhado
    if w >= 4 and r.random() < 0.15:
        block('Detalhes', x0 + r.randint(1, w - 3), top, 'caixa_dagua', 2, 3)
    elif w >= 5 and r.random() < 0.3:
        block('Detalhes', x0 + r.randint(1, w - 3), top, 'acesso_telhado', 2, 2)
    for _ in range(r.randint(1, 3)):
        x, y = x0 + r.randint(1, w - 2), top + r.randint(1, 2)
        if free('Detalhes', x, y, 1, 1):
            put('Detalhes', x, y, g(r.choice(ROOF_PROPS)))
    return reserved

def alley(x0, w, y0, base):
    for y in range(y0, base + 1):
        for x in range(x0, x0 + w):
            put('Chao', x, y, g('beco_poca') if r.random() < 0.08 else g('beco'))
    if w >= 3 and base - y0 > 5:
        for dx in range(3): put('Topo', x0 + dx, base - 5, g(f'varal_{dx}_0'))
    if w >= 2 and r.random() < 0.7:
        block('Detalhes', x0, base - 2, 'cacamba', 2, 2)
    for _ in range(3):
        x, y = x0 + r.randint(0, w - 1), r.randint(y0, base)
        if free('Detalhes', x, y, 1, 1):
            put('Detalhes', x, y, g(r.choice(['sacos_lixo', 'lata_lixo', 'lata_lixo_caida', 'caixas_papelao',
                                               'lixo_chao', 'gato', 'engradados'])))

def backyard(x0, y0, w, h):
    """Fundos do quarteirao: beco com carros estacionados, alambrado e lixo."""
    for y in range(y0, y0 + h):
        for x in range(x0, x0 + w):
            put('Chao', x, y, g('beco_poca') if r.random() < 0.04 else g('beco'))
    x = x0
    while x + 3 <= x0 + w and h >= 2:                             # alambrado separando da calcada de cima
        if r.random() < 0.75:
            block('Detalhes', x, y0, 'alambrado', 3, 2)
        x += 3
    for _ in range(max(1, w // 8)):
        if h >= 4:
            x, y = x0 + r.randint(0, w - 3), y0 + 2 + r.randint(0, max(0, h - 4))
            if free('Detalhes', x, y, 3, 2):
                block('Detalhes', x, y, r.choice(['carro_sedan', 'carro_azul', 'taxi']), 3, 2, flip=r.random() < 0.5)
    for _ in range(w // 3):
        x, y = x0 + r.randint(0, w - 1), y0 + 2 + r.randint(0, max(0, h - 3))
        if free('Detalhes', x, y, 1, 1):
            put('Detalhes', x, y, g(r.choice(['sacos_lixo', 'lata_lixo', 'pallet', 'caixas_papelao', 'lixo_chao',
                                               'engradados', 'gato', 'cone'])))

def row_of_buildings(bx, by, comercial):
    ix, iy, iw, ih = inner(bx, by)
    base = iy + ih - 1
    reserved = set()
    x = ix
    max_floors = min(6, ih - 7)
    tallest = 0
    plan = []
    while x < ix + iw:
        left = ix + iw - x
        if left < 4:
            plan[-1] = (plan[-1][0], plan[-1][1] + left, plan[-1][2])
            break
        if plan and plan[-1][2] != 'beco' and r.random() < 0.18 and left >= 7:
            plan.append((x, 3, 'beco')); x += 3; continue
        w = min(left, r.randint(4, 8))
        if 0 < ix + iw - (x + w) < 4:
            w = left
        plan.append((x, w, 'predio'))
        x += w
    for (x, w, kind) in plan:
        floors = r.randint(min(3, max_floors), max_floors)
        if kind == 'beco':
            continue
        tallest = max(tallest, floors)
        mat = r.choice(MATS)
        shop = r.choice(SHOPS) if (comercial and w >= 5 and r.random() < 0.85) or (w >= 6 and r.random() < 0.25) else None
        reserved |= building(x, w, base, floors, mat, shop=shop, stoop=(mat == 'brownstone' and not shop) or r.random() < 0.2)
    back_h = ih - (tallest + 5)
    backyard(ix, iy, iw, back_h)
    for (x, w, kind) in plan:                                   # becos vao do fundo ate a calcada
        if kind == 'beco':
            alley(x, w, iy + back_h, base)
    # o fundo atras de predios mais baixos tambem e beco
    for x in range(ix, ix + iw):
        for y in range(iy + back_h, base):
            if get('Predios', x, y) == 0 and get('Chao', x, y) not in (g('beco'), g('beco_poca')):
                put('Chao', x, y, g('beco'))
    return reserved

def sidewalk_props(bx, by, reserved, comercial):
    yb = by + BH - 2                                            # fileira junto ao meio-fio de baixo
    x = bx + 2
    while x < bx + BW - 2:
        if x in reserved or x - 1 in reserved and r.random() < 0.5:
            x += 1; continue
        roll = r.random()
        if roll < 0.12 and free('Topo', x, yb - 2, 1, 3) and free('Detalhes', x, yb, 1, 1):
            block('Topo', x, yb - 2, 'poste', 1, 2); put('Detalhes', x, yb, g('poste_0_2')); x += 4
        elif roll < 0.24 and x + 1 < bx + BW - 2 and x + 1 not in reserved and free('Detalhes', x, yb, 2, 1):
            put('Chao', x, yb, g('canteiro_arvore')); put('Chao', x + 1, yb, g('canteiro_arvore'))
            for dy in range(2):
                for dx in range(2): put('Topo', x + dx, yb - 2 + dy, g(f'arvore_{dx}_{dy}'))
            put('Detalhes', x, yb, g('arvore_0_2')); put('Detalhes', x + 1, yb, g('arvore_1_2')); x += 4
        elif roll < 0.42 and free('Detalhes', x, yb, 1, 1):
            n = r.choice(['hidrante', 'hidrante_vermelho', 'lata_lixo', 'caixa_correio', 'caixa_jornal_vermelha',
                          'caixa_jornal_azul', 'caixa_jornal_amarela', 'sacos_lixo', 'parquimetro'] +
                         (['caixas_papelao', 'engradados'] if comercial else []))
            if n == 'parquimetro':
                put('Topo', x, yb - 1, g('parquimetro_0_0')); put('Detalhes', x, yb, g('parquimetro_0_1'))
            else:
                put('Detalhes', x, yb, g(n))
                if n == 'hidrante_vermelho' and r.random() < 0.3 and free('Detalhes', x + 1, yb, 1, 1):
                    put('Topo', x + 1, yb, g('jato_agua')); x += 1
            x += r.randint(2, 4)
        elif roll < 0.47 and free('Detalhes', x, yb, 1, 1):
            put('Topo', x, yb - 1, g('orelhao_0_0')); put('Detalhes', x, yb, g('orelhao_0_1'))
            obj('Orelhao', 'Interacao', x, yb, tipo='orelhao'); x += 3
        else:
            x += 1
    # calcada de cima: so objetos pequenos junto ao meio-fio
    yt = by + 1
    for x in range(bx + 3, bx + BW - 3):
        if r.random() < 0.08 and free('Detalhes', x, yt, 1, 1):
            put('Detalhes', x, yt, g(r.choice(['hidrante', 'lata_lixo', 'parquimetro_0_1', 'caixa_jornal_azul'])))
    if r.random() < 0.3:
        block('Chao', bx + r.randint(3, BW - 5), by + BH - 3, 'porta_porao_' + r.choice(['fechada', 'aberta']), 2, 1)

# ---------------------------------------------------------------- outros tipos de quarteirao
def park(bx, by):
    ix, iy, iw, ih = inner(bx, by)
    for y in range(iy, iy + ih):
        for x in range(ix, ix + iw):
            put('Chao', x, y, r.choice(GRASS))
            if r.random() < 0.05:
                put('Chao', x, y, r.choice(FLOWERS))
    cx, cy = ix + iw // 2, iy + ih // 2
    for x in range(ix, ix + iw):                                # caminhos em cruz
        put('Chao', x, cy, DIRT); put('Chao', x, cy + 1, DIRT)
    for y in range(iy, iy + ih):
        put('Chao', cx, y, DIRT); put('Chao', cx + 1, y, DIRT)
    for x in range(ix, ix + iw):                                # cerca viva com entradas nos caminhos
        for y in (iy, iy + ih - 1):
            if abs(x - cx) > 1:
                put('Detalhes', x, y, r.choice(BUSH))
    for y in range(iy, iy + ih):
        for x in (ix, ix + iw - 1):
            if abs(y - cy) > 1 and (y not in (iy, iy + ih - 1)):
                put('Detalhes', x, y, r.choice(BUSH))
    spots = [(x, y) for x in range(ix + 2, ix + iw - 3, 4) for y in range(iy + 2, iy + ih - 3, 4)]
    r.shuffle(spots)
    for (x, y) in spots[:10]:
        if free('Detalhes', x, y, 2, 3) and all(get('Chao', x + dx, y + dy) != DIRT for dx in range(2) for dy in range(3)):
            block('Detalhes', x, y, 'arvore', 2, 3)
    for (x, y) in ((cx - 4, cy - 1), (cx + 3, cy - 1), (cx - 4, cy + 2), (cx + 3, cy + 2)):
        if free('Detalhes', x, y, 2, 1):
            put('Detalhes', x, y, BENCH[0]); put('Detalhes', x + 1, y, BENCH[1])
    for (x, y) in ((cx - 1, cy - 2), (cx + 2, cy + 3)):
        if free('Topo', x, y - 2, 1, 3):
            block('Topo', x, y - 2, 'poste', 1, 2); put('Detalhes', x, y, g('poste_0_2'))
    put('Detalhes', cx + 2, cy - 2, g('lata_lixo'))
    obj('Parque', 'Area', ix, iy, iw, ih, tipo='parque')

def vacant_lot(bx, by):
    ix, iy, iw, ih = inner(bx, by)
    for y in range(iy, iy + ih):
        for x in range(ix, ix + iw):
            put('Chao', x, y, r.choice([g('beco')] * 14 + [g('beco_poca'), g('lixo_chao') if False else g('beco')]))
    for _ in range(4):                                          # tufos de mato em grupos
        cx, cy = ix + r.randint(1, iw - 4), iy + 3 + r.randint(0, ih - 7)
        for dy in range(r.randint(1, 3)):
            for dx in range(r.randint(2, 4)):
                put('Chao', cx + dx, cy + dy, r.choice(GRASS))
    for x in range(ix, ix + iw - 1, 2):                         # muro grafitado nos fundos
        put('Predios', x, iy, g('tijolo_cornija_meio')); put('Predios', x + 1, iy, g('tijolo_cornija_meio'))
        if r.random() < 0.6:
            put('Predios', x, iy + 1, g('tijolo_grafite_grande_0_0')); put('Predios', x + 1, iy + 1, g('tijolo_grafite_grande_1_0'))
        else:
            put('Predios', x, iy + 1, g('tijolo_parede_grafite')); put('Predios', x + 1, iy + 1, g('tijolo_parede_meio'))
    gate = ix + r.randint(3, iw - 7)
    x = ix
    while x + 3 <= ix + iw:                                     # alambrado na frente, com um portao aberto
        if not (gate <= x < gate + 3):
            block('Detalhes', x, iy + ih - 2, 'alambrado', 3, 2)
        x += 3
    for _ in range(iw // 2):
        x, y = ix + r.randint(0, iw - 1), iy + 3 + r.randint(0, ih - 7)
        if free('Detalhes', x, y, 1, 1):
            put('Detalhes', x, y, g(r.choice(['lixo_chao', 'pallet', 'caixas_papelao', 'sacos_lixo', 'lata_lixo_caida',
                                               'cone', 'barreira', 'engradados', 'boombox', 'carrinho', 'gato'])))
    for _ in range(2):
        x, y = ix + r.randint(1, iw - 4), iy + 3 + r.randint(0, ih - 8)
        if free('Detalhes', x, y, 3, 2):
            block('Detalhes', x, y, r.choice(['carro_sedan', 'carro_azul']), 3, 2, flip=r.random() < 0.5)
    obj('TerrenoBaldio', 'Area', ix, iy, iw, ih, tipo='terreno')

def plaza(bx, by):
    ix, iy, iw, ih = inner(bx, by)
    for y in range(iy, iy + ih):
        for x in range(ix, ix + iw):
            put('Chao', x, y, sidewalk_tile())
    cx = ix + iw // 2 - 1
    block('Detalhes', cx, iy + ih // 2 - 1, 'entrada_metro', 3, 2)
    obj('Metro', 'Transicao', cx + 1, iy + ih // 2, tipo='metro', destino='')
    block('Detalhes', ix + 2, iy + 2, 'banca_jornal', 3, 2)
    obj('BancaJornal', 'Interacao', ix + 3, iy + 3, tipo='banca')
    for (x, y) in ((ix + 1, iy + ih - 4), (ix + iw - 3, iy + 1), (ix + iw - 3, iy + ih - 4), (cx - 5, iy + 1)):
        if free('Detalhes', x, y, 2, 3):
            put('Chao', x, y + 2, g('canteiro_arvore')); put('Chao', x + 1, y + 2, g('canteiro_arvore'))
            block('Detalhes', x, y, 'arvore', 2, 3)
    for (x, y) in ((cx - 3, iy + ih - 3), (cx + 4, iy + ih - 3), (cx + 4, iy + 2)):
        if free('Detalhes', x, y, 2, 1):
            put('Detalhes', x, y, BENCH[0]); put('Detalhes', x + 1, y, BENCH[1])
    for (x, n) in ((ix + 7, 'lata_lixo'), (ix + iw - 6, 'caixa_jornal_amarela'), (ix + iw - 5, 'caixa_jornal_vermelha')):
        put('Detalhes', x, iy + 3, g(n))
    for _ in range(8):
        x, y = ix + r.randint(1, iw - 3), iy + r.randint(0, ih - 3)
        if free('Detalhes', x, y, 2, 3) and free('Topo', x, y, 2, 3):
            if r.random() < 0.6:
                put('Chao', x, y + 2, g('canteiro_arvore')); put('Chao', x + 1, y + 2, g('canteiro_arvore'))
                block('Detalhes', x, y, 'arvore', 2, 3)
            else:
                put('Detalhes', x, y + 2, BENCH[0]); put('Detalhes', x + 1, y + 2, BENCH[1])
    put('Chao', ix + iw - 7, iy + ih - 2, g('grade_metro')); put('Chao', ix + iw - 8, iy + ih - 2, g('grade_metro'))
    for x in (ix + 5, ix + iw - 9):
        put('Topo', x, iy + ih - 3, g('orelhao_0_0')); put('Detalhes', x, iy + ih - 2, g('orelhao_0_1'))
        obj('Orelhao', 'Interacao', x, iy + ih - 2, tipo='orelhao')
    obj('Praca', 'Area', ix, iy, iw, ih, tipo='praca')

# ---------------------------------------------------------------- distribui os tipos
types = ['comercial', 'comercial', 'comercial', 'residencial', 'residencial', 'residencial', 'residencial',
         'parque', 'terreno', 'praca']
cells = [(i, j) for j in range(NY) for i in range(NX)]
kinds = (types * ((len(cells) // len(types)) + 1))[:len(cells)]
r.shuffle(kinds)
for (i, j), kind in zip(cells, kinds):
    bx, by = block_origin(i, j)
    sidewalk_ring(bx, by)
    if kind in ('comercial', 'residencial'):
        reserved = row_of_buildings(bx, by, kind == 'comercial')
        sidewalk_props(bx, by, reserved, kind == 'comercial')
    elif kind == 'parque':
        park(bx, by); sidewalk_props(bx, by, set(), False)
    elif kind == 'terreno':
        vacant_lot(bx, by); sidewalk_props(bx, by, set(), False)
    else:
        plaza(bx, by); sidewalk_props(bx, by, set(), True)

# ---------------------------------------------------------------- transito
for j in range(NY + 1):
    y0 = j * (BH + RH)
    for lane, flip in ((y0, False), (y0 + 3, True)):
        x = r.randint(0, 10)
        while x < W - 3:
            ok = all(get('Chao', x + dx, lane) == ROAD for dx in range(3))
            if ok and r.random() < 0.35 and free('Detalhes', x, lane, 3, 2):
                block('Detalhes', x, lane, r.choice(['taxi', 'taxi', 'carro_sedan', 'carro_azul']), 3, 2, flip=flip)
                x += r.randint(6, 14)
            else:
                x += 1
    for _ in range(NX):
        x = r.randint(0, W - 1)
        if get('Chao', x, y0 + 1) == ROAD:
            put('Topo', x, y0 + 1, g('vapor')) if r.random() < 0.5 else put('Chao', x, y0 + 4, g('asfalto_buraco'))

# ponto de inicio do jogador: calcada do primeiro quarteirao
bx, by = block_origin(0, 0)
obj('SpawnPlayer', 'Spawn', bx + 4, by + BH - 3, descricao='Inicio na calcada')

# ---------------------------------------------------------------- salvar
layers = []
for i, name in enumerate(LAYERS):
    layers.append({"data": L[name], "height": H, "id": i + 1, "name": name, "opacity": 1, "type": "tilelayer",
                   "visible": True, "width": W, "x": 0, "y": 0})
def tiled_prop(k, v):
    t = 'bool' if isinstance(v, bool) else 'int' if isinstance(v, int) else 'string'
    return {"name": k, "type": t, "value": v}
objects = [{"height": o['height'], "id": n + 1, "name": o['name'], "rotation": 0, "type": o['type'], "visible": True,
            "width": o['width'], "x": o['x'], "y": o['y'],
            **({"properties": [tiled_prop(k, v) for k, v in o['props'].items()]} if o['props'] else {})}
           for n, o in enumerate(OBJS)]
layers.append({"draworder": "topdown", "id": len(LAYERS) + 1, "name": "Interacoes", "objects": objects, "opacity": 1,
               "type": "objectgroup", "visible": True, "x": 0, "y": 0})
j = {"compressionlevel": -1, "height": H, "infinite": False, "layers": layers, "nextlayerid": len(LAYERS) + 2,
     "nextobjectid": len(objects) + 1, "orientation": "orthogonal", "renderorder": "right-down",
     "tiledversion": "1.12.2", "tileheight": 16, "tilesets": [{"firstgid": 1, "name": "Tileset16"}], "tilewidth": 16,
     "type": "map", "version": "1.10", "width": W}
for path in (os.path.join(ROOT, 'Mapas', 'mapa_cidade.tmj'), os.path.join(ROOT, 'Mapas', 'mapas_exportados', 'mapa_cidade.json')):
    with open(path, 'w', encoding='utf-8', newline='\r\n') as f:
        json.dump(j, f, ensure_ascii=False, indent=1)
print(f'mapa_cidade {W}x{H} tiles ({W * 16}x{H * 16} px), {len(objects)} objetos, tipos: {kinds}')
