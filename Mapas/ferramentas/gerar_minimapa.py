"""
Desenha o "Mapa Antigo do Vo Henrique" (tecla M) em estilo pergaminho, a partir dos mapas reais:
  assets/mapa/mapa_cidade.png, mapa_museu1.png, mapa_museu2.png   (640x360, tela inteira, com fundo escurecido)
  assets/mapa/marca_*.png                                           (marcadores 10x10)
e grava Mapas/ferramentas/minimapa.json com a escala/origem de cada mapa e a posicao das portas da cidade
(usado pelos eventos do SistemaMapa). Rode de novo se os mapas mudarem.
"""
import json, math, os, random, sys
from PIL import Image, ImageDraw, ImageFont

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
sys.path.insert(0, AQUI)
import gerar_navegacao as nav

OUT = os.path.join(ROOT, 'assets', 'mapa')
os.makedirs(OUT, exist_ok=True)
rnd = random.Random(1888)
TINTA, TINTA2 = (74, 48, 26), (118, 84, 50)
PAPEL, PAPEL2 = (230, 210, 166), (214, 190, 140)


def fonte(tam, negrito=False, italico=False):
    nomes = (['georgiab.ttf'] if negrito else []) + (['georgiai.ttf'] if italico else []) + ['georgia.ttf', 'times.ttf', 'arial.ttf']
    for n in nomes:
        f = os.path.join(os.environ.get('WINDIR', 'C:/Windows'), 'Fonts', n)
        if os.path.exists(f):
            return ImageFont.truetype(f, tam)
    return ImageFont.load_default()


def pergaminho(titulo):
    im = Image.new('RGBA', (640, 360), (0, 0, 0, 175))
    p = Image.new('RGBA', (608, 332), PAPEL + (255,))
    pp = p.load()
    for y in range(332):
        for x in range(608):
            borda = min(x, y, 607 - x, 331 - y)
            k = 1 - max(0, 18 - borda) / 18 * 0.28 + rnd.uniform(-0.035, 0.035)
            pp[x, y] = tuple(int(c * k) for c in (PAPEL if (x * 7 + y * 3) % 11 else PAPEL2)) + (255,)
    dr = ImageDraw.Draw(p)
    dr.rectangle([6, 6, 601, 325], outline=TINTA2)
    dr.rectangle([9, 9, 598, 322], outline=TINTA)
    f = fonte(17, negrito=True)
    w = dr.textlength(titulo, font=f)
    dr.text(((608 - w) / 2, 14), titulo, font=f, fill=TINTA)
    dr.line([(608 / 2 - w / 2, 36), (608 / 2 + w / 2, 36)], fill=TINTA2)
    im.alpha_composite(p, (16, 14))
    return im


def legenda(im, x, y, itens):
    dr = ImageDraw.Draw(im)
    f = fonte(11)
    for k, (marca, texto) in enumerate(itens):
        m = Image.open(os.path.join(OUT, 'marca_%s.png' % marca)).convert('RGBA')
        im.alpha_composite(m, (x, y + k * 15))
        dr.text((x + 14, y + k * 15 - 2), texto, font=f, fill=TINTA)


# ---------------- marcadores 10x10 ----------------
def marca(nome, desenho):
    m = Image.new('RGBA', (10, 10), (0, 0, 0, 0))
    desenho(m.load())
    m.save(os.path.join(OUT, 'marca_%s.png' % nome))


def disco(p, r, cor, cx=4.5, cy=4.5):
    for y in range(10):
        for x in range(10):
            if (x - cx) ** 2 + (y - cy) ** 2 <= r * r:
                p[x, y] = cor


marca('voce', lambda p: (disco(p, 4.6, (255, 255, 255, 255)), disco(p, 3.4, (200, 30, 30, 255))))


def estrela(p):
    pts = [(4.5 + (4.6 if k % 2 == 0 else 2.0) * math.cos(math.pi / 2 + k * math.pi / 5),
            4.5 - (4.6 if k % 2 == 0 else 2.0) * math.sin(math.pi / 2 + k * math.pi / 5)) for k in range(10)]
    img = Image.new('RGBA', (10, 10))
    ImageDraw.Draw(img).polygon(pts, fill=(236, 186, 40, 255), outline=(110, 70, 10, 255))
    for y in range(10):
        for x in range(10):
            if img.getpixel((x, y))[3]:
                p[x, y] = img.getpixel((x, y))


