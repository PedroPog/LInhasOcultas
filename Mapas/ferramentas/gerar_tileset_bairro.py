"""Gera o tileset "Bairro NY anos 80" em 16x16 (assets/tileset_bairro_16.png).

Estilo igual ao TimeMap Street: contorno preto de 1px, cor base + sombra + brilho, vista 3/4.
Tudo e desenhado por codigo, entao da para mudar cores/variacoes e rodar de novo:

    python Mapas/ferramentas/gerar_tileset_bairro.py

Saidas:
    assets/tileset_bairro_16.png        tileset sozinho (10 colunas)
    Mapas/ferramentas/bairro_tiles.json lista de tiles: nome e se tem colisao
"""
import json, os, random
from PIL import Image

T = 16
COLS = 10
ROWS = 28
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))

img = Image.new('RGBA', (COLS * T, ROWS * T), (0, 0, 0, 0))
PX = img.load()
TILES = {}   # (col, row) -> {"nome":..., "solido": bool}

def rgb(h, a=255):
    return (int(h[1:3], 16), int(h[3:5], 16), int(h[5:7], 16), a)

K = rgb('#000000')
CLR = (0, 0, 0, 0)

# ---------------------------------------------------------------- primitivas
def p(x, y, c):
    if 0 <= x < img.width and 0 <= y < img.height and c is not None:
        PX[x, y] = c

def rect(x, y, w, h, c):
    for yy in range(y, y + h):
        for xx in range(x, x + w):
            p(xx, yy, c)

def hline(x, y, w, c): rect(x, y, w, 1, c)
def vline(x, y, h, c): rect(x, y, 1, h, c)

def box(x, y, w, h, fill, line=K):
    rect(x, y, w, h, line)
    rect(x + 1, y + 1, w - 2, h - 2, fill)

def bevel(x, y, w, h, base, light, dark, line=K):
    """Caixa com contorno, brilho em cima/esquerda e sombra embaixo/direita."""
    box(x, y, w, h, base, line)
    hline(x + 1, y + 1, w - 2, light)
    vline(x + 1, y + 1, h - 2, light)
    hline(x + 1, y + h - 2, w - 2, dark)
    vline(x + w - 2, y + 1, h - 2, dark)

def noise(x, y, w, h, colors, density, seed):
    r = random.Random(seed)
    for yy in range(y, y + h):
        for xx in range(x, x + w):
            if r.random() < density:
                p(xx, yy, r.choice(colors))

