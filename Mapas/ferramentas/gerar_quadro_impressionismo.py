"""
Quadro do Puzzle Impressionismo (assets/puzzles/pi_fundo.png, 640x360) em pixel art:
ceu em redemoinhos no estilo Van Gogh, uma explosao de luz no meio espirrando estilhacos azuis e o lago
do quadro antigo refletindo tudo. Pintado a 296x156 com pinceladas curtas que seguem um campo de fluxo,
depois ampliado 2x e colocado dentro da moldura do quadro antigo.

O numero do enigma e desenhado por cima em pinceladas DOURADAS claras (cor no evento do puzzle), por isso o
dourado do quadro e um ocre mais escuro: o numero continua aparecendo.
"""
import math, os, random
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
SAIDA = os.path.join(ROOT, 'assets', 'puzzles', 'pi_fundo.png')
MOLDURA = os.path.join(ROOT, 'assets', 'puzzles', 'base', 'pi_fundo_moldura.png')
MINI = os.path.join(ROOT, 'assets', 'puzzles', 'quadro_impressionista_mapa.png')        # quadrinho na parede do museu
MINI_MOLDURA = os.path.join(ROOT, 'assets', 'puzzles', 'base', 'quadro_impressionista_mapa_moldura.png')
W, H = 296, 156
HORIZONTE = 104
EXP = (150, 62)                      # centro da explosao
rnd = random.Random(1890)

AZUL = [(14, 20, 58), (22, 34, 92), (34, 52, 130), (48, 74, 166), (70, 102, 196), (104, 136, 214)]
ROXO = [(52, 40, 110), (78, 60, 150)]
OCRE = [(96, 64, 26), (128, 90, 34), (154, 112, 44), (172, 128, 56)]   # mais escuro que o dourado do numero
CREME = [(232, 222, 190), (248, 242, 222), (255, 252, 240)]
LAGO = [(16, 28, 66), (26, 44, 98), (38, 64, 128), (58, 90, 156)]
VERDE = [(18, 40, 40), (28, 62, 52), (40, 84, 64)]

# redemoinhos: (x, y, raio, sentido)
REDEMOINHOS = [(40, 26, 22, 1), (96, 14, 14, -1), (232, 24, 20, 1), (272, 70, 16, -1), (26, 78, 16, -1),
               (198, 92, 12, 1), (70, 60, 12, 1), (258, 8, 10, -1)]


def fluxo(x, y):
    vx, vy = 1.0, 0.15 * math.sin(x * 0.05)          # vento para a direita, ondulado
    for cx, cy, r, s in REDEMOINHOS:
        dx, dy = x - cx, y - cy
        d = math.hypot(dx, dy) + 1e-6
        w = math.exp(-((d - r * 0.7) / (r * 0.9)) ** 2) * 2.4
        vx += -dy / d * s * w
        vy += dx / d * s * w
    dx, dy = x - EXP[0], y - EXP[1]
    d = math.hypot(dx, dy) + 1e-6
    w = math.exp(-(d / 40) ** 2) * 3.0                # raios saindo da explosao
    vx += dx / d * w
    vy += dy / d * w
    n = math.hypot(vx, vy) + 1e-6
    return vx / n, vy / n


def cor_ceu(x, y):
    d_exp = math.hypot(x - EXP[0], (y - EXP[1]) * 1.2)
    if d_exp < 10:
        return rnd.choice(CREME)
    if d_exp < 20 and rnd.random() < 0.6 - d_exp / 40:
        return rnd.choice(CREME[:1] + OCRE[2:])
    for cx, cy, r, s in REDEMOINHOS:
        d = math.hypot(x - cx, y - cy)
        if abs(d - r * 0.75) < r * 0.28 or d < r * 0.22:
            if rnd.random() < 0.8:
                return rnd.choice(OCRE[1:])
        if d < r * 1.1 and rnd.random() < 0.25:
            return rnd.choice(OCRE[:2])
    # faixas de vento ocre atravessando o ceu (como na referencia)
    if abs(y - (38 + 10 * math.sin(x * 0.045))) < 3.5 and rnd.random() < 0.55:
        return rnd.choice(OCRE[:3])
    k = min(len(AZUL) - 1, max(0, int(5.2 - y / 22 + rnd.uniform(-1.2, 1.2))))
    return rnd.choice(ROXO) if rnd.random() < 0.12 else AZUL[k]


def pincelada(img, x, y, cor, comp, dirx, diry, sombra=True):
    p = img.load()
    esc = tuple(max(0, int(c * 0.72)) for c in cor)
    for t in range(comp):
        px, py = int(round(x + dirx * t)), int(round(y + diry * t))
        if 0 <= px < W and 0 <= py < H:
            p[px, py] = cor
            if sombra and 0 <= py + 1 < H and t % 2 == 0:
                p[px, py + 1] = esc


