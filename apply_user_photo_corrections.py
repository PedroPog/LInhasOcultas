# -*- coding: utf-8 -*-
from PIL import Image, ImageDraw
import json
import shutil

TILE = 16
ROOM_W = 14 # 224 px
ROOM_H = 11 # 176 px

import create_compact_cozy_bedroom as cb

# 1. Carregar sprites dos novos itens
lanterna = Image.open('assets/ItemLanterna.png').convert('RGBA')
mapa = Image.open('assets/ItemMapaEnrolado.png').convert('RGBA')
porta = Image.open('assets/PortaQuarto.png').convert('RGBA')

# 2. Montar a imagem do quarto 100% corrigida
room = Image.new('RGBA', (ROOM_W * TILE, ROOM_H * TILE), (14, 10, 12, 255))

# Chão de madeira
for ry in range(3, ROOM_H - 1):
    for rx in range(1, ROOM_W - 1):
        wt = cb.make_cozy_floor((rx + ry * 3) % 4)
        room.paste(wt, (rx * TILE, ry * TILE))

# Parede Norte: Row 1 (Topo tijolo) e Row 2 (Rodapé) - SEM NENHUM BURACO!
for rx in range(1, ROOM_W - 1):
    room.paste(cb.make_cozy_wall('top', rx % 2), (rx * TILE, 1 * TILE))
    room.paste(cb.make_cozy_baseboard(), (rx * TILE, 2 * TILE))

# Vigas Superiores (Row 0) - CONTÍNUAS
for rx in range(0, ROOM_W):
    room.paste(cb.make_beam_h(), (rx * TILE, 0))

# Viga Esquerda e Direita
for ry in range(1, ROOM_H - 1):
    room.paste(cb.make_beam_v(), (0, ry * TILE))
    room.paste(cb.make_beam_v().transpose(Image.FLIP_LEFT_RIGHT), ((ROOM_W - 1) * TILE, ry * TILE))

# Viga Inferior (Row 10)
for rx in range(0, ROOM_W):
    room.paste(cb.make_beam_h(), (rx * TILE, (ROOM_H - 1) * TILE))

# PORTA DE ENTRADA NO LUGAR DOS BLOCOS CINZAS (Col 6..7, Row 10)
room.paste(porta, (6 * TILE, (ROOM_H - 1) * TILE - 2), porta)

# -------------------------------------------------------------
# MOBÍLIA E ITENS (CORRIGIDOS)
# -------------------------------------------------------------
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

# Janela no centro (Dia)
room.paste(cb.win_dia, (6 * TILE - 4, 8), cb.win_dia)

# Quadro de cortiça de pistas
room.paste(cb.corkboard_item, (8 * TILE + 8, 1 * TILE - 2), cb.corkboard_item)

# Relógio na parede à esquerda
room.paste(clock, (2 * TILE + 6, 6), clock)

# Cama e Guarda-roupa bem espaçados (sem buracos nem sobreposição esquisita)
room.paste(bed, (1 * TILE + 4, 2 * TILE + 4), bed)
room.paste(wardrobe, (3 * TILE + 8, 2 * TILE + 2), wardrobe)

# Estante de livros no canto direito
room.paste(shelf, (10 * TILE + 6, 1 * TILE + 10), shelf)
# Livros caídos no chão
room.paste(cb.book_item, (10 * TILE + 4, 4 * TILE + 8), cb.book_item)

# Escrivaninha de estudos
room.paste(desk, (8 * TILE + 4, 5 * TILE + 4), desk)
# PC no canto esquerdo da mesa
room.paste(pc, (8 * TILE + 6, 4 * TILE + 12), pc)

# LANTERNA E MAPA ENROLADO NA MESA!
# Mapa enrolado no meio da mesa
room.paste(mapa, (9 * TILE + 8, 5 * TILE + 8), mapa)
# Lanterna na parte direita da mesa
room.paste(lanterna, (10 * TILE + 6, 5 * TILE + 4), lanterna)

# Cadeira
chair = Image.new('RGBA', (16, 18), (0,0,0,0))
cd = ImageDraw.Draw(chair)
cd.rectangle([(3, 2), (12, 10)], fill=(54, 76, 114, 255), outline=(28, 42, 68, 255))
cd.rectangle([(2, 10), (13, 14)], fill=(44, 62, 94, 255), outline=(22, 34, 54, 255))
cd.line([(3, 14), (3, 17)], fill=(48, 30, 20, 255))
cd.line([(12, 14), (12, 17)], fill=(48, 30, 20, 255))
room.paste(chair, (8 * TILE + 14, 7 * TILE - 2), chair)

# Lixeira e papéis no chão (sem linhas pretas estranhas!)
room.paste(bin_item, (10 * TILE + 8, 7 * TILE + 4), bin_item)
room.paste(cb.paper_item, (9 * TILE + 4, 7 * TILE + 6), cb.paper_item)
room.paste(cb.paper_item, (7 * TILE + 2, 6 * TILE + 8), cb.paper_item)

