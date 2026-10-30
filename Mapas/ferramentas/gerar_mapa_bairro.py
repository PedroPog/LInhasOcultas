"""Monta o mapa de exemplo Mapas/mapa_bairro.tmj com as pecas do tileset do bairro.

Rodar depois de gerar_tileset_bairro.py e antes de montar_atlas.py (que embute o tileset):
    python Mapas/ferramentas/gerar_mapa_bairro.py
    python Mapas/ferramentas/montar_atlas.py
"""
import json, os, random, sys
ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
meta = json.load(open(f'{ROOT}/Mapas/ferramentas/bairro_tiles.json', encoding='utf-8'))
FIRST = 241
G = {}
for t in meta['tiles']:
    G.setdefault(t['nome'], FIRST + t['id'])
def g(n): return G[n]
ROAD, LINE, CROSS = 121, 131, 122
W, H = 40, 24
L = {k: [0] * (W * H) for k in ('Chao', 'Predios', 'Detalhes')}
def put(layer, x, y, gid):
    if 0 <= x < W and 0 <= y < H: L[layer][y * W + x] = gid
def block(layer, x, y, nome, w, h):
    for dy in range(h):
        for dx in range(w):
            put(layer, x + dx, y + dy, g(f'{nome}_{dx}_{dy}'))
r = random.Random(7)

# chao
for y in range(H):
    for x in range(W):
        put('Chao', x, y, g('beco'))
for y in (10, 11):
    for x in range(W):
        put('Chao', x, y, r.choice([g('calcada')] * 6 + [g('calcada_rachada'), g('calcada_manchada')]))
for x in range(W):
    put('Chao', x, 12, g('calcada_inf_meio'))
    for y in (13, 14, 16, 17): put('Chao', x, y, ROAD)
    put('Chao', x, 15, LINE)
    put('Chao', x, 18, g('calcada_sup_meio'))
    for y in range(19, H): put('Chao', x, y, r.choice([g('calcada')] * 6 + [g('calcada_rachada'), g('calcada_manchada')]))
for y in range(13, 18):
    for x in (13, 14, 15):
        put('Chao', x, y, CROSS if y != 15 else CROSS)
for x in (13, 14, 15):                                          # beco entre predios: sem meio-fio
    for y in range(0, 12): put('Chao', x, y, g('beco') if (x + y) % 5 else g('beco_poca'))

WINS = ['janela', 'janela', 'janela_acesa', 'janela_arcondicionado', 'janela_floreira', 'janela_tabuas']
def building(x0, w, top, mat, loja=None, porta=None, fire=False):
    # telhado 3 linhas
    for dy, part in enumerate(('sup', 'meio', 'inf')):
        for dx in range(w):
            col = 'esq' if dx == 0 else 'dir' if dx == w - 1 else 'meio'
            put('Predios', x0 + dx, top + dy, g(f'telhado_{part}_{col}'))
    cy = top + 3
    for dx in range(w):
        put('Predios', x0 + dx, cy, g(f'{mat}_cornija_{"esq" if dx == 0 else "dir" if dx == w - 1 else "meio"}'))
    for y in range(cy + 1, 10):
        for dx in range(w):
            if dx == 0: n = f'{mat}_parede_esq'
            elif dx == w - 1: n = f'{mat}_parede_dir'
            elif dx % 2 == 1: n = f'{mat}_' + r.choice(WINS)
            else: n = f'{mat}_parede_meio'
            put('Predios', x0 + dx, y, g(n))
    for dx in range(w):
        n = f'{mat}_base_esq' if dx == 0 else f'{mat}_base_dir' if dx == w - 1 else (f'{mat}_base_porao' if dx % 3 == 1 else f'{mat}_base_meio')
        put('Predios', x0 + dx, 9, g(n))
    if porta is not None:
        put('Predios', x0 + porta, 8, g(f'{mat}_porta_topo')); put('Predios', x0 + porta, 9, g(f'{mat}_porta_base'))
    if loja:
        cor, placa, px = loja
        for dx, n in enumerate(['vitrine_0_0', 'vitrine_1_0', 'vitrine_2_0']):
            put('Predios', x0 + px + dx, 9, g(n))
        put('Predios', x0 + px + 3, 9, g('loja_porta'))
        for dx in range(3): put('Detalhes', x0 + px + dx, 8, g(f'toldo_{cor}_{dx}_0'))
        put('Detalhes', x0 + px + 3, 8, g('neon_open'))
        if placa:
            for dx in range(2): put('Detalhes', x0 + px + dx, 7, g(f'placa_{placa}_{dx}_0'))
    if fire:
        fx = x0 + w - 4
        for y in range(cy + 1, 8, 2):
            for dx, part in enumerate(('esq', 'meio', 'dir')):
                put('Detalhes', fx + dx, y, g(f'escada_incendio_plataforma_{part}'))
            put('Detalhes', fx + 2, y + 1, g('escada_incendio_escada'))
    return top

building(0, 6, 0, 'brownstone', porta=3)
put('Detalhes', 3, 10, g('stoop_topo')); put('Detalhes', 3, 11, g('stoop_degraus'))
building(6, 7, 1, 'tijolo', loja=('vermelho', 'pizza', 1), fire=True)
for x in range(13, 16):
    for y in range(0, 10): pass
