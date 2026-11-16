"""
Monta Mapas/mapas_oficial/interior_atlas.png (tiles dos interiores) no estilo do resto do jogo:
  linhas 0-8  : tileset do museu (assets/historia/museu_tileset.png) com textura pontilhada + contorno (estilo Smaug)
  linhas 9-38 : tileset do quarto (Smaug 1/Tilemap/tileset_quarto_completo.png), colunas 0-9
  colunas 11-15 das linhas 9+ : tiles gerados aqui (paredes/pisos por tema, prateleiras, luminaria, caixa, tapetes)
Rode antes de Mapas/ferramentas/... (os mapas dos interiores usam os ids definidos em TEMAS/EXTRAS abaixo).
"""
import colorsys, json, os, random
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
ATLAS = os.path.join(ROOT, 'Mapas', 'mapas_oficial', 'interior_atlas.png')
IDS = os.path.join(ROOT, 'Mapas', 'mapas_oficial', 'interior_atlas_ids.json')
rnd = random.Random(31)

museu = Image.open(os.path.join(ROOT, 'assets/historia/museu_tileset.png')).convert('RGBA')
quarto = Image.open(os.path.join(ROOT, 'Smaug 1/Tilemap/tileset_quarto_completo.png')).convert('RGBA')
atlas = Image.new('RGBA', (256, 624), (0, 0, 0, 0))
atlas.paste(quarto, (0, 144))


