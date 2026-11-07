import json
import uuid
import shutil
import os

print('Loading LinhasOcultas.json...')
with open('LinhasOcultas.json', 'r', encoding='utf-8') as f:
    project = json.load(f)

# 1. Backup
backup_file = 'LinhasOcultas.backup-antes-quarto-integracao.json'
shutil.copyfile('LinhasOcultas.json', backup_file)
print(f'Backup criado: {backup_file}')

# 2. Atualizar Inventario nas variáveis globais
inventario_var = None
for v in project.get('variables', []):
    if v.get('name') == 'Inventario':
        inventario_var = v
        break

if inventario_var:
    children = inventario_var.setdefault('children', [])
    # Garantir Lanterna = False inicialmente (coletada no quarto)
    for c in children:
        if c.get('name') == 'Lanterna':
            c['value'] = False
    # Adicionar Mapa se não existir
    if not any(c.get('name') == 'Mapa' for c in children):
        children.append({
            'name': 'Mapa',
            'persistentUuid': str(uuid.uuid4()),
            'type': 'boolean',
            'value': False
        })
        print('Adicionado Mapa ao Inventario.')

# 3. Registrar novos Resources (se não existirem)
resources = project.setdefault('resources', {}).setdefault('resources', [])
res_names = {r.get('name') for r in resources}

new_res = [
    {
        'alwaysLoaded': False,
        'file': 'Mapas/mapas_exportados/mapa_quarto.json',
        'kind': 'json',
        'metadata': '',
        'name': 'Mapas/mapas_exportados/mapa_quarto.json',
        'userAdded': True
    },
    {
        'alwaysLoaded': False,
        'file': 'Mapas/mapas_exportados/mapa_quarto.json',
        'kind': 'tilemap',
        'metadata': '',
        'name': 'mapa_quarto.json',
        'userAdded': True
    },
    {
        'file': 'assets/tileset_quarto_completo.png',
        'kind': 'image',
        'metadata': '',
        'name': 'assets/tileset_quarto_completo.png',
        'smoothed': False,
        'userAdded': True
    },
    {
        'file': 'Smaug 1/Tilemap/tileset_quarto_completo.png',
        'kind': 'image',
        'metadata': '',
        'name': 'Smaug 1/Tilemap/tileset_quarto_completo.png',
        'smoothed': False,
        'userAdded': True
    },
    {
        'file': 'assets/ItemLanterna.png',
        'kind': 'image',
        'metadata': '',
        'name': 'assets/ItemLanterna.png',
        'smoothed': False,
        'userAdded': True
    },
    {
        'file': 'assets/ItemMapaEnrolado.png',
        'kind': 'image',
        'metadata': '',
        'name': 'assets/ItemMapaEnrolado.png',
        'smoothed': False,
        'userAdded': True
    },
    {
        'file': 'assets/PortaQuarto.png',
        'kind': 'image',
        'metadata': '',
        'name': 'assets/PortaQuarto.png',
        'smoothed': False,
        'userAdded': True
    }
]

for nr in new_res:
    if nr['name'] not in res_names:
        resources.append(nr)
        res_names.add(nr['name'])
        print(f'Resource registrado: {nr["name"]}')

# 4. Criar a nova cena "Cena Quarto"
# Usamos "Cena Street" como base de formato limpo
street_layout = None
for l in project.get('layouts', []):
    if l.get('name') == 'Cena Street':
        street_layout = l
        break

# Remover cena quarto antiga se já existia
project['layouts'] = [l for l in project.get('layouts', []) if l.get('name') != 'Cena Quarto']