marca('pista', estrela)


def visto(p):
    disco(p, 4.6, (40, 110, 50, 255))
    for (x, y) in ((2, 5), (3, 6), (4, 7), (5, 6), (6, 5), (7, 4), (7, 3), (3, 5), (4, 6), (6, 4)):
        p[x, y] = (240, 255, 230, 255)


marca('visto', visto)
marca('falta', lambda p: (disco(p, 4.4, TINTA + (255,)), disco(p, 3.0, PAPEL + (255,))))

# ---------------- museu ----------------
proj = json.load(open(os.path.join(ROOT, 'LinhasOcultas.json'), encoding='utf-8'))
L = {l['name']: l for l in proj['layouts']}
tv = lambda i: {v['name']: v.get('value') for v in i.get('initialVariables', [])}
dados = {}
for cena, tmj, anim, titulo in (('Museu 1 Andar', 'Mapas/mapas_exportados/museu_andar1.json', 'museu1', 'Museu da Cidade  -  1º Andar'),
                                ('Museu 2 Andar', 'Mapas/mapas_exportados/museu_andar2.json', 'museu2', 'Museu da Cidade  -  2º Andar')):
    livre, W, H = nav.grade_paredes(tmj)
    K, X0, Y0 = 6, 34, 64
    im = pergaminho('Mapa Antigo do Vô Henrique  ·  ' + titulo)
    dr = ImageDraw.Draw(im)
    for y in range(H):
        for x in range(W):
            if not livre[y][x]:
                # parede: tinta so onde encosta em chao (contorno), o resto hachurado claro
                perto = any(0 <= x + a < W and 0 <= y + b < H and livre[y + b][x + a] for a in (-1, 0, 1) for b in (-1, 0, 1))
                if perto:
                    dr.rectangle([X0 + x * K, Y0 + y * K, X0 + x * K + K - 1, Y0 + y * K + K - 1], fill=TINTA)
                elif (x + y) % 2 == 0 and 0 < x < W - 1 and 0 < y < H - 1:
                    dr.point((X0 + x * K + 2, Y0 + y * K + 2), fill=TINTA2)
    f = fonte(10, italico=True)
    for i in L[cena]['instances']:
        if i['name'] == 'ZonaSala':
            nome = tv(i)['nome']
            cx = X0 + (i['x'] + i['width'] / 2) / 16 * K
            cy = Y0 + (i['y'] + i['height'] / 2) / 16 * K
            largura = i['width'] / 16 * K - 10
            linhas, atual = [], ''
            for pal in nome.split():
                teste = (atual + ' ' + pal).strip()
                if atual and dr.textlength(teste, font=f) > largura:
                    linhas.append(atual)
                    atual = pal
                else:
                    atual = teste
            linhas.append(atual)
            for k, ln in enumerate(linhas):
                w = dr.textlength(ln, font=f)
                ty = cy - 6 * len(linhas) + k * 12
                dr.rectangle([cx - w / 2 - 2, ty, cx + w / 2 + 1, ty + 11], fill=PAPEL)
                dr.text((cx - w / 2, ty - 1), ln, font=f, fill=TINTA2)
    ImageDraw.Draw(im).text((394, 66), 'Pistas da cidade', font=fonte(13, negrito=True), fill=TINTA)
    dr.line([(394, 84), (606, 84)], fill=TINTA2)
    legenda(im, 40, 290, [('voce', 'você está aqui'), ('pista', 'enigma com pista'), ('visto', 'enigma resolvido')])
    ImageDraw.Draw(im).text((470, 318), 'M ou Esc: fechar', font=fonte(10, italico=True), fill=TINTA2)
    im.save(os.path.join(OUT, 'mapa_%s.png' % anim))
    dados[cena] = {'anim': anim, 'x0': X0, 'y0': Y0, 'esc': K / 16, 'lista': [396, 92, 208]}

# ---------------- cidade ----------------
cid = json.load(open(os.path.join(ROOT, 'Mapas/mapas_oficial/cidade_compacta.tmj'), encoding='utf-8'))
W, H = cid['width'], cid['height']
Lc = {l['name']: l for l in cid['layers']}
chao = Lc['Chao']['data']
K, X0, Y0 = 5, 44, 66
im = pergaminho('Mapa Antigo do Vô Henrique  ·  A Cidade')
dr = ImageDraw.Draw(im)


