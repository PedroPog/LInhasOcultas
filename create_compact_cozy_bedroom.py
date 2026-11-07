# -*- coding: utf-8 -*-
import os
from PIL import Image, ImageDraw, ImageFilter
import json
import shutil

TILE = 16
ROOM_W = 14  # 224 px
ROOM_H = 11  # 176 px

# Paletas de Madeira e Estrutura (estilo Referência 3)
C_BEAM_DARK = (48, 30, 20, 255)
C_BEAM_MID = (74, 48, 32, 255)
C_BEAM_LIGHT = (106, 72, 48, 255)
C_BEAM_HIGHLIGHT = (136, 96, 64, 255)

# Parede de Tijolinhos / Papel Claro Aconchegante
C_WALL_BG = (178, 170, 154, 255)
C_WALL_BRICK = (194, 186, 170, 255)
C_WALL_LINE = (148, 140, 126, 255)
C_WALL_SHADOW = (130, 122, 110, 255)

# Chão de Tábuas de Madeira Aconchegante
C_FLOOR_LIGHT = (162, 124, 88, 255)
C_FLOOR_MID = (138, 102, 70, 255)
C_FLOOR_DARK = (112, 80, 52, 255)
C_FLOOR_GROOVE = (68, 46, 30, 255)

# Janela Moldura de Madeira
C_WIN_DARK = (52, 34, 22, 255)
C_WIN_MID = (86, 56, 36, 255)
C_WIN_LIGHT = (124, 84, 54, 255)

# -------------------------------------------------------------
# 1. CRIAR OS SPRITES DA JANELA (SISTEMA DIA E NOITE)
# -------------------------------------------------------------
def create_window_sprite(mode='dia'):
    # Tamanho: 32x36 px (2 tiles x 2.25 tiles)
    w = Image.new('RGBA', (32, 36), (0, 0, 0, 0))
    d = ImageDraw.Draw(w)
    
    # 1. Céu de fundo nos vidros
    for y in range(4, 30):
        t = (y - 4) / 26.0
        if mode == 'dia':
            # Céu azul com gradiente
            r = int(110 * (1-t) + 160 * t)
            g = int(180 * (1-t) + 215 * t)
            b = int(225 * (1-t) + 245 * t)
        elif mode == 'tarde':
            # Pôr do sol dourado / âmbar / violeta
            r = int(220 * (1-t) + 245 * t)
            g = int(105 * (1-t) + 180 * t)
            b = int(115 * (1-t) + 90 * t)
        else: # noite
            # Céu noturno escuro com estrelas
            r = int(14 * (1-t) + 24 * t)
            g = int(20 * (1-t) + 38 * t)
            b = int(55 * (1-t) + 85 * t)
        d.line([(4, y), (27, y)], fill=(r, g, b, 255))
    
    # 2. Elementos celestes
    if mode == 'dia':
        # Nuvens brancas fofas
        d.line([(7, 12), (13, 12)], fill=(255, 255, 255, 230))
        d.line([(6, 13), (14, 13)], fill=(245, 250, 255, 245))
        d.line([(19, 9), (25, 9)], fill=(255, 255, 255, 230))
        d.line([(18, 10), (26, 10)], fill=(245, 250, 255, 245))
        # Sol
        d.ellipse([(22, 6), (25, 9)], fill=(255, 255, 210, 255))
    elif mode == 'tarde':
        # Sol poente avermelhado/dourado
        d.ellipse([(19, 12), (24, 17)], fill=(255, 235, 140, 255))
        d.line([(6, 17), (14, 17)], fill=(240, 160, 140, 200))
        d.line([(18, 20), (26, 20)], fill=(220, 130, 120, 180))
    else: # noite
        # Lua crescente
        d.ellipse([(20, 7), (25, 12)], fill=(240, 245, 255, 255))
        d.ellipse([(19, 6), (23, 11)], fill=(22, 32, 70, 255)) # recorte crescente
        # Estrelas brilhantes
        d.point((8, 8), fill=(255, 255, 255, 255))
        d.point((7, 17), fill=(220, 235, 255, 220))
        d.point((13, 21), fill=(210, 230, 255, 200))
        d.point((24, 23), fill=(230, 240, 255, 220))
    
    # Brilho diagonal do vidro
    for i in range(8):
        alpha = 60 if mode != 'noite' else 35
        d.point((6+i, 9+i), fill=(255, 255, 255, alpha))
        d.point((7+i, 9+i), fill=(255, 255, 255, alpha))
        d.point((18+i, 9+i), fill=(255, 255, 255, alpha))
        d.point((19+i, 9+i), fill=(255, 255, 255, alpha))
    
    # 3. Moldura Externa de Madeira
    # Topo
    d.line([(2, 1), (29, 1)], fill=C_BEAM_DARK)
    d.line([(1, 2), (30, 2)], fill=C_WIN_LIGHT)
    d.line([(2, 3), (29, 3)], fill=C_WIN_MID)
    # Laterais
    d.line([(1, 2), (1, 30)], fill=C_BEAM_DARK)
    d.line([(2, 3), (2, 30)], fill=C_WIN_LIGHT)
    d.line([(3, 3), (3, 30)], fill=C_WIN_DARK)
    
    d.line([(30, 2), (30, 30)], fill=C_BEAM_DARK)
    d.line([(29, 3), (29, 30)], fill=C_WIN_DARK)
    d.line([(28, 3), (28, 30)], fill=C_WIN_MID)
    
    # Divisórias de Madeira (cruzeta da janela - 4 quadrantes)
    # Vertical central
    d.line([(15, 3), (15, 30)], fill=C_WIN_LIGHT)
    d.line([(16, 3), (16, 30)], fill=C_WIN_MID)
    d.line([(17, 3), (17, 30)], fill=C_BEAM_DARK)
    
    # Horizontal central
    d.line([(3, 16), (28, 16)], fill=C_WIN_LIGHT)
    d.line([(3, 17), (28, 17)], fill=C_WIN_MID)
    d.line([(3, 18), (28, 18)], fill=C_BEAM_DARK)
    
    # 4. Peitoril Robusto de Madeira (Sill)
    d.line([(0, 30), (31, 30)], fill=C_BEAM_DARK)
    d.line([(0, 31), (31, 31)], fill=C_WIN_LIGHT)
    d.line([(0, 32), (31, 32)], fill=C_WIN_MID)
    d.line([(1, 33), (30, 33)], fill=C_WIN_DARK)
    d.line([(1, 34), (30, 34)], fill=C_BEAM_DARK)
    d.line([(2, 35), (29, 35)], fill=(20, 14, 10, 160)) # sombra projetada na parede
    
    return w

