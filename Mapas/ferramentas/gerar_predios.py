"""Desenha os sprites dos predios da cidade pequena em Mapas/assets/predios/.

Todos tem fachada frontal com telhado em triangulo (empena), contorno preto e a paleta
do TimeMap Street. Tamanhos sempre multiplos de 16 px, para encaixar na grade do mapa.

    Lojas tematicas : antiquario, livraria (arquivo), molduras, quimico (ferragens), relojoeiro
    Moradores       : casa_morador_1..4
    Protagonista    : casa_protagonista

Uso:
    python Mapas/ferramentas/gerar_predios.py
"""
import os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', 'assets', 'predios'))
T = 16

PRETO = (0, 0, 0, 255)
ESCURO = (44, 44, 44, 255)
PEDRA = (106, 106, 106, 255)
PEDRA_CLARA = (154, 154, 154, 255)
DEGRAU = (193, 193, 193, 255)
VIDRO = (62, 74, 82, 255)
VIDRO_BRILHO = (138, 154, 162, 255)
LUZ = (251, 242, 54, 255)
MADEIRA = (97, 57, 43, 255)
MADEIRA_ESC = (70, 43, 33, 255)
FLORES = [(158, 11, 11, 255), (251, 242, 54, 255), (229, 229, 229, 255)]
FOLHA = (40, 132, 94, 255)


def rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4)) + (255,)


def tom(c, f):
    return tuple(max(0, min(255, int(v * f))) for v in c[:3]) + (255,)


# --- icones das placas (9x9) ----------------------------------------------
ICONES = {
    'vaso': ["...###...",
             "..#ooo#..",
             "...#o#...",
             "..#ooo#..",
             ".#ooooo#.",
             ".#oo+oo#.",
             ".#ooooo#.",
             "..#ooo#..",
             "...###..."],
    'livro': [".........",
              "##.....##",
              "#o##.##o#",
              "#oo+#+oo#",
              "#oo+#+oo#",
              "#oo+#+oo#",
              "#ooo#ooo#",
              "##..#..##",
              "...###..."],
    'moldura': ["#########",
                "#ooooooo#",
                "#o+++++o#",
                "#o+..++o#",
                "#o+.#.+o#",
                "#o.###.o#",
                "#o#####o#",
                "#ooooooo#",
                "#########"],
    'frasco': ["..#####..",
               "...#+#...",
               "...#+#...",
               "..#+++#..",
               ".#+++++#.",
               "#ooooooo#",
               "#oo+oooo#",
               "#ooooo+o#",
               ".#######."],
    'capelo': [".........",
               "....#....",
               "..##o##..",
               "##ooooo##",
               "..##o##.#",
               "..#ooo#.#",
               "..#ooo#.o",
               "...###...",
               "........."],
    'museu': ["....#....",
              "..##o##..",
              ".#ooooo#.",
              "#########",
              ".o.o.o.o.",
              ".o.o.o.o.",
              ".o.o.o.o.",
              "#########",
              "ooooooooo"],
    'relogio': ["..#####..",
                ".#ooooo#.",
                "#ooo#ooo#",
                "#ooo#ooo#",
                "#ooo##oo#",
                "#ooooooo#",
                "#ooooooo#",
                ".#ooooo#.",
                "..#####.."],
}