def tipo(t):
    t = (t & 0x0FFFFFFF) - 1
    if 520 <= t <= 525 or 460 <= t <= 489:
        return 'rua'
    if t in (342, 343, 344, 345, 301, 526, 527, 240, 241, 242, 243, 244) or 245 <= t <= 345:
        return 'calcada'
    return 'grama'


CORES = {'rua': (150, 126, 94), 'calcada': (236, 218, 178), 'grama': (196, 194, 146)}
for y in range(H):
    for x in range(W):
        c = CORES[tipo(chao[y * W + x])]
        dr.rectangle([X0 + x * K, Y0 + y * K, X0 + x * K + K - 1, Y0 + y * K + K - 1], fill=c)
for x in range(0, W, 2):                                  # faixa da rua
    dr.line([(X0 + x * K, Y0 + 16 * K + 2), (X0 + x * K + 4, Y0 + 16 * K + 2)], fill=(236, 218, 178))
NOMES = {'casa1': 'Sr. Álvaro', 'casa2': 'D. Rosa', 'casa3': 'Sr. Benedito', 'casa4': 'D. Irene', 'antiquario': 'Antiquário',
         'livraria': 'Livraria', 'quimica': 'Química', 'relojoeiro': 'Relojoaria', 'molduras': 'Molduras',
         'camila': 'Casa', 'museu': 'MUSEU'}
f, fg = fonte(9), fonte(11, negrito=True)
for o in Lc['Predios']['objects']:
    x0, y0 = X0 + o['x'] / 16 * K, Y0 + (o['y'] - o['height']) / 16 * K
    x1, y1 = x0 + o['width'] / 16 * K, Y0 + o['y'] / 16 * K - 2 * K
    dr.rectangle([x0, y0, x1 - 1, y1 - 1], fill=(176, 140, 96), outline=TINTA)
    for k in range(int(y0) + 3, int(y1) - 1, 3):
        dr.line([(x0 + 2, k), (x1 - 3, k)], fill=(160, 124, 82))
    nome = NOMES.get(o['name'], '')
    ff = fg if o['name'] == 'museu' else f
    w = dr.textlength(nome, font=ff)
    dr.rectangle([(x0 + x1) / 2 - w / 2 - 2, (y0 + y1) / 2 - 6, (x0 + x1) / 2 + w / 2 + 1, (y0 + y1) / 2 + 6], fill=PAPEL)
    dr.text(((x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - 6), nome, font=ff, fill=TINTA)
for o in Lc.get('Decoracao', {}).get('objects', []):
    if o['name'] in ('arvore', 'pinheiro'):
        cx, cy = X0 + (o['x'] + o['width'] / 2) / 16 * K, Y0 + (o['y'] - 8) / 16 * K
        dr.ellipse([cx - 4, cy - 4, cx + 4, cy + 4], fill=(120, 140, 90), outline=TINTA)
dr.ellipse([X0 + 24.5 * K - 6, Y0 + 35.5 * K - 6, X0 + 24.5 * K + 6, Y0 + 35.5 * K + 6], outline=TINTA)   # chafariz
dr.text((300, 66), 'Vizinhos e lojas do vô', font=fonte(13, negrito=True), fill=TINTA)
dr.line([(300, 84), (606, 84)], fill=TINTA2)
dr.multiline_text((302, 92), 'Bata em cada porta antes de\nanoitecer: cada conversa vira\numa pista marcada no mapa\ndo museu.', font=fonte(11, italico=True), fill=TINTA2, spacing=3)
legenda(im, 302, 250, [('voce', 'você está aqui'), ('visto', 'já conversei'), ('falta', 'ainda falta')])
ImageDraw.Draw(im).text((470, 318), 'M ou Esc: fechar', font=fonte(10, italico=True), fill=TINTA2)
im.save(os.path.join(OUT, 'mapa_cidade.png'))
portas = []
for o in Lc['Saidas']['objects']:
    if o['name'].startswith('porta_'):
        portas.append({'local': o['name'][6:], 'x': X0 + (o['x'] + 8) / 16 * K - 5, 'y': Y0 + (o['y'] + 8) / 16 * K - 5})
dados['Cidade'] = {'anim': 'cidade', 'x0': X0, 'y0': Y0, 'esc': K / 16, 'lista': [302, 160, 300], 'portas': portas}
json.dump(dados, open(os.path.join(AQUI, 'minimapa.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('mapas gerados em', OUT)