def bricks(x, y, w, h, m, seed=0):
    """Tijolos 7x3 com argamassa escura, deslocados a cada fileira (m = dicionario de cores do material)."""
    r = random.Random(seed)
    rect(x, y, w, h, m['mortar'])
    for row in range((h + 3) // 4):
        off = 0 if (row + (y // 4)) % 2 == 0 else 4
        by = y + row * 4
        bx = x - 8 + off
        while bx < x + w:
            c = m['base'] if r.random() > 0.18 else (m['light'] if r.random() > 0.5 else m['dark'])
            for yy in range(by, min(by + 3, y + h)):
                for xx in range(max(bx, x), min(bx + 7, x + w)):
                    p(xx, yy, c)
            if by < y + h and bx >= x:
                p(bx, by, m['light'])
            bx += 8

def stone(x, y, w, h, m, seed=0):
    """Blocos de pedra (brownstone/granito): fileiras de 5px."""
    r = random.Random(seed)
    rect(x, y, w, h, m['base'])
    for row in range((h + 4) // 5):
        by = y + row * 5
        hline(x, by + 4, w, m['mortar']) if by + 4 < y + h else None
        off = 0 if row % 2 == 0 else 6
        for bx in range(x - 12 + off, x + w, 12):
            if x <= bx < x + w:
                vline(bx, by, min(4, y + h - by), m['mortar'])
        noise(x, by, w, min(4, y + h - by), [m['light'], m['dark']], 0.06, seed + row)

def text3x5(x, y, s, c):
    for ch in s:
        rows = FONT.get(ch, FONT[' '])
        for yy, line in enumerate(rows):
            for xx, v in enumerate(line):
                if v == '#':
                    p(x + xx, y + yy, c)
        x += 4

FONT = {
    'A': ['.#.', '#.#', '###', '#.#', '#.#'], 'B': ['##.', '#.#', '##.', '#.#', '##.'],
    'C': ['.##', '#..', '#..', '#..', '.##'], 'D': ['##.', '#.#', '#.#', '#.#', '##.'],
    'E': ['###', '#..', '##.', '#..', '###'], 'G': ['.##', '#..', '#.#', '#.#', '.##'],
    'I': ['###', '.#.', '.#.', '.#.', '###'], 'L': ['#..', '#..', '#..', '#..', '###'],
    'N': ['##.', '#.#', '#.#', '#.#', '#.#'], 'O': ['.#.', '#.#', '#.#', '#.#', '.#.'],
    'P': ['##.', '#.#', '##.', '#..', '#..'], 'R': ['##.', '#.#', '##.', '#.#', '#.#'],
    'S': ['.##', '#..', '.#.', '..#', '##.'], 'T': ['###', '.#.', '.#.', '.#.', '.#.'],
    'U': ['#.#', '#.#', '#.#', '#.#', '###'], 'V': ['#.#', '#.#', '#.#', '#.#', '.#.'],
    'W': ['#.#', '#.#', '###', '###', '#.#'], 'X': ['#.#', '#.#', '.#.', '#.#', '#.#'],
    'Y': ['#.#', '#.#', '.#.', '.#.', '.#.'], 'Z': ['###', '..#', '.#.', '#..', '###'],
    'M': ['#.#', '###', '#.#', '#.#', '#.#'], ' ': ['...'] * 5,
}

def reg(col, row, nome, solido, w=1, h=1, solidos=None):
    """Registra um bloco de w x h tiles. `solidos` = lista de (dx, dy) com colisao (padrao: todos ou nenhum)."""
    for dy in range(h):
        for dx in range(w):
            s = solido if solidos is None else (dx, dy) in solidos
            suf = '' if w == h == 1 else f'_{dx}_{dy}'
            assert (col + dx, row + dy) not in TILES, f'tile ({col + dx},{row + dy}) ja usado por {TILES[(col + dx, row + dy)]["nome"]}'
            TILES[(col + dx, row + dy)] = {"nome": nome + suf, "solido": s}

def O(col, row):
    return col * T, row * T

# ---------------------------------------------------------------- paleta
MAT = {
    'brownstone': dict(base=rgb('#7a4a35'), light=rgb('#9a634a'), dark=rgb('#5a3424'), mortar=rgb('#4a2a1c'),
                       trim=rgb('#b58a6a'), trim_d=rgb('#8a6248'), door=rgb('#4a2a1a'), door_l=rgb('#6a3e26'), kind='stone'),
    'tijolo': dict(base=rgb('#9e3b2a'), light=rgb('#bd5a3f'), dark=rgb('#762a1e'), mortar=rgb('#5a2a22'),
                   trim=rgb('#c9c0ae'), trim_d=rgb('#968d7c'), door=rgb('#2f5e44'), door_l=rgb('#447a5c'), kind='brick'),
    'amarelo': dict(base=rgb('#c49a5e'), light=rgb('#dcb878'), dark=rgb('#9a7442'), mortar=rgb('#7a5a34'),
                    trim=rgb('#e6dcc4'), trim_d=rgb('#b0a68e'), door=rgb('#8a2a2a'), door_l=rgb('#aa4040'), kind='brick'),
    'cinza': dict(base=rgb('#7f899e'), light=rgb('#a0abc1'), dark=rgb('#5f6d88'), mortar=rgb('#4a5368'),
                  trim=rgb('#c6c6c6'), trim_d=rgb('#919bb0'), door=rgb('#2a3a6a'), door_l=rgb('#3e5290'), kind='stone'),
}
GLASS, GLASS_L, GLASS_D = rgb('#2a3a52'), rgb('#5a7290'), rgb('#1a2232')
LIT, LIT_D = rgb('#fbe27a'), rgb('#d9a446')
CURT = rgb('#ac3232')
WOOD, WOOD_L, WOOD_D = rgb('#b08a52'), rgb('#cfa86a'), rgb('#7a5a30')
METAL, METAL_L, METAL_D = rgb('#8c939c'), rgb('#c1c6cc'), rgb('#5c626a')
IRON, IRON_L = rgb('#2c2c30'), rgb('#5c5c66')
TAR, TAR_L, TAR_D = rgb('#4b4b50'), rgb('#626268'), rgb('#3a3a3e')
PARA, PARA_L, PARA_D = rgb('#a89a84'), rgb('#c8bca4'), rgb('#7a6e5c')
CONC, CONC_L, CONC_D = rgb('#a9a9a4'), rgb('#c4c4bf'), rgb('#8a8a86')
CURB, CURB_D = rgb('#7e7e7a'), rgb('#5e5e5a')
ROAD = rgb('#545454')
GREEN, GREEN_L, GREEN_D = rgb('#2e7a4e'), rgb('#4e9e6a'), rgb('#1b5a36')
LEAF, LEAF_L, LEAF_D = rgb('#28845e'), rgb('#58b97c'), rgb('#1b6547')
RED, RED_L, RED_D = rgb('#9e0b0b'), rgb('#cf3a2a'), rgb('#5c0808')
BLUE, BLUE_L, BLUE_D = rgb('#2a4aa0'), rgb('#4a6ec8'), rgb('#1a2e6a')
YEL, YEL_L, YEL_D = rgb('#f0c428'), rgb('#fbe27a'), rgb('#b88e14')
WHITE = rgb('#f2efe6')
SKIN = rgb('#2a1a14')
PINK, CYAN = rgb('#e8559a'), rgb('#3ac8d8')

# ---------------------------------------------------------------- fachadas (bloco 5x4 por material)
def wall_fill(x, y, w, h, m, seed):
    (bricks if m['kind'] == 'brick' else stone)(x, y, w, h, m, seed)

def edge(x, y, m, side):
    if side == 'L':
        vline(x, y, T, K); vline(x + 1, y, T, m['light'])
    else:
        vline(x + 15, y, T, K); vline(x + 14, y, T, m['dark'])

def window(x, y, m, kind='dark'):
    """Janela 10x12 com verga de pedra em cima e peitoril embaixo."""
    rect(x + 2, y + 1, 12, 2, m['trim']); hline(x + 2, y + 1, 12, K); p(x + 2, y + 2, K); p(x + 13, y + 2, K)
    hline(x + 3, y + 3, 10, m['trim_d'])
    box(x + 3, y + 3, 10, 10, GLASS)
    if kind == 'lit':
        rect(x + 4, y + 4, 8, 8, LIT); rect(x + 4, y + 9, 8, 3, LIT_D)
        rect(x + 4, y + 4, 2, 8, CURT); rect(x + 10, y + 4, 2, 8, CURT)
    elif kind == 'boarded':
        rect(x + 4, y + 4, 8, 8, WOOD)
        for yy in (5, 8, 11):
            hline(x + 4, y + yy, 8, WOOD_D)
        p(x + 5, y + 6, K); p(x + 10, y + 6, K); p(x + 5, y + 9, K); p(x + 10, y + 9, K)
    else:
        p(x + 5, y + 5, GLASS_L); p(x + 6, y + 5, GLASS_L); p(x + 5, y + 6, GLASS_L)
        rect(x + 4, y + 9, 8, 3, GLASS_D)
    if kind != 'boarded':
        vline(x + 8, y + 4, 8, K if kind != 'lit' else LIT_D)
        hline(x + 4, y + 8, 8, K if kind != 'lit' else LIT_D)
    if kind == 'ac':
        bevel(x + 4, y + 8, 8, 6, METAL, METAL_L, METAL_D)
        for xx in range(6, 11, 2):
            vline(x + xx, y + 10, 2, METAL_D)
    rect(x + 2, y + 13, 12, 2, m['trim']); hline(x + 2, y + 15, 12, K); p(x + 2, y + 13, K); p(x + 13, y + 13, K)
    hline(x + 3, y + 14, 10, m['trim_d'])

def facade_block(col, row, name, m, seed):
    # (0..2, 0): cornija
    for dx in range(3):
        x, y = O(col + dx, row)
        wall_fill(x, y, T, T, m, seed + dx)
        hline(x, y, T, K)
        rect(x, y + 1, T, 3, m['trim']); hline(x, y + 1, T, m['light'] if False else PARA_L)
        hline(x, y + 4, T, m['trim_d'])
        for xx in range(0, T, 3):                       # denticulos
            rect(x + xx, y + 5, 2, 2, m['trim'])
            p(x + xx, y + 7, K)
        hline(x, y + 7, T, m['dark'])
        if dx == 0: edge(x, y, m, 'L')
        if dx == 2: edge(x, y, m, 'R')
        if dx in (0, 2):                                # consolos
            bx = x + (2 if dx == 0 else 11)
            box(bx, y + 4, 3, 6, m['trim'])
    reg(col, row, f'{name}_cornija_esq', True); reg(col + 1, row, f'{name}_cornija_meio', True)
    reg(col + 2, row, f'{name}_cornija_dir', True)

    # coluna 0 e 2 das linhas 1-2: parede borda; (1,1) janela; (1,2) porta topo
    for dy in (1, 2):
        for dx, side in ((0, 'L'), (2, 'R')):
            x, y = O(col + dx, row + dy)
            wall_fill(x, y, T, T, m, seed + 10 * dy + dx)
            edge(x, y, m, side)
            reg(col + dx, row + dy, f'{name}_parede_{"esq" if side == "L" else "dir"}', True)
    x, y = O(col + 1, row + 1); wall_fill(x, y, T, T, m, seed + 11); window(x, y, m)
    reg(col + 1, row + 1, f'{name}_janela', True)

    # porta (2 tiles de altura) com bandeira de vidro em arco
    x, y = O(col + 1, row + 2); wall_fill(x, y, T, T, m, seed + 21)
    rect(x + 2, y + 2, 12, 14, m['trim']); hline(x + 4, y + 1, 8, m['trim']); hline(x + 4, y, 8, K)
    p(x + 3, y + 1, K); p(x + 12, y + 1, K); vline(x + 2, y + 2, 14, K); vline(x + 13, y + 2, 14, K)
    rect(x + 4, y + 3, 8, 3, GLASS); p(x + 5, y + 3, GLASS_L); hline(x + 4, y + 6, 8, K)
    rect(x + 4, y + 7, 8, 9, m['door']); vline(x + 4, y + 7, 9, m['door_l'])
    box(x + 5, y + 9, 3, 5, m['door']); box(x + 8, y + 9, 3, 5, m['door'])
    reg(col + 1, row + 2, f'{name}_porta_topo', True)
    x, y = O(col + 1, row + 3); wall_fill(x, y, T, T, m, seed + 31)
    rect(x + 2, y, 12, 13, m['trim']); vline(x + 2, y, 13, K); vline(x + 13, y, 13, K)
    rect(x + 4, y, 8, 12, m['door']); vline(x + 4, y, 12, m['door_l'])
    box(x + 5, y, 3, 5, m['door']); box(x + 8, y, 3, 5, m['door'])
    p(x + 10, y + 7, YEL); p(x + 10, y + 8, YEL_D)
    rect(x + 1, y + 12, 14, 4, PARA); hline(x + 1, y + 12, 14, PARA_L); hline(x + 1, y + 15, 14, K)
    vline(x + 1, y + 12, 4, K); vline(x + 14, y + 12, 4, K)
    reg(col + 1, row + 3, f'{name}_porta_base', True)

    # base (alicerce de granito)
    for dx, side in ((0, 'L'), (2, 'R'), (3, None)):
        x, y = O(col + dx, row + 3)
        wall_fill(x, y, T, 9, m, seed + 40 + dx)
        rect(x, y + 9, T, 7, PARA_D); hline(x, y + 9, T, K); hline(x, y + 10, T, PARA)
        noise(x, y + 11, T, 4, [PARA, rgb('#6a5e4c')], 0.15, seed + dx)
        hline(x, y + 15, T, K)
        if side: edge(x, y, m, side)
    reg(col, row + 3, f'{name}_base_esq', True); reg(col + 2, row + 3, f'{name}_base_dir', True)
    reg(col + 3, row + 3, f'{name}_base_meio', True)
    # janela de porao com grade
    x, y = O(col + 4, row + 3)
    wall_fill(x, y, T, 9, m, seed + 50)
    rect(x, y + 9, T, 7, PARA_D); hline(x, y + 9, T, K); hline(x, y + 10, T, PARA); hline(x, y + 15, T, K)
    box(x + 3, y + 7, 10, 7, GLASS_D)
    for xx in range(5, 12, 2):
        vline(x + xx, y + 8, 5, IRON_L)
    reg(col + 4, row + 3, f'{name}_base_porao', True)

    # extras: janela acesa, ar-condicionado, tabuas, floreira, parede lisa, grafite
    for (dx, dy, kind, nome) in ((3, 0, 'lit', 'janela_acesa'), (4, 0, 'ac', 'janela_arcondicionado'),
                                 (3, 1, 'boarded', 'janela_tabuas'), (3, 2, 'dark', 'janela_floreira')):
        x, y = O(col + dx, row + dy)
        wall_fill(x, y, T, T, m, seed + 60 + dx + dy)
        window(x, y, m, kind)
        if nome == 'janela_floreira':
            rect(x + 2, y + 12, 12, 4, WOOD_D); hline(x + 2, y + 12, 12, K); hline(x + 2, y + 15, 12, K)
            vline(x + 2, y + 12, 4, K); vline(x + 13, y + 12, 4, K)
            for xx, c in ((3, LEAF), (5, RED_L), (7, LEAF_L), (9, PINK), (11, LEAF)):
                p(x + xx, y + 11, c); p(x + xx + 1, y + 11, LEAF_D); p(x + xx, y + 10, c)
        reg(col + dx, row + dy, f'{name}_{nome}', True)
    x, y = O(col + 4, row + 1); wall_fill(x, y, T, T, m, seed + 71)
    reg(col + 4, row + 1, f'{name}_parede_meio', True)
    x, y = O(col + 4, row + 2); wall_fill(x, y, T, T, m, seed + 72)
    graffiti(x, y + 3)
    reg(col + 4, row + 2, f'{name}_parede_grafite', True)

def graffiti(x, y):
    # "tag" estilo metro anos 80: letras gordas rosa/ciano com contorno preto
    for (dx, dy) in [(1, 2), (2, 1), (3, 1), (4, 2), (4, 3), (3, 4), (2, 4), (5, 4), (6, 3), (7, 2), (8, 1), (8, 2),
                     (8, 3), (9, 4), (10, 3), (11, 2), (12, 2), (13, 3), (13, 4), (12, 5), (11, 5)]:
        rect(x + dx - 1, y + dy - 1, 3, 3, K)
    for (dx, dy) in [(1, 2), (2, 1), (3, 1), (4, 2), (4, 3), (3, 4), (2, 4), (5, 4), (6, 3), (7, 2), (8, 1), (8, 2),
                     (8, 3), (9, 4), (10, 3), (11, 2), (12, 2), (13, 3), (13, 4), (12, 5), (11, 5)]:
        p(x + dx, y + dy, PINK if dx < 8 else CYAN)
    p(x + 14, y + 0, YEL); p(x + 0, y + 7, YEL)

facade_block(0, 0, 'brownstone', MAT['brownstone'], 100)
facade_block(5, 0, 'tijolo', MAT['tijolo'], 200)
facade_block(0, 4, 'amarelo', MAT['amarelo'], 300)
facade_block(5, 4, 'cinza', MAT['cinza'], 400)

# ---------------------------------------------------------------- lojas (linhas 8-10)
def awning(col, row, main, dark, nome):
    for dx in range(3):
        x, y = O(col + dx, row)
        for xx in range(T):
            stripe = main if ((x + xx) // 3) % 2 == 0 else WHITE
            vline(x + xx, y + 2, 9, stripe)
            p(x + xx, y + 10, dark if stripe == main else rgb('#c8c4ba'))
        hline(x, y + 1, T, K); hline(x, y + 2, T, dark)
        for xx in range(0, T, 4):                        # borda recortada
            rect(x + xx, y + 11, 3, 2, main if ((x + xx) // 3) % 2 == 0 else WHITE)
            hline(x + xx, y + 13, 3, K); p(x + xx + 3, y + 11, K); p(x + xx + 3, y + 12, K)
        hline(x, y + 14, T, rgb('#000000', 90))
        if dx == 0:
            for yy in range(1, 14): p(x, y + yy, K)
        if dx == 2:
            for yy in range(1, 14): p(x + 15, y + yy, K)
    reg(col, row, f'toldo_{nome}', False, w=3)

awning(0, 8, RED, RED_D, 'vermelho')
awning(3, 8, GREEN, GREEN_D, 'verde')
awning(6, 8, BLUE, BLUE_D, 'azul')

def neon_open(col, row):
    x, y = O(col, row)
    rect(x, y + 4, T, 9, rgb('#1a1418')); hline(x, y + 3, T, K); hline(x, y + 13, T, K)
    vline(x + 3, y, 3, IRON); vline(x + 12, y, 3, IRON)
    for i, ch in enumerate('OPEN'):
        text3x5(x + i * 4, y + 6, ch, rgb('#ff5a6a') if i < 2 else rgb('#5ae0ff'))
    reg(col, row, 'neon_open', False)
neon_open(9, 8)

def shop_window(col, row):
    for dx in range(3):
        x, y = O(col + dx, row)
        rect(x, y, T, T, IRON); hline(x, y, T, K)
        rect(x, y + 1, T, 10, GLASS)
        hline(x, y + 4, T, IRON); hline(x, y + 8, T, IRON)      # prateleiras
        r = random.Random(col * 10 + dx)
        for sh in (1, 5):
            for xx in range(1, 15, 3):
                c = r.choice([RED_L, YEL, LEAF_L, BLUE_L, WHITE, rgb('#e07a2a')])
                rect(x + xx, y + sh + 1, 2, 2, c); p(x + xx, y + sh, K)
        p(x + 2, y + 2, GLASS_L)
        rect(x, y + 11, T, 5, METAL_D); hline(x, y + 11, T, K); hline(x, y + 12, T, METAL)
        hline(x, y + 15, T, K)
        if dx == 0: vline(x, y, T, K)
        if dx == 2: vline(x + 15, y, T, K)
    reg(col, row, 'vitrine', True, w=3)

shop_window(0, 9)

x, y = O(3, 9)                                                  # porta de vidro da loja
rect(x, y, T, T, IRON); hline(x, y, T, K)
box(x + 3, y + 1, 10, 15, GLASS); vline(x + 3, y + 1, 15, METAL_D); vline(x + 12, y + 1, 15, METAL_D)
p(x + 5, y + 3, GLASS_L); p(x + 5, y + 4, GLASS_L); hline(x + 4, y + 8, 3, METAL_L)
text3x5(x + 4, y + 10, '', WHITE); rect(x + 10, y + 8, 1, 2, METAL_L)
reg(3, 9, 'loja_porta', True)
x, y = O(4, 9)                                                  # porta da loja aberta
rect(x, y, T, T, IRON); hline(x, y, T, K)
box(x + 3, y + 1, 10, 15, rgb('#2a1e18')); rect(x + 4, y + 10, 8, 5, rgb('#4a3a2a'))
vline(x + 3, y + 1, 15, METAL_D)
reg(4, 9, 'loja_porta_aberta', True)

def gate(col, row):
    for dx in range(3):
        x, y = O(col + dx, row)
        rect(x, y, T, T, METAL)
        for yy in range(1, 15, 2):
            hline(x, y + yy, T, METAL_D)
        hline(x, y, T, K); rect(x, y + 13, T, 3, IRON); hline(x, y + 15, T, K)
        if dx == 0: vline(x, y, T, K)
        if dx == 2: vline(x + 15, y, T, K)
        if dx == 1:
            p(x + 7, y + 13, METAL_L); p(x + 8, y + 13, METAL_L)   # cadeado
            graffiti(x + 1, y + 4)
    reg(col, row, 'porta_enrolar_fechada', True, w=3)
gate(5, 9)

def sign(col, row, word, bg, fg):
    for dx in range(2):
        x, y = O(col + dx, row)
        rect(x, y + 3, T, 10, bg); hline(x, y + 2, T, K); hline(x, y + 13, T, K)
        hline(x, y + 3, T, rgb('#ffffff', 60))
        if dx == 0: vline(x, y + 2, 12, K)
        if dx == 1: vline(x + 15, y + 2, 12, K)
    x, y = O(col, row)
    width = len(word) * 4 - 1
    text3x5(x + (32 - width) // 2, y + 5, word, fg)
    reg(col, row, f'placa_{word.lower()}', False, w=2)

sign(8, 9, 'PIZZA', RED, YEL_L)
sign(0, 10, 'DELI', GREEN_D, WHITE)
sign(2, 10, 'BODEGA', YEL, RED_D)
sign(4, 10, 'BAR', IRON, rgb('#ff5a6a'))
sign(6, 10, 'LAUNDRY', BLUE, WHITE)

x, y = O(8, 10)                                                  # letreiro vertical "HOTEL"
box(x + 4, y, 8, 16, RED_D);
for i, ch in enumerate('HOT'):
    pass
for i, ch in enumerate('BAR'):
    text3x5(x + 6, y + 1 + i * 5, ch, LIT)
reg(8, 10, 'letreiro_vertical', False)
x, y = O(9, 10)                                                  # relogio de rua / placa de rua verde
vline(x + 7, y + 6, 10, IRON); vline(x + 8, y + 6, 10, IRON_L)
box(x + 1, y + 1, 14, 5, GREEN_D); text3x5(x + 2, y + 1, '', WHITE)
for xx in range(3, 13, 2): p(x + xx, y + 3, WHITE)
reg(9, 10, 'placa_nome_rua', False)

# ---------------------------------------------------------------- telhados (linhas 11-13)
def roof9(col, row):
    for dy in range(3):
        for dx in range(3):
            x, y = O(col + dx, row + dy)
            rect(x, y, T, T, TAR)
            noise(x, y, T, T, [TAR_L, TAR_D], 0.12, col * 100 + dx * 7 + dy)
            if dy == 0:
                rect(x, y, T, 3, PARA); hline(x, y, T, K); hline(x, y + 1, T, PARA_L); hline(x, y + 3, T, TAR_D)
            if dy == 2:
                rect(x, y + 12, T, 4, PARA); hline(x, y + 11, T, TAR_D); hline(x, y + 12, T, PARA_L)
                hline(x, y + 15, T, PARA_D)
            if dx == 0:
                rect(x, y, 3, T, PARA); vline(x, y, T, K); vline(x + 1, y, T, PARA_L); vline(x + 3, y, T, TAR_D)
            if dx == 2:
                rect(x + 13, y, 3, T, PARA); vline(x + 15, y, T, K); vline(x + 13, y, T, PARA_L)
                vline(x + 12, y, T, TAR_D)
            if dy == 0 and dx == 0: p(x + 1, y + 1, PARA_L)
            nome = ['sup', 'meio', 'inf'][dy] + '_' + ['esq', 'meio', 'dir'][dx]
            reg(col + dx, row + dy, f'telhado_{nome}', True)
roof9(0, 11)

x, y = O(3, 11)                                                 # chamine
bricks(x + 3, y + 2, 10, 13, MAT['tijolo'], 7)
rect(x + 2, y + 1, 12, 3, PARA); rect(x + 4, y + 2, 8, 1, K)
box(x + 2, y + 1, 12, 15, CLR); bricks(x + 3, y + 4, 10, 11, MAT['tijolo'], 8)
rect(x + 3, y + 2, 10, 2, PARA_L); rect(x + 5, y + 2, 6, 1, K)
reg(3, 11, 'chamine', True)
x, y = O(4, 11)                                                 # ar-condicionado de telhado
bevel(x + 1, y + 3, 14, 12, METAL, METAL_L, METAL_D)
box(x + 4, y + 5, 8, 8, IRON)
for i in range(4):
    p(x + 7 + (i % 2), y + 8 + (i // 2), METAL_L)
hline(x + 5, y + 8, 6, IRON_L); vline(x + 8, y + 6, 6, IRON_L)
reg(4, 11, 'telhado_arcondicionado', True)
x, y = O(3, 12)                                                 # respiro
box(x + 6, y + 6, 4, 9, METAL); vline(x + 7, y + 7, 7, METAL_L)
box(x + 4, y + 3, 8, 4, METAL_D); hline(x + 5, y + 4, 6, METAL)
reg(3, 12, 'respiro', True)
x, y = O(4, 12)                                                 # claraboia
box(x + 2, y + 3, 12, 11, METAL_D)
rect(x + 3, y + 4, 10, 9, GLASS); vline(x + 7, y + 4, 9, METAL_D); hline(x + 3, y + 8, 10, METAL_D)
p(x + 4, y + 5, GLASS_L); p(x + 5, y + 5, GLASS_L)
reg(4, 12, 'claraboia', True)
x, y = O(3, 13)                                                 # antena de TV
vline(x + 8, y + 2, 13, IRON); hline(x + 2, y + 4, 12, IRON); hline(x + 4, y + 7, 8, IRON)
hline(x + 5, y + 10, 6, IRON); rect(x + 7, y + 14, 3, 2, IRON)
reg(3, 13, 'antena_tv', False)
x, y = O(4, 13)                                                 # pombos
for (bx, by) in ((3, 9), (10, 6)):
    rect(x + bx, y + by, 4, 3, METAL); p(x + bx + 4, y + by, METAL_D); p(x + bx + 3, y + by - 1, METAL_L)
    p(x + bx + 4, y + by - 1, K); hline(x + bx, y + by + 3, 4, K); p(x + bx + 1, y + by + 1, rgb('#6a7a9a'))
reg(4, 13, 'pombos', False)

def roof_hut(col, row):                                         # casinha de acesso ao telhado 2x2
    x, y = O(col, row)
    rect(x + 1, y + 2, 30, 6, TAR_D); box(x + 1, y + 2, 30, 6, TAR_L)
    hline(x + 2, y + 3, 28, METAL_L)
    bricks(x + 2, y + 8, 28, 22, MAT['amarelo'], 9)
    vline(x + 1, y + 8, 23, K); vline(x + 30, y + 8, 23, K); hline(x + 1, y + 30, 30, K)
    box(x + 11, y + 13, 10, 17, METAL_D); rect(x + 12, y + 14, 8, 16, METAL)
    p(x + 18, y + 22, YEL)
    reg(col, row, 'acesso_telhado', True, w=2, h=2)
roof_hut(5, 11)

def water_tower(col, row):                                      # caixa d'agua de madeira 2x3 (classica de NY)
    x, y = O(col, row)
    # telhado conico
    for i in range(7):
        hline(x + 15 - i * 2, y + 2 + i, 2 + i * 4, IRON if i else K)
    for i in range(7):
        p(x + 15 - i * 2, y + 2 + i, K); p(x + 16 + i * 2, y + 2 + i, K)
        if i > 1: hline(x + 16 - i * 2 + 1, y + 2 + i, i * 2, IRON_L)
    hline(x + 3, y + 9, 26, K)
    # barril
    rect(x + 4, y + 10, 24, 18, WOOD)
    for xx in range(6, 28, 3):
        vline(x + xx, y + 10, 18, WOOD_D)
    vline(x + 5, y + 10, 18, WOOD_L)
    for yy in (13, 20, 26):
        hline(x + 4, y + yy, 24, IRON)
    vline(x + 3, y + 10, 19, K); vline(x + 28, y + 10, 19, K); hline(x + 3, y + 28, 26, K)
    # estrutura de aco
    rect(x + 3, y + 29, 26, 2, IRON)
    for lx in (5, 15, 25):
        vline(x + lx, y + 31, 15, IRON); vline(x + lx + 1, y + 31, 15, IRON_L)
    for i in range(10):
        p(x + 6 + i, y + 32 + i, IRON); p(x + 25 - i, y + 32 + i, IRON)
    hline(x + 4, y + 45, 24, K)
    reg(col, row, 'caixa_dagua', False, w=2, h=3, solidos=[(0, 2), (1, 2)])
water_tower(8, 11)

# ---------------------------------------------------------------- escada de incendio e varal (linha 14) - sobreposicao
def fe_platform(col, row, part):
    x, y = O(col, row)
    hline(x, y + 3, T, IRON); hline(x, y + 2, T, IRON_L)            # corrimao
    for xx in range(1, T, 3):
        vline(x + xx, y + 3, 9, IRON)
    rect(x, y + 12, T, 3, IRON); hline(x, y + 12, T, IRON_L)
    for xx in range(1, T, 2):
        p(x + xx, y + 13, rgb('#141416'))
    hline(x, y + 15, T, rgb('#000000', 120))
    if part == 'esq': vline(x, y + 2, 13, IRON); vline(x + 1, y + 2, 13, IRON_L)
    if part == 'dir': vline(x + 15, y + 2, 13, IRON)
fe_platform(0, 14, 'esq'); reg(0, 14, 'escada_incendio_plataforma_esq', False)
fe_platform(1, 14, 'meio'); reg(1, 14, 'escada_incendio_plataforma_meio', False)
fe_platform(2, 14, 'dir'); reg(2, 14, 'escada_incendio_plataforma_dir', False)
x, y = O(3, 14)                                                 # escada de mao
vline(x + 4, y, T, IRON); vline(x + 11, y, T, IRON); vline(x + 5, y, T, IRON_L)
for yy in range(1, T, 3): hline(x + 5, y + yy, 6, IRON)
reg(3, 14, 'escada_incendio_escada', False)
x, y = O(4, 14)                                                 # escada diagonal
for i in range(T):
    p(x + i, y + 15 - i, IRON); p(x + i, y + 14 - i, IRON_L); p(x + i, y + 11 - i, IRON)
for i in range(1, T, 3):
    vline(x + i, y + 12 - i, 3, IRON)
reg(4, 14, 'escada_incendio_diagonal', False)

def clothesline(col, row):
    cols = [RED_L, WHITE, BLUE_L, YEL, PINK, WHITE, LEAF_L, CYAN]
    for dx in range(3):
        x, y = O(col + dx, row)
        for xx in range(T):
            sag = int(2 * (1 - ((dx * T + xx - 24) / 24) ** 2))
            p(x + xx, y + 3 + sag, rgb('#dcdcd0'))
        if dx == 0: box(x, y + 1, 3, 5, METAL_D)
        if dx == 2: box(x + 13, y + 1, 3, 5, METAL_D)
        for k, xx in enumerate((3, 9) if dx != 1 else (2, 8, 13)):
            c = cols[(dx * 3 + k) % len(cols)]
            sag = int(2 * (1 - ((dx * T + xx - 24) / 24) ** 2))
            yy = y + 4 + sag
            if k % 2 == 0:  # camiseta
                rect(x + xx - 2, yy, 6, 2, c); rect(x + xx - 1, yy + 2, 4, 4, c)
                hline(x + xx - 1, yy + 6, 4, K); p(x + xx - 2, yy + 2, K); p(x + xx + 3, yy + 2, K)
            else:           # calca / meia
                rect(x + xx, yy, 3, 6, c); p(x + xx + 1, yy + 3, CLR); hline(x + xx, yy + 6, 3, K)
    reg(col, row, 'varal', False, w=3)
clothesline(5, 14)

x, y = O(8, 14)                                                 # escada de entrada (stoop) - topo
rect(x + 1, y + 6, 14, 10, PARA); hline(x + 1, y + 6, 14, PARA_L)
for yy in (9, 12, 15): hline(x + 1, y + yy, 14, PARA_D)
vline(x + 1, y + 2, 14, IRON); vline(x + 14, y + 2, 14, IRON); hline(x, y + 2, 3, IRON); hline(x + 13, y + 2, 3, IRON)
p(x + 1, y + 1, K); p(x + 14, y + 1, K)
reg(8, 14, 'stoop_topo', True)
x, y = O(9, 14)                                                 # stoop - degraus de baixo
rect(x + 1, y, 14, 15, PARA)
for yy in (0, 4, 8, 12): hline(x + 1, y + yy, 14, PARA_L); hline(x + 1, y + yy + 3, 14, PARA_D)
vline(x + 1, y, 15, IRON); vline(x + 14, y, 15, IRON); hline(x + 1, y + 15, 14, K)
box(x, y + 11, 3, 5, IRON); box(x + 13, y + 11, 3, 5, IRON)
reg(9, 14, 'stoop_degraus', False)

# ---------------------------------------------------------------- chao (linhas 15-17)
def sidewalk(x, y, seed, kind='plain'):
    rect(x, y, T, T, CONC)
    noise(x, y, T, T, [CONC_L, CONC_D], 0.08, seed)
    hline(x, y + 15, T, CONC_D); vline(x + 15, y, T, CONC_D)
    hline(x, y, T, CONC_L); vline(x, y, T, CONC_L)
    if kind == 'crack':
        for (xx, yy) in [(3, 2), (4, 3), (4, 4), (5, 5), (6, 5), (7, 6), (7, 7), (8, 8), (10, 8), (9, 8), (11, 9),
                         (11, 10), (12, 11), (6, 6)]:
            p(x + xx, y + yy, K)
    if kind == 'stain':
        for (xx, yy, c) in [(4, 4, CONC_D), (5, 4, CONC_D), (4, 5, CONC_D), (10, 10, rgb('#5a5a56')),
                            (11, 10, rgb('#5a5a56')), (10, 11, rgb('#5a5a56')), (7, 12, rgb('#e8e8e8')), (12, 3, rgb('#e8e8e8'))]:
            p(x + xx, y + yy, c)

def sidewalk9(col, row):
    for dy in range(3):
        for dx in range(3):
            x, y = O(col + dx, row + dy)
            sidewalk(x, y, dx * 3 + dy)
            if dy == 0: rect(x, y, T, 3, CURB); hline(x, y, T, K); hline(x, y + 3, T, CURB_D)
            if dy == 2: rect(x, y + 13, T, 3, CURB); hline(x, y + 15, T, K); hline(x, y + 12, T, CONC_D)
            if dx == 0: rect(x, y, 3, T, CURB); vline(x, y, T, K); vline(x + 3, y, T, CURB_D)
            if dx == 2: rect(x + 13, y, 3, T, CURB); vline(x + 15, y, T, K); vline(x + 12, y, T, CONC_D)
            if (dx, dy) in ((0, 0), (2, 0), (0, 2), (2, 2)):     # cantos arredondados
                cx = x if dx == 0 else x + 15
                cy = y if dy == 0 else y + 15
                sx = 1 if dx == 0 else -1
                sy = 1 if dy == 0 else -1
                p(cx, cy, CLR); p(cx + sx, cy, K); p(cx, cy + sy, K)
            nome = ['sup', 'meio', 'inf'][dy] + '_' + ['esq', 'meio', 'dir'][dx]
            reg(col + dx, row + dy, f'calcada_{nome}', False)
sidewalk9(0, 15)

for i, (kind, nome) in enumerate((('plain', 'calcada'), ('crack', 'calcada_rachada'), ('stain', 'calcada_manchada'))):
    x, y = O(3 + i, 15); sidewalk(x, y, 50 + i, kind); reg(3 + i, 15, nome, False)

x, y = O(6, 15)                                                 # canteiro de arvore
sidewalk(x, y, 60); box(x + 2, y + 2, 12, 12, rgb('#4a3424'), IRON)
noise(x + 3, y + 3, 10, 10, [rgb('#5e4430'), rgb('#36261a'), LEAF_D], 0.25, 3)
reg(6, 15, 'canteiro_arvore', False)
x, y = O(7, 15)                                                 # grade de ventilacao do metro
sidewalk(x, y, 61); box(x + 1, y + 2, 14, 12, rgb('#1a1a1a'), IRON)
for xx in range(3, 14, 2): vline(x + xx, y + 3, 10, IRON_L)
reg(7, 15, 'grade_metro', False)

def cellar(col, row, aberto):                                    # porta de porao na calcada 2x1
    for dx in range(2):
        x, y = O(col + dx, row)
        sidewalk(x, y, 70 + dx)
    x, y = O(col, row)
    if not aberto:
        box(x + 2, y + 2, 28, 12, METAL_D)
        for xx in range(3, 29):
            for yy in range(3, 13):
                if (xx + yy) % 4 == 0: p(x + xx, y + yy, METAL)
        vline(x + 15, y + 2, 12, K); vline(x + 16, y + 2, 12, K)
        rect(x + 13, y + 7, 2, 2, METAL_L); rect(x + 17, y + 7, 2, 2, METAL_L)
    else:
        box(x + 2, y + 2, 28, 12, rgb('#120e0c'))
        for i, yy in enumerate(range(5, 13, 3)):
            hline(x + 6, y + yy, 20, rgb('#3a2e26')); hline(x + 6, y + yy + 1, 20, rgb('#241c18'))
        rect(x + 2, y, 3, 14, METAL_D); rect(x + 27, y, 3, 14, METAL_D)
    reg(col, row, 'porta_porao_' + ('aberta' if aberto else 'fechada'), False, w=2)
cellar(8, 15, False)
cellar(3, 16, True)

x, y = O(5, 16)                                                 # buraco no asfalto
rect(x, y, T, T, ROAD); noise(x, y, T, T, [rgb('#4a4a4a'), rgb('#5e5e5e')], 0.1, 4)
box(x + 3, y + 5, 10, 7, rgb('#2a2a2a')); rect(x + 5, y + 7, 5, 3, rgb('#3a4a5a')); p(x + 6, y + 7, GLASS_L)
reg(5, 16, 'asfalto_buraco', False)
x, y = O(6, 16)                                                 # beco (asfalto sujo)
rect(x, y, T, T, rgb('#45433f')); noise(x, y, T, T, [rgb('#3a3834'), rgb('#55524c'), rgb('#2e2c2a')], 0.2, 5)
reg(6, 16, 'beco', False)
x, y = O(7, 16)                                                 # beco com poca
rect(x, y, T, T, rgb('#45433f')); noise(x, y, T, T, [rgb('#3a3834'), rgb('#55524c')], 0.2, 6)
rect(x + 3, y + 6, 10, 5, rgb('#2e3e52')); rect(x + 5, y + 5, 6, 7, rgb('#2e3e52')); p(x + 5, y + 7, GLASS_L)
p(x + 6, y + 7, GLASS_L)
reg(7, 16, 'beco_poca', False)
x, y = O(8, 16)                                                 # tampa de bueiro com vapor (sobreposicao)
for (xx, yy, a) in [(6, 10, 160), (7, 9, 180), (8, 8, 170), (7, 6, 140), (9, 5, 120), (8, 3, 90), (6, 4, 110),
                    (10, 7, 150), (5, 7, 130), (9, 1, 60), (7, 2, 70)]:
    rect(x + xx - 1, y + yy - 1, 3, 3, (235, 235, 235, a))
reg(8, 16, 'vapor', False)
x, y = O(9, 16)                                                 # lixo espalhado no chao (sobreposicao)
for (xx, yy, c) in [(3, 4, WHITE), (4, 4, WHITE), (10, 3, RED_L), (11, 3, RED_L), (6, 10, YEL), (12, 11, WHITE),
                    (2, 12, LEAF_L), (8, 7, METAL_L), (13, 7, BLUE_L), (9, 13, WOOD)]:
    p(x + xx, y + yy, c); p(x + xx, y + yy + 1, K)
reg(9, 16, 'lixo_chao', False)

# ---------------------------------------------------------------- objetos de rua (linhas 17-27)
def shadow(x, y, w):
    hline(x, y, w, rgb('#000000', 70))

x, y = O(6, 23)                                                 # lata de lixo de metal
shadow(x + 3, y + 15, 10)
box(x + 3, y + 5, 10, 10, METAL); vline(x + 4, y + 6, 8, METAL_L); vline(x + 11, y + 6, 8, METAL_D)
for yy in (8, 11): hline(x + 4, y + yy, 8, METAL_D)
rect(x + 2, y + 3, 12, 3, METAL_L); hline(x + 2, y + 2, 12, K); hline(x + 2, y + 6, 12, K)
vline(x + 2, y + 3, 3, K); vline(x + 13, y + 3, 3, K); rect(x + 7, y + 1, 2, 2, METAL_D)
reg(6, 23, 'lata_lixo', True)
x, y = O(7, 23)                                                 # lata de lixo caida
shadow(x + 1, y + 14, 14)
box(x + 1, y + 7, 11, 7, METAL); hline(x + 2, y + 8, 9, METAL_L)
for xx in (4, 7): vline(x + xx, y + 8, 5, METAL_D)
box(x + 11, y + 6, 3, 9, METAL_D); rect(x + 12, y + 8, 1, 5, rgb('#1a1a1a'))
for (xx, yy, c) in [(14, 12, WHITE), (15, 13, RED_L), (13, 14, YEL), (15, 10, LEAF_L)]: p(x + xx, y + yy, c)
box(x + 2, y + 2, 6, 3, METAL_L)
reg(7, 23, 'lata_lixo_caida', True)
x, y = O(8, 23)                                                 # sacos de lixo
shadow(x + 1, y + 15, 14)
for (bx, by, c, cl) in ((1, 7, IRON, IRON_L), (7, 6, rgb('#2a3a2a'), rgb('#4a5e4a')), (4, 9, IRON, IRON_L)):
    box(bx + x, by + y, 8, 7, c); p(x + bx + 2, y + by + 2, cl); p(x + bx + 3, y + by + 1, cl)
    rect(x + bx + 3, y + by - 2, 2, 2, c); p(x + bx + 3, y + by - 3, K); p(x + bx + 4, y + by - 3, K)
reg(8, 23, 'sacos_lixo', True)
x, y = O(3, 17)                                                 # caixa correio USPS
shadow(x + 3, y + 15, 10)
vline(x + 4, y + 11, 4, IRON); vline(x + 11, y + 11, 4, IRON)
rect(x + 3, y + 4, 10, 8, BLUE); rect(x + 4, y + 3, 8, 1, BLUE)
hline(x + 4, y + 2, 8, K); p(x + 3, y + 3, K); p(x + 12, y + 3, K); vline(x + 2, y + 4, 8, K); vline(x + 13, y + 4, 8, K)
hline(x + 3, y + 12, 10, K); hline(x + 4, y + 4, 8, BLUE_L); rect(x + 5, y + 6, 6, 1, K); vline(x + 12, y + 4, 8, BLUE_D)
p(x + 6, y + 9, WHITE); p(x + 7, y + 9, RED_L); p(x + 8, y + 9, WHITE)
reg(3, 17, 'caixa_correio', True)
for i, (c, cl, cd) in enumerate(((RED, RED_L, RED_D), (BLUE, BLUE_L, BLUE_D), (YEL, YEL_L, YEL_D))):
    x, y = O(4 + i, 17)                                          # caixas de jornal
    shadow(x + 3, y + 15, 10)
    vline(x + 5, y + 12, 3, IRON); vline(x + 10, y + 12, 3, IRON)
    bevel(x + 3, y + 3, 10, 10, c, cl, cd)
    box(x + 5, y + 5, 6, 4, GLASS); hline(x + 6, y + 6, 4, WHITE); hline(x + 6, y + 7, 3, METAL_L)
    rect(x + 6, y + 10, 4, 1, K)
    reg(4 + i, 17, f'caixa_jornal_{["vermelha", "azul", "amarela"][i]}', True)
x, y = O(7, 17)                                                 # caixas de papelao
shadow(x + 1, y + 15, 14)
bevel(x + 1, y + 8, 9, 7, WOOD, WOOD_L, WOOD_D); hline(x + 2, y + 10, 7, WOOD_D)
bevel(x + 6, y + 3, 9, 7, WOOD, WOOD_L, WOOD_D); vline(x + 10, y + 4, 5, WOOD_D)
bevel(x + 9, y + 9, 6, 6, WOOD, WOOD_L, WOOD_D)
reg(7, 17, 'caixas_papelao', True)
x, y = O(8, 17)                                                 # engradados de leite
shadow(x + 1, y + 15, 14)
for (bx, by, c) in ((1, 9, RED), (8, 9, BLUE), (4, 3, RED)):
    box(x + bx, y + by, 7, 6, c)
    for xx in range(1, 6, 2): vline(x + bx + xx, y + by + 1, 4, K)
reg(8, 17, 'engradados', True)
x, y = O(9, 17)                                                 # hidrante prata (NY)
shadow(x + 4, y + 15, 8)
box(x + 5, y + 6, 6, 9, METAL); vline(x + 6, y + 7, 7, METAL_L)
rect(x + 4, y + 4, 8, 3, METAL_L); hline(x + 4, y + 3, 8, K); vline(x + 3, y + 4, 3, K); vline(x + 12, y + 4, 3, K)
rect(x + 6, y + 1, 4, 3, METAL); hline(x + 6, y + 0, 4, K)
box(x + 2, y + 8, 3, 3, METAL_D); box(x + 11, y + 8, 3, 3, METAL_D); hline(x + 4, y + 14, 8, K)
reg(9, 17, 'hidrante', True)

x, y = O(0, 18)                                                 # jato do hidrante aberto (sobreposicao, a direita do hidrante)
for i in range(16):
    yy = 9 - int(4 * (1 - ((i - 6) / 8) ** 2))
    rect(x + i, y + yy, 1, 2, (140, 200, 255, 230)); p(x + i, y + yy - 1, (220, 240, 255, 230))
for (xx, yy) in [(4, 13), (9, 12), (13, 14), (15, 11), (11, 15), (6, 15)]:
    p(x + xx, y + yy, (140, 200, 255, 200))
rect(x + 8, y + 14, 8, 2, (100, 160, 220, 140))
reg(0, 18, 'jato_agua', False)

def two_tall(col, row, nome, draw_top, draw_bottom):
    xt, yt = O(col, row); draw_top(xt, yt)
    xb, yb = O(col, row + 1); draw_bottom(xb, yb)
    reg(col, row, nome, False, w=1, h=2, solidos=[(0, 1)])

def phone_top(x, y):
    box(x + 3, y + 3, 10, 13, METAL)
    rect(x + 3, y + 0, 10, 3, BLUE); hline(x + 3, y - 0, 10, K); vline(x + 2, y, 16, K); vline(x + 13, y, 16, K)
    text3x5(x + 4, y + 0, '', WHITE); hline(x + 5, y + 1, 6, WHITE)
    box(x + 5, y + 5, 6, 9, IRON); rect(x + 6, y + 6, 4, 3, METAL_L)
    for yy in (10, 12):
        for xx in (6, 8): p(x + xx, y + yy, METAL_L)
    box(x + 11, y + 6, 2, 7, IRON)
def phone_bot(x, y):
    shadow(x + 4, y + 15, 8)
    rect(x + 3, y, 10, 3, METAL); hline(x + 3, y + 3, 10, K); vline(x + 2, y, 4, K); vline(x + 13, y, 4, K)
    vline(x + 7, y + 4, 11, IRON); vline(x + 8, y + 4, 11, IRON_L); hline(x + 5, y + 14, 6, K)
two_tall(1, 18, 'orelhao', phone_top, phone_bot)

def meter_top(x, y):
    box(x + 4, y + 7, 8, 9, METAL_D); box(x + 5, y + 8, 6, 4, GLASS); rect(x + 6, y + 9, 2, 1, RED_L)
    rect(x + 5, y + 5, 6, 2, METAL); hline(x + 5, y + 4, 6, K)
def meter_bot(x, y):
    shadow(x + 5, y + 15, 6)
    vline(x + 7, y, 15, IRON); vline(x + 8, y, 15, IRON_L); hline(x + 6, y + 14, 4, K)
two_tall(2, 18, 'parquimetro', meter_top, meter_bot)

def lamp(col, row):                                             # poste estilo NY (1x3)
    x, y = O(col, row)
    rect(x + 1, y + 5, 10, 2, IRON); hline(x + 1, y + 4, 10, K)
    box(x + 0, y + 6, 7, 4, IRON); rect(x + 1, y + 9, 5, 2, LIT); hline(x + 1, y + 11, 5, LIT_D)
    vline(x + 10, y + 5, 11, IRON); vline(x + 11, y + 5, 11, IRON_L); p(x + 11, y + 4, K)
    x, y = O(col, row + 1)
    vline(x + 10, y, 16, IRON); vline(x + 11, y, 16, IRON_L)
    x, y = O(col, row + 2)
    vline(x + 10, y, 11, IRON); vline(x + 11, y, 11, IRON_L)
    box(x + 8, y + 10, 6, 5, IRON); shadow(x + 7, y + 15, 8)
    reg(col, row, 'poste', False, w=1, h=3, solidos=[(0, 2)])
lamp(3, 18)

def tree(col, row):                                             # arvore de calcada 2x3
    x, y = O(col, row)
    for (cx, cy, r) in ((16, 12, 11), (9, 16, 7), (23, 16, 7), (16, 20, 9)):
        for yy in range(-r, r + 1):
            for xx in range(-r, r + 1):
                if xx * xx + yy * yy <= r * r:
                    p(x + cx + xx, y + cy + yy, K)
    for (cx, cy, r) in ((16, 12, 10), (9, 16, 6), (23, 16, 6), (16, 20, 8)):
        for yy in range(-r, r + 1):
            for xx in range(-r, r + 1):
                if xx * xx + yy * yy <= r * r:
                    p(x + cx + xx, y + cy + yy, LEAF)
    noise(x + 4, y + 3, 24, 26, [LEAF_L, LEAF_D], 0.0, 1)
    r = random.Random(9)
    for _ in range(60):
        xx, yy = r.randint(4, 27), r.randint(3, 27)
        if PX[x + xx, y + yy] == LEAF:
            p(x + xx, y + yy, LEAF_L if yy < 16 else LEAF_D)
    rect(x + 14, y + 28, 4, 4, WOOD_D)
    x, y = O(col, row + 2)
    rect(x + 14, y, 4, 10, rgb('#5a3a24')); vline(x + 14, y, 10, rgb('#7a5434')); vline(x + 13, y, 10, K)
    vline(x + 18, y, 10, K)
    box(x + 9, y + 9, 14, 6, rgb('#4a3424'), IRON); shadow(x + 9, y + 15, 14)
    reg(col, row, 'arvore', False, w=2, h=3, solidos=[(0, 2), (1, 2)])
tree(4, 18)

def newsstand(col, row):                                        # banca de jornal 3x2
    x, y = O(col, row)
    rect(x + 1, y + 2, 46, 5, GREEN_D); hline(x + 1, y + 1, 46, K); hline(x + 1, y + 2, 46, GREEN_L)
    vline(x, y + 2, 6, K); vline(x + 47, y + 2, 6, K); hline(x, y + 7, 48, K)
    text3x5(x + 12, y + 2, 'NEWS', WHITE)
    rect(x + 2, y + 8, 44, 21, GREEN); vline(x + 1, y + 7, 23, K); vline(x + 46, y + 7, 23, K)
    rect(x + 4, y + 9, 40, 12, rgb('#1e2a24'))
    r = random.Random(3)
    for xx in range(5, 43, 5):                                   # revistas
        for yy in (10, 15):
            c = r.choice([RED_L, YEL, WHITE, BLUE_L, PINK, CYAN, rgb('#e07a2a')])
            rect(x + xx, y + yy, 4, 4, c); hline(x + xx, y + yy + 1, 3, K)
    rect(x + 2, y + 22, 44, 6, GREEN_D); hline(x + 2, y + 22, 44, K); hline(x + 2, y + 23, 44, GREEN_L)
    for xx in range(6, 44, 6):
        rect(x + xx, y + 24, 4, 3, WHITE); hline(x + xx, y + 25, 4, METAL)
    hline(x + 1, y + 29, 46, K); shadow(x + 1, y + 30, 46)
    reg(col, row, 'banca_jornal', True, w=3, h=2)
newsstand(6, 18)

def subway(col, row):                                           # entrada do metro 3x2 (globos verdes)
    x, y = O(col, row)
    rect(x + 6, y + 6, 36, 26, rgb('#1a1a1c'))
    for i, yy in enumerate(range(10, 31, 4)):
        hline(x + 8, y + yy, 32, rgb('#5a5a5e')); hline(x + 8, y + yy + 1, 32, rgb('#3a3a3e'))
    for lx in (3, 42):
        vline(x + lx, y + 8, 24, GREEN_D); vline(x + lx + 1, y + 8, 24, GREEN); vline(x + lx + 2, y + 8, 24, GREEN_D)
        for yy in range(12, 30, 4): hline(x + lx, y + yy, 3, GREEN_L)
    hline(x + 3, y + 8, 42, GREEN); hline(x + 3, y + 7, 42, K); hline(x + 3, y + 9, 42, GREEN_D)
    for gx in (4, 43):                                           # globos
        vline(x + gx, y + 2, 6, GREEN_D)
        box(x + gx - 3, y - 0, 7, 5, (90, 220, 120, 255)); rect(x + gx - 2, y + 1, 2, 2, (200, 255, 210, 255))
    text3x5(x + 15, y + 1, 'SUBWAY', WHITE); rect(x + 13, y, 26, 7, K); text3x5(x + 14, y + 1, 'SUBWAY', WHITE)
    reg(col, row, 'entrada_metro', False, w=3, h=2, solidos=[(0, 0), (2, 0), (0, 1), (2, 1)])
subway(0, 20)

def car(col, row, body, body_l, body_d, nome, taxi=False):      # carro de lado 3x2 (virado p/ esquerda)
    x, y = O(col, row)
    # cabine
    rect(x + 12, y + 6, 22, 8, body); hline(x + 13, y + 5, 20, K); p(x + 12, y + 6, K); p(x + 33, y + 6, K)
    vline(x + 11, y + 7, 7, K); vline(x + 34, y + 7, 7, K)
    rect(x + 14, y + 7, 8, 6, GLASS); rect(x + 24, y + 7, 8, 6, GLASS); p(x + 15, y + 8, GLASS_L); p(x + 25, y + 8, GLASS_L)
    # carroceria
    rect(x + 2, y + 14, 44, 10, body); hline(x + 2, y + 14, 44, body_l); hline(x + 2, y + 13, 10, K)
    hline(x + 34, y + 13, 12, K); vline(x + 1, y + 14, 10, K); vline(x + 46, y + 14, 10, K)
    hline(x + 2, y + 21, 44, body_d); hline(x + 2, y + 24, 44, K)
    vline(x + 23, y + 14, 8, body_d)
    rect(x + 2, y + 16, 3, 3, LIT); rect(x + 44, y + 16, 2, 3, RED_L)         # farol / lanterna
    hline(x + 1, y + 22, 4, METAL_L); hline(x + 43, y + 22, 4, METAL_L)       # para-choques
    if taxi:
        for xx in range(2, 46, 2):
            p(x + xx, y + 18, K); p(x + xx + 1, y + 19, K); p(x + xx, y + 19, WHITE); p(x + xx + 1, y + 18, WHITE)
        box(x + 19, y + 1, 9, 5, YEL_L); text3x5(x + 20, y + 0, '', K); hline(x + 21, y + 3, 5, K)
    for wx in (6, 34):                                           # rodas
        rect(x + wx, y + 21, 8, 8, K); rect(x + wx + 1, y + 22, 6, 6, IRON); rect(x + wx + 3, y + 24, 2, 2, METAL_L)
    shadow(x + 3, y + 29, 42); shadow(x + 3, y + 30, 42)
    reg(col, row, nome, True, w=3, h=2)
car(3, 21, YEL, YEL_L, YEL_D, 'taxi', taxi=True)
car(6, 21, rgb('#7a2a2a'), rgb('#9e4a3a'), rgb('#4a1a1a'), 'carro_sedan')
car(3, 23, rgb('#3a5a8a'), rgb('#5a7aa8'), rgb('#22385a'), 'carro_azul')

def fence(col, row):                                            # alambrado 3x2 com arame farpado
    for dx in range(3):
        for dy in range(2):
            x, y = O(col + dx, row + dy)
            top = 4 if dy == 0 else 0
            for yy in range(top, T if dy == 0 else 14):
                for xx in range(T):
                    if (xx + yy) % 4 == 0 or (xx - yy) % 4 == 0:
                        p(x + xx, y + yy, METAL_L if (xx + yy) % 8 == 0 else METAL)
            if dy == 0:
                hline(x, y + 4, T, METAL_D); hline(x, y + 3, T, K)
                for xx in range(0, T, 4): p(x + xx, y + 1, IRON); p(x + xx + 1, y + 2, IRON); p(x + xx + 2, y + 1, IRON)
                hline(x, y + 1, T, (60, 60, 64, 160))
            else:
                hline(x, y + 13, T, METAL_D); hline(x, y + 14, T, K); shadow(x, y + 15, T)
            px_ = {0: 1, 2: 13}.get(dx)
            if px_ is not None:
                vline(x + px_, y + (2 if dy == 0 else 0), 13 if dy == 0 else 15, IRON)
                vline(x + px_ + 1, y + (2 if dy == 0 else 0), 13 if dy == 0 else 15, METAL_L)
    reg(col, row, 'alambrado', False, w=3, h=2, solidos=[(0, 1), (1, 1), (2, 1)])
fence(0, 22)

x, y = O(0, 24)                                                 # dumpster 2x2
rect(x + 1, y + 6, 30, 3, GREEN_D); hline(x + 1, y + 5, 30, K); hline(x + 1, y + 6, 30, GREEN_L)
vline(x, y + 6, 4, K); vline(x + 31, y + 6, 4, K)
bevel(x + 1, y + 9, 30, 19, GREEN, GREEN_L, GREEN_D)
for xx in (8, 16, 24): vline(x + xx, y + 10, 17, GREEN_D)
rect(x + 4, y + 14, 8, 3, WHITE); text3x5(x + 4, y + 13, '', K)
for wx in (4, 25): rect(x + wx, y + 28, 3, 3, K)
shadow(x + 2, y + 31, 28)
for (xx, yy, c) in [(5, 4, WHITE), (6, 3, RED_L), (20, 4, YEL), (24, 3, LEAF_L), (14, 4, METAL_L)]:
    p(x + xx, y + yy, c); p(x + xx, y + yy + 1, K)
reg(0, 24, 'cacamba', True, w=2, h=2)

x, y = O(6, 24)                                                 # bicicleta 2x1
for wx in (7, 24):
    for a in range(0, 360, 20):
        import math
        p(x + wx + int(round(5 * math.cos(math.radians(a)))), y + 9 + int(round(5 * math.sin(math.radians(a)))), K)
    p(x + wx, y + 9, METAL_L)
for i in range(10):
    p(x + 7 + i, y + 9 - i // 2, RED); p(x + 14 + i, y + 5 + i // 3 * 0, RED)
for i in range(6): p(x + 16 + i // 2, y + 5 + i, RED); p(x + 24 - i // 2, y + 9 - i, RED)
hline(x + 12, y + 3, 4, K); hline(x + 21, y + 2, 4, K); vline(x + 22, y + 2, 3, K)
shadow(x + 2, y + 15, 28)
reg(6, 24, 'bicicleta', True, w=2)
x, y = O(2, 25)                                                 # carrinho de supermercado
for yy in range(4, 11):
    for xx in range(3, 14):
        if (xx + yy) % 2 == 0: p(x + xx, y + yy, METAL_L)
hline(x + 2, y + 3, 13, K); hline(x + 3, y + 11, 11, K); vline(x + 2, y + 3, 9, K); vline(x + 14, y + 3, 9, K)
hline(x + 14, y + 2, 2, IRON); rect(x + 4, y + 13, 2, 2, K); rect(x + 12, y + 13, 2, 2, K)
reg(2, 25, 'carrinho', True)
x, y = O(3, 25)                                                 # radio boombox
box(x + 1, y + 6, 14, 8, IRON); rect(x + 2, y + 7, 12, 1, IRON_L)
for cx in (4, 11):
    box(x + cx - 2, y + 8, 5, 5, rgb('#141414')); p(x + cx, y + 10, METAL_L)
rect(x + 7, y + 8, 2, 2, LIT); hline(x + 6, y + 11, 4, RED_L); hline(x + 4, y + 4, 8, K); vline(x + 4, y + 4, 2, K)
vline(x + 11, y + 4, 2, K)
reg(3, 25, 'boombox', False)
x, y = O(4, 25)                                                 # cone de transito (laranja)
box(x + 5, y + 4, 6, 10, rgb('#e07a2a')); rect(x + 6, y + 7, 4, 2, WHITE); rect(x + 4, y + 13, 8, 2, rgb('#b85a1a'))
hline(x + 3, y + 15, 10, K); hline(x + 6, y + 3, 4, K)
reg(4, 25, 'cone', True)
x, y = O(5, 25)                                                 # barreira listrada
rect(x + 1, y + 5, 14, 4, WHITE)
for xx in range(1, 15, 4): rect(x + xx, y + 5, 2, 4, rgb('#e07a2a'))
hline(x, y + 4, 16, K); hline(x, y + 9, 16, K); vline(x, y + 4, 6, K); vline(x + 15, y + 4, 6, K)
vline(x + 2, y + 10, 5, IRON); vline(x + 13, y + 10, 5, IRON); rect(x + 6, y + 1, 4, 3, LIT)
reg(5, 25, 'barreira', True)
x, y = O(6, 25)                                                 # pallet de madeira
for yy in (6, 10): rect(x + 1, y + yy, 14, 3, WOOD); hline(x + 1, y + yy, 14, WOOD_L); hline(x + 1, y + yy + 3, 14, K)
for xx in (2, 7, 12): rect(x + xx, y + 9, 2, 5, WOOD_D)
reg(6, 25, 'pallet', True)
x, y = O(7, 25)                                                 # gato de rua
rect(x + 4, y + 9, 8, 4, rgb('#3a3a3a')); rect(x + 10, y + 6, 4, 4, rgb('#3a3a3a')); p(x + 10, y + 5, K)
p(x + 13, y + 5, K); p(x + 11, y + 7, YEL); p(x + 13, y + 7, YEL); vline(x + 3, y + 6, 4, rgb('#3a3a3a'))
for xx in (5, 10): vline(x + xx, y + 13, 2, rgb('#3a3a3a'))
hline(x + 4, y + 15, 9, rgb('#000000', 70))
reg(7, 25, 'gato', False)
x, y = O(8, 25)                                                 # placa "WALK / DONT WALK"
vline(x + 7, y + 8, 8, IRON); vline(x + 8, y + 8, 8, IRON_L)
box(x + 3, y + 1, 10, 8, IRON); rect(x + 5, y + 3, 6, 4, rgb('#ff7a3a')); p(x + 7, y + 4, IRON); p(x + 8, y + 4, IRON)
reg(8, 25, 'semaforo_pedestre', False)
x, y = O(9, 25)                                                 # hidrante de NY vermelho com correntes
shadow(x + 4, y + 15, 8)
box(x + 5, y + 6, 6, 9, RED); vline(x + 6, y + 7, 7, RED_L)
rect(x + 4, y + 4, 8, 3, RED_L); hline(x + 4, y + 3, 8, K); vline(x + 3, y + 4, 3, K); vline(x + 12, y + 4, 3, K)
rect(x + 6, y + 1, 4, 3, RED); hline(x + 6, y + 0, 4, K)
box(x + 2, y + 8, 3, 3, METAL_L); box(x + 11, y + 8, 3, 3, METAL_L); hline(x + 4, y + 14, 8, K)
reg(9, 25, 'hidrante_vermelho', True)

def stairs_basement(col, row):                                  # escada descendo para o porao (areaway) 2x2
    x, y = O(col, row)
    rect(x + 1, y + 1, 30, 30, rgb('#2a2622'))
    for i, yy in enumerate(range(4, 30, 4)):
        hline(x + 2, y + yy, 16, PARA_D); hline(x + 2, y + yy + 1, 16, rgb('#4a4238'))
    rect(x + 19, y + 2, 11, 28, rgb('#3a342e'))
    box(x + 22, y + 10, 7, 19, MAT['brownstone']['door'])
    for xx in range(0, 32, 3):
        vline(x + xx, y, 4, IRON);
    hline(x, y, 32, IRON_L); hline(x, y + 3, 32, IRON)
    vline(x, y, 32, IRON); vline(x + 31, y, 32, IRON)
    reg(col, row, 'escada_porao', False, w=2, h=2, solidos=[(1, 0), (1, 1)])
stairs_basement(0, 26)

# placas pequenas de parede (sobreposicao)
x, y = O(2, 26)                                                 # numero do predio
box(x + 4, y + 5, 8, 6, WHITE); text3x5(x + 4, y + 5, '', K); p(x + 6, y + 7, K); p(x + 6, y + 8, K)
for (xx, yy) in [(9, 6), (10, 6), (9, 8), (10, 8), (9, 9), (10, 9)]: p(x + xx, y + yy, K)
reg(2, 26, 'numero_predio', False)
x, y = O(3, 26)                                                 # cartaz colado (show anos 80)
box(x + 3, y + 2, 10, 12, YEL_L); rect(x + 4, y + 4, 8, 4, PINK); hline(x + 5, y + 10, 6, K); hline(x + 5, y + 12, 4, K)
p(x + 7, y + 5, K); p(x + 8, y + 6, K)
reg(3, 26, 'cartaz', False)
x, y = O(4, 26)                                                 # luminaria de parede
box(x + 5, y + 3, 6, 4, IRON); rect(x + 6, y + 7, 4, 3, LIT); hline(x + 6, y + 10, 4, LIT_D)
for (xx, yy) in [(4, 11), (11, 11), (3, 12), (12, 12)]: p(x + xx, y + yy, (251, 226, 122, 120))
reg(4, 26, 'luminaria_parede', False)
x, y = O(5, 26)                                                 # cano de calha (vertical)
vline(x + 7, y, T, METAL_D); vline(x + 8, y, T, METAL); vline(x + 9, y, T, METAL_L); vline(x + 6, y, T, K)
vline(x + 10, y, T, K); hline(x + 6, y + 5, 5, K); hline(x + 6, y + 12, 5, K)
reg(5, 26, 'calha', False)
x, y = O(6, 26)                                                 # janela com pessoa (silhueta) acesa
m = MAT['tijolo']; wall_fill(x, y, T, T, m, 777); window(x, y, m, 'lit')
rect(x + 6, y + 7, 4, 5, SKIN); rect(x + 7, y + 5, 2, 2, SKIN)
reg(6, 26, 'tijolo_janela_pessoa', True)
x, y = O(7, 26)                                                 # janela quebrada
m = MAT['amarelo']; wall_fill(x, y, T, T, m, 778); window(x, y, m)
for (xx, yy) in [(5, 4), (6, 5), (7, 7), (6, 7), (9, 9), (10, 10), (8, 6), (11, 5)]: p(x + xx, y + yy, WHITE)
rect(x + 9, y + 5, 2, 3, rgb('#0a0e16'))
reg(7, 26, 'amarelo_janela_quebrada', True)
x, y = O(8, 26)                                                 # parede de tijolo com grafite grande (2 tiles)
for dx in range(2):
    xx, yy = O(8 + dx, 26); bricks(xx, yy, T, T, MAT['tijolo'], 880 + dx)
graffiti(x + 1, y + 3); graffiti(x + 15, y + 6)
for (gx, gy, c) in [(4, 12, YEL), (5, 12, YEL), (20, 2, PINK), (28, 13, CYAN), (12, 13, rgb('#7aff5a'))]:
    rect(x + gx, y + gy, 2, 2, c)
reg(8, 26, 'tijolo_grafite_grande', True, w=2)

x, y = O(2, 27)                                                 # porta aberta (brownstone) - topo
for i, (key, nome) in enumerate((('brownstone', 'brownstone'), ('tijolo', 'tijolo'))):
    m = MAT[key]
    x, y = O(2 + i * 2, 27)
    wall_fill(x, y, T, T, m, 900 + i)
    rect(x + 2, y + 0, 12, 16, m['trim']); vline(x + 2, y, 16, K); vline(x + 13, y, 16, K)
    rect(x + 4, y + 2, 8, 14, rgb('#1e1612')); rect(x + 4, y + 9, 8, 7, rgb('#3a2a1e'))
    rect(x + 11, y + 2, 1, 14, m['door']); hline(x + 4, y + 1, 8, K)
    reg(2 + i * 2, 27, f'{nome}_porta_aberta', False)
    x, y = O(3 + i * 2, 27)
    wall_fill(x, y, T, T, m, 910 + i); window(x, y, m, 'lit')
    reg(3 + i * 2, 27, f'{nome}_janela_acesa2', True)

# ---------------------------------------------------------------- salvar
out = os.path.join(ROOT, 'assets', 'tileset_bairro_16.png')
img.save(out)
meta = {"tamanho_tile": T, "colunas": COLS, "linhas": ROWS,
        "tiles": [{"id": r * COLS + c, "col": c, "lin": r, **v} for (c, r), v in sorted(TILES.items(), key=lambda kv: (kv[0][1], kv[0][0]))]}
json.dump(meta, open(os.path.join(HERE, 'bairro_tiles.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(out, len(TILES), 'tiles,', sum(1 for v in TILES.values() if v['solido']), 'com colisao')
