"""
Retrato (busto) da Camila com expressoes, a partir do rosto desenhado pela equipe:
  base do rosto: assets/retratos/base/camila_rosto_ref.png (64x64)
  roupa: a do sprite (jaqueta escura + camisa cinza), com acabamento no estilo do retrato do vigia
Saida: assets/retratos/camila_<emocao>.png (160x160: desenho de 80x80 ampliado 2x + detalhes finos em 160)
Emocoes: normal, feliz, triste, surpresa, preocupada, brava, pensativa, determinada
"""
import math, os
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
REF = os.path.join(ROOT, 'assets', 'retratos', 'base', 'camila_rosto_ref.png')
OUT = os.path.join(ROOT, 'assets', 'retratos')
N, K = 80, 2                 # canvas logico 80x80, ampliado 2x
DX, DY = 8, 4                # onde o rosto 64x64 entra no canvas de 80

PELE, PELE_S, PELE_L = (193, 151, 121), (171, 129, 99), (210, 165, 132)
PELE_SS = (150, 108, 82)
CAB = {'d': (22, 8, 5), 'h': (48, 21, 15), 'l': (70, 39, 31), 'x': (31, 10, 7)}
CAB_BRILHO, CAB_BRILHO2 = (104, 62, 45), (132, 84, 62)
CONT = (12, 12, 10)
JAQ = [(16, 16, 24), (24, 24, 34), (32, 32, 48), (44, 44, 68), (62, 62, 94)]
CAMISA = [(118, 116, 120), (146, 143, 146), (170, 168, 170), (196, 194, 196)]
IRIS = [(31, 10, 7), (56, 26, 17), (88, 48, 31), (120, 72, 46)]
PUPILA, BRANCO, BRANCO_S = (10, 5, 3), (246, 242, 238), (214, 204, 198)
LABIO, LABIO_D, LABIO_L, DENTE = (168, 96, 84), (118, 58, 50), (206, 140, 122), (250, 248, 244)
RUBOR = (226, 132, 118)
LAGRIMA, LAGRIMA_L = (120, 180, 240), (215, 238, 255)
VAZIO = (0, 0, 0, 0)


def mistura(a, b, t):
    return tuple(int(round(a[i] * (1 - t) + b[i] * t)) for i in range(3))


class Tela:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.px = [[VAZIO] * w for _ in range(h)]

    def get(self, x, y):
        return self.px[y][x] if 0 <= x < self.w and 0 <= y < self.h else VAZIO

    def put(self, x, y, c, alfa=1.0):
        if not (0 <= x < self.w and 0 <= y < self.h):
            return
        if len(c) == 3:
            c = c + (255,)
        if alfa < 1 and self.px[y][x][3]:
            c = mistura(self.px[y][x], c, alfa) + (255,)
        self.px[y][x] = c

    def img(self):
        im = Image.new('RGBA', (self.w, self.h))
        im.putdata([c for linha in self.px for c in linha])
        return im


def base_80():
    ref = Image.open(REF).convert('RGBA')
    t = Tela(N, N)
    for y in range(64):
        for x in range(64):
            c = ref.getpixel((x, y))
            if c[3] == 0:
                continue
            rgb = c[:3]
            # tira olhos, sobrancelhas e boca do desenho (sao redesenhados por emocao)
            feicao = (32 <= y <= 40 and 19 <= x <= 45) or (47 <= y <= 50 and 29 <= x <= 35)
            if feicao and rgb not in CAB.values():
                rgb = PELE
            t.put(x + DX, y + DY, rgb)

    # ---- roupa (jaqueta + camisa), do pescoco para baixo ----
    for y in range(62, N):
        meia = min(38, 9 + (y - 62) * 2.6)
        for x in range(int(40 - meia), int(40 + meia) + 1):
            k = (x - 40) / max(meia, 1)
            c = JAQ[2]
            if k > 0.45:
                c = JAQ[1]
            if k > 0.8:
                c = JAQ[0]
            if k < -0.6:
                c = JAQ[3]
            t.put(x, y, c)
    for y in range(61, N):                    # camisa em V
        meia = max(0, 8.5 - (y - 61) * 0.5)
        for x in range(int(40 - meia), int(40 + meia) + 1):
            c = CAMISA[2] if x < 38 else (CAMISA[1] if x < 42 else CAMISA[0])
            t.put(x, y, c)
    for y in range(61, 66):                   # pescoco aparecendo no decote
        meia = max(0, 4.5 - (y - 61) * 1.1)
        for x in range(int(40 - meia), int(40 + meia) + 1):
            t.put(x, y, PELE_S if y < 63 else PELE)
    for y in range(61, N):                    # lapelas da jaqueta
        for s in (-1, 1):
            x = int(round(40 + s * (9 - (y - 61) * 0.5)))
            t.put(x, y, JAQ[4] if s < 0 else JAQ[3])
            t.put(x + s, y, JAQ[3] if s < 0 else JAQ[2])
            t.put(x - s, y, CONT)
    for y in range(60, N):                    # contorno da roupa
        for x in range(N):
            c = t.get(x, y)
            if c[3] and c[:3] in JAQ and any(t.get(a, b)[3] == 0 for a, b in ((x - 1, y), (x + 1, y), (x, y - 1))):
                t.put(x, y, CONT)
    return t


