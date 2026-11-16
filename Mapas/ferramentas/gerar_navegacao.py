"""
Gera a navegacao do vigia (para ele andar pelo museu sem atravessar paredes) e as rotas de patrulha.

Para cada andar do museu le o tilemap (tiles com tipo "Colisao" = parede) e grava na cena:
  NavX[i], NavY[i]  posicao de cada ponto de navegacao (no mesmo sistema de coordenadas do Vigia: canto sup. esq.)
  NavProx[i]        texto: o caractere j diz qual o proximo ponto no caminho mais curto de i ate j
  NavGrade[y]       texto: o caractere x diz qual ponto se alcanca em linha reta, sem parede, a partir do tile (x,y)
  NavAlfa           alfabeto que converte caractere <-> numero do ponto (StrFind(NavAlfa, caractere))
E recria as rotas: PontoRota (rota A) dentro das salas (inclusive as dos enigmas) e nos corredores;
o Vigia sorteia o proximo ponto (aleatorio = true) e para olhando em volta em cada um.

Uso:  python Mapas/ferramentas/gerar_navegacao.py      (feche o GDevelop antes)
"""
import copy, heapq, json, math, os, uuid

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
PROJ = os.path.join(ROOT, 'LinhasOcultas.json')
T = 16
ANDARES = [
    # cena, tilemap, salas onde o vigia NAO faz ronda (onde a Camila chega no andar)
    ('Museu 1 Andar', 'Mapas/mapas_exportados/museu_andar1.json', {'Saguão de Entrada'}),
    ('Museu 2 Andar', 'Mapas/mapas_exportados/museu_andar2.json', {'Patamar da Escada'}),
]
CENAS_SEM_MAPA = ['Cena Floor Teste']     # usam o vigia mas nao tem navegacao: ele anda em linha reta
PASSO_GRADE = 2                            # distancia entre pontos dentro das salas (tiles)
LIGACAO_MAX = 10                           # so liga pontos ate esta distancia (tiles)
ALFA = ''.join(chr(0xC0 + i) for i in range(400))   # caracteres para os numeros dos pontos
NENHUM = '!'


def U():
    return str(uuid.uuid4())


