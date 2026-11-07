# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw

TILE_SIZE = 16
COLS = 10
ROWS = 24
WIDTH = COLS * TILE_SIZE   # 160 px
HEIGHT = ROWS * TILE_SIZE # 384 px

tileset = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))

def put_tile(tile_img, col, row):
    tileset.paste(tile_img, (col * TILE_SIZE, row * TILE_SIZE), tile_img)

# --- CORES ---
C_BLACK = (20, 16, 16, 255)
C_DARK_OUTLINE = (32, 26, 24, 255)

# Parede bege/oliva (estilo image.png)
C_WALL_TOP = (45, 42, 38, 255)       # Cimalha/sombra teto
C_WALL_SHADOW = (112, 104, 90, 255)  # Sombra superior parede
C_WALL_BASE = (138, 130, 112, 255)   # Tom médio parede
C_WALL_LIGHT = (152, 144, 126, 255)  # Tom claro/destaque
C_WALL_LINE = (126, 118, 102, 255)   # Friso sutil papel de parede

# Rodapé de madeira escura
C_BASEBOARD_TOP = (78, 64, 52, 255)
C_BASEBOARD_MID = (56, 44, 36, 255)
C_BASEBOARD_BOT = (36, 28, 24, 255)
C_FLOOR_SHADOW = (24, 20, 18, 180)   # Sombra suave sobre o chão

# Piso de Madeira Carvalho / Assoalho
C_WOOD_LIGHT = (176, 138, 96, 255)
C_WOOD_MID = (152, 116, 78, 255)
C_WOOD_DARK = (122, 90, 58, 255)
C_WOOD_GROOVE = (76, 52, 34, 255)

# Piso de Madeira Escura
C_DWOOD_LIGHT = (104, 78, 58, 255)
C_DWOOD_MID = (82, 60, 44, 255)
C_DWOOD_DARK = (62, 44, 32, 255)
C_DWOOD_GROOVE = (38, 26, 20, 255)

# Piso Carpete/Liso (Quarto da Camilla - image.png)
C_CARPET_LIGHT = (84, 75, 70, 255)
C_CARPET_MID = (72, 64, 60, 255)
C_CARPET_DARK = (60, 52, 48, 255)

# Janela
C_WIN_FRAME_LIGHT = (168, 162, 154, 255)
C_WIN_FRAME_MID = (134, 128, 120, 255)
C_WIN_FRAME_DARK = (94, 88, 82, 255)
C_WIN_FRAME_EDGE = (40, 36, 34, 255)

# Janela Noite
C_NIGHT_SKY1 = (16, 22, 54, 255)
C_NIGHT_SKY2 = (22, 32, 78, 255)
C_NIGHT_SKY3 = (32, 46, 106, 255)
C_MOON_GLOW = (72, 90, 150, 255)
C_STAR = (220, 230, 255, 255)

# Janela Dia
C_DAY_SKY1 = (110, 175, 218, 255)
C_DAY_SKY2 = (142, 198, 234, 255)
C_DAY_CLOUD = (226, 240, 250, 255)
C_DAY_SUN = (255, 248, 200, 255)

print('Base constants initialized.')
