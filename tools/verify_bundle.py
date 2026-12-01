"""Verify local payload identity without consulting a source checkout."""
from pathlib import Path
import hashlib,json,zipfile
ROOT=Path(__file__).resolve().parents[1]
NAME='sol-3556-independent-review-2026-11-24'
EXPECTED='a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d'
def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def verify():
    baseline=json.loads((ROOT/'bundle-manifest.json').read_text())
    current=ROOT/'integrity-manifest.json'
    manifest=json.loads(current.read_text()) if current.exists() else baseline
    actual={p.relative_to(ROOT).as_posix() for p in (ROOT/'public').rglob('*') if p.is_file()}
    assert actual=={r['path'] for r in manifest['files']},'Public file inventory differs'
    for row in manifest['files']:
        p=ROOT/row['path'];assert p.stat().st_size==row['bytes'] and sha(p)==row['sha256'],row['path']
    archive=ROOT/'public/resources'/(NAME+'.zip')
    assert archive.stat().st_size==21645717 and sha(archive)==EXPECTED
    with zipfile.ZipFile(archive) as z:
        assert z.testzip() is None
        payload=json.loads(z.read(NAME+'/MANIFEST.json'))
        assert len(payload['files'])==131
        for row in payload['files']:
            raw=z.read(NAME+'/'+row['path']);assert len(raw)==row['bytes'] and hashlib.sha256(raw).hexdigest()==row['sha256'],row['path']
    p=json.loads((ROOT/'public/assets/prediction.json').read_text())
    assert [len(p['front']),len(p['rear']),len(p['dorsal'])]==[35,24,26]
    assert p['scores']['joint']==0.37882928820435463 and p['scores']['rear']==0.2084405296075429
    assert 'justinbogner@outlook.com' in (ROOT/'public/review/index.html').read_text(encoding='utf-8')
    baseline_matches=actual=={r['path'] for r in baseline['files']} and all(sha(ROOT/r['path'])==r['sha256'] for r in baseline['files'])
    result=dict(passed=True,public_files=len(actual),frozen_payload_files=131,archive_sha256=EXPECTED,
                all_copied_public_bytes_unchanged=baseline_matches,central_values_unchanged=True)
    (ROOT/'qa').mkdir(exist_ok=True)
    (ROOT/'qa/bundle-verification.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(result,indent=2));return result
if __name__=='__main__':verify()
