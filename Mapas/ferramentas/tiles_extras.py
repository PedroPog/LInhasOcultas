"""
Desenha tiles extras na area vazia do Mapas/mapas_oficial/cidade_atlas.png (copia de Smaug 1/Tilemap/cidadePequena.png).
Pode rodar de novo sem problema: so reescreve estes tiles.

  520 asfalto liso            521 asfalto liso (variacao)
  522 asfalto c/ faixa branca em cima   523 asfalto c/ faixa branca embaixo
  524 asfalto c/ faixa dupla amarela    525 faixa de pedestres
  526 calcada c/ meio-fio embaixo       527 calcada c/ meio-fio em cima
  540 541 542  banco visto de costas (3 tiles)
  560/580/600  banco de lado, encosto a oeste (olha p/ leste)   - coluna de 3 tiles
  561/581/601  banco de lado, encosto a leste (olha p/ oeste)
  620 621 622 / 640 641 642 / 660 661 662  canteiro de grama organico (cantos, bordas e miolo)
"""
import os, random
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ATLAS = os.path.normpath(os.path.join(AQUI, '..', 'mapas_oficial', 'cidade_atlas.png'))
im = Image.open(ATLAS).convert('RGBA')
rnd = random.Random(5)

PRETO = (0, 0, 0, 255)
SOMBRA = (0, 0, 0, 110)
MAD_CL, MAD, MAD_ESC, MAD_ESC2, MAD_ESC3 = (114, 65, 48, 255), (97, 57, 43, 255), (84, 48, 36, 255), (70, 43, 33, 255), (57, 35, 27, 255)
METAL, METAL_CL = (57, 57, 57, 255), (88, 88, 92, 255)
ASF = (84, 84, 86, 255)
ASF_VAR = [(78, 78, 80, 255), (90, 90, 92, 255), (74, 74, 76, 255)]
BRANCO, BRANCO2 = (232, 232, 226, 255), (205, 205, 200, 255)
AMARELO, AMARELO2 = (240, 198, 48, 255), (196, 156, 30, 255)
GUIA_TOPO, GUIA_TOPO2, GUIA_FACE, SARJETA = (222, 216, 206, 255), (206, 199, 189, 255), (146, 140, 130, 255), (58, 58, 62, 255)


