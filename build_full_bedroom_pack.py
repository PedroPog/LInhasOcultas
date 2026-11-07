# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw
import json

TILE = 16
COLS = 10
ROWS = 28
WIDTH = COLS * TILE   # 160 px
HEIGHT = ROWS * TILE # 448 px

canvas = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))

def tile(col, row):
    return (col * TILE, row * TILE)

def paste_sub(img, col, row):
    canvas.paste(img, (col * TILE, row * TILE), img)

# -------------------------------------------------------------
# PALETAS
# -------------------------------------------------------------
OUTLINE = (28, 22, 22, 255)

# Paredes
WALL_TOP_DARK = (42, 38, 34, 255)
WALL_TOP_SHADOW = (98, 90, 78, 255)
WALL_MAIN = (136, 128, 110, 255)
WALL_LIGHT = (148, 140, 122, 255)
WALL_STRIPE = (128, 120, 102, 255)
WALL_CORNER_SHADOW = (108, 100, 84, 255)

# Rodapé
RODAPE_TOP = (76, 62, 50, 255)
RODAPE_MID = (52, 40, 32, 255)
RODAPE_BOT = (34, 26, 20, 255)
SHADOW_FLOOR = (20, 16, 16, 160)

# Madeira Clara (Parquet / Assoalho)
W_LIGHT = (178, 140, 98, 255)
W_MID = (150, 114, 76, 255)
W_DARK = (122, 90, 58, 255)
W_LINE = (74, 52, 34, 255)

# Madeira Escura
DW_LIGHT = (112, 82, 60, 255)
DW_MID = (86, 62, 44, 255)
DW_DARK = (64, 44, 30, 255)
DW_LINE = (40, 28, 20, 255)

# Piso Carpete Quarto (image.png)
CP_LIGHT = (88, 80, 74, 255)
CP_MID = (74, 66, 60, 255)
CP_DARK = (58, 52, 46, 255)
CP_BORDER = (44, 38, 34, 255)

# Janela Moldura
WF_LIGHT = (175, 170, 162, 255)
WF_MID = (138, 132, 124, 255)
WF_DARK = (98, 92, 86, 255)
WF_EDGE = (42, 38, 36, 255)