win_dia = create_window_sprite('dia')
win_tarde = create_window_sprite('tarde')
win_noite = create_window_sprite('noite')

# Salvar sprites individuais para uso em objetos no jogo
win_dia.save('assets/janela_dia.png')
win_tarde.save('assets/janela_tarde.png')
win_noite.save('assets/janela_noite.png')

# Salvar spritesheet de animação dia -> tarde -> noite (3 frames de 32x36)
win_strip = Image.new('RGBA', (32 * 3, 36), (0, 0, 0, 0))
win_strip.paste(win_dia, (0, 0))
win_strip.paste(win_tarde, (32, 0))
win_strip.paste(win_noite, (64, 0))
win_strip.save('assets/janela_ciclo_animada.png')
win_strip.save('Smaug 1/Tilemap/janela_ciclo_animada.png')

print('Janelas Dia/Tarde/Noite geradas.')

# -------------------------------------------------------------
# 2. CRIAR OS TILES DO QUARTO COMPACTO
# -------------------------------------------------------------
# Piso
def make_cozy_floor(shift=0):
    t = Image.new('RGBA', (TILE, TILE), C_FLOOR_MID)
    d = ImageDraw.Draw(t)
    for p in range(4):
        y0 = p * 4
        d.line([(0, y0), (15, y0)], fill=C_FLOOR_GROOVE)
        d.line([(0, y0+1), (15, y0+1)], fill=C_FLOOR_LIGHT)
        d.line([(0, y0+2), (15, y0+2)], fill=C_FLOOR_MID)
        d.line([(0, y0+3), (15, y0+3)], fill=C_FLOOR_DARK)
        jx = (p * 5 + shift * 7) % 16
        d.line([(jx, y0), (jx, y0+3)], fill=C_FLOOR_GROOVE)
    return t

