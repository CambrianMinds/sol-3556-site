'use strict';
const panel=document.getElementById('site-menu');
const compact=matchMedia('(max-width:760px)');
function setNav(){if(!panel)return;if(compact.matches)panel.setAttribute('popover','auto');else panel.removeAttribute('popover');}
setNav();compact.addEventListener('change',setNav);
panel?.addEventListener('click',e=>{if(e.target.closest('a')&&panel.matches(':popover-open'))panel.hidePopover();});
const navLinks=[...document.querySelectorAll('.nav-panel a[href^="#"]')];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){navLinks.forEach(a=>a.removeAttribute('aria-current'));document.querySelector(`.nav-panel a[href="#${e.target.id}"]`)?.setAttribute('aria-current','location');}},{rootMargin:'-15% 0px -65% 0px'});navLinks.forEach(a=>{const el=document.querySelector(a.getAttribute('href'));if(el)observer.observe(el);});}
const copy=document.getElementById('copy-checksum');
copy?.addEventListener('click',async()=>{const status=document.getElementById('copy-status');try{await navigator.clipboard.writeText(document.getElementById('checksum').textContent.trim());status.textContent='Checksum copied.';}catch{status.textContent='Copy failed; select the checksum to copy manually.';}});
