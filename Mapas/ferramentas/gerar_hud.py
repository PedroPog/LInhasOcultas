"""
Graficos do HUD do museu e da escuridao do Puzzle Impressionismo.
  assets/hud/hud_relogio.png, hud_quadro.png, hud_espirito.png, hud_ouvido_0/1/2.png  (16x16)
  assets/puzzles/pi_escuro.png  escuridao com o furo da lanterna no centro; grande o bastante para cobrir a tela
                                inteira mesmo encolhida (escala 0,75 no dificil) e com a lanterna no canto.
"""
import math, os
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
HUD = os.path.join(ROOT, 'assets', 'hud')
os.makedirs(HUD, exist_ok=True)

C = (14, 10, 22, 255)            # contorno
OURO, OURO_E = (226, 184, 80, 255), (160, 118, 40, 255)
CREME = (246, 236, 210, 255)


def novo():
    return Image.new('RGBA', (16, 16), (0, 0, 0, 0))


def disco(p, cx, cy, r, cor):
    for y in range(16):
        for x in range(16):
            if (x + 0.5 - cx) ** 2 + (y + 0.5 - cy) ** 2 <= r * r:
                p[x, y] = cor


def contorno(im):
    p = im.load()
    orig = im.copy().load()
    for y in range(16):
        for x in range(16):
            if orig[x, y][3] == 0 and any(0 <= x + a < 16 and 0 <= y + b < 16 and orig[x + a, y + b][3] and orig[x + a, y + b] != C
                                          for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                p[x, y] = C
    return im


# relogio
im = novo(); p = im.load()
disco(p, 8, 8.5, 6.5, OURO_E); disco(p, 8, 8.5, 5.3, CREME)
for y in range(4, 9):
    p[7, y] = C
for x in range(8, 11):
    p[x, 8] = C
p[7, 2] = p[8, 2] = OURO
contorno(im).save(os.path.join(HUD, 'hud_relogio.png'))

# quadro (moldura dourada com paisagem)
im = novo(); p = im.load()
for y in range(2, 14):
    for x in range(1, 15):
        borda = x in (1, 14) or y in (2, 13)
        p[x, y] = OURO if borda else ((70, 110, 190, 255) if y < 8 else (60, 130, 80, 255))
for x in range(2, 14):
    p[x, 12] = OURO_E
disco(p, 10.5, 5.5, 1.6, (250, 230, 140, 255))
for x, y in ((4, 8), (5, 7), (6, 6), (7, 7), (8, 8)):
    p[x, y] = (40, 80, 50, 255)
contorno(im).save(os.path.join(HUD, 'hud_quadro.png'))

# espirito (fantasminha)
im = novo(); p = im.load()
disco(p, 8, 6.5, 5, (214, 236, 255, 255))
for y in range(6, 14):
    for x in range(3, 13):
        if y < 12 or (x + (y % 2)) % 3 != 0:
            p[x, y] = (214, 236, 255, 255) if x < 10 else (170, 200, 240, 255)
p[6, 6] = p[10, 6] = C
p[6, 7] = p[10, 7] = C
contorno(im).save(os.path.join(HUD, 'hud_espirito.png'))


# orelha + ondas de som (0: silencio, 1: ouviu, 2: perseguicao)
def orelha(nivel):
    im = novo(); p = im.load()
    PELE, PELE_E = (222, 176, 140, 255), (176, 128, 98, 255)
    for y in range(3, 14):
        for x in range(2, 8):
            if ((x - 5) / 3.2) ** 2 + ((y - 7.5) / 5.2) ** 2 <= 1:
                p[x, y] = PELE
    for (x, y) in ((4, 6), (5, 6), (5, 7), (5, 8), (4, 9), (4, 10)):
        p[x, y] = PELE_E
    cor = [(120, 120, 140, 255), (246, 200, 70, 255), (236, 64, 64, 255)][nivel]
    ondas = [1, 2, 3][nivel]
    for k in range(ondas):
        r = 3 + k * 2.4
        for a in range(-50, 51, 6):
            x = int(round(7 + r * math.cos(math.radians(a))))
            y = int(round(8 + r * math.sin(math.radians(a))))
            if 0 <= x < 16 and 0 <= y < 16:
                p[x, y] = cor
    return contorno(im)


for n in range(3):
    orelha(n).save(os.path.join(HUD, 'hud_ouvido_%d.png' % n))

# escuridao do Puzzle Impressionismo: furo de ~73 px de raio no centro, borda suave
W, H = 1800, 1100
R0, R1 = 62, 80
esc = Image.new('RGBA', (W, H), (4, 4, 10, 245))
px = esc.load()
cx, cy = W // 2, H // 2
for y in range(cy - R1 - 2, cy + R1 + 3):
    for x in range(cx - R1 - 2, cx + R1 + 3):
        d = math.hypot(x - cx, y - cy)
        if d < R1:
            a = 0 if d <= R0 else int(245 * ((d - R0) / (R1 - R0)) ** 1.5)
            px[x, y] = (4, 4, 10, a)
esc.save(os.path.join(ROOT, 'assets', 'puzzles', 'pi_escuro.png'))
print('hud e escuridao gerados; origem da escuridao =', (cx, cy))