def grade_paredes(tmj):
    m = json.load(open(os.path.join(ROOT, tmj), encoding='utf-8'))
    W, H = m['width'], m['height']
    ts = m['tilesets'][0]
    col = {t['id'] for t in ts.get('tiles', []) if t.get('type') == 'Colisao' or t.get('class') == 'Colisao'}
    livre = [[True] * W for _ in range(H)]
    for l in m['layers']:
        if l['type'] != 'tilelayer':
            continue
        for i, g in enumerate(l['data']):
            g &= 0x0FFFFFFF
            if g and (g - ts['firstgid']) in col:
                livre[i // W][i % W] = False
    return livre, W, H


def ve(livre, W, H, a, b):
    """Linha reta de a ate b (centros de tile) sem encostar em parede; corpo de ~0.8 tile."""
    (x0, y0), (x1, y1) = a, b
    n = int(max(abs(x1 - x0), abs(y1 - y0)) * 4) + 1
    for k in range(n + 1):
        t = k / n
        x, y = x0 + 0.5 + (x1 - x0) * t, y0 + 0.5 + (y1 - y0) * t
        for dx in (-0.3, 0, 0.3):
            for dy in (-0.3, 0, 0.3):
                cx, cy = int(math.floor(x + dx)), int(math.floor(y + dy))
                if not (0 <= cx < W and 0 <= cy < H) or not livre[cy][cx]:
                    return False
    return True


def gera_nos(livre, W, H):
    aberto = lambda x, y: 0 <= x < W and 0 <= y < H and livre[y][x]
    nos = []
    # portas: tiles livres espremidos entre paredes (esq/dir ou cima/baixo); um ponto no meio de cada porta
    porta = [[aberto(x, y) and ((not aberto(x - 1, y) or not aberto(x + 1, y)) and (aberto(x, y - 1) and aberto(x, y + 1))
                                and (not aberto(x - 2, y) or not aberto(x + 2, y)))
              for x in range(W)] for y in range(H)]
    visto = set()
    for y in range(H):
        for x in range(W):
            if porta[y][x] and (x, y) not in visto:
                pilha, comp = [(x, y)], []
                visto.add((x, y))
                while pilha:
                    cx, cy = pilha.pop()
                    comp.append((cx, cy))
                    for nx, ny in ((cx + 1, cy), (cx - 1, cy), (cx, cy + 1), (cx, cy - 1)):
                        if 0 <= nx < W and 0 <= ny < H and porta[ny][nx] and (nx, ny) not in visto:
                            visto.add((nx, ny))
                            pilha.append((nx, ny))
                if len(comp) >= 2:
                    mx = sum(c[0] for c in comp) / len(comp)
                    my = sum(c[1] for c in comp) / len(comp)
                    nos.append(min(comp, key=lambda c: (c[0] - mx) ** 2 + (c[1] - my) ** 2))
    # salas e corredores: grade regular de pontos com espaco livre em volta
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            if x % PASSO_GRADE == 0 and y % PASSO_GRADE == 1 and aberto(x, y):
                if all((x - a) ** 2 + (y - b) ** 2 >= 2 for a, b in nos):
                    nos.append((x, y))
    return nos


def completa_cobertura(nos, livre, W, H):
    """Acrescenta pontos onde algum tile livre nao enxerga nenhum ponto (ex.: corredores entre bancos)."""
    for y in range(H):
        for x in range(W):
            if not livre[y][x]:
                continue
            perto = sorted(nos, key=lambda n: math.dist(n, (x, y)))[:16]
            if not any(ve(livre, W, H, (x, y), n) for n in perto):
                nos.append((x, y))
    return nos


def caminhos(nos, livre, W, H):
    N = len(nos)
    viz = [[] for _ in range(N)]
    for i in range(N):
        for j in range(i + 1, N):
            if math.dist(nos[i], nos[j]) <= LIGACAO_MAX and ve(livre, W, H, nos[i], nos[j]):
                d = math.dist(nos[i], nos[j])
                viz[i].append((j, d))
                viz[j].append((i, d))
    prox = [[-1] * N for _ in range(N)]
    for alvo in range(N):           # Dijkstra a partir do alvo: prox[i][alvo] = vizinho de i rumo ao alvo
        dist = [math.inf] * N
        dist[alvo] = 0
        fila = [(0, alvo)]
        while fila:
            dd, u = heapq.heappop(fila)
            if dd > dist[u]:
                continue
            for v, w in viz[u]:
                if dd + w < dist[v]:
                    dist[v] = dd + w
                    prox[v][alvo] = u
                    heapq.heappush(fila, (dist[v], v))
        prox[alvo][alvo] = alvo
    return prox, viz


def rede_principal(viz):
    N = len(viz)
    melhor = set()
    visto = set()
    for s in range(N):
        if s in visto:
            continue
        comp, pilha = {s}, [s]
        while pilha:
            u = pilha.pop()
            for v, _ in viz[u]:
                if v not in comp:
                    comp.add(v)
                    pilha.append(v)
        visto |= comp
        if len(comp) > len(melhor):
            melhor = comp
    return melhor


def conecta_ilhas(nos, livre, W, H):
    """Pontos fora da rede principal (ex.: corredores de 1 tile entre bancos) ganham uma trilha de pontos,
    tile a tile, ate o ponto da rede mais proximo andando."""
    from collections import deque
    for _ in range(20):
        prox, viz = caminhos(nos, livre, W, H)
        rede = rede_principal(viz)
        fora = [i for i in range(len(nos)) if i not in rede]
        if not fora:
            return nos, prox, viz, rede
        alvo = {nos[i] for i in rede}
        ini = nos[fora[0]]
        pai, fila = {ini: None}, deque([ini])
        fim = None
        while fila:
            c = fila.popleft()
            if c in alvo:
                fim = c
                break
            for n in ((c[0] + 1, c[1]), (c[0] - 1, c[1]), (c[0], c[1] + 1), (c[0], c[1] - 1)):
                if 0 <= n[0] < W and 0 <= n[1] < H and livre[n[1]][n[0]] and n not in pai:
                    pai[n] = c
                    fila.append(n)
        if fim is None:                       # ilha fechada (sem saida): desiste dela
            break
        c, ja = pai[fim], set(nos)
        while c is not None and c != ini:
            if c not in ja:
                nos.append(c)
            c = pai[c]
    prox, viz = caminhos(nos, livre, W, H)
    return nos, prox, viz, rede_principal(viz)


def grade_alcance(nos, livre, W, H, validos):
    g = [[-1] * W for _ in range(H)]
    for y in range(H):
        for x in range(W):
            if livre[y][x]:
                melhores = sorted(validos, key=lambda i: math.dist(nos[i], (x, y)))
                for i in melhores[:16]:
                    if ve(livre, W, H, (x, y), nos[i]):
                        g[y][x] = i
                        break
    # tiles sem ponto visivel (parede ou cantinho): copia do vizinho livre mais proximo
    for _ in range(6):
        for y in range(H):
            for x in range(W):
                if g[y][x] < 0:
                    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                        if 0 <= nx < W and 0 <= ny < H and g[ny][nx] >= 0:
                            g[y][x] = g[ny][nx]
                            break
    return g


def var(nome, tipo, valor=None, filhos=None):
    v = {'name': nome, 'persistentUuid': U(), 'type': tipo}
    if filhos is not None:
        v['children'] = filhos
    else:
        v['value'] = valor
    return v


def poe_variavel(cena, v):
    cena['variables'] = [x for x in cena['variables'] if x['name'] != v['name']] + [v]


TEMPORARIAS = [('VigDestX', 0), ('VigDestY', 0), ('VigVel', 0), ('VigMover', 0), ('VigTX', 0), ('VigTY', 0),
               ('VigN0', 0), ('VigN1', 0), ('VigSorteio', 0)]


def main():
    d = json.loads(open(PROJ, 'rb').read().decode('utf-8'))
    L = {l['name']: l for l in d['layouts']}
    for nome, tmj, sem_ronda in ANDARES:
        cena = L[nome]
        livre, W, H = grade_paredes(tmj)
        nos = completa_cobertura(gera_nos(livre, W, H), livre, W, H)
        nos, prox, viz, rede = conecta_ilhas(nos, livre, W, H)
        N = len(nos)
        alc = grade_alcance(nos, livre, W, H, rede)
        isolados = [i for i in range(N) if i not in rede]
        sem_caminho = sum(1 for i in rede for j in rede if prox[i][j] < 0)
        c = lambda i: ALFA[i] if i >= 0 else NENHUM
        poe_variavel(cena, var('NavAlfa', 'string', ALFA[:N]))
        poe_variavel(cena, var('NavX', 'array', filhos=[{'type': 'number', 'value': x * T - 8} for x, y in nos]))
        poe_variavel(cena, var('NavY', 'array', filhos=[{'type': 'number', 'value': y * T - 16} for x, y in nos]))
        poe_variavel(cena, var('NavProx', 'array', filhos=[{'type': 'string', 'value': ''.join(c(prox[i][j]) for j in range(N))} for i in range(N)]))
        poe_variavel(cena, var('NavGrade', 'array', filhos=[{'type': 'string', 'value': ''.join(c(alc[y][x]) for x in range(W))} for y in range(H)]))
        for n, v in TEMPORARIAS:
            if not any(x['name'] == n for x in cena['variables']):
                cena['variables'].append(var(n, 'number', v))

        # ---- rota de patrulha: um ponto por sala (menos a de chegada) + pontas e meio da galeria ----
        tv = lambda i: {v['name']: v.get('value') for v in i.get('initialVariables', [])}
        salas = [(tv(i)['nome'], i['x'] // T, i['y'] // T, (i['x'] + i['width']) // T, (i['y'] + i['height']) // T)
                 for i in cena['instances'] if i['name'] == 'ZonaSala']
        pontos = []
        for (nm, x0, y0, x1, y1) in salas:
            if nm in sem_ronda:
                continue
            dentro = [k for k, (x, y) in enumerate(nos) if x0 <= x < x1 and y0 <= y < y1 and k not in isolados]
            if not dentro:
                continue
            if (x1 - x0) > 3 * (y1 - y0):        # corredor comprido: pontas e meio
                xs = sorted(dentro, key=lambda k: nos[k][0])
                escolha = [xs[0], xs[len(xs) // 2], xs[-1]]
            else:
                cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
                escolha = [min(dentro, key=lambda k: math.dist(nos[k], (cx, cy)))]
            pontos += escolha
        modelo = next(i for i in cena['instances'] if i['name'] == 'PontoRota')
        vig = next(i for i in cena['instances'] if i['name'] == 'Vigia')
        cena['instances'] = [i for i in cena['instances'] if i['name'] != 'PontoRota']
        for ordem, k in enumerate(pontos):
            p = copy.deepcopy(modelo)
            p.update(persistentUuid=U(), x=nos[k][0] * T - 8, y=nos[k][1] * T - 16)
            p['initialVariables'] = [{'name': 'rota', 'type': 'string', 'value': 'A'},
                                     {'name': 'ordem', 'type': 'number', 'value': ordem}]
            cena['instances'].append(p)
        galeria = [k for k in pontos if 15 <= nos[k][1] <= 20]
        inicio = galeria[0] if galeria else pontos[0]
        vig['x'], vig['y'] = nos[inicio][0] * T - 8, nos[inicio][1] * T - 16
        vv = {v['name']: v for v in vig['initialVariables']}
        for n, t, val in (('rota', 'string', 'A'), ('aleatorio', 'boolean', True), ('nPontos', 'number', len(pontos)),
                          ('alvo', 'number', pontos.index(inicio))):
            if n in vv:
                vv[n]['value'] = val
            else:
                vig['initialVariables'].append({'name': n, 'type': t, 'value': val})
        print('%-14s pontos de navegacao: %d  ligacoes: %d  ronda: %d pontos  isolados: %d  pares sem caminho: %d' % (
            nome, N, sum(len(v) for v in viz) // 2, len(pontos), len(isolados), sem_caminho))

    for nome in CENAS_SEM_MAPA:
        cena = L.get(nome)
        if not cena:
            continue
        for n, v in (('NavAlfa', ''),):
            if not any(x['name'] == n for x in cena['variables']):
                cena['variables'].append(var(n, 'string', v))
        for n in ('NavX', 'NavY', 'NavProx', 'NavGrade'):
            if not any(x['name'] == n for x in cena['variables']):
                cena['variables'].append(var(n, 'array', filhos=[]))
        for n, v in TEMPORARIAS:
            if not any(x['name'] == n for x in cena['variables']):
                cena['variables'].append(var(n, 'number', v))

    tmp = PROJ + '.navegacao'
    open(tmp, 'wb').write((json.dumps(d, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    os.replace(tmp, PROJ)


if __name__ == '__main__':
    main()