# -------------------------------------------------------------
# 1. TETO & PAREDES SUPERIORES (ROW 0)
# -------------------------------------------------------------
def make_wall_top(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    # Teto superior (escuro / fora de visão)
    for y in range(4):
        d.line([(0, y), (15, y)], fill=WALL_TOP_DARK)
    # Cimalha / Moldura gesso
    d.line([(0, 4), (15, 4)], fill=(70, 64, 56, 255))
    d.line([(0, 5), (15, 5)], fill=(120, 112, 98, 255))
    d.line([(0, 6), (15, 6)], fill=WALL_TOP_SHADOW)
    # Parede
    for y in range(7, 16):
        c = WALL_MAIN
        if variant == 1 and (y % 4 == 0):
            c = WALL_STRIPE
        d.line([(0, y), (15, y)], fill=c)
    return t

def make_wall_top_left():
    t = make_wall_top()
    d = ImageDraw.Draw(t)
    for y in range(4, 16):
        d.point((0, y), fill=WALL_TOP_DARK)
        d.point((1, y), fill=WALL_CORNER_SHADOW)
    return t

def make_wall_top_right():
    t = make_wall_top()
    d = ImageDraw.Draw(t)
    for y in range(4, 16):
        d.point((15, y), fill=WALL_TOP_DARK)
        d.point((14, y), fill=WALL_CORNER_SHADOW)
    return t

paste_sub(make_wall_top_left(), 0, 0)
paste_sub(make_wall_top(0), 1, 0)
paste_sub(make_wall_top(1), 2, 0)
paste_sub(make_wall_top_right(), 3, 0)

# Teto sólido / vazio externo
ceiling_black = Image.new('RGBA', (TILE, TILE), WALL_TOP_DARK)
paste_sub(ceiling_black, 4, 0)

# -------------------------------------------------------------
# 2. PAREDE MEIO (ROW 1)
# -------------------------------------------------------------
def make_wall_mid(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    for y in range(16):
        d.line([(0, y), (15, y)], fill=WALL_MAIN)
    if variant == 1:
        for x in (3, 11):
            for y in range(16):
                d.point((x, y), fill=WALL_STRIPE)
    elif variant == 2:
        # leve variação de textura
        d.point((4, 4), fill=WALL_LIGHT)
        d.point((12, 10), fill=WALL_LIGHT)
        d.point((7, 13), fill=WALL_STRIPE)
    return t

def make_wall_mid_left():
    t = make_wall_mid()
    d = ImageDraw.Draw(t)
    for y in range(16):
        d.point((0, y), fill=WALL_TOP_DARK)
        d.point((1, y), fill=WALL_CORNER_SHADOW)
    return t

def make_wall_mid_right():
    t = make_wall_mid()
    d = ImageDraw.Draw(t)
    for y in range(16):
        d.point((15, y), fill=WALL_TOP_DARK)
        d.point((14, y), fill=WALL_CORNER_SHADOW)
    return t

paste_sub(make_wall_mid_left(), 0, 1)
paste_sub(make_wall_mid(0), 1, 1)
paste_sub(make_wall_mid(1), 2, 1)
paste_sub(make_wall_mid_right(), 3, 1)

# -------------------------------------------------------------
# 3. RODAPÉ & TRANSIÇÃO PARA O CHÃO (ROW 2)
# -------------------------------------------------------------
def make_baseboard(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    # Parte de cima da parede
    for y in range(7):
        d.line([(0, y), (15, y)], fill=WALL_MAIN)
    # Moldura superior rodapé
    d.line([(0, 7), (15, 7)], fill=RODAPE_TOP)
    # Corpo rodapé
    for y in range(8, 12):
        d.line([(0, y), (15, y)], fill=RODAPE_MID)
    # Base rodapé
    d.line([(0, 12), (15, 12)], fill=RODAPE_BOT)
    # Linha de contato com o chão
    d.line([(0, 13), (15, 13)], fill=OUTLINE)
    # Sombra projetada no chão
    d.line([(0, 14), (15, 14)], fill=(30, 24, 20, 160))
    d.line([(0, 15), (15, 15)], fill=(30, 24, 20, 70))
    return t

def make_baseboard_left():
    t = make_baseboard()
    d = ImageDraw.Draw(t)
    for y in range(7):
        d.point((0, y), fill=WALL_TOP_DARK)
        d.point((1, y), fill=WALL_CORNER_SHADOW)
    for y in range(7, 13):
        d.point((0, y), fill=OUTLINE)
        d.point((1, y), fill=RODAPE_BOT)
    return t

def make_baseboard_right():
    t = make_baseboard()
    d = ImageDraw.Draw(t)
    for y in range(7):
        d.point((15, y), fill=WALL_TOP_DARK)
        d.point((14, y), fill=WALL_CORNER_SHADOW)
    for y in range(7, 13):
        d.point((15, y), fill=OUTLINE)
        d.point((14, y), fill=RODAPE_BOT)
    return t

paste_sub(make_baseboard_left(), 0, 2)
paste_sub(make_baseboard(0), 1, 2)
paste_sub(make_baseboard(1), 2, 2)
paste_sub(make_baseboard_right(), 3, 2)

# -------------------------------------------------------------
# 4. CHÃO 1: MADEIRA / ASSOALHO CLARO (ROW 3)
# -------------------------------------------------------------
def make_wood_tile(shift=0):
    t = Image.new('RGBA', (TILE, TILE), W_MID)
    d = ImageDraw.Draw(t)
    # 4 tábuas de 4 pixels de altura (y=0..3, y=4..7, y=8..11, y=12..15)
    for plank in range(4):
        y0 = plank * 4
        # linha de ranhura/topo da tábua
        d.line([(0, y0), (15, y0)], fill=W_LINE)
        # destaque de luz na tábua
        d.line([(0, y0+1), (15, y0+1)], fill=W_LIGHT)
        # base
        d.line([(0, y0+2), (15, y0+2)], fill=W_MID)
        d.line([(0, y0+3), (15, y0+3)], fill=W_DARK)
        
        # Junta vertical alternada
        jx = (plank * 5 + shift * 4) % 16
        d.line([(jx, y0), (jx, y0+3)], fill=W_LINE)
        if jx > 0:
            d.point((jx-1, y0+1), fill=W_DARK)
    return t

for i in range(4):
    paste_sub(make_wood_tile(i), i, 3)

# -------------------------------------------------------------
# 5. CHÃO 2: MADEIRA ESCURA ENVERNIZADA (ROW 4)
# -------------------------------------------------------------
def make_dark_wood_tile(shift=0):
    t = Image.new('RGBA', (TILE, TILE), DW_MID)
    d = ImageDraw.Draw(t)
    for plank in range(4):
        y0 = plank * 4
        d.line([(0, y0), (15, y0)], fill=DW_LINE)
        d.line([(0, y0+1), (15, y0+1)], fill=DW_LIGHT)
        d.line([(0, y0+2), (15, y0+2)], fill=DW_MID)
        d.line([(0, y0+3), (15, y0+3)], fill=DW_DARK)
        jx = (plank * 7 + shift * 5) % 16
        d.line([(jx, y0), (jx, y0+3)], fill=DW_LINE)
    return t

for i in range(4):
    paste_sub(make_dark_wood_tile(i), i, 4)

# -------------------------------------------------------------
# 6. CHÃO 3: PISO CARPETE / QUARTO DA CAMILLA (ROW 5)
# -------------------------------------------------------------
def make_carpet_tile(var=0):
    t = Image.new('RGBA', (TILE, TILE), CP_MID)
    d = ImageDraw.Draw(t)
    # Textura sutil pontilhada aconchegante
    seeds = [
        [(2,2), (7,4), (12,1), (4,9), (11,11), (1,14), (8,15)],
        [(3,1), (8,6), (14,3), (1,8), (10,13), (6,11), (13,15)],
        [(1,3), (9,2), (13,7), (5,6), (3,12), (12,10), (7,14)],
        [(4,2), (11,5), (2,6), (8,10), (15,9), (5,14), (10,15)],
    ]
    for x, y in seeds[var % 4]:
        d.point((x, y), fill=CP_LIGHT)
    for x, y in seeds[(var+2) % 4]:
        d.point((x, y), fill=CP_DARK)
    return t

for i in range(4):
    paste_sub(make_carpet_tile(i), i, 5)

# Borda carpete
def make_carpet_edge(side='top'):
    t = make_carpet_tile(0)
    d = ImageDraw.Draw(t)
    if side == 'top':
        d.line([(0,0), (15,0)], fill=CP_BORDER)
        d.line([(0,1), (15,1)], fill=CP_DARK)
    elif side == 'bottom':
        d.line([(0,15), (15,15)], fill=CP_BORDER)
        d.line([(0,14), (15,14)], fill=CP_DARK)
    elif side == 'left':
        d.line([(0,0), (0,15)], fill=CP_BORDER)
        d.line([(1,0), (1,15)], fill=CP_DARK)
    elif side == 'right':
        d.line([(15,0), (15,15)], fill=CP_BORDER)
        d.line([(14,0), (14,15)], fill=CP_DARK)
    return t

paste_sub(make_carpet_edge('top'), 4, 5)
paste_sub(make_carpet_edge('bottom'), 5, 5)
paste_sub(make_carpet_edge('left'), 6, 5)
paste_sub(make_carpet_edge('right'), 7, 5)

# -------------------------------------------------------------
# 7. JANELAS (ROWS 6-9)
# Janela 32x32 (2x2 tiles) NOITE
# Janela 32x32 (2x2 tiles) DIA
# Janela 32x48 (2x3 tiles) NOITE ALTA
# -------------------------------------------------------------
def make_window_night_32x32():
    w = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    
    # Fundo céu noturno (gradiente escuro)
    for y in range(3, 27):
        grad = int(24 + (y - 3) * 2)
        sky_col = (16, int(22 + (y-3)*1.2), grad + 35, 255)
        d.line([(4, y), (27, y)], fill=sky_col)
    
    # Lua e estrelas
    d.point((8, 7), fill=(240, 245, 255, 255))
    d.point((7, 7), fill=(200, 215, 245, 180))
    d.point((9, 7), fill=(200, 215, 245, 180))
    d.point((8, 6), fill=(200, 215, 245, 180))
    d.point((8, 8), fill=(200, 215, 245, 180))
    
    d.point((23, 10), fill=(230, 240, 255, 230))
    d.point((10, 18), fill=(210, 225, 255, 180))
    d.point((25, 20), fill=(210, 225, 255, 160))
    
    # Brilho suave no vidro (reflexo diagonal)
    for i in range(8):
        d.point((7+i, 11+i), fill=(100, 130, 200, 70))
        d.point((8+i, 11+i), fill=(100, 130, 200, 70))
        d.point((19+i, 11+i), fill=(100, 130, 200, 70))
        d.point((20+i, 11+i), fill=(100, 130, 200, 70))

    # Moldura Externa (Outer Frame)
    # Topo
    d.line([(2, 1), (29, 1)], fill=WF_EDGE)
    d.line([(2, 2), (29, 2)], fill=WF_LIGHT)
    d.line([(3, 3), (28, 3)], fill=WF_MID)
    # Laterais
    d.line([(2, 1), (2, 27)], fill=WF_EDGE)
    d.line([(3, 2), (3, 27)], fill=WF_LIGHT)
    d.line([(4, 3), (4, 27)], fill=WF_DARK)
    
    d.line([(29, 1), (29, 27)], fill=WF_EDGE)
    d.line([(28, 2), (28, 27)], fill=WF_DARK)
    d.line([(27, 3), (27, 27)], fill=WF_MID)
    
    # Divisória Central Vertical
    d.line([(15, 3), (15, 27)], fill=WF_LIGHT)
    d.line([(16, 3), (16, 27)], fill=WF_MID)
    d.line([(17, 3), (17, 27)], fill=WF_DARK)
    
    # Divisória Central Horizontal (travessa)
    d.line([(4, 15), (27, 15)], fill=WF_LIGHT)
    d.line([(4, 16), (27, 16)], fill=WF_DARK)
    
    # Peitoril da Janela (Bottom Sill - projetado)
    d.line([(1, 27), (30, 27)], fill=WF_EDGE)
    d.line([(1, 28), (30, 28)], fill=WF_LIGHT)
    d.line([(1, 29), (30, 29)], fill=WF_MID)
    d.line([(2, 30), (29, 30)], fill=WF_DARK)
    d.line([(2, 31), (29, 31)], fill=(32, 28, 26, 220)) # sombra peitoril
    return w

def make_window_day_32x32():
    w = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    
    # Céu diurno
    for y in range(3, 27):
        b = int(210 + (y - 3) * 1.5)
        g = int(170 + (y - 3) * 1.8)
        sky_col = (110, min(255, g), min(255, b), 255)
        d.line([(4, y), (27, y)], fill=sky_col)
    
    # Nuvem macia
    d.line([(7, 11), (13, 11)], fill=(245, 250, 255, 230))
    d.line([(6, 12), (14, 12)], fill=(240, 248, 255, 240))
    d.line([(19, 8), (25, 8)], fill=(245, 250, 255, 230))
    d.line([(18, 9), (26, 9)], fill=(240, 248, 255, 240))
    
    # Sol / claridade
    d.point((24, 5), fill=(255, 255, 210, 255))
    
    # Moldura (idêntica à noturna para perfeita coerência)
    d.line([(2, 1), (29, 1)], fill=WF_EDGE)
    d.line([(2, 2), (29, 2)], fill=WF_LIGHT)
    d.line([(3, 3), (28, 3)], fill=WF_MID)
    
    d.line([(2, 1), (2, 27)], fill=WF_EDGE)
    d.line([(3, 2), (3, 27)], fill=WF_LIGHT)
    d.line([(4, 3), (4, 27)], fill=WF_DARK)
    
    d.line([(29, 1), (29, 27)], fill=WF_EDGE)
    d.line([(28, 2), (28, 27)], fill=WF_DARK)
    d.line([(27, 3), (27, 27)], fill=WF_MID)
    
    d.line([(15, 3), (15, 27)], fill=WF_LIGHT)
    d.line([(16, 3), (16, 27)], fill=WF_MID)
    d.line([(17, 3), (17, 27)], fill=WF_DARK)
    
    d.line([(4, 15), (27, 15)], fill=WF_LIGHT)
    d.line([(4, 16), (27, 16)], fill=WF_DARK)
    
    d.line([(1, 27), (30, 27)], fill=WF_EDGE)
    d.line([(1, 28), (30, 28)], fill=WF_LIGHT)
    d.line([(1, 29), (30, 29)], fill=WF_MID)
    d.line([(2, 30), (29, 30)], fill=WF_DARK)
    d.line([(2, 31), (29, 31)], fill=(32, 28, 26, 220))
    return w

def make_window_curtains(win_base):
    w = win_base.copy()
    d = ImageDraw.Draw(w)
    # Cortinas bordô/aveludadas
    C_CURTAIN = (116, 44, 46, 255)
    C_CURTAIN_LIGHT = (148, 62, 64, 255)
    C_CURTAIN_DARK = (78, 26, 28, 255)
    C_TIE = (220, 180, 80, 255) # Abraçadeira dourada
    
    # Cortina Esquerda
    for y in range(2, 27):
        w_curt = 5 if (y < 12 or y > 18) else 3
        for x in range(3, 3 + w_curt):
            d.point((x, y), fill=C_CURTAIN)
        d.point((3, y), fill=C_CURTAIN_LIGHT)
        d.point((3 + w_curt - 1, y), fill=C_CURTAIN_DARK)
    # Abraçadeira esq
    d.line([(2, 15), (5, 15)], fill=C_TIE)
    
    # Cortina Direita
    for y in range(2, 27):
        w_curt = 5 if (y < 12 or y > 18) else 3
        for x in range(29 - w_curt, 29):
            d.point((x, y), fill=C_CURTAIN)
        d.point((29 - w_curt, y), fill=C_CURTAIN_DARK)
        d.point((28, y), fill=C_CURTAIN_LIGHT)
    # Abraçadeira dir
    d.line([(26, 15), (29, 15)], fill=C_TIE)
    
    # Varão da cortina no topo
    d.line([(1, 0), (30, 0)], fill=(200, 160, 60, 255))
    d.point((0, 0), fill=(230, 190, 80, 255))
    d.point((31, 0), fill=(230, 190, 80, 255))
    return w

win_night = make_window_night_32x32()
win_day = make_window_day_32x32()
win_curtain = make_window_curtains(win_night)

# Colar as janelas em tiles (Col 0..1, Row 6..7 = Noite; Col 2..3, Row 6..7 = Dia; Col 4..5, Row 6..7 = Cortina)
canvas.paste(win_night, (0 * TILE, 6 * TILE), win_night)
canvas.paste(win_day, (2 * TILE, 6 * TILE), win_day)
canvas.paste(win_curtain, (4 * TILE, 6 * TILE), win_curtain)

# -------------------------------------------------------------
# 8. PORTAS (ROWS 8-10)
# Porta 32x48 (2x3 tiles) Fechada
# Porta 32x48 (2x3 tiles) Aberta
# -------------------------------------------------------------
def make_door_closed():
    d_img = Image.new('RGBA', (32, 48), (0, 0, 0, 0))
    d = ImageDraw.Draw(d_img)
    # Moldura da porta
    d.rectangle([(2, 0), (29, 47)], outline=OUTLINE, fill=DW_DARK)
    d.rectangle([(4, 2), (27, 47)], fill=DW_MID)
    
    # 2 Painéis de madeira em baixo relevo
    # Painel superior
    d.rectangle([(7, 6), (24, 22)], outline=DW_LINE, fill=DW_DARK)
    d.line([(8, 7), (23, 7)], fill=DW_LIGHT)
    d.line([(8, 7), (8, 21)], fill=DW_LIGHT)
    # Painel inferior
    d.rectangle([(7, 26), (24, 43)], outline=DW_LINE, fill=DW_DARK)
    d.line([(8, 27), (23, 27)], fill=DW_LIGHT)
    d.line([(8, 27), (8, 42)], fill=DW_LIGHT)
    
    # Maçaneta dourada com fechadura
    d.rectangle([(22, 23), (25, 25)], fill=(224, 186, 76, 255))
    d.point((23, 24), fill=(255, 230, 130, 255))
    d.point((24, 26), fill=OUTLINE)
    return d_img

def make_door_open():
    d_img = Image.new('RGBA', (32, 48), (0, 0, 0, 0))
    d = ImageDraw.Draw(d_img)
    # Batente
    d.rectangle([(2, 0), (29, 47)], outline=OUTLINE, fill=(18, 14, 14, 255))
    # Interior escuro / corredor
    d.rectangle([(4, 2), (27, 47)], fill=(12, 10, 14, 255))
    # Folha da porta entreaberta lateral
    d.line([(5, 2), (10, 47)], fill=DW_LIGHT)
    d.line([(6, 2), (11, 47)], fill=DW_MID)
    d.line([(7, 2), (12, 47)], fill=DW_DARK)
    # Luz vazando do chão do corredor
    for y in range(40, 47):
        d.line([(14, y), (27, y)], fill=(32, 28, 30, 255))
    return d_img

door_closed = make_door_closed()
door_open = make_door_open()

canvas.paste(door_closed, (0 * TILE, 8 * TILE), door_closed)
canvas.paste(door_open, (2 * TILE, 8 * TILE), door_open)

# -------------------------------------------------------------
# 9. INTEGRAR MÓVEIS DE Tilemap room (1) E Tilemap room02
# -------------------------------------------------------------
room1 = Image.open('Smaug 1/Tilemap/Tilemap room (1).png').convert('RGBA')
room2 = Image.open('Smaug 1/Tilemap/Tilemap room02.png').convert('RGBA')

# Itens de Room 1:
# Cama: pos=(18,55), size=31x45 -> colar na row 11 (cols 0..1)
bed = room1.crop((18, 55, 18+31, 55+45))
canvas.paste(bed, (0 * TILE, 11 * TILE), bed)

# Escrivaninha: pos=(14,16), size=39x34 -> row 11 (cols 2..4)
desk = room1.crop((14, 16, 14+39, 16+34))
canvas.paste(desk, (2 * TILE + 4, 11 * TILE), desk)

# Estante de Livros: pos=(121,7), size=34x49 -> row 11 (cols 5..7)
shelf = room1.crop((121, 7, 121+34, 7+49))
canvas.paste(shelf, (5 * TILE + 4, 11 * TILE), shelf)

# Planta em vaso: pos=(86,35), size=20x25 -> row 11 (col 8)
plant = room1.crop((86, 35, 86+20, 35+25))
canvas.paste(plant, (8 * TILE, 11 * TILE), plant)

# Bilhete/Papel na parede: pos=(105,6), size=10x10 -> row 11 (col 9)
note = room1.crop((105, 6, 105+10, 6+10))
canvas.paste(note, (9 * TILE + 3, 11 * TILE + 3), note)

# Mapa/pergaminho: pos=(59,32), size=15x14 -> row 12 (col 9)
map_scroll = room1.crop((59, 32, 59+15, 32+14))
canvas.paste(map_scroll, (9 * TILE, 12 * TILE), map_scroll)

# Itens de Room 2:
# Guarda-roupa: pos=(164,5), size=22x42 -> row 14 (cols 0..1)
wardrobe = room2.crop((164, 5, 164+22, 5+42))
canvas.paste(wardrobe, (0 * TILE + 4, 14 * TILE), wardrobe)

# PC Antigo: pos=(48,82), size=20x17 e teclado pos=(50,100), size=14x7, mouse
pc = room2.crop((46, 80, 46+28, 80+30))
canvas.paste(pc, (2 * TILE + 2, 14 * TILE), pc)

# Mesinha de apoio com livros: pos=(111,55), size=33x25
table_books = room2.crop((111, 55, 111+33, 55+25))
canvas.paste(table_books, (4 * TILE, 14 * TILE), table_books)

# Relógio de parede: pos=(172,54), size=18x18
clock = room2.crop((172, 54, 172+18, 54+18))
canvas.paste(clock, (7 * TILE, 14 * TILE), clock)

# Caixa de papelão: pos=(83,75), size=20x21
box = room2.crop((83, 75, 83+20, 75+21))
canvas.paste(box, (8 * TILE, 14 * TILE), box)

# Lixeira: pos=(103,32), size=12x17
bin_item = room2.crop((103, 32, 103+12, 32+17))
canvas.paste(bin_item, (7 * TILE, 15 * TILE), bin_item)

# Porta canetas: pos=(152,57), size=8x13
pencil = room2.crop((152, 57, 152+8, 57+13))
canvas.paste(pencil, (8 * TILE + 4, 15 * TILE), pencil)

# Luminária de mesa / abajur (inspirada no image.png):
lamp = Image.new('RGBA', (16, 24), (0,0,0,0))
ld = ImageDraw.Draw(lamp)
ld.ellipse([(3, 18), (12, 22)], fill=(44, 48, 54, 255)) # base
ld.line([(7, 19), (7, 8)], fill=(32, 34, 38, 255))
ld.line([(7, 8), (11, 5)], fill=(32, 34, 38, 255))
ld.polygon([(8, 3), (14, 5), (13, 9), (7, 7)], fill=(22, 24, 28, 255)) # cúpula
ld.polygon([(9, 7), (13, 9), (11, 12)], fill=(255, 240, 160, 255)) # luz acesa
canvas.paste(lamp, (9 * TILE, 14 * TILE), lamp)

# Tapete Verde Persa de room2: pos=(124,86), size=76x48 -> row 17 (cols 0..4)
carpet_green = room2.crop((124, 86, 124+76, 86+48))
canvas.paste(carpet_green, (0 * TILE + 2, 17 * TILE), carpet_green)

# Tapete Redondo do Quarto (estilo image.png - circular bege claro com sombra):
rug_round = Image.new('RGBA', (64, 48), (0, 0, 0, 0))
rd = ImageDraw.Draw(rug_round)
rd.ellipse([(2, 2), (61, 45)], fill=(62, 54, 48, 140)) # sombra
rd.ellipse([(4, 4), (59, 43)], fill=(120, 108, 92, 255)) # borda
rd.ellipse([(7, 6), (56, 41)], fill=(154, 140, 120, 255)) # centro iluminado
rd.ellipse([(14, 10), (49, 37)], fill=(172, 158, 136, 255)) # miolo
canvas.paste(rug_round, (5 * TILE + 8, 17 * TILE), rug_round)

# Salvar tileset principal
output_path = 'Smaug 1/Tilemap/tileset_quarto_completo.png'
canvas.save(output_path)
print(f'Tileset salvo com sucesso em: {output_path} ({WIDTH}x{HEIGHT})')

# Salvar cópias convenientes em assets e Mapas/assets
canvas.save('assets/tileset_quarto_completo.png')
canvas.save('Mapas/assets/tileset_quarto_completo.png')
