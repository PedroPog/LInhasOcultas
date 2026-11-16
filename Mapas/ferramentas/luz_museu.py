"""
Iluminacao do museu que faz sentido:
  - luar (objeto Luar) so entra por janelas da parede EXTERNA do predio (parede de cima das salas de cima);
    um facho por janela, centralizado.
  - janelas que estavam em parede interna (corredor do 2o andar) viram parede + arandela (como no 1o andar).
  - salas de cima sem janela ganham ate 2 janelas em vaos livres da parede (sem quadro, arandela ou moldura de enigma).
Edita Mapas/mapas_exportados/museu_andar1.json / museu_andar2.json (tiles 42/43 = janela) e as instancias das cenas.
Janela e parede sao colisao, entao a navegacao do vigia nao muda.

Uso: python Mapas/ferramentas/luz_museu.py   (feche o GDevelop antes)
"""
import copy, json, os, sys, uuid

AQUI = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(AQUI, '..', '..'))
PROJ = os.path.join(ROOT, 'LinhasOcultas.json')
T = 16
JAN_CIMA, JAN_BAIXO = 42, 43           # tiles da janela (2 de altura, 2 de largura)
ANDARES = [('Museu 1 Andar', 'Mapas/mapas_exportados/museu_andar1.json'),
           ('Museu 2 Andar', 'Mapas/mapas_exportados/museu_andar2.json')]
OCUPAM_PAREDE = {'Arandela', 'Interativo', 'QuadroAssombrado', 'QuadroParede', 'QuadroSacro', 'QuadroBarroco',
                 'QuadroEscultura', 'QuadroImpressionista', 'QuadroModerno', 'QuadroRestauro', 'QuadroArquivo',
                 'BrasaoEntrada', 'PistaBrasao', 'Camera'}


LARGURA = {'Arandela': 16}               # largura real na parede (o resto: 32 px)


def U():
    return str(uuid.uuid4())


def main():
    d = json.loads(open(PROJ, 'rb').read().decode('utf-8'))
    L = {l['name']: l for l in d['layouts']}
    for nome, arq in ANDARES:
        cena = L[nome]
        caminho = os.path.join(ROOT, arq)
        m = json.load(open(caminho, encoding='utf-8'))
        W = m['width']
        chao = next(l for l in m['layers'] if l['name'] == 'Chao')['data']
        objetos = next((l for l in m['layers'] if l['name'] == 'Objetos'), None)
        tid = lambda x, y: (chao[y * W + x] & 0x0FFFFFFF) - 1
        put = lambda x, y, t: chao.__setitem__(y * W + x, t + 1)
        tv = lambda i: {v['name']: v.get('value') for v in i.get('initialVariables', [])}
        salas = [(tv(i)['nome'], i['x'] // T, i['y'] // T, (i['x'] + i['width']) // T, (i['y'] + i['height']) // T)
                 for i in cena['instances'] if i['name'] == 'ZonaSala']
        de_cima = [s for s in salas if s[2] <= 4]                     # salas encostadas na parede externa
        modelo_luar = next((o for o in cena['objects'] if o['name'] == 'Luar'), None)
        modelo_aran = next(i for i in cena['instances'] if i['name'] == 'Arandela') if any(
            i['name'] == 'Arandela' for i in cena['instances']) else None

        # 1) janelas em parede interna (fora das linhas 1-2) viram parede + arandela
        arandelas_novas = []
        for y in range(3, m['height'] - 1):
            for x in range(W):
                if tid(x, y) == JAN_CIMA and tid(x, y + 1) == JAN_BAIXO:
                    viz = next(xx for xx in (x - 1, x + 1, x - 2, x + 2) if tid(xx, y) not in (JAN_CIMA, JAN_BAIXO))
                    put(x, y, tid(viz, y))
                    put(x, y + 1, tid(viz, y + 1))
                    arandelas_novas.append((x * T, y * T))

        # 2) colunas ocupadas na parede de cima (linhas 0-2)
        ocupado = set()
        for i in cena['instances']:
            if i['name'] in OCUPAM_PAREDE and i['y'] < 3 * T:
                w = i.get('width') or LARGURA.get(i['name'], 32)
                for x in range(int(i['x']) // T, -(-int(i['x'] + w) // T)):
                    ocupado.add(x)
        if objetos:
            for y in (1, 2):
                for x in range(W):
                    if objetos['data'][y * W + x]:
                        ocupado.add(x)

        # 3) janelas da parede externa: as que ja existem + ate 2 novas por sala sem janela
        janelas = []
        for (nm, x0, y0, x1, y1) in de_cima:
            existentes = [x for x in range(x0, x1 - 1) if tid(x, 1) == JAN_CIMA and tid(x + 1, 1) == JAN_CIMA
                          and (x == x0 or tid(x - 1, 1) != JAN_CIMA)]
            if existentes:
                janelas += existentes
                continue
            livres = [x for x in range(x0 + 1, x1 - 2) if all(c not in ocupado for c in (x, x + 1))]
            escolha = []
            for alvo in (x0 + (x1 - x0) * 0.3, x0 + (x1 - x0) * 0.7):
                cand = [x for x in livres if all(abs(x - e) >= 3 for e in escolha)]
                if cand:
                    escolha.append(min(cand, key=lambda x: abs(x + 1 - alvo)))
            for x in escolha:
                for c in (x, x + 1):
                    put(c, 1, JAN_CIMA)
                    put(c, 2, JAN_BAIXO)
            janelas += escolha

        # 4) instancias: luar so sob janelas externas (1 por janela); arandelas novas no corredor
        base_luar = next((i for i in cena['instances'] if i['name'] == 'Luar'), None)
        cena['instances'] = [i for i in cena['instances'] if i['name'] != 'Luar']
        if modelo_luar is None:
            raise SystemExit('a cena %s nao tem o objeto Luar' % nome)
        for x in janelas:
            if base_luar:
                n = copy.deepcopy(base_luar)
                n.update(persistentUuid=U(), x=x * T + T - 24, y=3 * T)
            else:
                n = {'angle': 0, 'customSize': False, 'height': 0, 'keepRatio': True, 'layer': '', 'name': 'Luar',
                     'persistentUuid': U(), 'width': 0, 'x': x * T + T - 24, 'y': 3 * T, 'zOrder': 908,
                     'numberProperties': [], 'stringProperties': [], 'initialVariables': []}
            cena['instances'].append(n)
        for (x, y) in arandelas_novas:
            n = copy.deepcopy(modelo_aran)
            n.update(persistentUuid=U(), x=x, y=y)
            cena['instances'].append(n)

        json.dump(m, open(caminho, 'w', encoding='utf-8'))
        print('%-14s janelas com luar: %d (%s) | janelas internas trocadas por arandela: %d' % (
            nome, len(janelas), ', '.join(str(x) for x in janelas), len(arandelas_novas)))

    tmp = PROJ + '.tmp'
    open(tmp, 'wb').write((json.dumps(d, ensure_ascii=False, indent=2) + '\n').encode('utf-8'))
    os.replace(tmp, PROJ)


if __name__ == '__main__':
    main()