# Objetos locais da Cena Quarto
quarto_objects = [
    {
        'assetStoreId': '',
        'name': 'MapTest',
        'persistentUuid': str(uuid.uuid4()),
        'type': 'TileMap::TileMap',
        'variables': [],
        'effects': [],
        'behaviors': [],
        'content': {
            'tilemapJsonFile': 'Mapas/mapas_exportados/mapa_quarto.json',
            'tilesetJsonFile': '',
            'tilemapAtlasImage': 'assets/tileset_quarto_completo.png',
            'displayMode': 'visible',
            'layerIndex': 0,
            'levelIndex': 0,
            'animationSpeedScale': 1,
            'animationFps': 4,
            'collisionMaskTag': '',
            'isCollisionMaskEnabled': False
        }
    },
    {
        'assetStoreId': '',
        'name': 'MapTestColission',
        'persistentUuid': str(uuid.uuid4()),
        'type': 'TileMap::CollisionMask',
        'variables': [],
        'effects': [],
        'behaviors': [],
        'content': {
            'tilemapJsonFile': 'Mapas/mapas_exportados/mapa_quarto.json',
            'tilesetJsonFile': '',
            'collisionMaskTag': 'Colisao',
            'layerIndex': 1,
            'useAllLayers': True,
            'debugMode': False,
            'fillColor': '255;255;255',
            'outlineColor': '255;255;255',
            'fillOpacity': 64,
            'outlineOpacity': 128,
            'outlineSize': 1
        }
    },
    {
        'adaptCollisionMaskAutomatically': True,
        'assetStoreId': '',
        'name': 'ItemLanterna',
        'persistentUuid': str(uuid.uuid4()),
        'type': 'Sprite',
        'updateIfNotVisible': False,
        'variables': [],
        'effects': [],
        'behaviors': [],
        'animations': [
            {
                'name': '',
                'useMultipleDirections': False,
                'directions': [
                    {
                        'looping': False,
                        'timeBetweenFrames': 0.08,
                        'sprites': [
                            {
                                'hasCustomCollisionMask': False,
                                'image': 'assets/ItemLanterna.png',
                                'points': [],
                                'originPoint': {'name': 'origine', 'x': 0, 'y': 0},
                                'centerPoint': {'automatic': True, 'name': 'centre', 'x': 0, 'y': 0},
                                'customCollisionMask': []
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {
        'adaptCollisionMaskAutomatically': True,
        'assetStoreId': '',
        'name': 'ItemMapa',
        'persistentUuid': str(uuid.uuid4()),
        'type': 'Sprite',
        'updateIfNotVisible': False,
        'variables': [],
        'effects': [],
        'behaviors': [],
        'animations': [
            {
                'name': '',
                'useMultipleDirections': False,
                'directions': [
                    {
                        'looping': False,
                        'timeBetweenFrames': 0.08,
                        'sprites': [
                            {
                                'hasCustomCollisionMask': False,
                                'image': 'assets/ItemMapaEnrolado.png',
                                'points': [],
                                'originPoint': {'name': 'origine', 'x': 0, 'y': 0},
                                'centerPoint': {'automatic': True, 'name': 'centre', 'x': 0, 'y': 0},
                                'customCollisionMask': []
                            }
                        ]
                    }
                ]
            }
        ]
    }
]

# Instâncias da Cena Quarto
quarto_instances = [
    # Mapas
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 0, 'keepRatio': True,
        'layer': '', 'name': 'MapTest', 'persistentUuid': str(uuid.uuid4()),
        'width': 0, 'x': 0, 'y': 0, 'zOrder': 1, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 0, 'keepRatio': True,
        'layer': '', 'name': 'MapTestColission', 'persistentUuid': str(uuid.uuid4()),
        'width': 0, 'x': 0, 'y': 0, 'zOrder': 2, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    # Player & Sensor (spawn inicial ao lado da cama)
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 32, 'keepRatio': True,
        'layer': '', 'name': 'Player', 'persistentUuid': str(uuid.uuid4()),
        'width': 32, 'x': 48, 'y': 100, 'zOrder': 10, 'numberProperties': [], 'stringProperties': [],
        'initialVariables': [
            {'name': 'direction', 'persistentUuid': str(uuid.uuid4()), 'type': 'string', 'value': 'down'},
            {'name': 'isMoving', 'persistentUuid': str(uuid.uuid4()), 'type': 'boolean', 'value': False}
        ]
    },
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 16, 'keepRatio': True,
        'layer': '', 'name': 'Sensor', 'persistentUuid': str(uuid.uuid4()),
        'width': 16, 'x': 48, 'y': 100, 'zOrder': 11, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    # Itens sobre a mesa
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 16, 'keepRatio': True,
        'layer': '', 'name': 'ItemLanterna', 'persistentUuid': str(uuid.uuid4()),
        'width': 16, 'x': 144, 'y': 64, 'zOrder': 15, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 16, 'keepRatio': True,
        'layer': '', 'name': 'ItemMapa', 'persistentUuid': str(uuid.uuid4()),
        'width': 16, 'x': 192, 'y': 64, 'zOrder': 15, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    # Transição na porta de saída (Col 7..8, Row 11: x=112, y=176)
    {
        'angle': 0, 'customSize': True, 'depth': 1, 'height': 16, 'keepRatio': True,
        'layer': '', 'name': 'Transicao', 'persistentUuid': str(uuid.uuid4()),
        'width': 32, 'x': 112, 'y': 176, 'zOrder': 5, 'numberProperties': [], 'stringProperties': [],
        'initialVariables': [
            {'name': 'destino', 'persistentUuid': str(uuid.uuid4()), 'type': 'string', 'value': 'Cena Floor'},
            {'name': 'spawnX', 'persistentUuid': str(uuid.uuid4()), 'type': 'number', 'value': 320},
            {'name': 'spawnY', 'persistentUuid': str(uuid.uuid4()), 'type': 'number', 'value': 320}
        ]
    },
    # UI Elements
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 64, 'keepRatio': True,
        'layer': 'UI', 'name': 'DialogBox', 'persistentUuid': str(uuid.uuid4()),
        'width': 576, 'x': 32, 'y': 256, 'zOrder': 100, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 40, 'keepRatio': True,
        'layer': 'UI', 'name': 'DialogText', 'persistentUuid': str(uuid.uuid4()),
        'width': 544, 'x': 48, 'y': 275, 'zOrder': 101, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    },
    {
        'angle': 0, 'customSize': False, 'depth': 1, 'height': 360, 'keepRatio': True,
        'layer': 'UI', 'name': 'Fade', 'persistentUuid': str(uuid.uuid4()),
        'width': 640, 'x': 0, 'y': 0, 'zOrder': 999, 'numberProperties': [], 'stringProperties': [], 'initialVariables': []
    }
]

# Eventos da Cena Quarto
quarto_events = [
    {
        'type': 'BuiltinCommonInstructions::Comment',
        'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0},
        'comment': 'Sistemas Globais: Controles, Interacoes e Puzzles'
    },
    {
        'type': 'BuiltinCommonInstructions::Link',
        'target': 'ControlesPlayer'
    },
    {
        'type': 'BuiltinCommonInstructions::Link',
        'target': 'SistemaInteracao'
    },
    {
        'type': 'BuiltinCommonInstructions::Comment',
        'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0},
        'comment': 'Inicio da Cena: Zoom da camera, fade in e checagem de inventario'
    },
    {
        'type': 'BuiltinCommonInstructions::Standard',
        'conditions': [
            {'type': {'value': 'SceneJustBegins'}, 'parameters': ['']}
        ],
        'actions': [
            {'type': {'value': 'ZoomCamera'}, 'parameters': ['', '2.2', '', '']},
            {'type': {'value': 'Hide'}, 'parameters': ['DialogBox']},
            {'type': {'value': 'Hide'}, 'parameters': ['DialogText']},
            {'type': {'value': 'Hide'}, 'parameters': ['Transicao']},
            {'type': {'value': 'SetGlobalVariableAsBoolean'}, 'parameters': ['EmDialogo', 'False']},
            {'type': {'value': 'Tween::TweenBehavior::AddObjectOpacityTween2'}, 'parameters': ['Fade', 'Tween', '\"FadeIn\"', '0', '\"linear\"', '0.6', 'yes']}
        ],
        'events': [
            # Se ja tem lanterna no inventario, apagar item da mesa
            {
                'type': 'BuiltinCommonInstructions::Standard',
                'conditions': [
                    {'type': {'value': 'BooleanVariable'}, 'parameters': ['Inventario.Lanterna', 'True', '']}
                ],
                'actions': [
                    {'type': {'value': 'Delete'}, 'parameters': ['ItemLanterna']}
                ]
            },
            # Se ja tem mapa no inventario, apagar item da mesa
            {
                'type': 'BuiltinCommonInstructions::Standard',
                'conditions': [
                    {'type': {'value': 'BooleanVariable'}, 'parameters': ['Inventario.Mapa', 'True', '']}
                ],
                'actions': [
                    {'type': {'value': 'Delete'}, 'parameters': ['ItemMapa']}
                ]
            }
        ]
    },
    {
        'type': 'BuiltinCommonInstructions::Comment',
        'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0},
        'comment': 'Camera suave no Player e presa nos limites do Quarto'
    },
    {
        'type': 'BuiltinCommonInstructions::Standard',
        'conditions': [],
        'actions': [
            {'type': {'value': 'SetCameraCenterX'}, 'parameters': ['', '=', 'lerp(CameraCenterX("", 0), Player.X() + 16, 6 * TimeDelta())', '', '']},
            {'type': {'value': 'SetCameraCenterY'}, 'parameters': ['', '=', 'lerp(CameraCenterY("", 0), Player.Y() + 16, 6 * TimeDelta())', '', '']},
            {'type': {'value': 'ClampCamera'}, 'parameters': ['', '0', '0', 'MapTest.Width()', 'MapTest.Height()', '', '']}
        ]
    },
    {
        'type': 'BuiltinCommonInstructions::Comment',
        'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0},
        'comment': 'Coleta da Lanterna: adiciona ao Inventario e remove da cena'
    },
    {
        'type': 'BuiltinCommonInstructions::Standard',
        'conditions': [
            {'type': {'value': 'CollisionNP'}, 'parameters': ['Sensor', 'ItemLanterna', '', '', '']},
            {
                'type': {'value': 'BuiltinCommonInstructions::Or'},
                'parameters': [],
                'subInstructions': [
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'e']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'Space']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'z']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'Return']}
                ]
            },
            {'type': {'value': 'BooleanVariable'}, 'parameters': ['EmDialogo', 'False', '']},
            {'type': {'value': 'BooleanVariable'}, 'parameters': ['JustClosedDialog', 'False', '']}
        ],
        'actions': [
            {'type': {'value': 'SetGlobalVariableAsBoolean'}, 'parameters': ['Inventario.Lanterna', 'True']},
            {'type': {'value': 'Delete'}, 'parameters': ['ItemLanterna']},
            {'type': {'value': 'TextObject::String'}, 'parameters': ['DialogText', '=', '\"Voce pegou a Lanterna! Agora voce pode iluminar lugares escuros e investigar os misterios da cidade.\"' ]},
            {'type': {'value': 'Show'}, 'parameters': ['DialogBox']},
            {'type': {'value': 'Show'}, 'parameters': ['DialogText']},
            {'type': {'value': 'SetGlobalVariableAsBoolean'}, 'parameters': ['EmDialogo', 'True']}
        ]
    },
    {
        'type': 'BuiltinCommonInstructions::Comment',
        'color': {'b': 109, 'g': 230, 'r': 255, 'textB': 0, 'textG': 0, 'textR': 0},
        'comment': 'Coleta do Mapa: adiciona ao Inventario e remove da cena'
    },
    {
        'type': 'BuiltinCommonInstructions::Standard',
        'conditions': [
            {'type': {'value': 'CollisionNP'}, 'parameters': ['Sensor', 'ItemMapa', '', '', '']},
            {
                'type': {'value': 'BuiltinCommonInstructions::Or'},
                'parameters': [],
                'subInstructions': [
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'e']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'Space']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'z']},
                    {'type': {'value': 'KeyPressed'}, 'parameters': ['', 'Return']}
                ]
            },
            {'type': {'value': 'BooleanVariable'}, 'parameters': ['EmDialogo', 'False', '']},
            {'type': {'value': 'BooleanVariable'}, 'parameters': ['JustClosedDialog', 'False', '']}
        ],
        'actions': [
            {'type': {'value': 'SetGlobalVariableAsBoolean'}, 'parameters': ['Inventario.Mapa', 'True']},
            {'type': {'value': 'Delete'}, 'parameters': ['ItemMapa']},
            {'type': {'value': 'TextObject::String'}, 'parameters': ['DialogText', '=', '\"Voce pegou o Mapa Antigo! Nele estao anotadas as pistas e segredos de Linhas Ocultas.\"' ]},
            {'type': {'value': 'Show'}, 'parameters': ['DialogBox']},
            {'type': {'value': 'Show'}, 'parameters': ['DialogText']},
            {'type': {'value': 'SetGlobalVariableAsBoolean'}, 'parameters': ['EmDialogo', 'True']}
        ]
    }
]

