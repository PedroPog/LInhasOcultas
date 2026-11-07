"""Gera os frames do feixe da lanterna (overlay de escuridao com cone de luz).
Cone aponta para a DIREITA a partir do centro da imagem. Usar no GDevelop com escala 2."""
import math, os, sys
import numpy as np
from PIL import Image

OUT = sys.argv[1]
PREVIEW_BG = sys.argv[2] if len(sys.argv) > 2 else None
PREVIEW_OUT = sys.argv[3] if len(sys.argv) > 3 else None
PLAYER = Image.open(sys.argv[4]).convert("RGBA") if len(sys.argv) > 4 else None

S = 800                 # tamanho da imagem (em jogo: 1600 com escala 2)
C = S / 2
FRAMES = 8
DARK = 0.90             # opacidade da escuridao fora da luz
HALF = math.radians(24) # meia abertura do cone
SOFT = math.radians(9)  # suavidade da borda do cone
LENGTH = 135            # alcance do feixe (px da imagem -> 270 px no jogo)
HALO_IN, HALO_OUT = 7, 16
WARM = np.array([255, 214, 140], dtype=np.float32)
TINT = 0.12             # quanto o feixe "pinta" de amarelo o cenario

y, x = np.mgrid[0:S, 0:S].astype(np.float32)
dx, dy = x + 0.5 - C, y + 0.5 - C
r = np.hypot(dx, dy)
th = np.arctan2(dy, dx)

def smoothstep(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

bayer = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]], np.float32) / 16
dither = np.tile(bayer, (S // 4, S // 4))
LEVELS = 10

rng = np.random.default_rng(7)
dust = [(rng.uniform(-0.8, 0.8) * HALF, rng.uniform(25, LENGTH * 0.85),
         rng.uniform(0, 2 * math.pi), rng.uniform(0.5, 1.0)) for _ in range(26)]

frames = []
for f in range(FRAMES):
    t = 2 * math.pi * f / FRAMES
    flick = 1 - 0.05 * (0.5 + 0.5 * math.sin(t)) - 0.03 * (0.5 + 0.5 * math.sin(3 * t + 1.3))
    # o cone "respira" um pouco
    half = HALF * (1 + 0.03 * math.sin(t))
    ang = 1 - smoothstep(half - SOFT, half + SOFT, np.abs(th))
    rad = 1 - smoothstep(LENGTH * 0.30, LENGTH * (1 + 0.03 * math.sin(2 * t)), r)
    # raios: listras ao longo do feixe que se mexem devagar
    u = th / HALF
    rays = 1 - 0.22 * (0.5 + 0.5 * np.sin(17 * u + 2.0 * math.sin(t))) * (0.5 + 0.5 * np.sin(7 * u - math.sin(t + 0.8) + 1))
    rays = np.where(r < 18, 1, rays)
    # nucleo mais forte no meio do feixe
    core = 1 + 0.15 * (1 - smoothstep(0, half * 0.6, np.abs(th))) * (1 - smoothstep(0, LENGTH * 0.8, r))
    beam = np.clip(ang * rad * rays * core * flick, 0, 1)
    halo = 0.85 * (1 - smoothstep(HALO_IN, HALO_OUT, r))
    spill = 0.22 * np.exp(-r / 55) * flick
    L = np.clip(np.maximum.reduce([beam, halo, spill]), 0, 1)

    tint = TINT * beam
    a = DARK * (1 - L) + tint * L
    # poeira flutuando no feixe
    for (pth, pr, ph, br) in dust:
        px = C + pr * math.cos(pth) + 2.0 * math.cos(t + ph)
        py = C + pr * math.sin(pth) + 2.0 * math.sin(t + ph)
        k = br * (0.5 + 0.5 * math.sin(t + ph * 2))
        ix, iy = int(px), int(py)
        tint[iy:iy + 2, ix:ix + 2] = np.maximum(tint[iy:iy + 2, ix:ix + 2], 0.55 * k)
        a[iy:iy + 2, ix:ix + 2] = np.minimum(a[iy:iy + 2, ix:ix + 2], 0.55 * k + 0.02)
    # cor: preto na escuridao, amarelo quente onde ha luz
    warm_w = np.where(a > 0, (tint * L) / np.maximum(a, 1e-4), 0)
    warm_w = np.clip(np.maximum(warm_w, np.where(tint > 0.3, 1, 0)), 0, 1)
    rgb = WARM[None, None, :] * warm_w[..., None]
    # pixel art: alfa em poucos niveis com dithering ordenado
    aq = np.floor(a * LEVELS + dither) / LEVELS
    img = np.dstack([rgb, np.clip(aq, 0, 1) * 255]).astype(np.uint8)
    frames.append(Image.fromarray(img, "RGBA"))

os.makedirs(OUT, exist_ok=True)
for i, im in enumerate(frames, 1):
    im.save(os.path.join(OUT, f"LuzLanterna{i}.png"), optimize=True)
print("frames salvos em", OUT)

if PREVIEW_BG and PREVIEW_OUT:
    bg = Image.open(PREVIEW_BG).convert("RGBA")
    W, H = 640, 360
    bg = bg.resize((max(W, bg.width), max(H, bg.height)), Image.NEAREST).crop((0, 0, W, H))
    px, py = 320, 210
    gif = []
    for ang_deg in (0, 90, 180, 270):  # angulos do GDevelop (horario)
        for im in frames * 2:
            big = im.resize((S * 2, S * 2), Image.NEAREST).rotate(-ang_deg, Image.NEAREST)
            canvas = bg.copy()
            if PLAYER: canvas.alpha_composite(PLAYER, (px - PLAYER.width // 2, py - PLAYER.height // 2))
            canvas.alpha_composite(big, (0, 0), (S - px, S - py, S - px + W, S - py + H))
            gif.append(canvas.convert("RGB").quantize(256, dither=Image.Dither.NONE))
    gif[0].save(PREVIEW_OUT, save_all=True, append_images=gif[1:], duration=100, loop=0)
    print("previa:", PREVIEW_OUT)
