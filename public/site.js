'use strict';
// All resources are installed locally. No network access is required for the demonstration.
(() => {
 const root=document.querySelector('#overlay'); if(!root || !window.SOL3556)return;
 const d=window.SOL3556, ns='http://www.w3.org/2000/svg', q=id=>document.getElementById(id);
 const g=[q('front-layer'),q('anchor-layer'),q('curve-layer'),q('test-layer')];
 function el(name,attrs,parent){const a=document.createElementNS(ns,name);for(const [k,v] of Object.entries(attrs))a.setAttribute(k,v);parent.append(a);return a;}
 function dot(p,color,parent,r=.32){el('circle',{cx:p[0],cy:p[1],r,fill:color,stroke:'#15201b','stroke-width':.09},parent);}
 d.front.forEach(p=>dot(p,'#72efcb',g[0]));d.dorsal.forEach(p=>el('rect',{x:p[0]-.28,y:p[1]-.28,width:.56,height:.56,fill:'#ffe5a2',stroke:'#21241b','stroke-width':.08},g[0]));
 d.rear.filter(p=>d.anchors.includes(p[0])).forEach(p=>dot(p.slice(1,3),'#61d9ff',g[1],.43));
 // SVG ellipse arc from canonical registered ellipse parameters and exported arc endpoints.
 el('path',{d:`M ${d.arcStart.join(' ')} A ${d.radii.join(' ')} ${d.angle} 0 1 ${d.arcEnd.join(' ')}`,stroke:'#ffd677','stroke-width':.32,fill:'none','stroke-linecap':'round'},g[2]);
 d.rear.filter(p=>!d.anchors.includes(p[0])).forEach(p=>{el('line',{x1:p[1],y1:p[2],x2:p[3],y2:p[4],stroke:'#fff','stroke-width':.12},g[3]);el('circle',{cx:p[3],cy:p[4],r:.27,fill:'none',stroke:'#ffd677','stroke-width':.12},g[3]);el('rect',{x:p[1]-.22,y:p[2]-.22,width:.44,height:.44,fill:'#ff9daf',stroke:'#351b20','stroke-width':.07},g[3]);});
 // A closer view of the same points and curve; no displacement magnification.
 const inset=q('rear-zoom-marks');
 const curve=g[2].firstChild.cloneNode(true);curve.setAttribute('stroke-width','.10');inset.append(curve);
 d.rear.forEach(p=>{if(d.anchors.includes(p[0])){dot(p.slice(1,3),'#61d9ff',inset,.14);}else{el('line',{x1:p[1],y1:p[2],x2:p[3],y2:p[4],stroke:'#fff','stroke-width':.055},inset);el('circle',{cx:p[3],cy:p[4],r:.105,fill:'none',stroke:'#ffd677','stroke-width':.055},inset);el('rect',{x:p[1]-.085,y:p[2]-.085,width:.17,height:.17,fill:'#ff9daf',stroke:'#351b20','stroke-width':.025},inset);}});
 const descriptions=[['Observe','Start with the photograph.','Look at the curved front rim, the upper edge and the short arc at the far end. These are the features examined in the study.'],['Measure','Use two edges to establish a shape.','The green marks follow the front rim. The pale gold squares follow the upper edge. Together they constrain the shape and direction used to predict the far curve.'],['Predict','Position the curve at the far end.','Six cyan points locate the curve. Its shape and direction have already been fixed by the front and upper edges. The other 18 far-edge measurements are not used to position it.'],['Compare','Now reveal the remaining points.','The pink squares are the eighteen measurements that were not used to establish or position the predicted curve. The gold line is the prediction. The differences between them are measured perpendicular to the curve.']];
 let stage=0,show=true;const buttons=[...document.querySelectorAll('[data-step]')];
 function update(){g.forEach((x,i)=>x.style.display=show&&stage>=[1,2,2,3][i]?'':'none');buttons.forEach((b,i)=>{if(i===stage)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current');});q('step-count').textContent=`0${stage+1} / 04`;const [label,title,body]=descriptions[stage];q('step-content').innerHTML=`<p class="kicker">0${stage+1} / ${label}</p><h3>${title}</h3><p>${body}</p>${stage===3?'<p class="metric"><small>Approximately</small> 0.061 mm</p><p>Equivalent to 61 micrometers at the reported imaging distance; smaller than the thickness of a human hair represented here.</p><p class="technical-result">0.2084 original image pixels RMS</p><p><a class="scale-link" href="#rms">RMS explained</a> &middot; <a class="scale-link" href="#physical-scale">Physical scale</a></p>':''}`;q('back').disabled=stage===0;q('next').textContent=stage===3?'Start again ↺':'Continue →';q('image-toggle').disabled=stage===0;q('image-toggle').textContent=show?'Hide marks':'Show marks';q('image-toggle').setAttribute('aria-pressed',String(!show));const items=[['#72efcb','Front rim'],['#ffe5a2','Upper edge'],['#61d9ff','Six anchors'],['#ffd677','Predicted curve'],['#ff9daf','Withheld points']];q('legend').hidden=stage===0||!show;q('rear-inset').hidden=stage!==3||!show;q('legend').innerHTML=items.slice(0,[0,2,4,5][stage]).map(([c,t])=>`<span><i style="--c:${c}"></i>${t}</span>`).join('');}
 function set(s){stage=s;show=true;update();if(stage===0&&document.activeElement===q('back'))buttons[0].focus();}
 buttons.forEach(b=>b.addEventListener('click',()=>set(Number(b.dataset.step))));
 q('back').addEventListener('click',()=>set(Math.max(0,stage-1)));
 q('next').addEventListener('click',()=>set(stage===3?0:stage+1));
 q('image-toggle').addEventListener('click',()=>{show=!show;update();});
 const scale=()=>{q('pixel-scale').textContent=(root.getBoundingClientRect().width/104).toFixed(1)+' display px';};
 if('ResizeObserver' in window)new ResizeObserver(scale).observe(root);else window.addEventListener('resize',scale);
 scale();update();q('demo').dataset.ready='true';
})();