# Camadas
quarto_layers = [
    {
        'ambientLightColorB': 0, 'ambientLightColorG': 0, 'ambientLightColorR': 0,
        'camera3DFarPlaneDistance': 10000, 'camera3DFieldOfView': 45, 'camera3DNearPlaneDistance': 0.1,
        'followBaseLayerCamera': False, 'isLightingLayer': False, 'name': '',
        'renderingType': '', 'visibility': True, 'cameras': [{'defaultSize': True, 'defaultViewport': True, 'height': 0, 'viewportBottom': 1, 'viewportLeft': 0, 'viewportRight': 1, 'viewportTop': 0, 'width': 0}],
        'effects': []
    },
    {
        'ambientLightColorB': 10, 'ambientLightColorG': 10, 'ambientLightColorR': 10,
        'camera3DFarPlaneDistance': 10000, 'camera3DFieldOfView': 45, 'camera3DNearPlaneDistance': 0.1,
        'followBaseLayerCamera': True, 'isLightingLayer': True, 'name': 'Escuridao',
        'renderingType': '', 'visibility': True, 'cameras': [{'defaultSize': True, 'defaultViewport': True, 'height': 0, 'viewportBottom': 1, 'viewportLeft': 0, 'viewportRight': 1, 'viewportTop': 0, 'width': 0}],
        'effects': []
    },
    {
        'ambientLightColorB': 0, 'ambientLightColorG': 0, 'ambientLightColorR': 0,
        'camera3DFarPlaneDistance': 10000, 'camera3DFieldOfView': 45, 'camera3DNearPlaneDistance': 0.1,
        'followBaseLayerCamera': False, 'isLightingLayer': False, 'name': 'UI',
        'renderingType': '', 'visibility': True, 'cameras': [{'defaultSize': True, 'defaultViewport': True, 'height': 0, 'viewportBottom': 1, 'viewportLeft': 0, 'viewportRight': 1, 'viewportTop': 0, 'width': 0}],
        'effects': []
    }
]

