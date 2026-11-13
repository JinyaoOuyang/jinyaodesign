"""Build the three supporting selected-work scenes; preserve the Isleo anchor.

Run with Blender --background --python blender/build_selected_work.py.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_showroom
import build_trail_compass
import build_storefront

for builder in (build_showroom, build_trail_compass, build_storefront):
    print('SELECTED_MODEL', builder.__name__, builder.main(), flush=True)
