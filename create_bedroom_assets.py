# -*- coding: utf-8 -*-
import os
from PIL import Image, ImageDraw
import json

TILE = 16
COLS = 10
ROWS = 28
WIDTH = COLS * TILE   # 160 px
HEIGHT = ROWS * TILE # 448 px

canvas = Image.new('RGBA', (WIDTH, HEIGHT), (0, 0, 0, 0))

def paste_sub(img, col, row):
    canvas.paste(img, (col * TILE, row * TILE), img)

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

# Madeira Clara
W_LIGHT = (178, 140, 98, 255)
W_MID = (150, 114, 76, 255)
W_DARK = (122, 90, 58, 255)
W_LINE = (74, 52, 34, 255)

# Madeira Escura
DW_LIGHT = (112, 82, 60, 255)
DW_MID = (86, 62, 44, 255)
DW_DARK = (64, 44, 30, 255)
DW_LINE = (40, 28, 20, 255)

# Carpete Quarto (image.png)
CP_LIGHT = (88, 80, 74, 255)
CP_MID = (74, 66, 60, 255)
CP_DARK = (58, 52, 46, 255)
CP_BORDER = (44, 38, 34, 255)

# Janela Moldura
WF_LIGHT = (175, 170, 162, 255)
WF_MID = (138, 132, 124, 255)
WF_DARK = (98, 92, 86, 255)
WF_EDGE = (42, 38, 36, 255)

