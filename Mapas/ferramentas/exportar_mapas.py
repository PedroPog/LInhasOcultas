"""
Exporta os mapas do Tiled para as cenas do GDevelop.

Lista de mapas: Mapas/ferramentas/mapas.json  ->  [{tmj, cena, saida, modelo?}, ...]
  tmj    : mapa fonte (abra no Tiled)
  cena   : nome da cena no GDevelop (se nao existir, e criada copiando a cena "modelo")
  saida  : prefixo dos arquivos gerados (saida.json e saida_acima.json)

Camadas reconhecidas em cada .tmj:
  tiles   : qualquer camada de tiles vira desenho embaixo da Camila, exceto
            Colisao (pintou = bloqueia; vira Interativo tipo=parede) e Acima (desenhada por cima de tudo: MapAcima)
  objetos : Predios / Decoracao / NPCs -> objetos-tile; o tile diz o objeto ("objeto"), a animacao ("anim")
                                          e, se tiver, os quadros ("quadros" = imagens separadas por ;)
            Interacoes -> Interativo (propriedades viram variaveis: tipo, localId, falas, mensagem...)
            Saidas     -> Transicao (propriedades destino e spawn = nome de um ponto do Spawn do mapa de destino)
            Spawn      -> pontos. "inicio" (ou o primeiro) e onde a Camila comeca na cena.
                          Um ponto com a propriedade atualizaEntradasDe=<cena> atualiza as Transicao daquela cena
                          que levam a este mapa (ex.: a porta do quarto).
Decoracao e NPCs sao ordenados pela altura (a Camila passa por tras deles); Predios ficam sempre atras dela.

Uso:  python Mapas/ferramentas/exportar_mapas.py            (todos)
      python Mapas/ferramentas/exportar_mapas.py Cidade     (so uma cena)
Feche o projeto no GDevelop antes de rodar.
"""
import copy, json, os, stat, sys, uuid
import xml.etree.ElementTree as ET

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
PROJ = os.path.join(ROOT, 'LinhasOcultas.json')
REGISTRO = os.path.join(AQUI, 'mapas.json')
FLAGS = 0xF0000000
CAMADAS_ACIMA = {'Acima'}
OBJ_PADRAO = {'Predios': 'Predio', 'Decoracao': 'Decoracao', 'NPCs': 'NPC'}
ORDENADOS = {'Decoracao', 'NPC'}
Z_BASE, Z_ACIMA, Z_INTERATIVO = 100, 100000, 11
Z_SOMBRA = 15               # sombra da Camila: acima do chao (Map z1), abaixo de predios (z20), decoracao e NPCs
EXPR_Z_PLAYER = '100 + Player.Y() + 32'


def rel(caminho_abs):
    return os.path.relpath(caminho_abs, ROOT).replace('\\', '/')


def nova_uuid():
    return str(uuid.uuid4())


# ---------------------------------------------------------------- leitura do Tiled
def carrega_tilesets(mapa, pasta):
    sets = []
    for ts in mapa['tilesets']:
        if 'source' in ts:
            caminho = os.path.normpath(os.path.join(pasta, ts['source']))
            raiz = ET.parse(caminho).getroot()
            info = {'name': raiz.get('name'), 'tiles': {}, 'columns': int(raiz.get('columns', 0)),
                    'tilecount': int(raiz.get('tilecount', 0))}
            img = raiz.find('image')
            if img is not None:
                info['image'] = os.path.normpath(os.path.join(os.path.dirname(caminho), img.get('source')))
                info['imagewidth'], info['imageheight'] = int(img.get('width')), int(img.get('height'))
            for t in raiz.findall('tile'):
                ent = {'props': {p.get('name'): p.get('value') for p in t.findall('properties/property')}}
                ti = t.find('image')
                if ti is not None:
                    ent['image'] = os.path.normpath(os.path.join(os.path.dirname(caminho), ti.get('source')))
                    ent['w'], ent['h'] = int(ti.get('width')), int(ti.get('height'))
                info['tiles'][int(t.get('id'))] = ent
        else:
            info = dict(ts)
            info['tiles'] = {}
            if 'image' in ts:
                info['image'] = os.path.normpath(os.path.join(pasta, ts['image']))
        sets.append((ts['firstgid'], info))
    sets.sort(key=lambda s: s[0])
    return sets


