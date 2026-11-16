"""Atalho antigo: agora a exportacao de todos os mapas (cidade e interiores) fica em exportar_mapas.py."""
import os, runpy, sys

sys.argv = [sys.argv[0], 'Cidade'] + sys.argv[1:]
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'exportar_mapas.py'), run_name='__main__')
