"""Record reviewed public-file edits while retaining the immutable copy baseline."""
from pathlib import Path
import argparse,hashlib,json
ROOT=Path(__file__).resolve().parents[1]
def main():
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('--write',action='store_true');args=parser.parse_args()
    archive=ROOT/'public/resources/sol-3556-independent-review-2026-11-24.zip'
    expected='a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d'
    assert archive.stat().st_size==21645717 and hashlib.sha256(archive.read_bytes()).hexdigest()==expected,'Frozen archive changed'
    p=json.loads((ROOT/'public/assets/prediction.json').read_text())
    assert p['scores']['joint']==0.37882928820435463 and p['scores']['rear']==0.2084405296075429,'Central scores changed'
    rows=[dict(path=f.relative_to(ROOT).as_posix(),bytes=f.stat().st_size,sha256=hashlib.sha256(f.read_bytes()).hexdigest())
          for f in sorted((ROOT/'public').rglob('*')) if f.is_file()]
    result=dict(frozen_archive_sha256=expected,files=rows)
    if args.write:(ROOT/'integrity-manifest.json').write_text(json.dumps(result,indent=2)+'\n')
    print(json.dumps(dict(public_files=len(rows),written=args.write,copy_baseline_preserved=True),indent=2))
if __name__=='__main__':main()