class Predio:
    def __init__(self, wt, ht, parede_h, parede, telhado, acabamento):
        self.W, self.H = wt * T, ht * T
        self.img = Image.new('RGBA', (self.W, self.H), (0, 0, 0, 0))
        self.d = ImageDraw.Draw(self.img)
        self.topo = self.H - parede_h          # linha do beiral (base do telhado)
        self.x0, self.x1 = 4, self.W - 5       # paredes
        self.parede, self.telhado, self.acab = parede, telhado, acabamento
        self.cx = self.W // 2

    # --- parede -----------------------------------------------------------
    def parede_tabuas(self):
        d = self.d
        d.rectangle([self.x0, self.topo, self.x1, self.H - 1], fill=self.parede)
        for y in range(self.topo + 4, self.H - 5, 4):
            d.line([self.x0 + 1, y, self.x1 - 1, y], fill=tom(self.parede, 0.82))
        self._base_parede()

    def parede_tijolo(self, rejunte=None):
        d = self.d
        rejunte = rejunte or tom(self.parede, 0.62)
        d.rectangle([self.x0, self.topo, self.x1, self.H - 1], fill=self.parede)
        for n, y in enumerate(range(self.topo + 3, self.H - 5, 4)):
            d.line([self.x0 + 1, y, self.x1 - 1, y], fill=rejunte)
            off = 0 if n % 2 else 4
            for x in range(self.x0 + 1 + off, self.x1, 8):
                d.line([x, y - 3, x, y - 1], fill=rejunte)
        self._base_parede()

    def _base_parede(self):
        d = self.d
        d.rectangle([self.x0, self.H - 5, self.x1, self.H - 1], fill=PEDRA)
        d.line([self.x0, self.H - 5, self.x1, self.H - 5], fill=PEDRA_CLARA)
        d.rectangle([self.x0, self.topo, self.x1, self.H - 1], outline=PRETO)
        d.rectangle([self.x0 + 1, self.topo + 1, self.x1 - 1, self.topo + 3],
                    fill=tom(self.parede, 0.6))     # sombra do beiral

    # --- telhado em triangulo ---------------------------------------------
    def telhado_triangulo(self, chamine=None):
        d, W, base = self.d, self.W, self.topo + 2
        if chamine:                               # chamine atras do telhado
            cx0 = chamine
            borda = min(abs(cx0 - self.cx), abs(cx0 + 9 - self.cx))
            telha_y = int(1 + borda / (W / 2) * (base - 1))   # altura do telhado nessa coluna
            topo = max(4, telha_y - 12)
            d.rectangle([cx0, topo + 2, cx0 + 9, base - 10], fill=tom(PEDRA, 1.1), outline=PRETO)
            d.rectangle([cx0 - 1, topo, cx0 + 10, topo + 3], fill=PEDRA_CLARA, outline=PRETO)
        tri = [(0, base), (W - 1, base), (self.cx, 1)]
        d.polygon(tri, fill=self.telhado)
        esc = tom(self.telhado, 0.7)
        for n, y in enumerate(range(6, base, 5)):  # fiadas de telhas
            hw = (y - 1) / (base - 1) * (W / 2)
            xa, xb = int(self.cx - hw) + 2, int(self.cx + hw) - 2
            if xb <= xa:
                continue
            d.line([xa, y, xb, y], fill=esc)
            for x in range(xa + (3 if n % 2 else 0), xb, 7):
                d.line([x, y - 4, x, y - 1], fill=esc)
        # beiral com acabamento claro
        d.line([(3, base - 1), (self.cx, 4)], fill=self.acab, width=2)
        d.line([(W - 4, base - 1), (self.cx, 4)], fill=self.acab, width=2)
        d.rectangle([0, base - 1, W - 1, base + 1], fill=self.acab)
        d.polygon(tri, outline=PRETO)
        d.line([0, base + 2, W - 1, base + 2], fill=PRETO)
        return base

    def oculo(self, cy, r=6):                     # janelinha redonda na empena
        d, cx = self.d, self.cx
        d.ellipse([cx - r - 1, cy - r - 1, cx + r + 1, cy + r + 1], fill=self.acab, outline=PRETO)
        d.ellipse([cx - r + 2, cy - r + 2, cx + r - 2, cy + r - 2], fill=VIDRO, outline=PRETO)
        d.line([cx, cy - r + 2, cx, cy + r - 2], fill=PRETO)
        d.line([cx - r + 2, cy, cx + r - 2, cy], fill=PRETO)

    def relogio_grande(self, cy, r=11):
        d, cx = self.d, self.cx
        d.ellipse([cx - r - 2, cy - r - 2, cx + r + 2, cy + r + 2], fill=rgb('#cfc94a'), outline=PRETO)
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rgb('#e5e5e5'), outline=PRETO)
        for ang in range(12):                     # marcas das horas
            import math
            a = ang * math.pi / 6
            px, py = cx + round((r - 2) * math.sin(a)), cy - round((r - 2) * math.cos(a))
            d.point((px, py), fill=PRETO)
        d.line([cx, cy, cx, cy - r + 4], fill=PRETO, width=1)
        d.line([cx, cy, cx + r - 5, cy + 2], fill=PRETO, width=1)
        d.point((cx, cy), fill=rgb('#9e0b0b'))

    # --- portas, janelas, toldos ------------------------------------------
    def porta(self, x, larg=16, alt=26, cor=MADEIRA, vidro=False):
        d, yb = self.d, self.H - 5
        y0 = yb - alt
        d.rectangle([x - 2, y0 - 2, x + larg + 1, yb], fill=self.acab, outline=PRETO)
        d.rectangle([x, y0, x + larg - 1, yb], fill=cor, outline=PRETO)
        if vidro:
            d.rectangle([x + 3, y0 + 3, x + larg - 4, y0 + alt // 2], fill=VIDRO, outline=PRETO)
            d.point((x + 4, y0 + 4), fill=VIDRO_BRILHO)
        else:
            d.rectangle([x + 3, y0 + 3, x + larg - 4, y0 + alt // 2 - 2], outline=tom(cor, 0.7))
        d.rectangle([x + 3, y0 + alt // 2 + 2, x + larg - 4, yb - 3], outline=tom(cor, 0.7))
        d.point((x + larg - 4, y0 + alt // 2 + 1), fill=LUZ)
        d.rectangle([x - 4, yb + 1, x + larg + 3, self.H - 1], fill=DEGRAU, outline=PRETO)

    def janela(self, x, y, w=14, h=14, acesa=False, floreira=False, venezianas=None):
        d = self.d
        if venezianas:
            d.rectangle([x - 5, y, x - 2, y + h - 1], fill=venezianas, outline=PRETO)
            d.rectangle([x + w + 1, y, x + w + 4, y + h - 1], fill=venezianas, outline=PRETO)
        d.rectangle([x - 1, y - 1, x + w, y + h], fill=self.acab, outline=PRETO)
        d.rectangle([x + 1, y + 1, x + w - 2, y + h - 2], fill=LUZ if acesa else VIDRO, outline=PRETO)
        d.line([x + w // 2 - 1, y + 1, x + w // 2 - 1, y + h - 2], fill=PRETO)
        d.line([x + 1, y + h // 2 - 1, x + w - 2, y + h // 2 - 1], fill=PRETO)
        if not acesa:
            d.point((x + 2, y + 2), fill=VIDRO_BRILHO)
            d.point((x + 3, y + 2), fill=VIDRO_BRILHO)
        d.line([x - 2, y + h + 1, x + w + 1, y + h + 1], fill=PEDRA_CLARA)
        if floreira:
            d.rectangle([x - 1, y + h + 2, x + w, y + h + 5], fill=MADEIRA, outline=PRETO)
            for i, fx in enumerate(range(x + 1, x + w - 1, 3)):
                d.point((fx, y + h + 1), fill=FOLHA)
                d.point((fx + 1, y + h), fill=FLORES[i % 3])

    def vitrine(self, x0, y0, x1, y1, itens):
        d = self.d
        d.rectangle([x0 - 2, y0 - 2, x1 + 2, y1 + 2], fill=self.acab, outline=PRETO)
        d.rectangle([x0, y0, x1, y1], fill=VIDRO, outline=PRETO)
        d.line([x0 + 2, y0 + 2, x0 + 6, y0 + 2], fill=VIDRO_BRILHO)
        d.line([x0 + 2, y0 + 3, x0 + 3, y0 + 3], fill=VIDRO_BRILHO)
        prat = y1 - 6                              # prateleira com mercadorias
        d.line([x0 + 1, prat, x1 - 1, prat], fill=MADEIRA)
        for i, x in enumerate(range(x0 + 4, x1 - 4, 7)):
            c = itens[i % len(itens)]
            d.rectangle([x, prat - 5, x + 3, prat - 1], fill=c, outline=PRETO)

    def toldo(self, y, c1, c2, x0=None, x1=None):
        d = self.d
        x0 = self.x0 - 2 if x0 is None else x0
        x1 = self.x1 + 2 if x1 is None else x1
        for i, x in enumerate(range(x0, x1 + 1, 5)):
            d.rectangle([x, y, min(x + 4, x1), y + 7], fill=c1 if i % 2 == 0 else c2)
            d.pieslice([x, y + 4, min(x + 4, x1), y + 10], 0, 180, fill=c1 if i % 2 == 0 else c2)
        d.line([x0, y, x1, y], fill=PRETO)
        d.line([x0, y, x0, y + 7], fill=PRETO)
        d.line([x1, y, x1, y + 7], fill=PRETO)
        d.line([x0 + 1, y + 1, x1 - 1, y + 1], fill=tom(c1, 1.25))
        d.line([x0, y + 11, x1, y + 11], fill=tom(self.parede, 0.6))   # sombra

    def placa(self, y, icone, fundo=MADEIRA, larg=40):
        d, cx = self.d, self.cx
        x0, x1 = cx - larg // 2, cx + larg // 2
        d.rectangle([x0, y, x1, y + 14], fill=fundo, outline=PRETO)
        d.rectangle([x0 + 1, y + 1, x1 - 1, y + 1], fill=tom(fundo, 1.4))
        for k in (-1, 1):                          # parafusos
            d.point((cx + k * (larg // 2 - 3), y + 7), fill=LUZ)
        mapa = ICONES[icone]
        ox, oy = cx - 4, y + 3
        for j, linha in enumerate(mapa):
            for i, ch in enumerate(linha):
                if ch == '#':
                    d.point((ox + i, oy + j), fill=PRETO)
                elif ch == 'o':
                    d.point((ox + i, oy + j), fill=LUZ)
                elif ch == '+':
                    d.point((ox + i, oy + j), fill=rgb('#e5e5e5'))
        # tracos de "letreiro" dos lados do icone
        for k in (-1, 1):
            xa = cx + k * 8
            xb = cx + k * (larg // 2 - 6)
            d.line([min(xa, xb), y + 6, max(xa, xb), y + 6], fill=rgb('#e5e5e5'))
            d.line([min(xa, xb), y + 9, max(xa, xb) - 3 * (k < 0), y + 9], fill=rgb('#e5e5e5'))

    def save(self, nome):
        os.makedirs(OUT, exist_ok=True)
        self.img.save(os.path.join(OUT, nome + '.png'))
        return self.img


# --- lojas -----------------------------------------------------------------
def loja(nome, wt, ht, parede_h, parede, telhado, acab, tijolo, toldo_cores, icone, itens,
         empena='oculo', andar_superior=False):
    p = Predio(wt, ht, parede_h, parede, telhado, acab)
    base = p.telhado_triangulo()
    if empena == 'relogio':
        p.relogio_grande(base - 18)
    else:
        p.oculo(base - 14)
    p.parede_tijolo() if tijolo else p.parede_tabuas()
    y = p.topo + 6
    if andar_superior:
        for x in (p.x0 + 10, p.cx - 7, p.x1 - 24):
            p.janela(x, y + 2, acesa=(x == p.cx - 7))
        y += 28
    p.placa(y, icone)
    yt = y + 18
    p.toldo(yt, *toldo_cores)
    porta_x = p.x1 - 26
    p.vitrine(p.x0 + 7, yt + 16, porta_x - 7, p.H - 10, itens)
    p.porta(porta_x, vidro=True)
    return p.save(nome)


def casa(nome, wt, ht, parede_h, parede, telhado, acab, venez, tijolo=False, chamine=None,
         acesa=False):
    p = Predio(wt, ht, parede_h, parede, telhado, acab)
    base = p.telhado_triangulo(chamine=chamine)
    p.oculo(base - 13, r=5)
    p.parede_tijolo() if tijolo else p.parede_tabuas()
    p.porta(p.cx - 8)
    yj = p.topo + 14
    p.janela(p.x0 + 8, yj, acesa=acesa, floreira=True, venezianas=venez)
    p.janela(p.x1 - 21, yj, floreira=True, venezianas=venez)
    return p.save(nome)


def casa_protagonista():
    p = Predio(9, 9, 80, rgb('#8c9aa6'), rgb('#5c0808'), rgb('#e5e5e5'))
    base = p.telhado_triangulo(chamine=26)
    p.oculo(base - 16, r=7)
    p.parede_tabuas()
    venez = rgb('#1b6547')
    # andar de cima
    for x in (p.x0 + 14, p.x1 - 27):
        p.janela(x, p.topo + 8, venezianas=venez)
    p.janela(p.cx - 7, p.topo + 8, acesa=True)
    # varandinha: mini telhado triangular sobre a porta
    d = p.d
    py = p.H - 46
    d.rectangle([p.cx - 15, py + 8, p.cx - 13, p.H - 6], fill=rgb('#e5e5e5'), outline=PRETO)
    d.rectangle([p.cx + 13, py + 8, p.cx + 15, p.H - 6], fill=rgb('#e5e5e5'), outline=PRETO)
    p.porta(p.cx - 8, cor=rgb('#5c0808'))
    tri = [(p.cx - 20, py + 9), (p.cx + 20, py + 9), (p.cx, py - 4)]
    d.polygon(tri, fill=p.telhado)
    d.line([(p.cx - 17, py + 8), (p.cx, py - 2)], fill=p.acab)
    d.line([(p.cx + 17, py + 8), (p.cx, py - 2)], fill=p.acab)
    d.polygon(tri, outline=PRETO)
    d.line([p.cx - 20, py + 10, p.cx + 20, py + 10], fill=PRETO)
    # janelas de baixo com floreira
    p.janela(p.x0 + 10, p.H - 36, floreira=True, venezianas=venez)
    p.janela(p.x1 - 23, p.H - 36, floreira=True, venezianas=venez)
    # caixa de correio
    d.rectangle([p.x1 - 6, p.H - 18, p.x1 - 2, p.H - 6], fill=MADEIRA_ESC, outline=PRETO)
    d.rectangle([p.x1 - 9, p.H - 22, p.x1 + 1, p.H - 17], fill=rgb('#9e0b0b'), outline=PRETO)
    return p.save('casa_protagonista')


def placa_direcao(nome, icone, seta):
    """Placa de 2x2 tiles nas saidas da cidade (seta: 'esq' ou 'dir')."""
    img = Image.new('RGBA', (2 * T, 2 * T), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rectangle([14, 14, 17, 31], fill=MADEIRA, outline=PRETO)
    d.rectangle([1, 1, 30, 16], fill=rgb('#1b6547'), outline=PRETO)
    d.rectangle([2, 2, 29, 2], fill=rgb('#28845e'))
    d.rectangle([3, 3, 28, 14], outline=rgb('#e5e5e5'))
    ox = 17 if seta == 'esq' else 6
    for j, linha in enumerate(ICONES[icone]):
        for i, ch in enumerate(linha):
            if ch != '.':
                d.point((ox + i, 4 + j), fill=rgb('#e5e5e5') if ch == '#' else LUZ)
    if seta == 'esq':
        d.polygon([(5, 8), (10, 4), (10, 12)], fill=LUZ, outline=PRETO)
        d.rectangle([10, 7, 14, 9], fill=LUZ)
    else:
        d.polygon([(26, 8), (21, 4), (21, 12)], fill=LUZ, outline=PRETO)
        d.rectangle([17, 7, 21, 9], fill=LUZ)
    os.makedirs(OUT, exist_ok=True)
    img.save(os.path.join(OUT, nome + '.png'))


# --- catalogo: nome -> (largura, altura) em tiles ---------------------------
PREDIOS = {
    'antiquario': (7, 8), 'livraria': (9, 11), 'molduras': (7, 7), 'quimico': (8, 9),
    'relojoeiro': (7, 8), 'casa_morador_1': (6, 7), 'casa_morador_2': (6, 7),
    'casa_morador_3': (6, 7), 'casa_morador_4': (6, 7), 'casa_protagonista': (9, 9),
    'placa_faculdade': (2, 2), 'placa_museu': (2, 2),
}


def gerar():
    creme = rgb('#e5e5e5')
    loja('antiquario', 7, 8, 68, rgb('#61392b'), rgb('#3e3e3e'), rgb('#cfc94a'), False,
         (rgb('#6a0909'), rgb('#d3ccc6')), 'vaso', [rgb('#cfc94a'), rgb('#968c83'), rgb('#880a0a')])
    loja('livraria', 9, 11, 104, rgb('#880a0a'), rgb('#1b6547'), creme, True,
         (rgb('#1b6547'), rgb('#d3ccc6')), 'livro',
         [rgb('#9e0b0b'), rgb('#28845e'), rgb('#cfc94a'), rgb('#61392b')], andar_superior=True)
    loja('molduras', 7, 7, 66, rgb('#d3ccc6'), rgb('#61392b'), rgb('#61392b'), False,
         (rgb('#cfc94a'), rgb('#61392b')), 'moldura', [rgb('#cfc94a'), rgb('#61392b')])
    loja('quimico', 8, 9, 76, rgb('#9a9a9a'), rgb('#45403d'), creme, True,
         (rgb('#28845e'), creme), 'frasco', [rgb('#58b97c'), rgb('#9e0b0b'), rgb('#c1c1c1')])
    loja('relojoeiro', 7, 8, 68, rgb('#5c5c5c'), rgb('#9e0b0b'), rgb('#cfc94a'), False,
         (rgb('#9e0b0b'), creme), 'relogio', [rgb('#cfc94a'), rgb('#e5e5e5')], empena='relogio')
    casa('casa_morador_1', 6, 7, 56, rgb('#bab0a6'), rgb('#9e0b0b'), creme, rgb('#61392b'),
         chamine=62)
    casa('casa_morador_2', 6, 7, 56, rgb('#7fa88a'), rgb('#45403d'), creme, rgb('#462b21'),
         acesa=True)
    casa('casa_morador_3', 6, 7, 56, rgb('#d8cf8a'), rgb('#61392b'), creme, rgb('#1b6547'),
         chamine=24)
    casa('casa_morador_4', 6, 7, 56, rgb('#b04a3a'), rgb('#3e3e3e'), creme, rgb('#3e3e3e'),
         tijolo=True)
    casa_protagonista()
    placa_direcao('placa_faculdade', 'capelo', 'esq')
    placa_direcao('placa_museu', 'museu', 'dir')


if __name__ == '__main__':
    gerar()
    # folha de conferencia
    imgs = [Image.open(os.path.join(OUT, n + '.png')) for n in PREDIOS]
    folha = Image.new('RGBA', (sum(i.width for i in imgs) + 8 * len(imgs), 190), (40, 132, 94, 255))
    x = 4
    for i in imgs:
        folha.alpha_composite(i, (x, 186 - i.height))
        x += i.width + 8
    folha.resize((folha.width * 2, folha.height * 2), Image.NEAREST).save(
        os.path.join(HERE, 'preview_predios.png'))
    print('ok:', ', '.join(PREDIOS))