def amplia(t):
    g = Tela(N * K, N * K)
    for y in range(N):
        for x in range(N):
            c = t.get(x, y)
            for a in range(K):
                for b in range(K):
                    g.px[y * K + b][x * K + a] = c
    return g


def acabamento(g):
    """Detalhe fino em 160: fios de luz no cabelo, pele suavizada, luz no rosto e dobras da jaqueta."""
    W = g.w
    orig = [linha[:] for linha in g.px]
    for y in range(1, W - 1):
        for x in range(1, W - 1):
            if orig[y][x][3] == 0:
                continue
            c = orig[y][x][:3]
            if c == CAB['l']:
                if x % 2 == 0 and y % 2 == 0:
                    g.put(x, y, CAB_BRILHO)
                if x % 2 == 0 and y % 2 == 0 and orig[y - 2][x][:3] != CAB['l'] and y < 80:
                    g.put(x, y, CAB_BRILHO2)
            elif c == CAB['h'] and orig[y - 1][x][:3] == CAB['d'] and y % 2 == 0:
                g.put(x, y, mistura(CAB['h'], CAB['l'], 0.5))
            if c == PELE and orig[y - 1][x][:3] == PELE_S:
                g.put(x, y, mistura(PELE, PELE_S, 0.5))
            if c in JAQ and c != JAQ[0] and (x * 3 + y) % 23 == 0 and y > 135:
                g.put(x, y, JAQ[max(0, JAQ.index(c) - 1)])
    for (cx, cy, r, cor, a) in [(50, 98, 6, PELE_L, 0.18), (81, 114, 9, PELE_S, 0.12)]:
        for y in range(int(cy - r), int(cy + r) + 1):
            for x in range(int(cx - r), int(cx + r) + 1):
                if (x - cx) ** 2 + (y - cy) ** 2 <= r * r and g.get(x, y)[:3] in (PELE, mistura(PELE, PELE_S, 0.5)):
                    g.put(x, y, cor, a)
    for x in range(64, 99):
        for y in range(118, 124):
            if g.get(x, y)[:3] in (PELE, PELE_S):
                g.put(x, y, PELE_SS, 0.35)


# ------------------------------------------------------------- feicoes (coordenadas em 160)
OLHOS = (63, 97)      # centro de cada olho
Y_PALP = 80           # linha da palpebra de cima
BOCA = (81, 104)


