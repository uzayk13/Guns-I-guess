"""Download the free CC0 Poly Haven assets used by the range and pack them for embedding.

    python3 tools/fetch_assets.py

Writes into assets/ph/ (hdri/*.hdr, tex/<id>_{diff,nor,arm}.jpg, models/<id>.glb) and
regenerates assets/CREDITS.md. All Poly Haven assets are CC0 (public domain).
"""
import io, json, os, struct, sys, urllib.request
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'assets', 'ph')
UA = {'User-Agent': 'fun-gun-asset-fetch/1.0'}

HDRIS = {  # time of day -> hdri id
    'noon': 'goegap',
    'golden': 'rogland_sunset',
    'dusk': 'klippad_dawn_1',
}
TEXTURES = {  # id -> maps
    'gravelly_sand': ['diff', 'nor', 'arm'],
    'aerial_sand': ['diff', 'nor'],
    'weathered_planks': ['diff', 'nor', 'arm'],
    'corrugated_iron': ['diff', 'nor', 'arm'],
    'cliff_side': ['diff', 'nor'],
    'rusty_metal_02': ['diff', 'nor', 'arm'],
}
MODELS = ['dead_quiver_trunk', 'Barrel_01', 'ammo_box']  # boulder/shrub scans are 4-14 MB each: rocks are procedural instead
MAPKEYS = {'diff': ['Diffuse', 'diff'], 'nor': ['nor_gl'], 'arm': ['arm']}


def get(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
        return r.read()


def files(aid):
    return json.loads(get('https://api.polyhaven.com/files/' + aid))


def save(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f:
        f.write(data)
    print(' ', os.path.relpath(path, ROOT), len(data) // 1024, 'KB')


def recompress(data, name, max_size=1024, q=80):
    """Shrink images so everything can be embedded in game.js."""
    im = Image.open(io.BytesIO(data))
    if max(im.size) > max_size:
        im = im.resize((max_size, max_size * im.size[1] // im.size[0]), Image.LANCZOS)
    out = io.BytesIO()
    if im.mode in ('RGBA', 'LA') and 'png' in name.lower():
        im.save(out, 'PNG', optimize=True)
    else:
        im.convert('RGB').save(out, 'JPEG', quality=q + (6 if 'nor' in name.lower() else 0), optimize=True)
    return out.getvalue()


def pack_glb(gltf_bytes, resources):
    """gltf json + external buffers/images -> GLB (single bin buffer, images as bufferViews)."""
    g = json.loads(gltf_bytes)
    blob = bytearray()

    def add(data):
        while len(blob) % 4: blob.append(0)
        off = len(blob); blob.extend(data); return off

    # existing buffers -> one buffer; remap bufferView offsets
    offsets = []
    for b in g.get('buffers', []):
        offsets.append(add(resources[b['uri']]))
    for bv in g.get('bufferViews', []):
        bv['byteOffset'] = bv.get('byteOffset', 0) + offsets[bv['buffer']]
        bv['buffer'] = 0
    for img in g.get('images', []):
        uri = img.pop('uri')
        data = recompress(resources[uri], uri)
        off = add(data)
        g['bufferViews'].append({'buffer': 0, 'byteOffset': off, 'byteLength': len(data)})
        img['bufferView'] = len(g['bufferViews']) - 1
        img['mimeType'] = 'image/png' if data[:4] == b'\x89PNG' else 'image/jpeg'
    while len(blob) % 4: blob.append(0)
    g['buffers'] = [{'byteLength': len(blob)}]
    js = json.dumps(g, separators=(',', ':')).encode()
    while len(js) % 4: js += b' '
    total = 12 + 8 + len(js) + 8 + len(blob)
    return (struct.pack('<III', 0x46546C67, 2, total) + struct.pack('<II', len(js), 0x4E4F534A) + js +
            struct.pack('<II', len(blob), 0x004E4942) + bytes(blob))


def main():
    credits = []
    print('HDRIs')
    for tod, aid in HDRIS.items():
        f = files(aid)
        save(os.path.join(OUT, 'hdri', tod + '.hdr'), get(f['hdri']['1k']['hdr']['url']))
        credits.append(f'| `ph/hdri/{tod}.hdr` | Poly Haven HDRI **{aid}** (1K) | https://polyhaven.com/a/{aid} | CC0 |')
    print('Textures')
    for aid, maps in TEXTURES.items():
        f = files(aid)
        for mname in maps:
            key = next(k for k in MAPKEYS[mname] if k in f)
            save(os.path.join(OUT, 'tex', f'{aid}_{mname}.jpg'), recompress(get(f[key]['1k']['jpg']['url']), mname))
        credits.append(f'| `ph/tex/{aid}_*.jpg` | Poly Haven texture **{aid}** (1K) | https://polyhaven.com/a/{aid} | CC0 |')
    print('Models')
    for aid in MODELS:
        f = files(aid)
        gl = f['gltf']['1k']['gltf']
        res = {}
        for rel, info in gl.get('include', {}).items():
            res[rel] = get(info['url'])
        save(os.path.join(OUT, 'models', aid + '.glb'), pack_glb(get(gl['url']), res))
        credits.append(f'| `ph/models/{aid}.glb` | Poly Haven model **{aid}** (1K textures, packed to GLB) | https://polyhaven.com/a/{aid} | CC0 |')
    with open(os.path.join(ROOT, 'assets', 'CREDITS.md'), 'w') as fh:
        fh.write('# Asset credits\n\nAll assets are free. Licenses checked on the source pages.\n\n')
        fh.write('| File | Asset | Source | License |\n|---|---|---|---|\n')
        fh.write('| `glock/*` | "Military free Glock pistol" 3D model + PBR textures (trademark text removed from textures by `tools/clean_textures.py`) | https://www.cgtrader.com/free-3d-models/military/gun/military-free-glock-pistol | CGTrader Royalty Free (free download) |\n')
        fh.write('\n'.join(credits) + '\n')
        fh.write('\nEverything else (sounds, range props, targets, procedural textures) is generated in code.\n')


if __name__ == '__main__':
    sys.exit(main())
