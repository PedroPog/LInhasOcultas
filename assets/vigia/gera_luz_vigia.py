"""Gera os frames animados da lanterna do VIGIA no mesmo estilo da lanterna da Camila
(assets/lanterna/gera_lanterna.py): cone que "respira", raios que se mexem, nucleo mais forte,
tremulacao e poeira flutuando. Diferenca: aqui a imagem e so a LUZ (vai por cima da escuridao),
e o cone tem o tamanho do raio de interacao: comprimento BASE px (escala no jogo = alcance / BASE)
e meia abertura de ABERTURA graus (a mesma usada na deteccao do SistemaVigia).

Uso: python gera_luz_vigia.py  (roda dentro de assets/vigia, salva luz_vigia_1..8.png)
Origem do sprite no GDevelop: (PAD, H) = ponto da lanterna; o cone aponta para a DIREITA."""
import math, os
import numpy as np
from PIL import Image

OUT = os.path.dirname(os.path.abspath(__file__))
FRAMES = 8
BASE = 100                      # comprimento do cone (px) = alcance 100
ABERTURA = 30                   # meia abertura (graus) - igual a deteccao
HALF = math.radians(ABERTURA)
SOFT = math.radians(6)
PAD = 16                        # espaco atras da lanterna (halo)
H = int(math.ceil(BASE * math.tan(HALF + SOFT))) + 6
W = PAD + BASE + 6
WARM = np.array([255, 214, 140], np.float32)
ALPHA = 0.62                    # opacidade maxima da luz
LEVELS = 10

y, x = np.mgrid[0:2 * H, 0:W].astype(np.float32)
dx, dy = x + 0.5 - PAD, y + 0.5 - H
r = np.hypot(dx, dy)
th = np.arctan2(dy, dx)
bayer = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16
dither = bayer[y.astype(int) % 4, x.astype(int) % 4]

def smoothstep(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

rng = np.random.default_rng(11)
dust = [(rng.uniform(-0.8, 0.8) * HALF, rng.uniform(14, BASE * 0.88), rng.uniform(0, 2 * math.pi), rng.uniform(0.5, 1.0))
        for _ in range(16)]

for f in range(FRAMES):
    t = 2 * math.pi * f / FRAMES
    flick = 1 - 0.07 * (0.5 + 0.5 * math.sin(t)) - 0.04 * (0.5 + 0.5 * math.sin(3 * t + 1.3))
    half = HALF * (1 + 0.03 * math.sin(t))
    ang = 1 - smoothstep(half - SOFT, half + SOFT * 0.5, np.abs(th))
    rad = 1 - smoothstep(BASE * 0.45, BASE * (1 + 0.02 * math.sin(2 * t)), r)
    u = th / HALF
    rays = 1 - 0.25 * (0.5 + 0.5 * np.sin(17 * u + 2.0 * math.sin(t))) * (0.5 + 0.5 * np.sin(7 * u - math.sin(t + 0.8) + 1))
    rays = np.where(r < 10, 1, rays)
    core = 1 + 0.25 * (1 - smoothstep(0, half * 0.6, np.abs(th))) * (1 - smoothstep(0, BASE * 0.8, r))
    beam = np.clip(ang * rad * rays * core * flick, 0, 1) * (dx > -2)
    halo = 0.8 * (1 - smoothstep(4, 11, r))
    L = np.clip(np.maximum(beam * 0.85, halo), 0, 1)
    # limite do alcance: arco fraquinho que pulsa (mostra ate onde o vigia enxerga)
    arco = (np.abs(r - (BASE - 1.5)) < 1.0) & (np.abs(th) <= half)
    L = np.where(arco, np.maximum(L, 0.35 + 0.15 * math.sin(t)), L)
    a = L * ALPHA
    rgb = np.repeat(WARM[None, None, :], 2 * H, 0).repeat(1, 1) * np.ones((2 * H, W, 1), np.float32)
    # poeira brilhando no feixe
    for (pth, pr, ph, br) in dust:
        px = PAD + pr * math.cos(pth) + 1.5 * math.cos(t + ph)
        py = H + pr * math.sin(pth) + 1.5 * math.sin(t + ph)
        k = br * (0.5 + 0.5 * math.sin(t + ph * 2))
        ix, iy = int(px), int(py)
        a[iy:iy + 2, ix:ix + 2] = np.maximum(a[iy:iy + 2, ix:ix + 2], 0.85 * k)
        rgb[iy:iy + 2, ix:ix + 2] = (255, 246, 214)
    aq = np.floor(a * LEVELS + dither) / LEVELS
    img = np.dstack([rgb, np.clip(aq, 0, 1) * 255]).astype(np.uint8)
    Image.fromarray(img, "RGBA").save(os.path.join(OUT, f"luz_vigia_{f + 1}.png"), optimize=True)

print(f"frames salvos em {OUT}  tamanho {W}x{2 * H}  origem ({PAD}, {H})")
