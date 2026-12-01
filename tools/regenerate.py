"""Recompute presentation assets from the bundled frozen archive. Check by default."""
from pathlib import Path
import argparse,datetime,hashlib,importlib.metadata,json,shutil,tempfile
import numpy as np
from PIL import Image
import _export
import build_geometry_display
ROOT=Path(__file__).resolve().parents[1]
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def compare(a,b,path=''):
    if isinstance(a,dict):
        assert isinstance(b,dict) and a.keys()==b.keys(),path
        for k in a:
            if path=='/provenance' and k=='export_command':continue
            compare(a[k],b[k],path+'/'+k)
    elif isinstance(a,list):
        assert isinstance(b,list) and len(a)==len(b),path
        for i,(x,y) in enumerate(zip(a,b)):compare(x,y,path+'/'+str(i))
    elif isinstance(a,(int,float)) and not isinstance(a,bool):
        assert abs(a-b)<=1e-10,(path,a,b)
    else:assert a==b,(path,a,b)
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    mode=parser.add_mutually_exclusive_group();mode.add_argument('--check',action='store_true');mode.add_argument('--write',action='store_true')
    args=parser.parse_args()
    dependencies=[]
    for line in (ROOT/'requirements.lock').read_text().splitlines():
        if '==' not in line:continue
        name,pin=line.split('==');installed=importlib.metadata.version(name)
        assert installed==pin,(name,pin,installed)
        dependencies.append(dict(package=name,version=installed))
    baseline=json.loads((ROOT/'public/assets/prediction.json').read_text())
    public_before={p.relative_to(ROOT/'public').as_posix():sha(p) for p in (ROOT/'public').rglob('*') if p.is_file()}
    with tempfile.TemporaryDirectory(prefix='sol3556-assets-') as temporary:
        _export.ASSETS=Path(temporary)/'assets'
        _export.main()
        actual=json.loads((_export.ASSETS/'prediction.json').read_text())
        compare(baseline,actual)
        checks=[]
        for name in ['native-drxx.png','object-native.png','context.webp','correspondence-figure.png']:
            current=ROOT/'public/assets'/name;generated=_export.ASSETS/name
            pixels_equal=np.array_equal(np.asarray(Image.open(current)),np.asarray(Image.open(generated)))
            exact=sha(current)==sha(generated)
            if name!='correspondence-figure.png':assert pixels_equal,name
            panels_equal=True
            if name=='correspondence-figure.png':
                panels_equal=np.array_equal(np.asarray(Image.open(current))[45:515],np.asarray(Image.open(generated))[45:515])
                assert panels_equal,'Comparison-figure image/overlay panels changed'
            checks.append(dict(asset=name,bytes_identical=exact,pixels_identical=pixels_equal,measurement_panels_identical=panels_equal))
        if args.write:
            for source in _export.ASSETS.iterdir():shutil.copy2(source,ROOT/'public/assets'/source.name)
    after={p.relative_to(ROOT/'public').as_posix():sha(p) for p in (ROOT/'public').rglob('*') if p.is_file()}
    canonical_display=json.loads((ROOT/'public/assets/prediction.json').read_text())
    if args.write:
        build_geometry_display.TARGET.write_text(build_geometry_display.render(canonical_display),encoding='utf-8',newline='\n')
        after={p.relative_to(ROOT/'public').as_posix():sha(p) for p in (ROOT/'public').rglob('*') if p.is_file()}
    else:
        assert build_geometry_display.TARGET.read_text(encoding='utf-8')==build_geometry_display.render(canonical_display),'Offline display data differs'
    if not args.write:assert public_before==after,'Check mode modified the site'
    record=dict(passed=True,mode='write' if args.write else 'check',checked_at_utc=datetime.datetime.now(datetime.timezone.utc).isoformat(),
        archive_sha256=_export.sha(_export.ARCHIVE),coordinate_tolerance_px=1e-10,canonical_data_match=True,
        scores=actual['scores'],dependencies=dependencies,assets=checks,font=str(_export.FONT_PATH),
        site_unchanged=public_before==after,source='Bundled frozen archive only; extracted to temporary staging.',
        note='The export-command metadata describes the new tool. Arial is used on Windows; ReportLab Vera is the portable caption-font fallback.')
    (ROOT/'qa/regeneration-check.json').write_text(json.dumps(record,indent=2)+'\n')
    print(json.dumps(record,indent=2))
if __name__=='__main__':main()