# Chinelos
room.paste(cb.slippers_item, (3 * TILE + 8, 5 * TILE + 8), cb.slippers_item)

# Caixa de papelão no canto inferior esquerdo corrigida e posicionada
room.paste(box, (1 * TILE + 6, 7 * TILE + 14), box)

# Planta
room.paste(plant, (11 * TILE + 4, 7 * TILE + 6), plant)

# Salvar imagens corrigidas
room.save('quarto_corrigido_final.png')
room_3x = room.resize((room.width * 3, room.height * 3), Image.NEAREST)
room_3x.save('quarto_corrigido_final_3x.png')

# -------------------------------------------------------------
# 3. ATUALIZAR MAPAS DO TILED (.tmj) COM OS ITENS COLETÁVEIS
# -------------------------------------------------------------
def gid(col, row):
    return 1 + row * 10 + col

# Atualizar mapa TMJ
with open('Mapas/mapas_oficial/mapa_quarto.tmj', 'r') as f:
    tmj = json.load(f)

# Objeto de interação para a Lanterna e para o Mapa
colisoes = [
    # Parede Norte
    {'height': 48, 'id': 1, 'name': 'ColisaoParedeTopo', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': ROOM_W * 16, 'x': 0, 'y': 0},
    # Viga Esquerda
    {'height': ROOM_H * 16, 'id': 2, 'name': 'ColisaoParedeEsq', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 16, 'x': 0, 'y': 0},
    # Viga Direita
    {'height': ROOM_H * 16, 'id': 3, 'name': 'ColisaoParedeDir', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 16, 'x': (ROOM_W - 1) * 16, 'y': 0},
    # Parede Inferior Esquerda
    {'height': 16, 'id': 4, 'name': 'ColisaoParedeBaixoEsq', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 6 * 16, 'x': 0, 'y': (ROOM_H - 1) * 16},
    # Parede Inferior Direita
    {'height': 16, 'id': 5, 'name': 'ColisaoParedeBaixoDir', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 6 * 16, 'x': 8 * 16, 'y': (ROOM_H - 1) * 16},
    # Porta / Saida
    {'height': 16, 'id': 6, 'name': 'PortaSaida', 'opacity': 1, 'rotation': 0, 'type': 'Teleporte', 'visible': True, 'width': 32, 'x': 6 * 16, 'y': (ROOM_H - 1) * 16},
    
    # Cama
    {'height': 24, 'id': 7, 'name': 'ColisaoCama', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 30, 'x': 1 * 16 + 2, 'y': 3 * 16 + 8},
    # Guarda-roupa
    {'height': 20, 'id': 8, 'name': 'ColisaoGuardaRoupa', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 16, 'x': 3 * 16 + 4, 'y': 3 * 16 + 10},
    # Estante
    {'height': 24, 'id': 9, 'name': 'ColisaoEstante', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 32, 'x': 10 * 16 + 4, 'y': 2 * 16 + 12},
    # Mesa
    {'height': 20, 'id': 10, 'name': 'ColisaoMesa', 'opacity': 1, 'rotation': 0, 'type': 'Colisao', 'visible': True, 'width': 44, 'x': 8 * 16 + 4, 'y': 5 * 16 + 8},
    
    # ITENS COLETÁVEIS NA MESA COM INTERAÇÃO:
    {
        'height': 16,
        'id': 11,
        'name': 'ItemLanterna',
        'opacity': 1,
        'rotation': 0,
        'type': 'ItemColetavel',
        'visible': True,
        'width': 16,
        'x': 10 * 16 + 6,
        'y': 5 * 16 + 4,
        'properties': [
            {'name': 'item', 'type': 'string', 'value': 'lanterna'},
            {'name': 'mensagem', 'type': 'string', 'value': 'Voce pegou a lanterna!'}
        ]
    },
    {
        'height': 16,
        'id': 12,
        'name': 'ItemMapa',
        'opacity': 1,
        'rotation': 0,
        'type': 'ItemColetavel',
        'visible': True,
        'width': 16,
        'x': 9 * 16 + 8,
        'y': 5 * 16 + 8,
        'properties': [
            {'name': 'item', 'type': 'string', 'value': 'mapa_enrolado'},
            {'name': 'mensagem', 'type': 'string', 'value': 'Voce pegou o mapa misterioso!'}
        ]
    }
]

for l in tmj['layers']:
    if l['name'] == 'Interacoes_e_Colisoes':
        l['objects'] = colisoes

with open('Mapas/mapas_oficial/mapa_quarto.tmj', 'w', encoding='utf-8') as f:
    json.dump(tmj, f, indent=4)
with open('Mapas/mapa_quarto.tmj', 'w', encoding='utf-8') as f:
    json.dump(tmj, f, indent=4)

print('Processo concluído com sucesso!')
