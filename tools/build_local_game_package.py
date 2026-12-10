#!/usr/bin/env python3
"""Đóng các replacement gốc cùng đích ghi trong manifest; không tự chọn version/Thanos."""
import argparse,base64,hashlib,json,plistlib,uuid
from pathlib import Path,PurePosixPath

def relative(path):
    if not path.startswith('Documents/'):
        raise ValueError('Đích phải nằm trong Documents: '+path)
    rel=path[len('Documents/'):]
    if not rel or '\\' in rel or any(p in ('','.', '..') for p in rel.split('/')):
        raise ValueError('Đường dẫn không hợp lệ: '+path)
    return rel

def main():
    p=argparse.ArgumentParser();p.add_argument('--manifest',type=Path,required=True);p.add_argument('--files',type=Path,required=True);p.add_argument('--out',type=Path,required=True);args=p.parse_args()
    raw=args.manifest.read_bytes()
    d=plistlib.loads(raw) if raw.startswith(b'bplist') or raw.startswith(b'<?xml') else json.loads(raw)
    if 'inner' in d:d=d['inner']
    project=d['project'];rules=project['rules'];bundle_ids={r['bundleID'] for r in rules}
    if len(bundle_ids)!=1:raise ValueError('Mỗi gói cục bộ chỉ dành cho một bundleID')
    bundle_id=next(iter(bundle_ids));uuid.UUID(project['id'])
    files=[];seen=set()
    for r in rules:
        name=r['replacementFilename']
        if PurePosixPath(name).name!=name or '\\' in name:raise ValueError('Tên replacement không hợp lệ')
        b=(args.files/name).read_bytes();digest=hashlib.sha256(b).digest();expected=d['replacementDigests'][r['id']]
        if isinstance(expected,str):expected=bytes.fromhex(expected)
        if digest!=expected:raise ValueError('SHA-256 không khớp manifest: '+name)
        dest=relative(r['relativePath']);key=dest.lower()
        if key in seen:raise ValueError('Đích trùng: '+dest)
        seen.add(key);files.append(dict(relativePath=dest,sha256=digest.hex(),data=base64.b64encode(b).decode()))
    dirs=[relative(x['relativePath']) for x in project.get('directories',[]) if x['bundleID']==bundle_id and x['relativePath']!='Documents']
    package=dict(format='BolaLocalFiles',version=1,id=project['id'],bundleID=bundle_id,requiredDirectories=sorted(set(dirs)),files=files)
    args.out.parent.mkdir(parents=True,exist_ok=True);args.out.write_text(json.dumps(package,ensure_ascii=False,separators=(',',':')))
    print(json.dumps({'output':str(args.out),'bundleID':bundle_id,'paths':[x['relativePath'] for x in files]},ensure_ascii=False,indent=2))
if __name__=='__main__':main()