# Parede de Tijolinhos Aconchegante
def make_cozy_wall(y_type='mid', variant=0):
    t = Image.new('RGBA', (TILE, TILE), C_WALL_BG)
    d = ImageDraw.Draw(t)
    if y_type == 'top':
        # Sombra da viga do teto
        d.line([(0, 0), (15, 0)], fill=C_BEAM_DARK)
        d.line([(0, 1), (15, 1)], fill=(80, 60, 48, 255))
        d.line([(0, 2), (15, 2)], fill=C_WALL_SHADOW)
        d.line([(0, 3), (15, 3)], fill=C_WALL_SHADOW)
        y_start = 4
    else:
        y_start = 0
    
    # Desenhar tijolos
    for row in range(4):
        by = row * 4
        if by >= y_start:
            d.line([(0, by), (15, by)], fill=C_WALL_LINE)
            # juntas alternadas
            offset = 8 if (row % 2 == 1) else 0
            d.point(((offset + 4) % 16, by+1), fill=C_WALL_LINE)
            d.point(((offset + 4) % 16, by+2), fill=C_WALL_LINE)
            d.point(((offset + 4) % 16, by+3), fill=C_WALL_LINE)
            d.point(((offset + 12) % 16, by+1), fill=C_WALL_LINE)
            d.point(((offset + 12) % 16, by+2), fill=C_WALL_LINE)
            d.point(((offset + 12) % 16, by+3), fill=C_WALL_LINE)
            # destaques de tijolo
            d.line([(offset % 16, by+1), ((offset+3) % 16, by+1)], fill=C_WALL_BRICK)
    return t

# Rodapé de Madeira
def make_cozy_baseboard():
    t = make_cozy_wall('mid')
    d = ImageDraw.Draw(t)
    d.line([(0, 7), (15, 7)], fill=C_BEAM_MID)
    for y in range(8, 12):
        d.line([(0, y), (15, y)], fill=C_BEAM_DARK)
    d.line([(0, 8), (15, 8)], fill=C_BEAM_LIGHT)
    d.line([(0, 12), (15, 12)], fill=(32, 20, 14, 255))
    # Sombra projetada no piso
    d.line([(0, 13), (15, 13)], fill=(28, 18, 12, 160))
    d.line([(0, 14), (15, 14)], fill=(28, 18, 12, 70))
    return t

# Vigas de Moldura (Beams)
def make_beam_h():
    t = Image.new('RGBA', (TILE, TILE), C_BEAM_MID)
    d = ImageDraw.Draw(t)
    d.line([(0, 0), (15, 0)], fill=C_BEAM_DARK)
    d.line([(0, 1), (15, 1)], fill=C_BEAM_HIGHLIGHT)
    d.line([(0, 2), (15, 2)], fill=C_BEAM_LIGHT)
    for y in range(3, 14):
        d.line([(0, y), (15, y)], fill=C_BEAM_MID)
    d.line([(0, 14), (15, 14)], fill=C_BEAM_DARK)
    d.line([(0, 15), (15, 15)], fill=(16, 10, 8, 255))
    return t

def make_beam_v():
    t = Image.new('RGBA', (TILE, TILE), C_BEAM_MID)
    d = ImageDraw.Draw(t)
    d.line([(0, 0), (0, 15)], fill=C_BEAM_DARK)
    d.line([(1, 0), (1, 15)], fill=C_BEAM_HIGHLIGHT)
    d.line([(2, 0), (2, 15)], fill=C_BEAM_LIGHT)
    for x in range(3, 13):
        d.line([(x, 0), (x, 15)], fill=C_BEAM_MID)
    d.line([(13, 0), (13, 15)], fill=C_BEAM_DARK)
    d.line([(14, 0), (14, 15)], fill=(16, 10, 8, 255))
    d.line([(15, 0), (15, 15)], fill=(0, 0, 0, 0)) # vazio externo
    return t

