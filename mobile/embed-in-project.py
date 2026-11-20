#!/usr/bin/env python3
"""Embute mobile/mobile-controls.js no projeto GDevelop (LinhasOcultas.json) como evento JavaScript
na primeira cena ("Intro Logo"). Assim ele vai junto em toda exportação, sem patch na build.
FECHE o projeto no GDevelop antes de rodar, e reabra depois (senão o GDevelop sobrescreve).
Pode rodar de novo após editar mobile-controls.js (substitui o evento anterior)."""
import json, os, shutil, sys
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
proj = os.path.join(root, 'LinhasOcultas.json')
js = open(os.path.join(root, 'mobile', 'mobile-controls.js'), encoding='utf-8').read()
MARK = '[MOBILE] '
d = json.load(open(proj, encoding='utf-8'))
layout = next(l for l in d['layouts'] if l['name'] == d['firstLayout'])
layout['events'] = [e for e in layout['events']
                    if not (e.get('type') == 'BuiltinCommonInstructions::Comment' and e.get('comment', '').startswith(MARK))]
shutil.copy(proj, proj + '.bak-mobile')
comment = {"type": "BuiltinCommonInstructions::Comment",
           "color": {"b": 109, "g": 230, "r": 255, "textB": 0, "textG": 0, "textR": 0},
           "comment": MARK + "Pergunta PC/Mobile + gamepad na tela (codigo em mobile/mobile-controls.js; "
                      "reembutir com mobile/embed-in-project.py). Deve ser o primeiro evento."}
ev = {"type": "BuiltinCommonInstructions::Standard", "disabled": False, "folded": False,
      "conditions": [{"type": {"value": "SceneJustBegins"}, "parameters": [""]}],
      "actions": [],
      "events": [{"type": "BuiltinCommonInstructions::JsCode", "inlineCode": js, "parameterObjects": "",
                  "useStrict": True, "eventsSheetExpanded": False}]}
# remove versão antiga do evento JS (identificada pelo marcador no código)
layout['events'] = [e for e in layout['events']
                    if not any('__mcStarted' in (s.get('inlineCode') or '') for s in e.get('events', []))]
layout['events'][0:0] = [comment, ev]
with open(proj, 'w', encoding='utf-8') as f:
    json.dump(d, f, indent=2, ensure_ascii=False)
print('OK: evento embutido em', layout['name'], '(backup: LinhasOcultas.json.bak-mobile)')
