"""Export the frozen rear-registration experiment in temporary staging.
Run with the locked reproduction environment. No scientific source is modified.
"""
from pathlib import Path
import hashlib, json, os, sys, tempfile, zipfile
sys.dont_write_bytecode = True
import numpy as np
from PIL import Image, ImageDraw, ImageFont
ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT/'public/resources/sol-3556-independent-review-2026-11-24.zip'
import reportlab
FONT_PATH=Path('C:/Windows/Fonts/arial.ttf')
if not FONT_PATH.exists(): FONT_PATH=Path(reportlab.__file__).parent/'fonts/Vera.ttf'
ASSETS = ROOT/'regenerated/assets'
QA = ROOT/'qa'
def sha(p): return hashlib.sha256(p.read_bytes()).hexdigest()
def main():
    assert sha(ARCHIVE)=='a935946965fc7107b941192953abdcd12c8089598b46b5005f177f59f9dda35d'
    ASSETS.mkdir(parents=True,exist_ok=True)
    QA.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='sol3556-presentation-') as tmp:
        with zipfile.ZipFile(ARCHIVE) as z: z.extractall(tmp)
        package=Path(tmp)/'sol-3556-independent-review-2026-11-24'
        kit=package/'reproduction/reproducibility'
        work=kit/'runs/revision-final/workspace'
        os.environ['CYLINDER_WORKSPACE']=str(work)
        sys.path.insert(0,str(kit))
        from cylinder_suite.science import core, baseline
        from cylinder_suite.science.pds import read_product
        from cylinder_suite.science.metrology import point_to_ellipse_orth_dist
        data,shape,lum=core.load_data()
        results=json.loads((work/'audit/predictive-validation/results.json').read_text())
        train=np.zeros(24,bool); train[::4]=True; held=np.flatnonzero(~train)
        registration=baseline.rear_registration(data,shape,train,held)
        assert registration==results['sparse_rear_registration']
        xy=data['rear']['xy']; center=np.array(registration['center_xy'])
        a,b=shape['semi_major'],shape['semi_minor']; theta=np.radians(shape['fixed_axis_deg'])
        c,s=np.cos(theta),np.sin(theta)
        # Same eight Newton iterations as the canonical orthogonal-distance kernel.
        delta=xy-center; u=delta[:,0]*c+delta[:,1]*s; v=-delta[:,0]*s+delta[:,1]*c
        psi=np.arctan2(v/(a+1e-12),u/(b+1e-12))
        for _ in range(8):
            cp,sp=np.cos(psi),np.sin(psi); du=b*cp-u; dv=a*sp-v
            f1=-b*sp*du+a*cp*dv
            f2=-b*cp*du+b*b*sp*sp-a*sp*dv+a*a*cp*cp
            psi-=np.clip(f1/(np.maximum(np.abs(f2),1e-10)*np.where(f2>=0,1.,-1.)),-.5,.5)
        def curve(angles,ctr):
            uu=b*np.cos(angles); vv=a*np.sin(angles)
            return np.c_[ctr[0]+uu*c-vv*s,ctr[1]+uu*s+vv*c]
        feet=curve(psi,center)
        residual=point_to_ellipse_orth_dist(*xy.T,*center,a,b,theta)
        np.testing.assert_allclose(np.linalg.norm(feet-xy,axis=1),np.abs(residual),atol=1e-10)
        np.testing.assert_allclose(residual[held],registration['test_residuals_px'],atol=1e-12)
        assert abs(np.sqrt(np.mean(residual[held]**2))-.2084405296075429)<1e-12
        # Draw only the rear arc spanned by training-anchor eccentric angles, with 10 degrees padding.
        angles=np.unwrap(psi[train]); rear_curve=curve(np.linspace(angles.min()-.175,angles.max()+.175,240),center)
        raw,rgb,_,_=read_product(work/'data/3556MR1025170721700585C00_DRXX.IMG')
        lo,hi=np.percentile(lum,[1,99]); pixels=np.uint8(np.clip((lum-lo)/(hi-lo),0,1)*255)
        image=Image.fromarray(pixels)
        image.save(ASSETS/'native-drxx.png')
        crop=[1004,930,104,94]
        x,y,w,h=crop
        image.crop((x,y,x+w,y+h)).save(ASSETS/'object-native.png')
        image.resize((800,round(800*image.height/image.width))).save(ASSETS/'context.webp',quality=88)
        rows=[dict(index=i,observed_xy=xy[i].tolist(),comparison_xy=feet[i].tolist(),
                   signed_residual_px=float(residual[i]),membership='anchor' if train[i] else 'withheld') for i in range(24)]
        sourcepaths=['CLAIM-INDEX.json','reproduction/recompute_central.py',
            'reproduction/reproducibility/cylinder_suite/science/core.py',
            'reproduction/reproducibility/cylinder_suite/science/baseline.py',
            'reproduction/reproducibility/cylinder_suite/science/metrology.py',
            'reproduction/reproducibility/config/study.json']
        for rel in ['data/3556MR1025170721700585C00_DRXX.IMG','data/3556MR1025170721700585C00_DRXX.LBL',
                    'independent-reconstruction/step3_features.json','audit/predictive-validation/results.json']:
            sourcepaths.append('reproduction/reproducibility/runs/revision-final/workspace/'+rel)
        sources={rel:sha(package/rel) for rel in sourcepaths}
        exported=dict(product='3556MR1025170721700585C00_DRXX',claim_ids=['G1','G2'],
            coordinate_system='Native DRXX pixel centres: x right, y down, zero-based. No rotation or flip.',
            image_dimensions=[image.width,image.height],crop_xywh=crop,
            svg_image_origin_xy=[-0.5,-0.5],svg_viewbox=[x-.5,y-.5,w,h],
            display_transform=dict(type='linear luminance stretch',low=float(lo),high=float(hi),spatial_interpolation='none for native PNG; browser enlargement only'),
            shape_parameters=shape,registration=registration,front=data['front']['xy'].tolist(),dorsal=data['dorsal']['xy'].tolist(),
            rear=rows,rear_curve=rear_curve.tolist(),
            protocol='Front ellipse constrained by dorsal direction; only rear centre fitted to indices 0,4,8,12,16,20. Score: signed orthogonal distances of 18 withheld observations to registered ellipse.',
            comparison_locations='Orthogonal feet computed by the canonical scoring kernel at the observed sampling locations; these are scoring correspondences, not independently forecast x/y pairs.',
            scores=dict(joint=results['full_m1_fit']['total_rms_px'],rear=registration['test_rms_px'],
              guarded_three_family=results['blocked_m1_prediction']['total_rms_px'],
              guarded_rear=results['blocked_rear_registration']['pooled_test_rms_px'],
              dorsal_withheld=results['dorsal_entirely_withheld']['withheld_dorsal_rms_px']),
            provenance=dict(archive_sha256=sha(ARCHIVE),source_sha256=sources,
              export_command='python tools/regenerate.py --write',serialization_tolerance_px=1e-10))
        (ASSETS/'prediction.json').write_text(json.dumps(exported,indent=2)+'\n')
        # Email-sized illustration: exact crop and a separate canonical overlay panel.
        scale=5; panel=image.crop((x,y,x+w,y+h)).convert('RGB').resize((w*scale,h*scale),Image.Resampling.NEAREST)
        overlay=panel.copy(); draw=ImageDraw.Draw(overlay)
        def pt(p):return ((p[0]-x+.5)*scale,(p[1]-y+.5)*scale)
        draw.line([pt(p) for p in rear_curve],fill='#e9c46a',width=2)
        for row in rows:
            xx,yy=pt(row['observed_xy']);color='#31d4d7' if row['membership']=='anchor' else '#ffb0b9'
            if row['membership']=='anchor':draw.ellipse((xx-4,yy-4,xx+4,yy+4),fill=color)
            else:draw.rectangle((xx-3,yy-3,xx+3,yy+3),fill=color)
        canvas=Image.new('RGB',(1080,570),'#faf8f3');canvas.paste(panel,(15,45));canvas.paste(overlay,(545,45))
        d=ImageDraw.Draw(canvas);font=ImageFont.truetype(str(FONT_PATH),18)
        d.text((15,12),'Source crop / native DRXX pixels',fill='#1c1a16',font=font)
        d.text((545,12),'Six anchors / 18 withheld observations',fill='#1c1a16',font=font)
        d.text((15,525),'NASA/JPL-Caltech/MSSS. Analysis: Justin Bogner. Rear prediction: 0.2084 px RMS.',fill='#1c1a16',font=font)
        canvas.save(ASSETS/'correspondence-figure.png')
        (QA/'prediction-export-checks.json').write_text(json.dumps(dict(passed=True,anchors=6,withheld=18,
            disjoint=True,registration_matches_frozen=True,residual_rms=float(np.sqrt(np.mean(residual[held]**2))),
            image_dimensions=[image.width,image.height],source_sha256=sources),indent=2)+'\n')
        print(json.dumps(exported['scores']))
if __name__=='__main__':main()
