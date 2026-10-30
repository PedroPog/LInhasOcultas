"""Monta o atlas unico assets/tileset_16.png e atualiza o tileset embutido de todos os mapas.

O GDevelop aceita so UMA imagem de tileset por TileMap, entao todos os tilesets 16x16
ficam empilhados num atlas de 10 colunas. Os gids existentes nunca mudam; secoes novas
entram sempre no final.

    gid   1-70    TileMap Floor            (Smaug 1/Tilemap/TileMap Floor.png)
    gid  71-140   TimeMap Street           (Smaug 1/Tilemap/TimeMap Street.png)
    gid 141-160   tileset_teste reduzido   (assets/tileset_teste_32x32.png)
    gid 161-240   tileset_teste em quartos (objetos 32px montados com 4 tiles)
    gid 241-520   Bairro NY anos 80        (assets/tileset_bairro_16.png, gerar_tileset_bairro.py)

Uso (com o Tiled e o GDevelop fechados):
    python Mapas/ferramentas/gerar_tileset_bairro.py
    python Mapas/ferramentas/montar_atlas.py
"""
import glob, json, os, re
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
T, COLS = 16, 10

floor = Image.open(os.path.join(ROOT, 'Smaug 1/Tilemap/TileMap Floor.png')).convert('RGBA')
street = Image.open(os.path.join(ROOT, 'Smaug 1/Tilemap/TimeMap Street.png')).convert('RGBA')
teste = Image.open(os.path.join(ROOT, 'assets/tileset_teste_32x32.png')).convert('RGBA')
bairro = Image.open(os.path.join(ROOT, 'assets/tileset_bairro_16.png')).convert('RGBA')
bairro_meta = json.load(open(os.path.join(HERE, 'bairro_tiles.json'), encoding='utf-8'))

BAIRRO_ROW = 24
ROWS = BAIRRO_ROW + bairro.height // T
atlas = Image.new('RGBA', (COLS * T, ROWS * T), (0, 0, 0, 0))
atlas.paste(floor, (0, 0))
atlas.paste(street, (0, 7 * T))

def reduced_gid(k): return 1 + (14 + k // 8) * COLS + k % 8
def quarter_gid(k, dx, dy): return 1 + (16 + 2 * (k // 4) + dy) * COLS + 2 * (k % 4) + dx
for k in range(16):
    t32 = teste.crop(((k % 4) * 32, (k // 4) * 32, (k % 4) * 32 + 32, (k // 4) * 32 + 32))
    g = reduced_gid(k) - 1
    atlas.paste(t32.resize((T, T), Image.NEAREST), ((g % COLS) * T, (g // COLS) * T))
    for dy in range(2):
        for dx in range(2):
            g = quarter_gid(k, dx, dy) - 1
            atlas.paste(t32.crop((dx * T, dy * T, dx * T + T, dy * T + T)), ((g % COLS) * T, (g // COLS) * T))
atlas.paste(bairro, (0, BAIRRO_ROW * T))
atlas.save(os.path.join(ROOT, 'assets/tileset_16.png'))
TILECOUNT = COLS * ROWS
BAIRRO_FIRST = BAIRRO_ROW * COLS + 1

# ---------------------------------------------------------------- tiles com colisao
SOLID = set(range(21, 31)) | {37}
SOLID |= {70 + s for s in [6, 7, 8, 16, 17, 18, 26, 27, 28, 36, 37, 38, 58, 59, 30, 39, 46, 47, 48, 49, 66]}
for g in [5, 6, 7, 9, 10, 11, 12, 13, 16]:
    SOLID.add(reduced_gid(g - 1))
    SOLID |= {quarter_gid(g - 1, dx, dy) for dx in range(2) for dy in range(2)}
SOLID |= {BAIRRO_FIRST + t['id'] for t in bairro_meta['tiles'] if t['solido']}
NAMES = {BAIRRO_FIRST + t['id']: t['nome'] for t in bairro_meta['tiles']}

def tile_entry(g):
    e = {"id": g - 1}
    if g in NAMES:
        e["properties"] = [{"name": "nome", "type": "string", "value": NAMES[g]}]
    if g in SOLID:
        e["type"] = "Colisao"
        e["objectgroup"] = {"draworder": "index", "name": "", "opacity": 1, "type": "objectgroup", "visible": True,
                            "x": 0, "y": 0, "objects": [{"height": T, "id": 1, "name": "ColisaoTile", "opacity": 1,
                                                         "rotation": 0, "type": "Colisao", "visible": True,
                                                         "width": T, "x": 0, "y": 0}]}
    return e

ENTRIES = [tile_entry(g) for g in sorted(SOLID | set(NAMES))]

def tileset_json(image_rel):
    return {"columns": COLS, "firstgid": 1, "image": image_rel, "imageheight": atlas.height, "imagewidth": atlas.width,
            "margin": 0, "name": "Tileset16", "spacing": 0, "tilecount": TILECOUNT, "tileheight": T, "tilewidth": T,
            "tiles": ENTRIES}

def tileset_xml():
    out = [f' <tileset firstgid="1" name="Tileset16" tilewidth="{T}" tileheight="{T}" tilecount="{TILECOUNT}" columns="{COLS}">',
           f'  <image source="../assets/tileset_16.png" width="{atlas.width}" height="{atlas.height}"/>']
    for e in ENTRIES:
        attr = ' type="Colisao"' if e.get('type') else ''
        out.append(f'  <tile id="{e["id"]}"{attr}>')
        if 'properties' in e:
            out += ['   <properties>', f'    <property name="nome" value="{e["properties"][0]["value"]}"/>', '   </properties>']
        if 'objectgroup' in e:
            out += ['   <objectgroup draworder="index">',
                    f'    <object id="1" name="ColisaoTile" type="Colisao" x="0" y="0" width="{T}" height="{T}"/>',
                    '   </objectgroup>']
        out.append('  </tile>')
    out.append(' </tileset>')
    return '\n'.join(out) + '\n'

def is16(j):
    return j.get('tilewidth') == T and len(j.get('tilesets', [])) >= 1

updated = []
for path in glob.glob(os.path.join(ROOT, 'Mapas', '*.tmj')) + glob.glob(os.path.join(ROOT, 'Mapas', 'mapas_exportados', '*.json')):
    j = json.load(open(path, encoding='utf-8'))
    if not is16(j):
        continue
    rel = '../assets/tileset_16.png' if os.path.dirname(path).endswith('Mapas') else '../../assets/tileset_16.png'
    j['tilesets'] = [tileset_json(rel)]
    with open(path, 'w', encoding='utf-8', newline='\r\n') as f:
        json.dump(j, f, ensure_ascii=False, indent=1)
    updated.append(os.path.relpath(path, ROOT))
for path in glob.glob(os.path.join(ROOT, 'Mapas', '*.tmx')):
    x = open(path, encoding='utf-8').read()
    if f'tilewidth="{T}"' not in x.split('\n', 2)[1]:
        continue
    x = re.sub(r' <tileset .*?</tileset>\n', lambda m: tileset_xml(), x, count=1, flags=re.S)
    open(path, 'w', encoding='utf-8', newline='\r\n').write(x)
    updated.append(os.path.relpath(path, ROOT))
print('atlas', atlas.size, 'tiles:', TILECOUNT, 'com colisao:', len(SOLID))
print('mapas atualizados:', *sorted(updated), sep='\n  ')