# -------------------------------------------------------------
# 3. ITENS DE BAGUNÇA E DETALHES (CLUTTER)
# -------------------------------------------------------------
# Papéis soltos no chão
def make_paper_clutter():
    img = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # folha 1 inclinada
    d.polygon([(2, 4), (8, 2), (10, 9), (4, 11)], fill=(240, 238, 226, 255), outline=(170, 164, 150, 255))
    # rascunho de texto
    d.line([(4, 5), (7, 4)], fill=(110, 104, 98, 255))
    d.line([(4, 7), (8, 6)], fill=(110, 104, 98, 255))
    # folha 2
    d.polygon([(7, 8), (14, 7), (15, 14), (8, 15)], fill=(235, 230, 215, 255), outline=(160, 154, 140, 255))
    d.line([(9, 10), (13, 9)], fill=(110, 104, 98, 255))
    return img

# Pilha de livros no chão
def make_book_stack():
    img = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Livro base (azul escuro)
    d.rectangle([(2, 11), (13, 14)], fill=(38, 54, 88, 255), outline=(22, 32, 54, 255))
    d.line([(4, 12), (11, 12)], fill=(230, 225, 210, 255))
    # Livro meio (vermelho)
    d.rectangle([(3, 7), (12, 10)], fill=(132, 44, 46, 255), outline=(78, 26, 28, 255))
    d.line([(5, 8), (10, 8)], fill=(230, 225, 210, 255))
    # Livro topo inclinado (verde)
    d.polygon([(3, 4), (11, 3), (12, 6), (4, 7)], fill=(48, 92, 56, 255), outline=(28, 54, 34, 255))
    return img