for dx in range(3): put('Detalhes', 13 + dx, 4, g(f'varal_{dx}_0'))
block('Detalhes', 13, 7, 'cacamba', 2, 2); put('Detalhes', 15, 8, g('sacos_lixo')); put('Detalhes', 15, 6, g('gato'))
building(16, 6, 0, 'cinza', loja=('verde', 'bodega', 1))
building(22, 5, 2, 'amarelo', porta=2, fire=True)
put('Detalhes', 24, 10, g('stoop_topo')); put('Detalhes', 24, 11, g('stoop_degraus'))
building(27, 6, 1, 'tijolo', loja=('azul', 'deli', 2))
put('Predios', 27, 7, g('tijolo_janela_pessoa'))
building(33, 7, 0, 'brownstone', porta=5)
block('Detalhes', 34, 0, 'caixa_dagua', 2, 3)
put('Detalhes', 22, 2, g('chamine')); put('Detalhes', 9, 2, g('telhado_arcondicionado')); put('Detalhes', 18, 1, g('antena_tv'))
block('Detalhes', 29, 1, 'acesso_telhado', 2, 2); put('Detalhes', 3, 1, g('claraboia')); put('Detalhes', 38, 1, g('respiro'))
put('Detalhes', 2, 1, g('pombos'))

# calcada de cima: objetos
for (x, n) in [(1, 'hidrante'), (5, 'lata_lixo'), (11, 'caixa_correio'), (12, 'caixa_jornal_vermelha'),
               (17, 'caixas_papelao'), (21, 'engradados'), (26, 'lata_lixo_caida'), (32, 'caixa_jornal_azul'),
               (36, 'sacos_lixo'), (38, 'hidrante_vermelho')]:
    put('Detalhes', x, 11, g(n))
put('Detalhes', 9, 11, g('lixo_chao')); put('Detalhes', 39, 11, g('jato_agua'))
block('Detalhes', 7, 9, 'poste', 1, 3); block('Detalhes', 30, 9, 'poste', 1, 3)
for tx in (19, 34):
    put('Chao', tx, 11, g('canteiro_arvore')); put('Chao', tx + 1, 11, g('canteiro_arvore'))
    block('Detalhes', tx, 9, 'arvore', 2, 3)
# rua
block('Detalhes', 2, 13, 'taxi', 3, 2); block('Detalhes', 24, 16, 'carro_sedan', 3, 2)
block('Detalhes', 33, 13, 'carro_azul', 3, 2); put('Chao', 20, 16, g('asfalto_buraco'))
put('Detalhes', 9, 13, g('vapor'))
# calcada de baixo
block('Detalhes', 1, 19, 'entrada_metro', 3, 2)
block('Detalhes', 6, 19, 'banca_jornal', 3, 2)
block('Detalhes', 10, 19, 'orelhao', 1, 2); block('Detalhes', 11, 19, 'orelhao', 1, 2)
block('Detalhes', 13, 18, 'parquimetro', 1, 2); block('Detalhes', 17, 18, 'parquimetro', 1, 2)
block('Detalhes', 19, 18, 'arvore', 2, 3); put('Chao', 19, 20, g('canteiro_arvore')); put('Chao', 20, 20, g('canteiro_arvore'))
for i in range(4): block('Detalhes', 22 + i * 3, 21, 'alambrado', 3, 2)
for x in range(22, 34):
    put('Chao', x, 23, g('beco'))
block('Chao', 15, 21, 'porta_porao_aberta', 2, 1); block('Chao', 15, 23, 'porta_porao_fechada', 2, 1)
put('Detalhes', 34, 20, g('boombox')); block('Detalhes', 35, 20, 'bicicleta', 2, 1); put('Detalhes', 38, 20, g('carrinho'))
put('Detalhes', 36, 22, g('cone')); put('Detalhes', 37, 22, g('cone')); put('Detalhes', 38, 22, g('barreira'))
put('Chao', 12, 22, g('grade_metro')); put('Detalhes', 30, 19, g('semaforo_pedestre'))
put('Detalhes', 26, 19, 128 - 0); put('Detalhes', 27, 19, 129)       # banco do tileset de rua

layers = []
for i, (name, data) in enumerate(L.items()):
    layers.append({"data": data, "height": H, "id": i + 1, "name": name, "opacity": 1, "type": "tilelayer",
                   "visible": True, "width": W, "x": 0, "y": 0})
j = {"compressionlevel": -1, "height": H, "infinite": False, "layers": layers, "nextlayerid": 4, "nextobjectid": 1,
     "orientation": "orthogonal", "renderorder": "right-down", "tiledversion": "1.12.2", "tileheight": 16,
     "tilesets": [{"firstgid": 1, "name": "Tileset16"}], "tilewidth": 16, "type": "map", "version": "1.10", "width": W}
for path in (f'{ROOT}/Mapas/mapa_bairro.tmj', f'{ROOT}/Mapas/mapas_exportados/mapa_bairro.json'):
    json.dump(j, open(path, 'w', encoding='utf-8', newline='\r\n'), indent=1)
print('ok')
