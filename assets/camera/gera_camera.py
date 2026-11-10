"""Arte provisoria da CAMERA DE SEGURANCA e do combate da camera (troque pelos sprites finais mantendo os nomes).
Uso: python gera_camera.py   (roda dentro de assets/camera)

- camera_ligada/desligada/alarme.png (32x32, origem no centro, lente apontando para a DIREITA)
- luz_camera_1..8.png  cone de visao animado no estilo da lanterna (luz fria). Origem (PAD, H). Comprimento BASE.
- cc_*.png  arte do combate da camera (fios, esconder, lente)."""
import math, os
import numpy as np
from PIL import Image, ImageDraw

OUT = os.path.dirname(os.path.abspath(__file__))
S = lambda im, n: im.save(os.path.join(OUT, n), optimize=True)
BAYER = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16
OUTL = (12, 12, 18, 255)

# ------------------------------------------------------------------ camera no mapa
def camera(led, lente):
    im = Image.new("RGBA", (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle([2, 13, 7, 19], fill=(70, 70, 80, 255), outline=OUTL)          # suporte
    d.rounded_rectangle([7, 10, 24, 22], 3, fill=(200, 204, 212, 255), outline=OUTL)  # corpo
    d.rectangle([24, 12, 29, 20], fill=(60, 64, 74, 255), outline=OUTL)        # lente
    d.ellipse([25, 13, 29, 19], fill=lente)
    d.rectangle([10, 12, 13, 14], fill=led)                                    # led
    d.line([(8, 21), (23, 21)], fill=(150, 154, 164, 255))
    return im

S(camera((80, 230, 90, 255), (120, 200, 255, 255)), "camera_ligada.png")
S(camera((60, 60, 60, 255), (40, 44, 50, 255)), "camera_desligada.png")
S(camera((255, 60, 60, 255), (255, 90, 90, 255)), "camera_alarme.png")

# ------------------------------------------------------------------ cone de visao animado
FRAMES, BASE, ABERTURA, PAD = 8, 100, 20, 10
HALF, SOFT = math.radians(ABERTURA), math.radians(5)
H = int(math.ceil(BASE * math.tan(HALF + SOFT))) + 6
W = PAD + BASE + 6
COOL = np.array([190, 225, 255], np.float32)
y, x = np.mgrid[0:2 * H, 0:W].astype(np.float32)
dx, dy = x + 0.5 - PAD, y + 0.5 - H
r, th = np.hypot(dx, dy), np.arctan2(dy, dx)
dith = BAYER[y.astype(int) % 4, x.astype(int) % 4]

def smoothstep(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

for f in range(FRAMES):
    t = 2 * math.pi * f / FRAMES
    flick = 1 - 0.06 * (0.5 + 0.5 * math.sin(2 * t))
    ang = 1 - smoothstep(HALF - SOFT, HALF + SOFT * 0.5, np.abs(th))
    rad = 1 - smoothstep(BASE * 0.5, BASE, r)
    scan = 1 - 0.3 * (0.5 + 0.5 * np.sin(r * 0.55 - t * 2))            # ondas de varredura saindo da lente
    beam = np.clip(ang * rad * scan * flick, 0, 1) * (dx > -2)
    halo = 0.7 * (1 - smoothstep(3, 8, r))
    L = np.maximum(beam * 0.75, halo)
    borda = (np.abs(np.abs(th) - HALF) < 0.02) & (r < BASE) & (r > 6)   # bordas laterais finas
    L = np.where(borda, np.maximum(L, 0.45), L)
    arco = (np.abs(r - (BASE - 1.5)) < 1.0) & (np.abs(th) <= HALF)
    L = np.where(arco, np.maximum(L, 0.35 + 0.15 * math.sin(t)), L)
    a = np.floor(L * 0.55 * 10 + dith) / 10
    img = np.dstack([np.broadcast_to(COOL, (2 * H, W, 3)), np.clip(a, 0, 1) * 255]).astype(np.uint8)
    S(Image.fromarray(img, "RGBA"), f"luz_camera_{f + 1}.png")

# ------------------------------------------------------------------ combate: fundo do painel (fios / lente)
Wd, Hd = 640, 360
yy, xx = np.mgrid[0:Hd, 0:Wd]
arr = np.zeros((Hd, Wd, 3), np.float32)
arr[:] = (30, 34, 40)
v = np.hypot((xx - 320) / 320, (yy - 180) / 200)
v = np.floor(np.clip((v - 0.3) / 0.8, 0, 1) * 5 + BAYER[yy % 4, xx % 4]) / 5
arr *= (1 - v[..., None] * 0.7)
im = Image.fromarray(arr.astype(np.uint8)).convert("RGBA")
d = ImageDraw.Draw(im)
d.rectangle([110, 70, 530, 300], fill=(54, 60, 70, 255), outline=(20, 22, 26, 255), width=3)   # caixa de fios
d.rectangle([118, 78, 522, 292], outline=(90, 96, 108, 255))
for (px, py) in [(124, 84), (516, 84), (124, 286), (516, 286)]:
    d.ellipse([px - 3, py - 3, px + 3, py + 3], fill=(140, 146, 156, 255), outline=OUTL)
d.rectangle([130, 96, 510, 110], fill=(36, 40, 46, 255)); d.rectangle([130, 262, 510, 276], fill=(36, 40, 46, 255))
d.rectangle([0, 0, 639, 24], fill=(8, 8, 10, 255)); d.line([(0, 25), (639, 25)], fill=(60, 140, 220, 255))
d.rectangle([0, 318, 639, 359], fill=(8, 8, 10, 255)); d.line([(0, 318), (639, 318)], fill=(60, 140, 220, 255))
S(im, "cc_painel.png")

# fios (6 cores) inteiro e cortado, 20x150, origem no topo-centro
CORES = [(220, 50, 50), (60, 120, 230), (240, 210, 60), (60, 180, 90), (240, 240, 240), (170, 80, 200)]
for i, c in enumerate(CORES):
    for cort in (0, 1):
        im = Image.new("RGBA", (20, 150), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        for yy0 in range(0, 150, 2):
            xw = 10 + int(3 * math.sin(yy0 / 12 + i))
            if cort and 62 < yy0 < 86:
                continue
            d.rectangle([xw - 3, yy0, xw + 3, yy0 + 2], fill=c + (255,))
            d.point([(xw - 3, yy0)], fill=(20, 20, 24, 255)); d.point([(xw + 3, yy0)], fill=(20, 20, 24, 255))
        if cort:
            for (yy1, s) in [(62, 1), (86, -1)]:
                d.line([(7, yy1), (13, yy1 + 3 * s)], fill=(230, 180, 90, 255), width=2)  # cobre exposto
        S(im, f"cc_fio_{i}{'_cortado' if cort else ''}.png")

im = Image.new("RGBA", (20, 16), (0, 0, 0, 0))
ImageDraw.Draw(im).polygon([(10, 1), (19, 15), (1, 15)], fill=(250, 220, 120, 255), outline=OUTL)
S(im, "cc_cursor.png")

# ------------------------------------------------------------------ combate: visao da camera (esconder)
arr = np.zeros((Hd, Wd, 3), np.float32)
arr[:] = (22, 40, 30)
arr[(yy % 3) == 0] *= 0.82                                  # scanlines de monitor
im = Image.fromarray(arr.astype(np.uint8)).convert("RGBA")
d = ImageDraw.Draw(im)
d.rectangle([36, 46, 604, 304], outline=(70, 130, 90, 255), width=2)
for gx in range(36, 604, 48):
    d.line([(gx, 46), (gx, 304)], fill=(30, 56, 40, 255))
for gy in range(46, 304, 48):
    d.line([(36, gy), (604, gy)], fill=(30, 56, 40, 255))
d.text((44, 30), "CAM 01  REC", fill=(220, 60, 60, 255))
d.rectangle([0, 0, 639, 24], fill=(8, 8, 10, 255)); d.line([(0, 25), (639, 25)], fill=(60, 140, 220, 255))
d.rectangle([0, 318, 639, 359], fill=(8, 8, 10, 255)); d.line([(0, 318), (639, 318)], fill=(60, 140, 220, 255))
S(im, "cc_sala.png")

im = Image.new("RGBA", (44, 44), (0, 0, 0, 0))                # pedestal/caixa para esconder (origem centro)
d = ImageDraw.Draw(im)
d.rectangle([4, 4, 39, 39], fill=(60, 96, 70, 255), outline=(150, 220, 160, 255), width=2)
d.line([(4, 4), (39, 39)], fill=(100, 160, 110, 255)); d.line([(39, 4), (4, 39)], fill=(100, 160, 110, 255))
S(im, "cc_esconderijo.png")

im = Image.new("RGBA", (16, 16), (0, 0, 0, 0))                # Camila vista de cima
d = ImageDraw.Draw(im)
d.ellipse([2, 2, 13, 13], fill=(60, 40, 30, 255), outline=(220, 255, 220, 255))
d.ellipse([5, 5, 10, 10], fill=(226, 184, 150, 255))
S(im, "cc_camila.png")

for i, rr in enumerate([40, 48, 56]):                          # foco da camera (circulo de luz)
    n = 2 * rr + 6
    y2, x2 = np.mgrid[0:n, 0:n]
    dd = np.hypot(x2 - n / 2, y2 - n / 2)
    a = np.floor(np.clip(1 - dd / rr, 0, 1) ** 0.4 * 4 + BAYER[y2 % 4, x2 % 4]) / 4
    g = np.zeros((n, n, 4), np.uint8)
    g[..., 0], g[..., 1], g[..., 2] = 220, 255, 220
    g[..., 3] = (a * 110).astype(np.uint8)
    g[np.abs(dd - rr) < 1] = (230, 255, 230, 220)
    S(Image.fromarray(g), f"cc_foco_{i}.png")

# ------------------------------------------------------------------ combate: lente grande (ofuscar)
im = Image.new("RGBA", (72, 72), (0, 0, 0, 0))
d = ImageDraw.Draw(im)
d.ellipse([2, 2, 69, 69], fill=(60, 64, 74, 255), outline=OUTL, width=2)
d.ellipse([10, 10, 61, 61], fill=(30, 40, 60, 255), outline=(140, 150, 170, 255), width=2)
d.ellipse([20, 20, 51, 51], fill=(50, 90, 150, 255))
d.ellipse([28, 28, 43, 43], fill=(10, 14, 22, 255))
d.ellipse([24, 22, 31, 29], fill=(220, 240, 255, 255))
d.ellipse([60, 8, 66, 14], fill=(255, 60, 60, 255))
S(im, "cc_lente.png")
print(f"ok  luz_camera {W}x{2 * H} origem ({PAD}, {H})")
