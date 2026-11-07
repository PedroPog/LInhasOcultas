"""Exporta um mapa do Tiled (.tmj) para o GDevelop, com um atlas unico.

O GDevelop so le o PRIMEIRO tileset de um TileMap. Este script:
  * junta todos os tilesets usados (grades e colecoes de imagens) num atlas de 10 colunas;
  * converte objetos-tile (ex.: camada "Predios", cada predio e uma imagem inteira)
    numa camada de tiles com o mesmo nome, recortando a imagem em tiles 16x16;
  * marca colisao (tile com a classe "Colisao") embaixo dos tiles opacos dos predios,
    entao mover um predio no Tiled ja move a colisao dele;
  * mantem as camadas de retangulos (Saidas, Portas...) so como referencia.

Uso:
    python Mapas/ferramentas/exportar_gdevelop.py <mapa.tmj> <saida.json> <atlas.png>
"""
import json, os, sys
from PIL import Image

T, COLS = 16, 10
TAG = 'Colisao'
FLAGS = 0xF0000000
OPACO_MIN = 0.35           # fracao de pixels opacos para o tile do predio ter colisao


def exportar(tmj, saida, atlas_png, tipos_solidos=('predio',)):
    base = os.path.dirname(os.path.abspath(tmj))
    mapa = json.load(open(tmj, encoding='utf-8'))
    W, H = mapa['width'], mapa['height']

    tiles = []               # imagens 16x16 do atlas, na ordem
    vistos = {}              # bytes -> indice (tiles repetidos entram uma vez so)
    tipos = {}               # indice no atlas -> classe
    gid_novo = {}            # gid antigo -> gid novo (grades)
    imagens = {}             # gid antigo -> Image (colecoes)

    def adicionar(img, classe=None):
        chave = img.tobytes() + (classe or '').encode()
        if chave in vistos:
            return vistos[chave] + 1
        vistos[chave] = len(tiles)
        tiles.append(img)
        if classe:
            tipos[len(tiles) - 1] = classe
        return len(tiles)

    for ts in mapa['tilesets']:
        first = ts['firstgid']
        classes = {t['id']: t.get('type') or t.get('class') for t in ts.get('tiles', [])}
        if 'image' in ts:
            img = Image.open(os.path.join(base, ts['image'])).convert('RGBA')
            cols = ts['columns']
            for i in range(ts['tilecount']):
                x, y = (i % cols) * T, (i // cols) * T
                gid_novo[first + i] = adicionar(img.crop((x, y, x + T, y + T)), classes.get(i))
        else:
            for t in ts.get('tiles', []):
                imagens[first + t['id']] = Image.open(os.path.join(base, t['image'])).convert('RGBA')

    colisao = next((i + 1 for i, c in tipos.items() if c == TAG), None)
    if colisao is None:
        colisao = adicionar(Image.new('RGBA', (T, T), (220, 30, 30, 110)), TAG)

    camadas, cam_colisao, solidos = [], None, []
    for l in mapa['layers']:
        if l['type'] == 'tilelayer':
            dados = [(gid_novo.get(v & ~FLAGS, 0) | (v & FLAGS)) if v else 0 for v in l['data']]
            nova = dict(l, data=dados)
            if l['name'] == 'Colisao':
                cam_colisao = nova
            camadas.append(nova)
        elif any(o.get('gid') for o in l.get('objects', [])):
            dados = [0] * (W * H)
            for o in l['objects']:
                img = imagens.get(o.get('gid', 0) & ~FLAGS)
                if img is None or not o.get('visible', True):
                    continue
                if (o['width'], o['height']) != img.size:
                    img = img.resize((int(o['width']), int(o['height'])), Image.NEAREST)
                tx, ty = round(o['x'] / T), round((o['y'] - o['height']) / T)
                solido = (o.get('type') or o.get('class')) in tipos_solidos
                for j in range(img.height // T):
                    for i in range(img.width // T):
                        x, y = tx + i, ty + j
                        if not (0 <= x < W and 0 <= y < H):
                            continue
                        peca = img.crop((i * T, j * T, i * T + T, j * T + T))
                        alfa = sum(1 for a in peca.getchannel('A').getdata() if a > 0) / (T * T)
                        if alfa == 0:
                            continue
                        dados[y * W + x] = adicionar(peca)
                        if solido and alfa >= OPACO_MIN:
                            solidos.append(y * W + x)
            camadas.append({"data": dados, "height": H, "id": l['id'], "name": l['name'],
                            "opacity": l.get('opacity', 1), "type": "tilelayer",
                            "visible": l.get('visible', True), "width": W, "x": 0, "y": 0})
        else:
            camadas.append(l)

    if cam_colisao is None:
        cam_colisao = {"data": [0] * (W * H), "height": H, "id": 99, "name": "Colisao",
                       "opacity": 1, "type": "tilelayer", "visible": False, "width": W,
                       "x": 0, "y": 0}
        camadas.append(cam_colisao)
    for k in solidos:
        cam_colisao['data'][k] = colisao

    linhas = (len(tiles) + COLS - 1) // COLS
    atlas = Image.new('RGBA', (COLS * T, linhas * T), (0, 0, 0, 0))
    for n, img in enumerate(tiles):
        atlas.paste(img, ((n % COLS) * T, (n // COLS) * T))
    atlas.save(atlas_png)

    rel = os.path.relpath(atlas_png, os.path.dirname(os.path.abspath(saida))).replace('\\', '/')
    mapa_gd = dict(mapa, layers=camadas, tilesets=[{
        "columns": COLS, "firstgid": 1, "image": rel, "imageheight": linhas * T,
        "imagewidth": COLS * T, "margin": 0, "name": os.path.splitext(os.path.basename(atlas_png))[0],
        "spacing": 0, "tilecount": linhas * COLS, "tileheight": T, "tilewidth": T,
        "tiles": [{"id": i, "type": c} for i, c in sorted(tipos.items())]}])
    with open(saida, 'w', encoding='utf-8') as f:
        json.dump(mapa_gd, f, indent=1)
    return len(tiles), len(solidos)


if __name__ == '__main__':
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    n, s = exportar(*sys.argv[1:])
    print('ok: %d tiles no atlas, %d tiles de colisao dos predios' % (n, s))
