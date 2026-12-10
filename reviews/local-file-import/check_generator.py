import base64
import hashlib
import json
import plistlib
import subprocess
import tempfile
import uuid
from pathlib import Path

repo = Path('/workspace/bola-clone-ipa')
out = Path(__file__).parent
with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    (root / 'payload.bin').write_bytes(b'new')
    for name, paths in {
        'control': ['bad\npath'],
        'unicode': ['caf\u00e9', 'cafe\u0301'],
        'file-parent': ['file', 'file/child'],
    }.items():
        rules = [dict(id=str(uuid.uuid4()), bundleID='com.garena.game.kgvn',
                      relativePath='Documents/'+p, replacementFilename='payload.bin') for p in paths]
        manifest = dict(project=dict(id=str(uuid.uuid4()), rules=rules),
                        replacementDigests={r['id']:hashlib.sha256(b'new').digest() for r in rules})
        source = root / 'manifest.plist'
        source.write_bytes(plistlib.dumps(manifest))
        destination = out / (name + '.json')
        proc = subprocess.run(['python3', str(repo/'tools/build_local_game_package.py'),
            '--manifest', str(source), '--files', str(root), '--out', str(destination)], capture_output=True, text=True)
        assert proc.returncode == 0, proc.stderr
        print('CONFIRMED: Python generator accepts', name, '; verifying Swift rejection separately')

raw = plistlib.loads(Path('/workspace/analysis/lienquan-5013/payload-UNAUTHENTICATED.plist').read_bytes())
if 'inner' in raw:
    raw = raw['inner']
package = json.loads(Path('/workspace/analysis/LIEN-QUAN-local-files.bola.json').read_text())
assert package['id'] == raw['project']['id']
actual = {entry['relativePath']:entry for entry in package['files']}
assert len(actual) == len(raw['project']['rules']) == 6
for rule in raw['project']['rules']:
    entry = actual[rule['relativePath'].removeprefix('Documents/')]
    data = base64.b64decode(entry['data'], validate=True)
    assert data == (Path('/workspace/analysis/lienquan-5013/files') / rule['replacementFilename']).read_bytes()
    assert hashlib.sha256(data).digest() == raw['replacementDigests'][rule['id']]
    assert hashlib.sha256(data).hexdigest() == entry['sha256']
expected_dirs = {d['relativePath'].removeprefix('Documents/') for d in raw['project']['directories'] if d['relativePath'] != 'Documents'}
assert set(package['requiredDirectories']) == expected_dirs
print('PASS: six paths, six payloads, all digests, package ID and required directories match raw plist')
