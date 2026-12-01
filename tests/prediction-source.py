"""Verify presentation data against frozen source and registration inputs."""
from pathlib import Path
import hashlib,json,os,sys,tempfile,zipfile
sys.dont_write_bytecode=True
import numpy as np
from PIL import Image
ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'public/assets/prediction.json').read_text())
display_source=(ROOT/'public/assets/geometry-display.js').read_text(encoding='utf-8')
display=json.loads(display_source.split('window.SOL3556=',1)[1].removesuffix(';\n'))
x,y,_,_=data['crop_xywh']
for family in ['front','dorsal']:
    np.testing.assert_allclose(np.array(display[family])+[x,y],data[family],atol=1e-10,rtol=0)
np.testing.assert_allclose(np.array(display['rear'])[:,1:3]+[x,y],[r['observed_xy'] for r in data['rear']],atol=1e-10,rtol=0)
np.testing.assert_allclose(np.array(display['rear'])[:,3:5]+[x,y],[r['comparison_xy'] for r in data['rear']],atol=1e-10,rtol=0)
assert display['anchors']==[0,4,8,12,16,20]
assert display['scores']['rear']==data['scores']['rear']
archive=ROOT/'public/resources/sol-3556-independent-review-2026-11-24.zip'
assert hashlib.sha256(archive.read_bytes()).hexdigest()==data['provenance']['archive_sha256']
with tempfile.TemporaryDirectory(prefix='sol3556-presentation-test-') as tmp:
    with zipfile.ZipFile(archive) as z:z.extractall(tmp)
    package=Path(tmp)/'sol-3556-independent-review-2026-11-24'
    kit=package/'reproduction/reproducibility';work=kit/'runs/revision-final/workspace'
    frozen=json.loads((work/'audit/predictive-validation/results.json').read_text())
    regional=json.loads((ROOT/'public/assets/regional-holdouts.json').read_text())
    assert regional['total_rms_px']==frozen['blocked_m1_prediction']['total_rms_px']
    for family,count in [('front',35),('rear',24),('dorsal',26)]:
        folds=[f['features'][family] for f in frozen['blocked_m1_prediction']['folds']]
        assert sorted(i for f in folds for i in f['test_indices'])==list(range(count))
        residuals=np.array([r for f in folds for r in f['test_residuals_px']])
        assert regional['families'][family]['stations']==count
        np.testing.assert_allclose(regional['families'][family]['rms_px'],np.sqrt(np.mean(residuals**2)),atol=1e-14,rtol=0)
        assert regional['families'][family]['maximum_absolute_error_px']==float(np.max(np.abs(residuals)))
    os.environ['CYLINDER_WORKSPACE']=str(work);sys.path.insert(0,str(kit))
    from cylinder_suite.science import core,baseline
    observations,shape,lum=core.load_data()
    for rel,digest in data['provenance']['source_sha256'].items():assert hashlib.sha256((package/rel).read_bytes()).hexdigest()==digest,rel
    anchors=[r['index'] for r in data['rear'] if r['membership']=='anchor'];held=[r['index'] for r in data['rear'] if r['membership']=='withheld']
    assert anchors==[0,4,8,12,16,20] and len(held)==18 and set(anchors).isdisjoint(held)
    assert sorted(anchors+held)==list(range(24))
    for family in ['front','dorsal']:np.testing.assert_array_equal(observations[family]['xy'],data[family])
    np.testing.assert_array_equal(observations['rear']['xy'],[r['observed_xy'] for r in data['rear']])
    train=np.zeros(24,bool);train[anchors]=True
    original=baseline.rear_registration(observations,shape,train,np.array(held))
    assert original==data['registration']
    # Perturb withheld input coordinates: the fitted rear centre must remain fixed.
    changed={k:{n:v.copy() for n,v in row.items()} for k,row in observations.items()}
    changed['rear']['xy'][held]+=np.array([5.,7.])
    check=baseline.rear_registration(changed,shape,train,np.array(held))
    np.testing.assert_allclose(check['center_xy'],original['center_xy'],atol=1e-12,rtol=0)
    residuals=np.array([r['signed_residual_px'] for r in data['rear'] if r['membership']=='withheld'])
    np.testing.assert_allclose(residuals,original['test_residuals_px'],atol=1e-12)
    assert abs(np.sqrt(np.mean(residuals**2))-data['scores']['rear'])<1e-12
    for row in data['rear']:
        assert abs(np.linalg.norm(np.array(row['observed_xy'])-row['comparison_xy'])-abs(row['signed_residual_px']))<1e-10
    lo,hi=data['display_transform']['low'],data['display_transform']['high']
    native=np.uint8(np.clip((lum-lo)/(hi-lo),0,1)*255)
    np.testing.assert_array_equal(native,np.asarray(Image.open(ROOT/'public/assets/native-drxx.png')))
    x,y,w,h=data['crop_xywh'];np.testing.assert_array_equal(native[y:y+h,x:x+w],np.asarray(Image.open(ROOT/'public/assets/object-native.png')))
    assert data['svg_image_origin_xy']==[-.5,-.5] and data['svg_viewbox']==[x-.5,y-.5,w,h]
result=dict(passed=True,anchors=6,withheld=18,disjoint=True,withheld_perturbation_leaves_registration_unchanged=True,
    canonical_coordinate_equality=True,score_reproduced=True,native_pixel_alignment=True,tolerance_px=1e-10)
(ROOT/'qa/prediction-source-tests.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result))