cena_quarto = {
    'b': 14,
    'disableInputWhenNotFocused': True,
    'mangledName': 'Cena_32Quarto',
    'name': 'Cena Quarto',
    'r': 14,
    'renderer3DWorldScale': 100,
    'standardSortMethod': True,
    'stopSoundsOnStartup': True,
    'title': 'Quarto da Camilla',
    'v': 14,
    'uiSettings': {
        'grid': False,
        'gridType': 'rectangular',
        'gridWidth': 16,
        'gridHeight': 16,
        'gridOffsetX': 0,
        'gridOffsetY': 0,
        'gridColor': 10401023,
        'gridAlpha': 0.8,
        'snap': True,
        'zoomFactor': 1.5,
        'windowMask': False
    },
    'objectsGroups': [],
    'variables': [],
    'instances': quarto_instances,
    'objects': quarto_objects,
    'objectsFolderStructure': [],
    'events': quarto_events,
    'layers': quarto_layers,
    'behaviorsSharedData': [
        {'behaviorName': 'Tween', 'type': 'Tween::TweenBehavior'}
    ]
}

# Inserir no topo das layouts (ou como primeira cena jogável)
project['layouts'].insert(0, cena_quarto)
print('Cena Quarto inserida em layouts.')

# Salvar de volta
with open('LinhasOcultas.json', 'w', encoding='utf-8') as f:
    json.dump(project, f, indent=2, ensure_ascii=False)

print('LinhasOcultas.json atualizado com sucesso!')