# 1. TETO & PAREDES SUPERIORES (ROW 0)
def make_wall_top(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    for y in range(4):
        d.line([(0, y), (15, y)], fill=WALL_TOP_DARK)
    d.line([(0, 4), (15, 4)], fill=(70, 64, 56, 255))
    d.line([(0, 5), (15, 5)], fill=(120, 112, 98, 255))
    d.line([(0, 6), (15, 6)], fill=WALL_TOP_SHADOW)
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
paste_sub(Image.new('RGBA', (TILE, TILE), WALL_TOP_DARK), 4, 0)

# 2. PAREDE MEIO (ROW 1)
def make_wall_mid(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    for y in range(16):
        d.line([(0, y), (15, y)], fill=WALL_MAIN)
    if variant == 1:
        for x in (3, 11):
            for y in range(16):
                d.point((x, y), fill=WALL_STRIPE)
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

# 3. RODAPÉ (ROW 2)
def make_baseboard(variant=0):
    t = Image.new('RGBA', (TILE, TILE), (0,0,0,0))
    d = ImageDraw.Draw(t)
    for y in range(7):
        d.line([(0, y), (15, y)], fill=WALL_MAIN)
    d.line([(0, 7), (15, 7)], fill=RODAPE_TOP)
    for y in range(8, 12):
        d.line([(0, y), (15, y)], fill=RODAPE_MID)
    d.line([(0, 12), (15, 12)], fill=RODAPE_BOT)
    d.line([(0, 13), (15, 13)], fill=OUTLINE)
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

# 4. CHÃO MADEIRA CLARA (ROW 3)
def make_wood_tile(shift=0):
    t = Image.new('RGBA', (TILE, TILE), W_MID)
    d = ImageDraw.Draw(t)
    for plank in range(4):
        y0 = plank * 4
        d.line([(0, y0), (15, y0)], fill=W_LINE)
        d.line([(0, y0+1), (15, y0+1)], fill=W_LIGHT)
        d.line([(0, y0+2), (15, y0+2)], fill=W_MID)
        d.line([(0, y0+3), (15, y0+3)], fill=W_DARK)
        jx = (plank * 5 + shift * 4) % 16
        d.line([(jx, y0), (jx, y0+3)], fill=W_LINE)
        if jx > 0:
            d.point((jx-1, y0+1), fill=W_DARK)
    return t

for i in range(4):
    paste_sub(make_wood_tile(i), i, 3)

# 5. CHÃO MADEIRA ESCURA (ROW 4)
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

# 6. PISO CARPETE QUARTO (ROW 5)
def make_carpet_tile(var=0):
    t = Image.new('RGBA', (TILE, TILE), CP_MID)
    d = ImageDraw.Draw(t)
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

# JANELAS (ROWS 6-7)
def make_window_night_32x32():
    w = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    for y in range(3, 27):
        grad = int(24 + (y - 3) * 2)
        sky_col = (16, int(22 + (y-3)*1.2), grad + 35, 255)
        d.line([(4, y), (27, y)], fill=sky_col)
    d.point((8, 7), fill=(240, 245, 255, 255))
    d.point((7, 7), fill=(200, 215, 245, 180))
    d.point((9, 7), fill=(200, 215, 245, 180))
    d.point((8, 6), fill=(200, 215, 245, 180))
    d.point((8, 8), fill=(200, 215, 245, 180))
    d.point((23, 10), fill=(230, 240, 255, 230))
    d.point((10, 18), fill=(210, 225, 255, 180))
    d.point((25, 20), fill=(210, 225, 255, 160))
    for i in range(8):
        d.point((7+i, 11+i), fill=(100, 130, 200, 70))
        d.point((8+i, 11+i), fill=(100, 130, 200, 70))
        d.point((19+i, 11+i), fill=(100, 130, 200, 70))
        d.point((20+i, 11+i), fill=(100, 130, 200, 70))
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

def make_window_day_32x32():
    w = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    for y in range(3, 27):
        b = int(210 + (y - 3) * 1.5)
        g = int(170 + (y - 3) * 1.8)
        sky_col = (110, min(255, g), min(255, b), 255)
        d.line([(4, y), (27, y)], fill=sky_col)
    d.line([(7, 11), (13, 11)], fill=(245, 250, 255, 230))
    d.line([(6, 12), (14, 12)], fill=(240, 248, 255, 240))
    d.line([(19, 8), (25, 8)], fill=(245, 250, 255, 230))
    d.line([(18, 9), (26, 9)], fill=(240, 248, 255, 240))
    d.point((24, 5), fill=(255, 255, 210, 255))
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
    C_CURTAIN = (116, 44, 46, 255)
    C_CURTAIN_LIGHT = (148, 62, 64, 255)
    C_CURTAIN_DARK = (78, 26, 28, 255)
    C_TIE = (220, 180, 80, 255)
    for y in range(2, 27):
        w_curt = 5 if (y < 12 or y > 18) else 3
        for x in range(3, 3 + w_curt):
            d.point((x, y), fill=C_CURTAIN)
        d.point((3, y), fill=C_CURTAIN_LIGHT)
        d.point((3 + w_curt - 1, y), fill=C_CURTAIN_DARK)
    d.line([(2, 15), (5, 15)], fill=C_TIE)
    for y in range(2, 27):
        w_curt = 5 if (y < 12 or y > 18) else 3
        for x in range(29 - w_curt, 29):
            d.point((x, y), fill=C_CURTAIN)
        d.point((29 - w_curt, y), fill=C_CURTAIN_DARK)
        d.point((28, y), fill=C_CURTAIN_LIGHT)
    d.line([(26, 15), (29, 15)], fill=C_TIE)
    d.line([(1, 0), (30, 0)], fill=(200, 160, 60, 255))
    d.point((0, 0), fill=(230, 190, 80, 255))
    d.point((31, 0), fill=(230, 190, 80, 255))
    return w

win_night = make_window_night_32x32()
win_day = make_window_day_32x32()
win_curtain = make_window_curtains(win_night)

canvas.paste(win_night, (0 * TILE, 6 * TILE), win_night)
canvas.paste(win_day, (2 * TILE, 6 * TILE), win_day)
canvas.paste(win_curtain, (4 * TILE, 6 * TILE), win_curtain)

# PORTAS (ROWS 8-10)
def make_door_closed():
    d_img = Image.new('RGBA', (32, 48), (0, 0, 0, 0))
    d = ImageDraw.Draw(d_img)
    d.rectangle([(2, 0), (29, 47)], outline=OUTLINE, fill=DW_DARK)
    d.rectangle([(4, 2), (27, 47)], fill=DW_MID)
    d.rectangle([(7, 6), (24, 22)], outline=DW_LINE, fill=DW_DARK)
    d.line([(8, 7), (23, 7)], fill=DW_LIGHT)
    d.line([(8, 7), (8, 21)], fill=DW_LIGHT)
    d.rectangle([(7, 26), (24, 43)], outline=DW_LINE, fill=DW_DARK)
    d.line([(8, 27), (23, 27)], fill=DW_LIGHT)
    d.line([(8, 27), (8, 42)], fill=DW_LIGHT)
    d.rectangle([(22, 23), (25, 25)], fill=(224, 186, 76, 255))
    d.point((23, 24), fill=(255, 230, 130, 255))
    d.point((24, 26), fill=OUTLINE)
    return d_img

def make_door_open():
    d_img = Image.new('RGBA', (32, 48), (0, 0, 0, 0))
    d = ImageDraw.Draw(d_img)
    d.rectangle([(2, 0), (29, 47)], outline=OUTLINE, fill=(18, 14, 14, 255))
    d.rectangle([(4, 2), (27, 47)], fill=(12, 10, 14, 255))
    d.line([(5, 2), (10, 47)], fill=DW_LIGHT)
    d.line([(6, 2), (11, 47)], fill=DW_MID)
    d.line([(7, 2), (12, 47)], fill=DW_DARK)
    for y in range(40, 47):
        d.line([(14, y), (27, y)], fill=(32, 28, 30, 255))
    return d_img

door_closed = make_door_closed()
door_open = make_door_open()

canvas.paste(door_closed, (0 * TILE, 8 * TILE), door_closed)
canvas.paste(door_open, (2 * TILE, 8 * TILE), door_open)

# MÓVEIS DE Tilemap room (1) E Tilemap room02
room1 = Image.open('Smaug 1/Tilemap/Tilemap room (1).png').convert('RGBA')
room2 = Image.open('Smaug 1/Tilemap/Tilemap room02.png').convert('RGBA')

bed = room1.crop((18, 55, 18+31, 55+45))
canvas.paste(bed, (0 * TILE, 11 * TILE), bed)

desk = room1.crop((14, 16, 14+39, 16+34))
canvas.paste(desk, (2 * TILE + 4, 11 * TILE), desk)

shelf = room1.crop((121, 7, 121+34, 7+49))
canvas.paste(shelf, (5 * TILE + 4, 11 * TILE), shelf)

plant = room1.crop((86, 35, 86+20, 35+25))
canvas.paste(plant, (8 * TILE, 11 * TILE), plant)

note = room1.crop((105, 6, 105+10, 6+10))
canvas.paste(note, (9 * TILE + 3, 11 * TILE + 3), note)

map_scroll = room1.crop((59, 32, 59+15, 32+14))
canvas.paste(map_scroll, (9 * TILE, 12 * TILE), map_scroll)

wardrobe = room2.crop((164, 5, 164+22, 5+42))
canvas.paste(wardrobe, (0 * TILE + 4, 14 * TILE), wardrobe)

pc = room2.crop((46, 80, 46+28, 80+30))
canvas.paste(pc, (2 * TILE + 2, 14 * TILE), pc)

table_books = room2.crop((111, 55, 111+33, 55+25))
canvas.paste(table_books, (4 * TILE, 14 * TILE), table_books)

clock = room2.crop((172, 54, 172+18, 54+18))
canvas.paste(clock, (7 * TILE, 14 * TILE), clock)

box = room2.crop((83, 75, 83+20, 75+21))
canvas.paste(box, (8 * TILE, 14 * TILE), box)

bin_item = room2.crop((103, 32, 103+12, 32+17))
canvas.paste(bin_item, (7 * TILE, 15 * TILE), bin_item)

pencil = room2.crop((152, 57, 152+8, 57+13))
canvas.paste(pencil, (8 * TILE + 4, 15 * TILE), pencil)

lamp = Image.new('RGBA', (16, 24), (0,0,0,0))
ld = ImageDraw.Draw(lamp)
ld.ellipse([(3, 18), (12, 22)], fill=(44, 48, 54, 255))
ld.line([(7, 19), (7, 8)], fill=(32, 34, 38, 255))
ld.line([(7, 8), (11, 5)], fill=(32, 34, 38, 255))
ld.polygon([(8, 3), (14, 5), (13, 9), (7, 7)], fill=(22, 24, 28, 255))
ld.polygon([(9, 7), (13, 9), (11, 12)], fill=(255, 240, 160, 255))
canvas.paste(lamp, (9 * TILE, 14 * TILE), lamp)

carpet_green = room2.crop((124, 86, 124+76, 86+48))
canvas.paste(carpet_green, (0 * TILE + 2, 17 * TILE), carpet_green)

rug_round = Image.new('RGBA', (64, 48), (0, 0, 0, 0))
rd = ImageDraw.Draw(rug_round)
rd.ellipse([(2, 2), (61, 45)], fill=(62, 54, 48, 140))
rd.ellipse([(4, 4), (59, 43)], fill=(120, 108, 92, 255))
rd.ellipse([(7, 6), (56, 41)], fill=(154, 140, 120, 255))
rd.ellipse([(14, 10), (49, 37)], fill=(172, 158, 136, 255))
canvas.paste(rug_round, (5 * TILE + 8, 17 * TILE), rug_round)

# Salvar tilesets
canvas.save('Smaug 1/Tilemap/tileset_quarto_completo.png')
canvas.save('assets/tileset_quarto_completo.png')
canvas.save('Mapas/assets/tileset_quarto_completo.png')
print('Tilesets salvos.')

# =============================================================
# CRIAR O QUARTO DA PERSONAGEM COMPLETO MONTADO (RENDER & PREVIEW)
# Dimensões da sala: 18 tiles de largura x 13 tiles de altura (288 x 208 px)
# =============================================================
ROOM_W = 18
ROOM_H = 13
room_img = Image.new('RGBA', (ROOM_W * TILE, ROOM_H * TILE), (18, 14, 16, 255))

# 1. Desenhar o chão de madeira em toda a área inferior (da row 3 até row 12)
wood_tile_0 = make_wood_tile(0)
wood_tile_1 = make_wood_tile(1)
wood_tile_2 = make_wood_tile(2)
wood_tile_3 = make_wood_tile(3)
wood_tiles = [wood_tile_0, wood_tile_1, wood_tile_2, wood_tile_3]

for ry in range(3, ROOM_H - 1):
    for rx in range(1, ROOM_W - 1):
        wt = wood_tiles[(rx + ry * 2) % 4]
        room_img.paste(wt, (rx * TILE, ry * TILE))

# 2. Parede Superior:
# Row 0: Topo parede / Cimalha
room_img.paste(make_wall_top_left(), (1 * TILE, 0 * TILE))
for rx in range(2, ROOM_W - 2):
    room_img.paste(make_wall_top(rx % 2), (rx * TILE, 0 * TILE))
room_img.paste(make_wall_top_right(), ((ROOM_W - 2) * TILE, 0 * TILE))

# Row 1: Parede Meio
room_img.paste(make_wall_mid_left(), (1 * TILE, 1 * TILE))
for rx in range(2, ROOM_W - 2):
    room_img.paste(make_wall_mid(rx % 2), (rx * TILE, 1 * TILE))
room_img.paste(make_wall_mid_right(), ((ROOM_W - 2) * TILE, 1 * TILE))

# Row 2: Rodapé
room_img.paste(make_baseboard_left(), (1 * TILE, 2 * TILE))
for rx in range(2, ROOM_W - 2):
    room_img.paste(make_baseboard(rx % 2), (rx * TILE, 2 * TILE))
room_img.paste(make_baseboard_right(), ((ROOM_W - 2) * TILE, 2 * TILE))

# Parede Lateral Esquerda e Direita (limites)
for ry in range(3, ROOM_H - 1):
    room_img.paste(make_wall_mid_left(), (0 * TILE, ry * TILE))
    room_img.paste(make_wall_mid_right(), ((ROOM_W - 1) * TILE, ry * TILE))

# Parede inferior / rodapé inferior
for rx in range(0, ROOM_W):
    ceiling_black = Image.new('RGBA', (TILE, TILE), WALL_TOP_DARK)
    room_img.paste(ceiling_black, (rx * TILE, (ROOM_H - 1) * TILE))

# 3. Janelas na Parede Superior
# Janela Noturna na parede esquerda (posição rx=3..4, ry=0..1)
room_img.paste(win_night, (3 * TILE, 8), win_night)

# Janela Noturna com cortina (opcional na posição rx=10..11)
room_img.paste(win_curtain, (10 * TILE, 8), win_curtain)

# Porta no lado direito (posição rx=14..15, ry=1..3)
room_img.paste(door_closed, (14 * TILE, 12), door_closed)

# 4. Colocar o tapete circular grande no centro
room_img.paste(rug_round, (6 * TILE, 6 * TILE), rug_round)

# Tapete Persian verde em frente à cama ou escrivaninha
room_img.paste(carpet_green, (2 * TILE, 7 * TILE), carpet_green)

# 5. Móveis:
# Cama encostada na parede/canto esquerdo
room_img.paste(bed, (2 * TILE, 3 * TILE + 4), bed)

# Guarda-roupa ao lado da cama
room_img.paste(wardrobe, (5 * TILE, 2 * TILE + 4), wardrobe)

# Estante de Livros grande na parede
room_img.paste(shelf, (7 * TILE + 8, 2 * TILE), shelf)

# Bilhete na parede
room_img.paste(note, (13 * TILE, 1 * TILE), note)

# Relógio na parede
room_img.paste(clock, (13 * TILE, 0 * TILE + 4), clock)

# Escrivaninha de estudos com PC
room_img.paste(desk, (10 * TILE, 4 * TILE + 6), desk)
room_img.paste(pc, (10 * TILE + 8, 3 * TILE + 14), pc)
room_img.paste(lamp, (12 * TILE + 4, 3 * TILE + 12), lamp)
room_img.paste(pencil, (10 * TILE + 4, 4 * TILE + 6), pencil)

# Mesinha de apoio com livros empilhados
room_img.paste(table_books, (12 * TILE, 8 * TILE), table_books)

# Vaso de planta
room_img.paste(plant, (15 * TILE, 7 * TILE), plant)

# Caixa de papelão e lixeira
room_img.paste(box, (2 * TILE, 10 * TILE), box)
room_img.paste(bin_item, (12 * TILE + 8, 6 * TILE + 8), bin_item)

# 6. Colocar a personagem Camilla de pé no quarto (frame idle)
camilla_sheet = Image.open('Smaug 1/Camilla/Camilla Idle.png').convert('RGBA')
# primeiro frame (32x32)
camilla_frame = camilla_sheet.crop((0, 0, 32, 32))
# Sombra sob os pés da Camilla
shadow = Image.open('Smaug 1/Camilla/Shadow.png').convert('RGBA')

# Posicionar Camilla no tapete central
px = 8 * TILE
py = 6 * TILE + 8
room_img.paste(shadow, (px + 6, py + 26), shadow)
room_img.paste(camilla_frame, (px, py), camilla_frame)

# Salvar preview do quarto
preview_path = 'Mapas/mapas_oficial/quarto_protagonista_montado.png'
room_img.save(preview_path)
room_img.save('quarto_protagonista_preview.png')

# Versão 3x ampliada para visualização perfeita em alta definição
room_img_3x = room_img.resize((room_img.width * 3, room_img.height * 3), Image.NEAREST)
room_img_3x.save('quarto_protagonista_preview_3x.png')

print('Preview montado salvo com sucesso em:', preview_path)