# ---------------- a cabine azul (homenagem a TARDIS) partida ao meio pela explosao ----------------
CAB = [(12, 18, 60), (30, 54, 150), (46, 84, 196), (74, 118, 226), (132, 170, 246)]   # mais vivo que o ceu
CONT = (6, 8, 24)
LUZ, LUZ2 = (255, 246, 196), (238, 214, 140)
PLACA = (232, 230, 216)


def cabine():
    """Frente da cabine 36x62 (pixel art)."""
    w, h = 36, 62
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    p = im.load()

    def ret(x0, y0, x1, y1, cor):
        for y in range(y0, y1):
            for x in range(x0, x1):
                if 0 <= x < w and 0 <= y < h:
                    p[x, y] = cor + (255,)

    ret(15, 0, 21, 4, LUZ2)                 # lanterna do topo
    ret(16, 1, 20, 3, LUZ)
    ret(14, 4, 22, 5, CAB[2])
    ret(6, 5, 30, 7, CAB[3])                # telhado em degraus
    ret(3, 7, 33, 10, CAB[3])
    ret(4, 7, 32, 8, CAB[4])
    ret(2, 10, 34, 62, CAB[2])              # corpo
    ret(2, 11, 34, 16, CONT)                # faixa do letreiro
    for x in range(6, 30, 2):
        p[x, 13] = (210, 215, 230, 255)     # letrinhas (sem texto legivel)
    for x in (2, 17, 18, 33):               # colunas
        ret(x, 10, x + 1, 62, CAB[1])
    ret(3, 10, 5, 62, CAB[4])               # luz na quina
    for px0 in (6, 20):                      # duas portas com janelas 2x3 acesas
        ret(px0, 18, px0 + 10, 31, CONT)
        for gy in range(3):
            for gx in range(2):
                ret(px0 + 1 + gx * 5, 19 + gy * 4, px0 + 5 + gx * 5, 22 + gy * 4, LUZ if gy < 2 else LUZ2)
        for k in range(3):                   # paineis de baixo
            ret(px0, 33 + k * 9, px0 + 10, 40 + k * 9, CAB[1])
            ret(px0 + 1, 34 + k * 9, px0 + 9, 39 + k * 9, CAB[3])
            ret(px0 + 1, 34 + k * 9, px0 + 9, 35 + k * 9, CAB[4])
    ret(7, 33, 14, 40, PLACA)               # placa de aviso branca
    for y in (34, 36, 37):
        ret(8, y, 13, y + 1, (110, 110, 125))
    ret(1, 59, 35, 62, CAB[1])              # base
    orig = im.copy().load()
    for y in range(h):
        for x in range(w):
            if orig[x, y][3] and any(not (0 <= x + a < w and 0 <= y + b < h) or orig[x + a, y + b][3] == 0
                                     for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                p[x, y] = CONT + (255,)
    return im


def metade(im, esquerda):
    """Corta a cabine ao meio com a borda rachada (dentes) do lado da explosao."""
    w, h = im.size
    out = im.copy()
    p = out.load()
    r = random.Random(7 if esquerda else 11)
    for y in range(h):
        corte = 18 + r.randint(-3, 3) + (2 if y % 9 < 3 else 0)
        for x in range(w):
            fora = x >= corte if esquerda else x < corte
            if fora:
                p[x, y] = (0, 0, 0, 0)
            elif abs(x - corte) <= 1:
                p[x, y] = LUZ2 + (255,) if r.random() < 0.5 else (255, 255, 240, 255)   # borda em brasa
    return out.crop(out.getbbox())


def cola_cabine(img):
    cab = cabine()
    for esquerda, ang, (cx, cy) in ((True, 22, (EXP[0] - 36, EXP[1] - 4)), (False, -18, (EXP[0] + 34, EXP[1] - 10))):
        pedaco = metade(cab, esquerda).rotate(ang, resample=Image.NEAREST, expand=True)
        img.paste(pedaco, (int(cx - pedaco.width / 2), int(cy - pedaco.height / 2)), pedaco)
    # lascas da cabine voando
    p = img.load()
    for _ in range(26):
        ang = rnd.uniform(-math.pi, math.pi)
        r = rnd.uniform(16, 44)
        x, y = int(EXP[0] + math.cos(ang) * r * 1.4), int(EXP[1] + math.sin(ang) * r)
        cor = rnd.choice(CAB[1:4])
        for k in range(rnd.randint(2, 4)):
            for a, b in ((0, 0), (1, 0)):
                xx, yy = x + a + int(math.cos(ang) * k), y + b + int(math.sin(ang) * k)
                if 0 <= xx < W and 0 <= yy < HORIZONTE - 1:
                    p[xx, yy] = cor if k else CONT


def pinta():
    img = Image.new('RGB', (W, H), AZUL[1])
    p = img.load()
    for y in range(H):
        for x in range(W):
            p[x, y] = AZUL[1] if y < HORIZONTE else LAGO[1]
    # ceu: milhares de pinceladas seguindo o fluxo
    for _ in range(9000):
        x, y = rnd.uniform(0, W), rnd.uniform(0, HORIZONTE - 2)
        fx, fy = fluxo(x, y)
        pincelada(img, x, y, cor_ceu(x, y), rnd.randint(3, 7), fx, fy)
    # estilhacos azuis voando da explosao (raios grossos)
    for _ in range(30):
        ang = rnd.uniform(-math.pi, math.pi)
        r0, r1 = rnd.uniform(6, 12), rnd.uniform(18, 44)
        cor = rnd.choice(AZUL[3:] + ROXO[1:])
        for r in range(int(r0), int(r1)):
            x, y = EXP[0] + math.cos(ang) * r * 1.3, EXP[1] + math.sin(ang) * r
            if y < HORIZONTE - 1:
                pincelada(img, x, y, cor if r < r1 - 3 else AZUL[5], 2, math.cos(ang), math.sin(ang), False)
    cola_cabine(img)
    # nucleo da explosao
    for y in range(H):
        for x in range(W):
            d = math.hypot((x - EXP[0]) / 1.3, y - EXP[1])
            if d < 6 or (d < 9 and rnd.random() < 0.6):
                p[x, y] = CREME[2] if d < 4 else CREME[1]
    # margem com arvores escuras no horizonte
    for x in range(W):
        alto = int(3 + 3 * abs(math.sin(x * 0.11)) + 2 * abs(math.sin(x * 0.037)))
        for y in range(HORIZONTE - alto, HORIZONTE + 2):
            if rnd.random() < 0.85:
                p[x, y] = rnd.choice(VERDE)
    # lago: pinceladas horizontais + reflexo dourado/creme da explosao e dos redemoinhos
    for _ in range(4200):
        x, y = rnd.uniform(0, W), rnd.uniform(HORIZONTE + 2, H)
        prof = (y - HORIZONTE) / (H - HORIZONTE)
        dx = abs(x - EXP[0])
        if dx < 10 + prof * 14 and rnd.random() < 0.45 - prof * 0.25:
            cor = rnd.choice(CREME[:1] + OCRE[2:]) if dx < 4 + prof * 4 else rnd.choice(OCRE[:2])
        elif any(abs(x - cx) < r * 0.6 for cx, cy, r, s in REDEMOINHOS[:3]) and rnd.random() < 0.18:
            cor = rnd.choice(OCRE[:2])
        else:
            cor = LAGO[min(3, max(0, int(1 + prof * 1.5 + rnd.uniform(-1, 1.6))))]
        pincelada(img, x, y, cor, rnd.randint(4, 9), 1, 0.04 * math.sin(x * 0.2), False)
    return img


def main():
    # guarda a moldura do quadro antigo uma vez (para refazer o quadro quantas vezes quiser)
    if not os.path.exists(MOLDURA):
        os.makedirs(os.path.dirname(MOLDURA), exist_ok=True)
        Image.open(SAIDA).convert('RGB').save(MOLDURA)
    base = Image.open(MOLDURA).convert('RGB')
    pintura = pinta().resize((W * 2, H * 2), Image.NEAREST)
    base.paste(pintura, (24, 24))
    base.save(SAIDA)
    print('quadro gravado em', SAIDA)

    # miniatura 32x24 da parede (area interna 26x14 em x=3, y=5), reduzida do quadro novo
    if not os.path.exists(MINI_MOLDURA):
        Image.open(MINI).convert('RGBA').save(MINI_MOLDURA)
    mini = Image.open(MINI_MOLDURA).convert('RGBA')
    reduzida = pintura.resize((26, 14), Image.BOX).convert('RGBA')
    px = reduzida.load()
    cx, cy = round(EXP[0] * 26 / W), round(EXP[1] * 14 / H)   # a explosao continua bem visivel no quadrinho
    px[cx, cy] = CREME[2] + (255,)
    for (a, b) in ((cx - 1, cy), (cx + 1, cy), (cx, cy - 1)):
        px[a, b] = CREME[0] + (255,)
    mini.paste(reduzida, (3, 5))
    mini.save(MINI)
    print('miniatura gravada em', MINI)


if __name__ == '__main__':
    main()