def Q(n):
    return (9 + n // 10) * 16 + n % 10


def tile(img, tid):
    return img.crop(((tid % 16) * 16, (tid // 16) * 16, (tid % 16) * 16 + 16, (tid // 16) * 16 + 16))


def lum(c):
    return 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]


# ---------------- 1. museu com textura e contorno ----------------
CONTORNO = (28, 20, 18, 255)
m = museu.copy()
mp = m.load()
for ty in range(9):
    for tx in range(16):
        tid = ty * 16 + tx
        x0, y0 = tx * 16, ty * 16
        objeto = tid >= 48                       # linhas 3+ sao objetos com transparencia
        orig = museu.crop((x0, y0, x0 + 16, y0 + 16)).load()
        for y in range(16):
            for x in range(16):
                r, g, b, a = orig[x, y]
                if a == 0:
                    continue
                # pontilhado: alguns pixels um pouco mais claros/escuros
                q = rnd.random()
                f = 0.88 if q < 0.09 else (1.08 if q < 0.17 else 1.0)
                # um pouco mais de contraste e cor
                h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
                s = min(1, s * 1.12)
                v = min(1, max(0, (v - 0.5) * 1.08 + 0.5) * f)
                rr, gg, bb = colorsys.hsv_to_rgb(h, s, v)
                c = (int(rr * 255), int(gg * 255), int(bb * 255), a)
                if objeto:
                    borda = any(not (0 <= x + dx < 16 and 0 <= y + dy < 16) and False or
                                (0 <= x + dx < 16 and 0 <= y + dy < 16 and orig[x + dx, y + dy][3] == 0)
                                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)))
                    if borda and lum(c) > 45:
                        c = CONTORNO
                mp[x0 + x, y0 + y] = c
atlas.paste(m, (0, 0))

# ---------------- 2. tiles gerados (colunas 11-15 a partir da linha 9) ----------------
livres = [(9 + r) * 16 + c for r in range(30) for c in range(11, 16)]
ids = {}


def novo(nome, im):
    tid = livres.pop(0)
    atlas.paste(im, ((tid % 16) * 16, (tid // 16) * 16))
    ids[nome] = tid
    return tid


def tinge(im, alvo, so_neutros=False, forca=1.0):
    """Recolore mantendo a textura: a luminancia do pixel vira o brilho da cor alvo."""
    im = im.copy()
    px = im.load()
    ref = sum(lum(px[x, y]) for y in range(16) for x in range(16) if px[x, y][3]) / max(1, sum(1 for y in range(16) for x in range(16) if px[x, y][3]))
    for y in range(16):
        for x in range(16):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            h, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, b / 255)
            if so_neutros and (s > 0.28 or v < 0.35):
                continue
            k = lum((r, g, b)) / ref
            nc = tuple(max(0, min(255, int(alvo[i] * k))) for i in range(3))
            px[x, y] = tuple(int(px[x, y][i] * (1 - forca) + nc[i] * forca) for i in range(3)) + (a,)
    return im


def multiplica(im, f):
    im = im.copy()
    px = im.load()
    for y in range(16):
        for x in range(16):
            r, g, b, a = px[x, y]
            px[x, y] = (min(255, int(r * f[0])), min(255, int(g * f[1])), min(255, int(b * f[2])), a)
    return im


# paredes de tijolo (do quarto) e pisos de madeira por tema
TEMAS = {
    'vinho':  dict(parede=(150, 72, 76), piso=(0.92, 0.78, 0.72)),
    'verde':  dict(parede=(86, 128, 92), piso=(0.74, 0.70, 0.62)),
    'menta':  dict(parede=(150, 196, 184), piso=(1.10, 1.08, 1.06)),
    'azul':   dict(parede=(88, 104, 150), piso=(0.95, 0.90, 0.86)),
    'ocre':   dict(parede=(206, 168, 96), piso=(1.06, 0.96, 0.82)),
    'pedra':  dict(parede=(150, 152, 160), piso=None),
}
for nome, t in TEMAS.items():
    novo('parede_topo_' + nome, tinge(tile(atlas, Q(11)), t['parede'], so_neutros=True))
    novo('parede_' + nome, tinge(tile(atlas, Q(12)), t['parede'], so_neutros=True))
    novo('rodape_' + nome, tinge(tile(atlas, Q(13)), t['parede'], so_neutros=True))
    if t['piso']:
        for k in range(4):
            novo('piso_%s_%d' % (nome, k), multiplica(tile(atlas, Q(20 + k)), t['piso']))
# piso de pedra do escultor com textura (do museu ja texturizado)
for k, tid in enumerate((6, 7, 6, 7)):
    novo('piso_pedra_%d' % k, tile(atlas, tid))

# tapetes persas: o tapete verde do quarto recolorido (5x3)
for nome, cor in (('tapete_vinho', (170, 52, 58)), ('tapete_azul', (58, 82, 150))):
    for r in range(3):
        for c in range(5):
            novo('%s_%d_%d' % (nome, r, c), tinge(tile(atlas, Q(170 + c + 10 * r)), cor, forca=0.85))

# ---------------- 3. desenhos novos ----------------
PRETO = (28, 20, 18, 255)
MAD, MAD_CL, MAD_ES = (122, 74, 44, 255), (156, 100, 62, 255), (86, 50, 30, 255)


def prateleira(itens):
    """Prateleira de parede (32x16) com itens: lista de (x, desenho) onde desenho e uma funcao(px, x)."""
    im = Image.new('RGBA', (32, 16), (0, 0, 0, 0))
    p = im.load()
    for x in range(1, 31):
        p[x, 11] = PRETO
        p[x, 12] = MAD_CL
        p[x, 13] = MAD
        p[x, 14] = PRETO
    for x in (4, 27):                               # suportes
        p[x, 15] = PRETO
        p[x + 1, 15] = MAD_ES
    p[1, 12] = p[1, 13] = p[30, 12] = p[30, 13] = PRETO
    for x, desenho in itens:
        desenho(p, x)
    return im


def frasco(cor):
    def d(p, x):
        cl = tuple(min(255, int(v * 1.35)) for v in cor[:3]) + (255,)
        es = tuple(int(v * 0.7) for v in cor[:3]) + (255,)
        for y in range(5, 11):
            for xx in range(x, x + 5):
                p[xx, y] = PRETO if xx in (x, x + 4) or y == 10 else (cl if xx == x + 1 else (es if xx == x + 3 else cor))
        for xx in range(x + 1, x + 4):
            p[xx, 4] = PRETO
        p[x + 2, 3] = (200, 190, 170, 255)
        p[x + 2, 2] = PRETO
        p[x + 1, 6] = (255, 255, 255, 255)
    return d


def livro(cor, alto=7):
    def d(p, x):
        es = tuple(int(v * 0.7) for v in cor[:3]) + (255,)
        for y in range(11 - alto, 11):
            p[x, y] = PRETO
            p[x + 1, y] = cor
            p[x + 2, y] = es
        for xx in range(x, x + 3):
            p[xx, 11 - alto - 1] = PRETO
        p[x + 1, 11 - alto + 2] = (230, 200, 120, 255)
    return d


def relogio_peq(p, x):
    for y in range(3, 11):
        for xx in range(x, x + 8):
            dx, dy = xx - (x + 3.5), y - 6.5
            d2 = dx * dx + dy * dy
            if d2 <= 16:
                p[xx, y] = PRETO if d2 > 10 else (238, 228, 210, 255)
    p[x + 3, 5] = p[x + 3, 6] = PRETO
    p[x + 4, 6] = PRETO
    p[x + 3, 10] = (200, 160, 60, 255)


def moldura_peq(cor):
    def d(p, x):
        for y in range(3, 11):
            for xx in range(x, x + 7):
                borda = y in (3, 10) or xx in (x, x + 6)
                p[xx, y] = (206, 166, 70, 255) if borda else cor
        for xx in range(x - 1, x + 8):
            p[xx, 2] = PRETO if x - 1 < xx < x + 7 else p[xx, 2]
        p[x + 2, 6] = tuple(min(255, int(v * 1.3)) for v in cor[:3]) + (255,)
    return d


VERM, AZUL, VERDE, AMAR, ROXO = (186, 52, 52, 255), (60, 96, 180, 255), (70, 150, 90, 255), (214, 170, 50, 255), (130, 70, 150, 255)
PRATELEIRAS = {
    'prat_frascos': [(2, frasco(VERDE)), (8, frasco(AZUL)), (14, frasco(VERM)), (20, frasco(AMAR)), (26, frasco(ROXO))],
    'prat_livros': [(2, livro(VERM)), (5, livro(AZUL, 6)), (8, livro(VERDE)), (11, livro(AMAR, 5)), (16, livro(ROXO)),
                    (19, livro(VERM, 6)), (22, livro(AZUL)), (25, livro(VERDE, 5)), (28, livro(AMAR))],
    'prat_relogios': [(2, relogio_peq), (12, relogio_peq), (22, relogio_peq)],
    'prat_molduras': [(3, moldura_peq((90, 130, 170, 255))), (13, moldura_peq((170, 90, 80, 255))),
                      (23, moldura_peq((100, 150, 90, 255)))],
    'prat_vasos': [(3, frasco((60, 80, 150, 255))), (13, relogio_peq), (23, frasco((170, 120, 60, 255)))],
}
for nome, itens in PRATELEIRAS.items():
    im = prateleira(itens)
    novo(nome + '_e', im.crop((0, 0, 16, 16)))
    novo(nome + '_d', im.crop((16, 0, 32, 16)))

# luminaria pendente (16x32): fio + cupula + brilho
lum_im = Image.new('RGBA', (16, 32), (0, 0, 0, 0))
lp = lum_im.load()
for y in range(0, 18):
    lp[7, y] = PRETO
for y in range(18, 24):
    meia = 2 + (y - 18)
    for x in range(8 - meia, 8 + meia):
        borda = x in (8 - meia, 8 + meia - 1) or y == 23
        lp[x, y] = PRETO if borda else ((60, 110, 80, 255) if x < 8 else (44, 84, 60, 255))
for y in range(24, 31):
    for x in range(1, 15):
        d2 = ((x - 7.5) / 7) ** 2 + ((y - 24) / 7) ** 2
        if d2 <= 1:
            lp[x, y] = (255, 230, 150, int(110 * (1 - d2)))
lp[7, 24] = (255, 248, 210, 255)
lp[8, 24] = (255, 248, 210, 255)
novo('luminaria_cima', lum_im.crop((0, 0, 16, 16)))
novo('luminaria_baixo', lum_im.crop((0, 16, 16, 32)))

# caixa registradora (16x16) para o balcao
cx = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
cp = cx.load()
for y in range(4, 14):
    for x in range(2, 14):
        borda = x in (2, 13) or y in (4, 13)
        cp[x, y] = PRETO if borda else ((168, 140, 70, 255) if y < 8 else (140, 112, 52, 255))
for x in range(4, 12):
    cp[x, 2] = PRETO
    cp[x, 3] = (90, 170, 130, 255)
for (x, y) in [(4, 9), (6, 9), (8, 9), (10, 9), (4, 11), (6, 11), (8, 11), (10, 11)]:
    cp[x, y] = (236, 226, 200, 255)
cp[5, 3] = (200, 255, 220, 255)
novo('caixa_registradora', cx)

atlas.save(ATLAS)
json.dump(ids, open(IDS, 'w', encoding='utf-8'), indent=1)
print('atlas dos interiores:', ATLAS, '| tiles gerados:', len(ids))
