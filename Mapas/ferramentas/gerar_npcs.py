"""
Gera os NPCs dos interiores recolorindo sprites do Smaug:
  mulheres -> Smaug 1/Camilla/Camilla Idle.png      homens -> Smaug 1/NPC_s/Security Idle.png (o bone vira chapeu)
Saida: assets/npcs/<id>_0.png .. <id>_7.png (32x32, animacao parada olhando para baixo)
Para mudar as cores de alguem, edite a tabela NPCS e rode de novo.
"""
import os
from PIL import Image

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
OUT = os.path.join(ROOT, 'assets', 'npcs')
os.makedirs(OUT, exist_ok=True)
BASE = {
    'F': os.path.join(ROOT, 'Smaug 1', 'Camilla', 'Camilla Idle.png'),
    'M': os.path.join(ROOT, 'Smaug 1', 'NPC_s', 'Security Idle.png'),
}

# id: (base, cabelo, roupa, calca, chapeu, detalhe/camisa, tom de pele)
NPCS = {
    'casa1_historiador': ('M', (200, 200, 205), (120, 85, 55), (60, 50, 40), (110, 75, 45), (200, 170, 90), 1.0),
    'casa2_rosa':        ('F', (232, 228, 232), (215, 110, 150), (120, 60, 90), None, (240, 220, 230), 1.0),
    'casa3_escultor':    ('M', (235, 235, 235), (170, 150, 120), (90, 80, 70), (230, 230, 230), (140, 140, 140), 0.8),
    'casa4_arquivista':  ('F', (172, 172, 178), (70, 130, 90), (50, 60, 55), None, (220, 215, 200), 0.9),
    'loja1_antiquario':  ('F', (170, 62, 40), (130, 35, 55), (60, 30, 40), None, (230, 200, 150), 1.0),
    'loja2_livraria':    ('M', (40, 35, 30), (80, 95, 130), (50, 50, 60), (50, 90, 60), (220, 200, 120), 0.75),
    'loja3_quimico':     ('F', (232, 200, 110), (225, 228, 232), (60, 70, 90), None, (90, 160, 170), 1.0),
    'loja4_relojoeiro':  ('M', (150, 150, 150), (50, 80, 60), (40, 40, 45), (42, 42, 48), (220, 180, 60), 0.9),
    'loja5_molduras':    ('M', (90, 60, 40), (190, 120, 60), (70, 60, 50), (150, 90, 50), (230, 230, 230), 0.95),
}

PELE = {(193, 151, 121), (180, 138, 108), (171, 129, 99)}
OLHOS = {(29, 84, 61), (55, 148, 110)}


def lum(c):
    return 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]


def grupo(base, rgb, y):
    r, g, b = rgb
    if rgb in PELE:
        return 'pele'
    if rgb in OLHOS or rgb == (0, 0, 0):
        return None
    if base == 'F':
        if y >= 26:
            return 'calca' if b > r + 3 else None
        if r > b + 6 and r <= 80 and g < r:
            return 'cabelo'
        if b > r + 3 and lum(rgb) < 90:
            return 'roupa'
        if abs(r - g) < 8 and abs(g - b) < 8 and 100 < r < 175:
            return 'detalhe'
        return None
    # base masculina (vigia)
    if r > 150 and g > 150 and b < 200 and r > b + 40:
        return 'detalhe'        # distintivo amarelo
    if r > 150 and b < 60 and g < 130:
        return 'cabelo'         # cabelo laranja
    if b > r + 30:
        if y <= 10:
            return 'chapeu'
        return 'calca' if y >= 26 else 'roupa'
    return None


def gera(nome, spec):
    base, cabelo, roupa, calca, chapeu, detalhe, pele_k = spec
    im = Image.open(BASE[base]).convert('RGBA')
    px = im.load()
    alvo = {'cabelo': cabelo, 'roupa': roupa, 'calca': calca, 'chapeu': chapeu or cabelo, 'detalhe': detalhe}
    # maior luminancia de cada grupo (para manter o sombreado)
    maxl = {}
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            gr = grupo(base, (r, g, b), y % 32)
            if gr and gr != 'pele':
                maxl[gr] = max(maxl.get(gr, 1), lum((r, g, b)))
    for y in range(im.height):
        for x in range(im.width):
            r, g, b, a = px[x, y]
            if a == 0:
                continue
            gr = grupo(base, (r, g, b), y % 32)
            if gr == 'pele':
                px[x, y] = (int(r * pele_k), int(g * pele_k), int(b * pele_k), a)
            elif gr:
                f = 0.3 + 0.8 * lum((r, g, b)) / maxl[gr]
                t = alvo[gr]
                px[x, y] = tuple(max(0, min(255, int(c * f))) for c in t) + (a,)
    for k in range(im.width // 32):
        im.crop((k * 32, 0, k * 32 + 32, 32)).save(os.path.join(OUT, '%s_%d.png' % (nome, k)))


for nome, spec in NPCS.items():
    gera(nome, spec)
print('NPCs gerados em', OUT)