# Chinelo / Pantufa perto da cama
def make_slippers():
    img = Image.new('RGBA', (16, 16), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Pé esquerdo
    d.ellipse([(2, 6), (6, 12)], fill=(158, 64, 68, 255), outline=(88, 34, 38, 255))
    d.line([(3, 7), (5, 7)], fill=(235, 215, 215, 255))
    # Pé direito levemente torto
    d.ellipse([(8, 7), (12, 13)], fill=(158, 64, 68, 255), outline=(88, 34, 38, 255))
    d.line([(9, 8), (11, 8)], fill=(235, 215, 215, 255))
    return img

# Quadro de cortiça de investigação (pistas de Linhas Ocultas!)
def make_corkboard():
    img = Image.new('RGBA', (26, 20), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    # Moldura madeira
    d.rectangle([(0, 0), (25, 19)], fill=(182, 140, 96, 255), outline=(74, 52, 34, 255))
    # Cortiça
    d.rectangle([(2, 2), (23, 17)], fill=(198, 154, 110, 255))
    # Pontilhado cortiça
    d.point((5, 5), fill=(168, 126, 84, 255))
    d.point((14, 9), fill=(168, 126, 84, 255))
    d.point((19, 4), fill=(168, 126, 84, 255))
    # Fotos / recortes
    d.rectangle([(4, 4), (9, 9)], fill=(245, 245, 240, 255), outline=(60, 50, 40, 255))
    d.rectangle([(5, 5), (8, 7)], fill=(80, 110, 140, 255)) # foto
    d.point((6, 3), fill=(220, 40, 40, 255)) # percevejo vermelho
    
    d.rectangle([(16, 5), (21, 10)], fill=(245, 245, 240, 255), outline=(60, 50, 40, 255))
    d.point((18, 4), fill=(220, 180, 40, 255)) # percevejo amarelo
    
    # Recorte embaixo
    d.rectangle([(10, 11), (17, 16)], fill=(240, 235, 200, 255), outline=(70, 60, 50, 255))
    d.point((13, 10), fill=(220, 40, 40, 255))
    
    # Linha vermelha ligando as pistas (Linhas Ocultas!)
    d.line([(6, 4), (13, 11)], fill=(220, 40, 40, 255))
    d.line([(13, 11), (18, 5)], fill=(220, 40, 40, 255))
    return img

paper_item = make_paper_clutter()
book_item = make_book_stack()
slippers_item = make_slippers()
corkboard_item = make_corkboard()

# -------------------------------------------------------------
# 4. RENDERIZAR O QUARTO COMPACTO (14x11 tiles = 224x176 px)
# -------------------------------------------------------------
def render_compact_room(time_of_day='dia'):
    # Base vazia preta ao redor (vazio fora do quarto)
    room = Image.new('RGBA', (ROOM_W * TILE, ROOM_H * TILE), (14, 10, 12, 255))
    
    # Chão de madeira da row 3 até row 9, col 1 até col 12
    for ry in range(3, ROOM_H - 1):
        for rx in range(1, ROOM_W - 1):
            wt = make_cozy_floor((rx + ry * 3) % 4)
            room.paste(wt, (rx * TILE, ry * TILE))
    
    # Parede Norte:
    # Row 1: Parede Tijolo Topo
    for rx in range(1, ROOM_W - 1):
        room.paste(make_cozy_wall('top', rx % 2), (rx * TILE, 1 * TILE))
    # Row 2: Rodapé
    for rx in range(1, ROOM_W - 1):
        room.paste(make_cozy_baseboard(), (rx * TILE, 2 * TILE))
    
    # Viga Superior (Row 0)
    for rx in range(0, ROOM_W):
        room.paste(make_beam_h(), (rx * TILE, 0))
    
    # Viga Esquerda (Col 0)
    for ry in range(1, ROOM_H - 1):
        room.paste(make_beam_v(), (0, ry * TILE))
        
    # Viga Direita (Col 13)
    beam_v_flipped = make_beam_v().transpose(Image.FLIP_LEFT_RIGHT)
    for ry in range(1, ROOM_H - 1):
        room.paste(beam_v_flipped, ((ROOM_W - 1) * TILE, ry * TILE))
        
    # Viga Inferior (Row 10) com soleira de porta no centro (Col 6..7)
    for rx in range(0, ROOM_W):
        if rx in (6, 7):
            # Soleira de madeira da porta
            soleira = Image.new('RGBA', (TILE, TILE), C_BEAM_MID)
            sd = ImageDraw.Draw(soleira)
            sd.line([(0, 0), (15, 0)], fill=C_BEAM_LIGHT)
            sd.line([(0, 1), (15, 1)], fill=C_BEAM_MID)
            sd.line([(0, 14), (15, 14)], fill=C_BEAM_DARK)
            sd.line([(0, 15), (15, 15)], fill=(16, 10, 8, 255))
            room.paste(soleira, (rx * TILE, (ROOM_H - 1) * TILE))
        else:
            room.paste(make_beam_h(), (rx * TILE, (ROOM_H - 1) * TILE))
    
    # ---------------------------------------------------------
    # MOBÍLIA E BAGUNÇA COMPACTA (LIVED-IN ROOM)
    # ---------------------------------------------------------
    room1 = Image.open('Smaug 1/Tilemap/Tilemap room (1).png').convert('RGBA')
    room2 = Image.open('Smaug 1/Tilemap/Tilemap room02.png').convert('RGBA')
    
    bed = room1.crop((18, 55, 18+31, 55+45))
    desk = room1.crop((14, 16, 14+39, 16+34))
    shelf = room1.crop((121, 7, 121+34, 7+49))
    plant = room1.crop((86, 35, 86+20, 35+25))
    
    wardrobe = room2.crop((164, 5, 164+22, 5+42))
    pc = room2.crop((46, 80, 46+28, 80+30))
    table_books = room2.crop((111, 55, 111+33, 55+25))
    clock = room2.crop((172, 54, 172+18, 54+18))
    box = room2.crop((83, 75, 83+20, 75+21))
    bin_item = room2.crop((103, 32, 103+12, 32+17))
    pencil = room2.crop((152, 57, 152+8, 57+13))
    
    # 1. Janela Central com o estado correspondente (Dia / Tarde / Noite)
    cur_win = win_dia if time_of_day == 'dia' else (win_tarde if time_of_day == 'tarde' else win_noite)
    room.paste(cur_win, (6 * TILE - 4, 8), cur_win)
    
    # 2. Decorações na Parede
    # Quadro de pistas/investigação à direita da janela
    room.paste(corkboard_item, (8 * TILE + 8, 1 * TILE - 2), corkboard_item)
    # Relógio à esquerda
    room.paste(clock, (2 * TILE + 6, 6), clock)
    
    # 3. Tapete em frente à cama
    carpet_green = room2.crop((124, 86, 124+76, 86+48))
    # Reduzir ou usar tapete persa aconchegante
    room.paste(carpet_green, (1 * TILE + 4, 5 * TILE + 4), carpet_green)
    
    # 4. Cama no canto superior esquerdo
    room.paste(bed, (1 * TILE + 4, 2 * TILE + 4), bed)
    # Chinelos jogados ao lado da cama
    room.paste(slippers_item, (3 * TILE + 8, 5 * TILE + 8), slippers_item)
    
    # 5. Guarda-roupa ao lado da cama
    room.paste(wardrobe, (3 * TILE + 8, 2 * TILE + 2), wardrobe)
    
    # 6. Estante de livros no canto superior direito
    room.paste(shelf, (10 * TILE + 6, 1 * TILE + 10), shelf)
    # Pilha de livros caídos no chão ao lado da estante
    room.paste(book_item, (10 * TILE + 4, 4 * TILE + 8), book_item)
    
    # 7. Escrivaninha de estudos no canto inferior direito
    room.paste(desk, (8 * TILE + 4, 5 * TILE + 4), desk)
    room.paste(pc, (8 * TILE + 8, 4 * TILE + 12), pc)
    room.paste(pencil, (8 * TILE + 4, 5 * TILE + 4), pencil)
    
    # Abajur na escrivaninha
    lamp = Image.new('RGBA', (16, 24), (0,0,0,0))
    ld = ImageDraw.Draw(lamp)
    ld.ellipse([(3, 18), (12, 22)], fill=(44, 48, 54, 255))
    ld.line([(7, 19), (7, 8)], fill=(32, 34, 38, 255))
    ld.line([(7, 8), (11, 5)], fill=(32, 34, 38, 255))
    ld.polygon([(8, 3), (14, 5), (13, 9), (7, 7)], fill=(22, 24, 28, 255))
    # Luz acesa se for tarde ou noite
    if time_of_day in ('tarde', 'noite'):
        ld.polygon([(9, 7), (13, 9), (11, 13)], fill=(255, 245, 170, 255))
    else:
        ld.polygon([(9, 7), (13, 9), (11, 13)], fill=(180, 175, 150, 255))
    room.paste(lamp, (10 * TILE + 6, 4 * TILE + 10), lamp)
    
    # 8. Cadeira em frente à escrivaninha
    chair = Image.new('RGBA', (16, 18), (0,0,0,0))
    cd = ImageDraw.Draw(chair)
    cd.rectangle([(3, 2), (12, 10)], fill=(54, 76, 114, 255), outline=(28, 42, 68, 255)) # encosto azul
    cd.rectangle([(2, 10), (13, 14)], fill=(44, 62, 94, 255), outline=(22, 34, 54, 255)) # assento
    cd.line([(3, 14), (3, 17)], fill=C_BEAM_DARK) # pernas
    cd.line([(12, 14), (12, 17)], fill=C_BEAM_DARK)
    room.paste(chair, (8 * TILE + 14, 7 * TILE - 2), chair)
    
    # 9. Lixeira transbordando papéis ao lado da mesa
    room.paste(bin_item, (10 * TILE + 8, 7 * TILE + 4), bin_item)
    # Papéis amassados saindo da lixeira e no chão
    room.paste(paper_item, (9 * TILE + 4, 7 * TILE + 6), paper_item)
    room.paste(paper_item, (7 * TILE + 2, 6 * TILE + 8), paper_item)
    
    # 10. Caixa de papelão com anotações no canto inferior esquerdo
    room.paste(box, (1 * TILE + 6, 8 * TILE + 2), box)
    
    # 11. Planta no vaso no canto direito
    room.paste(plant, (11 * TILE + 4, 7 * TILE + 6), plant)
    
    # 12. Personagem Camilla no quarto
    camilla_sheet = Image.open('Smaug 1/Camilla/Camilla Idle.png').convert('RGBA')
    camilla_frame = camilla_sheet.crop((0, 0, 32, 32))
    shadow = Image.open('Smaug 1/Camilla/Shadow.png').convert('RGBA')
    c_x = 5 * TILE + 4
    c_y = 5 * TILE + 8
    room.paste(shadow, (c_x + 6, c_y + 26), shadow)
    room.paste(camilla_frame, (c_x, c_y), camilla_frame)
    
    # ---------------------------------------------------------
    # EFEITO DE ILUMINAÇÃO DA JANELA E AMBIENTE (DIA / TARDE / NOITE)
    # ---------------------------------------------------------
    overlay = Image.new('RGBA', room.size, (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    
    wx = 6 * TILE + 12
    wy = 24
    
    if time_of_day == 'dia':
        # Facho de luz solar diagonal amarelada vindo da janela
        light_poly = [(wx - 10, wy), (wx + 10, wy), (wx + 44, wy + 90), (wx - 26, wy + 90)]
        od.polygon(light_poly, fill=(255, 245, 190, 48))
        od.polygon([(wx - 4, wy), (wx + 4, wy), (wx + 30, wy + 80), (wx - 14, wy + 80)], fill=(255, 250, 210, 35))
    elif time_of_day == 'tarde':
        # Tom geral dourado/alaranjado no quarto
        od.rectangle([(0, 0), room.size], fill=(220, 110, 40, 32))
        # Facho de luz dourada
        light_poly = [(wx - 10, wy), (wx + 10, wy), (wx + 50, wy + 95), (wx - 22, wy + 95)]
        od.polygon(light_poly, fill=(255, 180, 80, 65))
        # Brilho do abajur
        od.ellipse([(10 * TILE + 2, 4 * TILE + 6), (10 * TILE + 26, 4 * TILE + 30)], fill=(255, 220, 130, 60))
    else: # noite
        # Escuridão noturna azulada
        od.rectangle([(0, 0), room.size], fill=(12, 18, 48, 120))
        # Facho de luar azul suave da janela
        light_poly = [(wx - 10, wy), (wx + 10, wy), (wx + 40, wy + 85), (wx - 24, wy + 85)]
        od.polygon(light_poly, fill=(160, 200, 255, 45))
        # Brilho quente do abajur na escuridão
        od.ellipse([(10 * TILE - 2, 4 * TILE + 2), (10 * TILE + 30, 4 * TILE + 34)], fill=(255, 230, 140, 130))
        od.ellipse([(10 * TILE - 14, 4 * TILE - 10), (10 * TILE + 42, 4 * TILE + 46)], fill=(255, 210, 100, 60))
        # Brilho do monitor do PC ligado
        od.ellipse([(8 * TILE + 4, 4 * TILE + 10), (8 * TILE + 32, 4 * TILE + 36)], fill=(120, 180, 255, 75))

    # Compor iluminação
    room_final = Image.alpha_composite(room, overlay)
    return room_final

img_dia = render_compact_room('dia')
img_tarde = render_compact_room('tarde')
img_noite = render_compact_room('noite')

# Salvar imagens do quarto compacto
img_dia.save('quarto_compacto_dia.png')
img_tarde.save('quarto_compacto_tarde.png')
img_noite.save('quarto_compacto_noite.png')

# Versão 3x ampliada
img_dia.resize((img_dia.width * 3, img_dia.height * 3), Image.NEAREST).save('quarto_compacto_dia_3x.png')
img_tarde.resize((img_tarde.width * 3, img_tarde.height * 3), Image.NEAREST).save('quarto_compacto_tarde_3x.png')
img_noite.resize((img_noite.width * 3, img_noite.height * 3), Image.NEAREST).save('quarto_compacto_noite_3x.png')

# Montar uma imagem comparativa lado a lado (Dia, Tarde, Noite)
comp_w = img_dia.width * 3 + 16
comp_h = img_dia.height
comp = Image.new('RGBA', (comp_w, comp_h), (12, 10, 14, 255))
comp.paste(img_dia, (0, 0))
comp.paste(img_tarde, (img_dia.width + 8, 0))
comp.paste(img_noite, ((img_dia.width + 8) * 2, 0))
comp.save('quarto_ciclo_dia_tarde_noite.png')
comp.resize((comp.width * 2, comp.height * 2), Image.NEAREST).save('quarto_ciclo_dia_tarde_noite_2x.png')

print('Todas as versões do quarto compacto geradas com sucesso!')