def acha_tileset(sets, gid):
    gid &= ~FLAGS
    atual = None
    for first, info in sets:
        if gid >= first:
            atual = (first, info)
    return atual


def retangulos(solido, W, H):
    usado = [[False] * W for _ in range(H)]
    rects = []
    for y in range(H):
        x = 0
        while x < W:
            if solido[y][x] and not usado[y][x]:
                x1 = x
                while x1 < W and solido[y][x1] and not usado[y][x1]:
                    x1 += 1
                y1 = y + 1
                while y1 < H and all(solido[y1][k] and not usado[y1][k] for k in range(x, x1)):
                    y1 += 1
                for yy in range(y, y1):
                    for xx in range(x, x1):
                        usado[yy][xx] = True
                rects.append((x, y, x1 - x, y1 - y))
                x = x1
            else:
                x += 1
    return rects


def var_de_prop(p):
    t, v = p.get('type', 'string'), p.get('value')
    if t == 'bool':
        return {'name': p['name'], 'type': 'boolean', 'value': bool(v)}
    if t in ('int', 'float'):
        return {'name': p['name'], 'type': 'number', 'value': v}
    return {'name': p['name'], 'type': 'string', 'value': '' if v is None else str(v)}


def pontos_spawn(tmj_abs):
    m = json.load(open(tmj_abs, encoding='utf-8'))
    T = m['tilewidth']
    for l in m['layers']:
        if l['name'] == 'Spawn':
            return {o['name']: (int(o['x'] // T) * T, int(o['y'] // T) * T, o) for o in l['objects']}
    return {}


# ---------------------------------------------------------------- GDevelop
def instancia(nome, x, y, z, w=None, h=None, layer='', variaveis=None):
    return {'angle': 0, 'customSize': w is not None, 'height': h or 0, 'keepRatio': True, 'layer': layer,
            'name': nome, 'persistentUuid': nova_uuid(), 'width': w or 0, 'x': x, 'y': y, 'zOrder': z,
            'numberProperties': [], 'stringProperties': [], 'initialVariables': variaveis or []}


def sprite_frame(img_rel):
    return {'hasCustomCollisionMask': False, 'image': img_rel, 'points': [],
            'originPoint': {'name': 'origine', 'x': 0, 'y': 0},
            'centerPoint': {'automatic': True, 'name': 'centre', 'x': 0, 'y': 0}, 'customCollisionMask': []}


def evento_anim(obj):
    return {'type': 'BuiltinCommonInstructions::ForEach', 'object': obj,
            'conditions': [{'type': {'value': 'SceneJustBegins'}, 'parameters': ['']}],
            'actions': [{'type': {'value': 'AnimatableCapability::AnimatableBehavior::SetName'},
                         'parameters': [obj, 'Animation', '=', '%s.VariableString(anim)' % obj]}]}


def evento_z():
    return {'type': 'BuiltinCommonInstructions::Standard', 'conditions': [],
            'actions': [{'type': {'value': 'SetZOrder'}, 'parameters': ['Player', '=', EXPR_Z_PLAYER]}]}


def evento_sombra():
    return {'type': 'BuiltinCommonInstructions::Standard', 'conditions': [],
            'actions': [{'type': {'value': 'SetZOrder'}, 'parameters': ['Sombra', '=', str(Z_SOMBRA)]}]}


def link(alvo):
    return {'type': 'BuiltinCommonInstructions::Link', 'include': {'includeConfig': 0}, 'target': alvo}


def comentario(txt):
    return {'type': 'BuiltinCommonInstructions::Comment',
            'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0}, 'comment': txt}


def cria_cena(d, nome, modelo_nome):
    modelo = next(l for l in d['layouts'] if l['name'] == modelo_nome)
    cena = copy.deepcopy(modelo)
    cena['name'] = nome
    cena['mangledName'] = ''.join(c if c.isalnum() else '_%d' % ord(c) for c in nome)
    cena['stopSoundsOnStartup'] = False
    cena['variables'] = [dict(v, persistentUuid=nova_uuid()) for v in copy.deepcopy(modelo['variables'])]
    cena['objects'] = [o for o in cena['objects'] if o['name'] in ('Map', 'MapColission')]
    for o in cena['objects']:
        o['persistentUuid'] = nova_uuid()
    cena['objectsFolderStructure'] = {'folderName': '__ROOT', 'children': [{'objectName': o['name']} for o in cena['objects']]}
    manter = {'Map', 'MapColission', 'Player', 'Sensor', 'Fade', 'DialogBox', 'DialogText'}
    cena['instances'] = [dict(i, persistentUuid=nova_uuid()) for i in cena['instances'] if i['name'] in manter]
    for i in cena['instances']:
        if i['name'] == 'Fade':
            i['zOrder'] = 2 * Z_ACIMA   # o escurecimento da troca de cena cobre tudo
    inicio = next(e for e in modelo['events'] if 'SceneJustBegins' in json.dumps(e.get('conditions', [])))
    inicio = copy.deepcopy(inicio)
    inicio.pop('events', None)
    camera = next(e for e in modelo['events'] if 'ClampCamera' in json.dumps(e.get('actions', [])))
    cena['events'] = [comentario('%s (gerada por Mapas/ferramentas/exportar_mapas.py a partir do mapa do Tiled)' % nome),
                      link('ControlesPlayer'), link('SistemaInteracao'), copy.deepcopy(inicio),
                      copy.deepcopy(camera), link('SistemaDialogo')]
    d['layouts'].append(cena)
    raiz = d['layoutsFolderStructure']['children']
    pasta = next((c for c in raiz if c.get('folderName') == 'Interiores'), None)
    if pasta is None:
        pasta = {'folderName': 'Interiores', 'children': []}
        raiz.insert(next(i for i, c in enumerate(raiz) if c.get('itemName') == 'Cidade') + 1, pasta)
    pasta['children'].append({'itemName': nome})
    return cena


def exporta(d, ent, registro, avisos):
    tmj_abs = os.path.join(ROOT, ent['tmj'])
    mapa = json.load(open(tmj_abs, encoding='utf-8'))
    pasta = os.path.dirname(tmj_abs)
    T, W, H = mapa['tilewidth'], mapa['width'], mapa['height']
    sets = carrega_tilesets(mapa, pasta)
    camadas = {l['name']: l for l in mapa['layers']}
    nome_cena = ent['cena']
    res = d['resources']['resources']
    nomes_res = {r['name'] for r in res}

    def recurso(r_rel, kind):
        if r_rel not in nomes_res:
            r = {'file': r_rel, 'kind': kind, 'metadata': '', 'name': r_rel, 'userAdded': True}
            if kind == 'image':
                r['smoothed'] = False
            else:
                r['disablePreload'] = False
            res.append(r)
            nomes_res.add(r_rel)

    # ---------- tilemaps ----------
    atlas_first, atlas = next((f, i) for f, i in sets if 'image' in i and i['name'] != 'colisao')
    atlas_rel = rel(atlas['image'])
    saida_base, saida_acima = ent['saida'] + '.json', ent['saida'] + '_acima.json'
    os.makedirs(os.path.dirname(os.path.join(ROOT, saida_base)), exist_ok=True)

    def grava(r_rel, lista):
        camadas_gd = []
        for k, l in enumerate(lista):
            dados = []
            for g in l['data']:
                b = g & ~FLAGS
                ok = b and acha_tileset(sets, g)[0] == atlas_first
                dados.append(((b - atlas_first) + 1) | (g & FLAGS) if ok else 0)
            camadas_gd.append({'data': dados, 'height': H, 'id': k + 1, 'name': l['name'], 'opacity': 1,
                               'type': 'tilelayer', 'visible': True, 'width': W, 'x': 0, 'y': 0})
        destino = os.path.join(ROOT, r_rel)
        # o arquivo do GDevelop fica somente leitura: se alguem tentar salvar por cima pelo Tiled
        # ("Salvar como"/"Exportar" para mapas_exportados), o Tiled da erro em vez de quebrar o mapa no jogo
        if os.path.exists(destino):
            os.chmod(destino, stat.S_IREAD | stat.S_IWRITE)
        with open(destino, 'w', encoding='utf-8') as f:
            json.dump({'compressionlevel': -1, 'height': H, 'width': W, 'infinite': False,
                       'nextlayerid': len(camadas_gd) + 1, 'nextobjectid': 1, 'orientation': 'orthogonal',
                       'renderorder': 'right-down', 'tiledversion': '1.12.2', 'tileheight': T, 'tilewidth': T,
                       'type': 'map', 'version': '1.10', 'layers': camadas_gd,
                       'tilesets': [{'columns': atlas['columns'], 'firstgid': 1,
                                     'image': os.path.relpath(atlas['image'], os.path.dirname(destino)).replace('\\', '/'),
                                     'imageheight': atlas['imageheight'], 'imagewidth': atlas['imagewidth'], 'margin': 0,
                                     'name': atlas['name'], 'spacing': 0, 'tilecount': atlas['tilecount'],
                                     'tileheight': T, 'tilewidth': T}]}, f)
        os.chmod(destino, stat.S_IREAD)

    tiles = [l for l in mapa['layers'] if l['type'] == 'tilelayer' and l['name'] != 'Colisao']
    grava(saida_base, [l for l in tiles if l['name'] not in CAMADAS_ACIMA])
    acima = [l for l in tiles if l['name'] in CAMADAS_ACIMA]
    tem_acima = any(v for l in acima for v in l['data'])
    if acima:
        grava(saida_acima, acima)

    # ---------- cena ----------
    cena = next((l for l in d['layouts'] if l['name'] == nome_cena), None)
    if cena is None:
        cena = cria_cena(d, nome_cena, ent.get('modelo', 'Cena Quarto'))
        avisos.append('Cena nova criada: %s' % nome_cena)
    recurso(saida_base, 'tilemap')
    recurso(atlas_rel, 'image')
    objs = {o['name']: o for o in cena['objects']}
    for nome in ('Map', 'MapColission'):
        objs[nome]['content']['tilemapJsonFile'] = saida_base
    objs['Map']['content']['tilemapAtlasImage'] = atlas_rel
    if tem_acima:
        recurso(saida_acima, 'tilemap')
        if 'MapAcima' not in objs:
            o = copy.deepcopy(objs['Map'])
            o.update(name='MapAcima', persistentUuid=nova_uuid())
            cena['objects'].append(o)
            cena['objectsFolderStructure']['children'].append({'objectName': 'MapAcima'})
            objs['MapAcima'] = o
        objs['MapAcima']['content']['tilemapJsonFile'] = saida_acima
        objs['MapAcima']['content']['tilemapAtlasImage'] = atlas_rel
        if not any(i['name'] == 'MapAcima' for i in cena['instances']):
            cena['instances'].append(instancia('MapAcima', 0, 0, Z_ACIMA))
    if acima and 'MapAcima' in objs:
        objs['MapAcima']['content']['tilemapJsonFile'] = saida_acima
        for i in cena['instances']:
            if i['name'] == 'MapAcima':
                i['zOrder'] = Z_ACIMA

    # ordenacao por altura: z do Player acompanha o Y (antes do ControlesPlayer, que poe a Sombra em Z-1)
    if EXPR_Z_PLAYER not in json.dumps(cena['events']):
        pos = next(i for i, e in enumerate(cena['events']) if e.get('target') == 'ControlesPlayer')
        cena['events'].insert(pos, evento_z())

    # a sombra fica sempre no chao: o ControlesPlayer poe a Sombra em Z do Player - 1; aqui ela desce para baixo
    # dos predios/arvores/NPCs (senao ela aparece por cima do telhado quando a Camila anda colada atras de um predio)
    if "'Sombra', '=', '%d'" % Z_SOMBRA not in str(cena['events']):
        pos = next(i for i, e in enumerate(cena['events']) if e.get('target') == 'ControlesPlayer')
        cena['events'].insert(pos + 1, evento_sombra())

    # ---------- objetos-tile (predios, decoracao, NPCs) ----------
    gerados = set()
    novos = []
    for nome_camada, padrao in OBJ_PADRAO.items():
        for o in camadas.get(nome_camada, {}).get('objects', []):
            first, info = acha_tileset(sets, o['gid'])
            tile = info['tiles'][(o['gid'] & ~FLAGS) - first]
            objeto = tile['props'].get('objeto', padrao)
            anim = tile['props'].get('anim')
            x, y = round(o['x']), round(o['y'] - o['height'])
            gerados.add(objeto)
            if objeto not in objs:
                novo = {'adaptCollisionMaskAutomatically': True, 'assetStoreId': '', 'name': objeto,
                        'persistentUuid': nova_uuid(), 'type': 'Sprite', 'updateIfNotVisible': False,
                        'variables': [{'name': 'anim', 'persistentUuid': nova_uuid(), 'type': 'string', 'value': ''}],
                        'effects': [], 'behaviors': [], 'animations': []}
                cena['objects'].append(novo)
                cena['objectsFolderStructure']['children'].append({'objectName': objeto})
                objs[objeto] = novo
            obj = objs[objeto]
            if anim:
                quadros = tile['props'].get('quadros')
                imgs = quadros.split(';') if quadros else [rel(tile['image'])]
                for im in imgs:
                    recurso(im, 'image')
                a = next((a for a in obj['animations'] if a['name'] == anim), None)
                if a is None:
                    a = {'name': anim, 'useMultipleDirections': False, 'directions': [{}]}
                    obj['animations'].append(a)
                a['directions'] = [{'looping': len(imgs) > 1, 'timeBetweenFrames': 0.15,
                                    'sprites': [sprite_frame(im) for im in imgs]}]
                ev_json = json.dumps(cena['events'])
                if '%s.VariableString(anim)' % objeto not in ev_json:
                    pos = next(i for i, e in enumerate(cena['events']) if 'ClampCamera' in json.dumps(e.get('actions', [])))
                    cena['events'].insert(pos, evento_anim(objeto))
            modelo = next((i for i in cena['instances'] if i['name'] == objeto), None)
            if objeto in ORDENADOS:
                z = Z_BASE + round(o['y']) - 1
            else:
                z = modelo['zOrder'] if modelo else 20
            vars_ = [{'name': 'anim', 'type': 'string', 'value': anim}] if anim else []
            novos.append(instancia(objeto, x, y, z, variaveis=vars_))

    # ---------- colisao ----------
    col = camadas.get('Colisao')
    solido = [[bool(col and col['data'][y * W + x]) for x in range(W)] for y in range(H)]
    rects = retangulos(solido, W, H)
    for (x, y, w, h) in rects:
        novos.append(instancia('Interativo', x * T, y * T, Z_INTERATIVO, w * T, h * T,
                               variaveis=[{'name': 'tipo', 'type': 'string', 'value': 'parede'}]))

    # ---------- interacoes ----------
    def caixa(o):
        x, y = round(o['x'] / T) * T, round(o['y'] / T) * T
        return x, y, max(T, round(o['width'] / T) * T), max(T, round(o['height'] / T) * T)

    for o in camadas.get('Interacoes', {}).get('objects', []):
        x, y, w, h = caixa(o)
        vars_ = [var_de_prop(p) for p in o.get('properties', [])]
        if not any(v['name'] == 'tipo' for v in vars_):
            avisos.append('%s: interacao "%s" sem a propriedade tipo' % (nome_cena, o.get('name')))
        if solido[y // T][x // T]:
            avisos.append('%s: interacao "%s" esta em cima de Colisao' % (nome_cena, o.get('name')))
        novos.append(instancia('Interativo', x, y, Z_INTERATIVO, w, h, variaveis=vars_))

    # ---------- saidas ----------
    for o in camadas.get('Saidas', {}).get('objects', []):
        x, y, w, h = caixa(o)
        props = {p['name']: p.get('value') for p in o.get('properties', [])}
        destino = props.get('destino', '')
        sx, sy = props.get('spawnX'), props.get('spawnY')
        if props.get('spawn'):
            alvo = next((r for r in registro if r['cena'] == destino), None)
            pts = pontos_spawn(os.path.join(ROOT, alvo['tmj'])) if alvo else {}
            if props['spawn'] in pts:
                sx, sy = pts[props['spawn']][:2]
            else:
                avisos.append('%s: saida "%s" -> ponto "%s" nao existe no mapa de %s' % (nome_cena, o.get('name'), props['spawn'], destino))
        if solido[y // T][x // T]:
            avisos.append('%s: saida "%s" esta em cima de Colisao (a Camila nao chega nela)' % (nome_cena, o.get('name')))
        novos.append(instancia('Transicao', x, y, Z_INTERATIVO, w, h, variaveis=[
            {'name': 'destino', 'type': 'string', 'value': destino},
            {'name': 'spawnX', 'type': 'number', 'value': sx or 0},
            {'name': 'spawnY', 'type': 'number', 'value': sy or 0},
            {'name': 'precisaLanterna', 'type': 'boolean', 'value': bool(props.get('precisaLanterna', False))}]))

    # ---------- spawn ----------
    pts = pontos_spawn(tmj_abs)
    inicio = next((pts[n] for n in ('inicio', 'spawn_quarto', 'entrada') if n in pts), None) or next(iter(pts.values()), None)
    if inicio:
        sx, sy = inicio[:2]
        for i in cena['instances']:
            if i['name'] == 'Player':
                i['x'], i['y'] = sx - 8, sy - 16
            if i['name'] == 'Sensor':
                i['x'], i['y'] = sx, sy
    for nome, (sx, sy, o) in pts.items():
        if solido[sy // T][sx // T]:
            avisos.append('%s: ponto "%s" esta em cima de Colisao' % (nome_cena, nome))
        for p in o.get('properties', []):
            if p['name'] == 'atualizaEntradasDe':
                for l in d['layouts']:
                    if l['name'] != p['value']:
                        continue
                    for i in l['instances']:
                        vs = {v['name']: v for v in i.get('initialVariables', [])}
                        if vs.get('destino', {}).get('value') == nome_cena and 'spawnX' in vs:
                            vs['spawnX']['value'], vs['spawnY']['value'] = sx, sy

    trocar = {'Interativo', 'Transicao'} | gerados
    cena['instances'] = [i for i in cena['instances'] if i['name'] not in trocar] + novos
    n_obj = sum(1 for n in novos if n['name'] in gerados)
    return '%-16s %2dx%-2d  objetos:%3d  paredes:%3d' % (nome_cena, W, H, n_obj, len(rects))


def main():
    registro = json.load(open(REGISTRO, encoding='utf-8'))
    so = set(sys.argv[1:])
    d = json.loads(open(PROJ, 'rb').read().decode('utf-8'))
    avisos = []
    for ent in registro:
        if so and ent['cena'] not in so:
            continue
        print(exporta(d, ent, registro, avisos))
    # grava num temporario e troca no fim: se o arquivo estiver preso (GDevelop aberto), o projeto nao e truncado
    tmp = PROJ + '.exportando'
    open(tmp, 'wb').write((json.dumps(d, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    try:
        os.replace(tmp, PROJ)
    except OSError as e:
        print('ERRO: nao consegui gravar o LinhasOcultas.json (%s). Feche o GDevelop e rode de novo.' % e)
        print('Nada foi alterado no projeto; o resultado ficou em', tmp)
        sys.exit(1)
    for a in avisos:
        print('AVISO:', a)


if __name__ == '__main__':
    main()