def olho(g, cx, lado, dx=0, dy=0, abre=0, fecha=0):
    """abre > 0 arregala (sobe a palpebra), fecha > 0 abaixa a palpebra."""
    top = Y_PALP - 1 - abre + fecha
    fundo = 88 + (1 if abre else 0)
    for y in range(top + 2, fundo + 1):
        meia = 6 if top + 3 <= y <= fundo - 1 else 5
        for x in range(cx - meia, cx + meia):
            g.put(x, y, BRANCO if y < fundo - 1 else BRANCO_S)
    larg = 6 if abre else 8
    ix0, iy0 = cx - larg // 2 + dx, top + 1 + dy
    for y in range(iy0, fundo + 1):
        for x in range(ix0, ix0 + larg):
            if y < top + 2:
                continue
            if (x in (ix0, ix0 + larg - 1)) and y in (iy0, fundo):
                continue
            k = min(3, (y - iy0) * 4 // max(1, (fundo - iy0 + 1)))
            g.put(x, y, IRIS[k])
    pr = 1 if abre else 2
    meio = ix0 + larg // 2
    for y in range(iy0 + 2, min(fundo, iy0 + 3 + pr * 2)):
        for x in range(meio - pr, meio + pr):
            g.put(x, y, PUPILA)
    by = max(top + 2, iy0 + 1)
    for (a, b) in ((1, 0), (2, 0), (1, 1), (2, 1)):
        g.put(ix0 + a, by + b, BRANCO)
    g.put(ix0 + larg - 2, fundo - 1, BRANCO, 0.85)
    for x in range(cx - 7, cx + 7):
        g.put(x, top, CONT)
        g.put(x, top + 1, CONT)
    fora = cx - 8 if lado < 0 else cx + 7
    g.put(fora, top, CONT)
    g.put(fora, top - 1, CONT)
    g.put(fora + lado, top - 2, CONT)
    g.put(fora, top + 1, CONT)
    for x in range(cx - 5, cx + 5):
        g.put(x, fundo + 1, (140, 96, 74))
    for x in range(cx - 5, cx + 5):
        g.put(x, top - 3, PELE_S)


def olho_feliz(g, cx, lado):
    for x in range(cx - 5, cx + 5):
        y = 84 - int(3.2 * math.sin(math.pi * (x - (cx - 5)) / 9))
        g.put(x, y, CONT)
        g.put(x, y + 1, CONT)
    fora = cx - 6 if lado < 0 else cx + 5
    g.put(fora, 85, CONT)
    g.put(fora + lado, 84, CONT)


def sobrancelha(g, cx, lado, dentro=0, fora=0, y=72):
    """dentro/fora: quanto a ponta de dentro/fora sobe (+) ou desce (-)."""
    for i in range(12):
        x = cx - 6 + i if lado < 0 else cx + 5 - i
        t = i / 11
        arco = -2.0 * math.sin(math.pi * t) * (1 if dentro >= 0 else 0.4)
        yy = int(round(y + arco - (fora * (1 - t) + dentro * t)))
        esp = 3 if 2 < i < 9 else 2
        for k in range(esp):
            g.put(x, yy + k, CAB['d'] if k == 0 else CAB['h'])


def boca(g, forma):
    cx, cy = BOCA
    if forma == 'neutra':
        for x in range(cx - 4, cx + 5):
            g.put(x, cy, LABIO if abs(x - cx) < 3 else LABIO_D)
        for x in range(cx - 2, cx + 3):
            g.put(x, cy + 2, LABIO_L, 0.7)
    elif forma == 'sorriso':
        for x in range(cx - 7, cx + 8):
            yy = cy - 1 + int(round(2.5 * math.sin(math.pi * (x - (cx - 7)) / 14)))
            g.put(x, yy - 1, LABIO_D)
            for k in range(0, max(0, yy - (cy - 1))):
                g.put(x, cy - 1 + k, DENTE if k < 2 else (190, 80, 84))
        for x in range(cx - 3, cx + 4):
            g.put(x, cy + 3, LABIO_D)
        g.put(cx - 8, cy - 3, LABIO_D)
        g.put(cx + 8, cy - 3, LABIO_D)
    elif forma == 'triste':
        for x in range(cx - 5, cx + 6):
            yy = cy + 1 - int(round(1.6 * math.sin(math.pi * (x - (cx - 5)) / 10)))
            g.put(x, yy, LABIO_D if abs(x - cx) > 3 else LABIO)
    elif forma == 'o':
        for y in range(cy - 3, cy + 4):
            for x in range(cx - 3, cx + 4):
                d = ((x - cx) / 3.2) ** 2 + ((y - cy) / 3.6) ** 2
                if d <= 1:
                    g.put(x, y, LABIO_D if d > 0.55 else (70, 26, 24))
    elif forma == 'tensa':
        for x in range(cx - 5, cx + 6):
            g.put(x, cy, LABIO_D)
            g.put(x, cy + 1, DENTE if abs(x - cx) < 4 else LABIO_D)
            g.put(x, cy + 2, LABIO_D)
        g.put(cx - 6, cy + 2, LABIO_D)
        g.put(cx + 6, cy + 2, LABIO_D)
    elif forma == 'ondulada':
        for x in range(cx - 5, cx + 6):
            g.put(x, cy + int(round(1.2 * math.sin((x - cx) * 1.1))), LABIO_D)
    elif forma == 'lado':
        for x in range(cx - 1, cx + 6):
            g.put(x, cy, LABIO_D if x > cx + 3 else LABIO)
        g.put(cx + 6, cy - 1, LABIO_D)
    elif forma == 'firme':
        for x in range(cx - 5, cx + 6):
            g.put(x, cy, LABIO_D)
        g.put(cx + 6, cy - 1, LABIO_D)
        for x in range(cx - 2, cx + 3):
            g.put(x, cy + 2, LABIO_L, 0.6)


def rubor(g, forte=0.45):
    for cx in OLHOS:
        for y in range(92, 98):
            for x in range(cx - 7, cx + 7):
                if ((x - cx) / 7) ** 2 + ((y - 95) / 3) ** 2 <= 1 and g.get(x, y)[:3] != CONT:
                    g.put(x, y, RUBOR, forte)
        for k in range(3):
            g.put(cx - 4 + 3 * k, 94, (200, 100, 92), 0.6)
            g.put(cx - 5 + 3 * k, 95, (200, 100, 92), 0.6)


def lagrima(g, cx):
    for k, y in enumerate(range(89, 99)):
        x = cx + 5 + (1 if k > 4 else 0)
        g.put(x, y, LAGRIMA_L if k < 2 else LAGRIMA)
        g.put(x + 1, y, LAGRIMA, 0.6)


def suor(g):
    for y in range(60, 72):
        for x in range(112, 122):
            d = ((x - 116.5) / 3.6) ** 2 + ((y - 68) / 4) ** 2
            topo = y < 65 and abs(x - 116.5) < (y - 59) * 0.7
            if d <= 1 or topo:
                g.put(x, y, LAGRIMA_L if (x < 116 and y < 68) else LAGRIMA)
    for (x, y) in [(116, 59), (117, 59), (113, 66), (120, 66), (113, 70), (120, 70), (115, 72), (118, 72)]:
        g.put(x, y, (40, 90, 160))


def braveza(g):
    for (x, y) in [(112, 60), (113, 61), (114, 62), (118, 60), (117, 61), (116, 62), (112, 66), (113, 65), (114, 64),
                   (118, 66), (117, 65), (116, 64)]:
        g.put(x, y, (210, 50, 50))


L, R = -1, 1
EMOCOES = {
    'normal':      lambda g: (olho(g, OLHOS[0], L), olho(g, OLHOS[1], R), sobrancelha(g, OLHOS[0], L), sobrancelha(g, OLHOS[1], R), boca(g, 'neutra')),
    'feliz':       lambda g: (olho_feliz(g, OLHOS[0], L), olho_feliz(g, OLHOS[1], R), sobrancelha(g, OLHOS[0], L, 1, 1, 70), sobrancelha(g, OLHOS[1], R, 1, 1, 70), boca(g, 'sorriso'), rubor(g)),
    'triste':      lambda g: (olho(g, OLHOS[0], L, dy=1, fecha=2), olho(g, OLHOS[1], R, dy=1, fecha=2), sobrancelha(g, OLHOS[0], L, 4, -1), sobrancelha(g, OLHOS[1], R, 4, -1), boca(g, 'triste'), lagrima(g, OLHOS[1])),
    'surpresa':    lambda g: (olho(g, OLHOS[0], L, abre=2), olho(g, OLHOS[1], R, abre=2), sobrancelha(g, OLHOS[0], L, 2, 2, 68), sobrancelha(g, OLHOS[1], R, 2, 2, 68), boca(g, 'o')),
    'preocupada':  lambda g: (olho(g, OLHOS[0], L, dx=-1), olho(g, OLHOS[1], R, dx=-1), sobrancelha(g, OLHOS[0], L, 3, 0), sobrancelha(g, OLHOS[1], R, 3, 0), boca(g, 'ondulada'), suor(g)),
    'brava':       lambda g: (olho(g, OLHOS[0], L, fecha=2), olho(g, OLHOS[1], R, fecha=2), sobrancelha(g, OLHOS[0], L, -4, 1, 74), sobrancelha(g, OLHOS[1], R, -4, 1, 74), boca(g, 'tensa'), braveza(g)),
    'pensativa':   lambda g: (olho(g, OLHOS[0], L, dx=2, dy=-1), olho(g, OLHOS[1], R, dx=2, dy=-1), sobrancelha(g, OLHOS[0], L), sobrancelha(g, OLHOS[1], R, -1, 2, 70), boca(g, 'lado')),
    'determinada': lambda g: (olho(g, OLHOS[0], L, fecha=1), olho(g, OLHOS[1], R, fecha=1), sobrancelha(g, OLHOS[0], L, -2, 0, 73), sobrancelha(g, OLHOS[1], R, -2, 0, 73), boca(g, 'firme')),
}

if __name__ == '__main__':
    g0 = amplia(base_80())
    acabamento(g0)
    for nome, f in EMOCOES.items():
        g = Tela(g0.w, g0.h)
        g.px = [linha[:] for linha in g0.px]
        f(g)
        g.img().save(os.path.join(OUT, 'camila_%s.png' % nome))
    print('retratos em', OUT)
