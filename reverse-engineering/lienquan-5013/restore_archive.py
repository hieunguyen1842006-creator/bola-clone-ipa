#!/usr/bin/env python3
"""Ghép và xác minh bản lưu kết quả dịch ngược, chỉ giải nén khi được yêu cầu."""
import argparse
import hashlib
import io
import json
from pathlib import Path, PurePosixPath
import zipfile

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--extract', type=Path)
    args = parser.parse_args()
    root = Path(__file__).resolve().parent
    meta = json.loads((root / 'archive.json').read_text(encoding='utf-8'))
    chunks = []
    for part in meta['parts']:
        path = PurePosixPath(part['path'])
        if path.is_absolute() or '..' in path.parts or path.parts[0] != 'archive.parts':
            raise ValueError('Invalid archive part path')
        data = (root / path).read_bytes()
        if len(data) != part['bytes'] or hashlib.sha256(data).hexdigest() != part['sha256']:
            raise ValueError('Archive part checksum failed: ' + str(path))
        chunks.append(data)
    data = b''.join(chunks)
    if len(data) != meta['bytes'] or hashlib.sha256(data).hexdigest() != meta['sha256']:
        raise ValueError('Archive checksum failed')
    if Path(meta['filename']).name != meta['filename']:
        raise ValueError('Invalid archive filename')
    archive = root / meta['filename']
    archive.write_bytes(data)
    print('Verified:', archive.name, meta['sha256'])
    if args.extract:
        if args.extract.exists():
            raise ValueError('Extraction destination must not exist')
        with zipfile.ZipFile(io.BytesIO(data)) as z:
            for member in z.infolist():
                path = PurePosixPath(member.filename)
                if path.is_absolute() or '..' in path.parts or '\\' in member.filename:
                    raise ValueError('Invalid ZIP path')
                if (member.external_attr >> 16) & 0o170000 == 0o120000:
                    raise ValueError('Symlink ZIP entry rejected')
            if z.testzip() is not None:
                raise ValueError('ZIP CRC failed')
            sums = json.loads(z.read('SHA256SUMS.json'))
            for name, expected in sums.items():
                if hashlib.sha256(z.read(name)).hexdigest() != expected:
                    raise ValueError('ZIP member hash failed: ' + name)
            z.extractall(args.extract)
        print('Extracted:', args.extract)

if __name__ == '__main__':
    main()