def origem(tid):
    return (tid % 20) * 16, (tid // 20) * 16


def limpa(tid):
    x0, y0 = origem(tid)
    for y in range(16):
        for x in range(16):
            im.putpixel((x0 + x, y0 + y), (0, 0, 0, 0))


def px(tid, x, y, cor):
    x0, y0 = origem(tid)
    im.putpixel((x0 + x, y0 + y), cor)


def asfalto(tid, prob=0.08):
    for y in range(16):
        for x in range(16):
            px(tid, x, y, rnd.choice(ASF_VAR) if rnd.random() < prob else ASF)


def copia(dst, src):
    sx, sy = origem(src)
    dx, dy = origem(dst)
    im.paste(im.crop((sx, sy, sx + 16, sy + 16)), (dx, dy))


# ---- pista ----
asfalto(520)
asfalto(521, 0.16)
asfalto(522)
for x in range(16):
    px(522, x, 3, BRANCO); px(522, x, 4, BRANCO2)
asfalto(523)
for x in range(16):
    px(523, x, 11, BRANCO); px(523, x, 12, BRANCO2)
asfalto(524)
for x in range(16):
    for y in (5, 9):
        px(524, x, y, AMARELO); px(524, x, y + 1, AMARELO2)
asfalto(525)
for y in range(16):
    for x in list(range(1, 7)) + list(range(9, 15)):
        px(525, x, y, BRANCO if y % 8 else BRANCO2)

# ---- calcada com meio-fio ----
copia(526, 342)
for x in range(16):
    px(526, x, 11, GUIA_TOPO); px(526, x, 12, GUIA_TOPO2)
    px(526, x, 13, GUIA_FACE); px(526, x, 14, GUIA_FACE); px(526, x, 15, SARJETA)
copia(527, 343)
for x in range(16):
    px(527, x, 0, SARJETA); px(527, x, 1, GUIA_FACE); px(527, x, 2, GUIA_FACE)
    px(527, x, 3, GUIA_TOPO); px(527, x, 4, GUIA_TOPO2)

# ---- banco de costas (48x16) ----
banco = Image.new('RGBA', (48, 16), (0, 0, 0, 0))
b = banco.load()
for x in range(3, 46):            # sombra no chao
    for y in (13, 14):
        b[x, y] = SOMBRA
for x in range(2, 46):
    b[x, 2] = PRETO               # assento (aparece atras do encosto)
    b[x, 3] = MAD_CL
    b[x, 4] = MAD_ESC
    b[x, 5] = PRETO
    b[x, 6] = MAD_CL              # encosto (frente para quem olha)
    b[x, 7] = MAD_CL if x % 12 else MAD
    b[x, 8] = MAD
    b[x, 9] = MAD_ESC2
    b[x, 10] = MAD_ESC3
    b[x, 11] = PRETO
for y in range(2, 12):
    b[2, y] = PRETO
    b[45, y] = PRETO
for lx in (6, 39):                 # pes de metal
    for y in range(11, 15):
        b[lx, y] = PRETO
        b[lx + 1, y] = METAL_CL if y < 13 else METAL
        b[lx + 2, y] = METAL
        b[lx + 3, y] = PRETO
for k, tid in enumerate((540, 541, 542)):
    limpa(tid)
    x0, y0 = origem(tid)
    im.alpha_composite(banco.crop((k * 16, 0, k * 16 + 16, 16)), (x0, y0))


# ---- banco de lado (16x48): encosto a oeste ----
def banco_lado():
    s = Image.new('RGBA', (16, 48), (0, 0, 0, 0))
    p = s.load()
    for y in range(4, 47):        # sombra a direita e embaixo
        p[13, y] = SOMBRA
        p[14, y] = SOMBRA
    for x in range(3, 15):
        p[x, 46] = SOMBRA
    for y in range(2, 46):
        p[2, y] = PRETO           # encosto
        p[3, y] = MAD_CL
        p[4, y] = MAD
        p[5, y] = MAD_ESC3
        p[6, y] = PRETO
        p[7, y] = MAD_CL          # assento (tabuas no comprimento)
        p[8, y] = MAD_CL if y % 11 else MAD
        p[9, y] = MAD
        p[10, y] = MAD_CL
        p[11, y] = MAD_ESC2
        p[12, y] = PRETO
    for x in range(2, 13):
        p[x, 2] = PRETO
        p[x, 45] = PRETO
    for sy in (7, 40):            # suportes de metal
        for x in range(3, 12):
            p[x, sy] = METAL
        p[12, sy] = PRETO
    return s


lado = banco_lado()
lado_espelho = lado.transpose(Image.FLIP_LEFT_RIGHT)
# a sombra deve continuar caindo para a direita: refaz no espelho
le = lado_espelho.load()
for y in range(48):
    for x in (1, 2):
        if le[x, y] == SOMBRA:
            le[x, y] = (0, 0, 0, 0)
for y in range(4, 47):
    le[14, y] = SOMBRA
for col, img in ((0, lado), (1, lado_espelho)):
    for k, tid in enumerate((560 + col, 580 + col, 600 + col)):
        limpa(tid)
        x0, y0 = origem(tid)
        im.alpha_composite(img.crop((0, k * 16, 16, k * 16 + 16)), (x0, y0))

# ---- canteiro de grama organico sobre a calcada (9 pecas, ids 620..622 / 640..642 / 660..662) ----
# Usado como "9-slice": cantos, bordas e miolo. Borda ondulada (periodo de 16 px, entao as bordas emendam).
import math
GRAMA, GRAMA_CL, GRAMA_ESC, CONTORNO = (40, 132, 94, 255), (88, 185, 124, 255), (30, 104, 74, 255), (26, 82, 60, 255)
piso = [im.crop((origem(t)[0], origem(t)[1], origem(t)[0] + 16, origem(t)[1] + 16)) for t in (342, 343)]
N = 48
INSET = 3


def onda(t):
    return (0.9 * math.sin(2 * math.pi * t / 16 + 0.7) + 0.7 * math.sin(2 * math.pi * 2 * t / 16 + 2.1)
            + 0.45 * math.sin(2 * math.pi * 3 * t / 16 + 0.4))


def dist_borda(x, y):
    # distancia ate a borda do canvas, com cantos arredondados
    dx = min(x + 0.5, N - x - 0.5)
    dy = min(y + 0.5, N - y - 0.5)
    r = 13
    if dx < r and dy < r:
        return r - math.hypot(r - dx, r - dy)
    return min(dx, dy)


def limite(x, y):
    dx = min(x + 0.5, N - x - 0.5)
    dy = min(y + 0.5, N - y - 0.5)
    return INSET + (onda(x) if dy < dx else onda(y + 5))


cv = Image.new('RGBA', (N, N))
cp = cv.load()
for y in range(N):
    for x in range(N):
        cp[x, y] = piso[((x // 16) + (y // 16)) % 2].getpixel((x % 16, y % 16))
dentro = [[dist_borda(x, y) > limite(x, y) for x in range(N)] for y in range(N)]
for y in range(N):
    for x in range(N):
        if dentro[y][x]:
            borda = any(not dentro[yy][xx] for yy, xx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1))
                        if 0 <= yy < N and 0 <= xx < N)
            if borda:
                cp[x, y] = CONTORNO
            else:
                h = (x * 7 + y * 13 + (x * y) % 5) % 37
                cp[x, y] = GRAMA_CL if h == 0 else (GRAMA_ESC if h == 9 else GRAMA)
        else:
            # sombra da grama na calcada, logo abaixo da borda de baixo
            if y > 0 and dentro[y - 1][x] and y > N // 2:
                r, g, b, a = cp[x, y]
                cp[x, y] = (int(r * 0.82), int(g * 0.82), int(b * 0.82), 255)
# folhinhas de grama passando da borda
for (bx, by) in [(5, 3), (13, 2), (21, 4), (29, 2), (37, 3), (44, 6), (2, 14), (3, 30), (45, 19), (44, 37),
                 (9, 45), (19, 44), (27, 45), (36, 44)]:
    for k in range(2):
        yy = by + (k if by < N // 2 else -k)
        if 0 <= yy < N and not dentro[yy][bx]:
            cp[bx, yy] = GRAMA_ESC
for r in range(3):
    for c in range(3):
        tid = 620 + 20 * r + c
        x0, y0 = origem(tid)
        im.paste(cv.crop((c * 16, r * 16, c * 16 + 16, r * 16 + 16)), (x0, y0))

im.save(ATLAS)
print('tiles extras gravados em', ATLAS)
