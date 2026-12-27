
document.getElementById('year').textContent = new Date().getFullYear();
const toggle=document.querySelector('.mobile-toggle');
const menu=document.querySelector('.mobile-menu');
if(toggle&&menu){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));menu.classList.toggle('open',!open);});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
document.querySelectorAll('a[href$=".html"]').forEach(link=>{link.addEventListener('click',e=>{const url=new URL(link.href,location.href);if(url.origin===location.origin&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0){e.preventDefault();const overlay=document.querySelector('.page-transition');overlay.classList.remove('play');void overlay.offsetWidth;overlay.classList.add('play');setTimeout(()=>location.href=url.href,250);}});});


// Interactive liquid-glass principles bar (pointer and keyboard accessible).
(()=>{
  const section=document.querySelector('.metrics');
  if(!section)return;
  const track=section.querySelector('.metrics-track');
  const pill=section.querySelector('.metrics-glass-pill');
  const items=[...section.querySelectorAll('.metric-item')];
  const panel=section.querySelector('.metric-description');
  const title=section.querySelector('.metric-description-title');
  const copy=section.querySelector('.metric-description-copy');
  let active=null, closeTimer=null;
  const movePill=(item)=>{
    const t=track.getBoundingClientRect(),r=item.getBoundingClientRect();
    pill.style.width=r.width+'px';pill.style.height=r.height+'px';
    pill.style.transform=`translate3d(${r.left-t.left}px,${r.top-t.top}px,0)`;
    const center=r.left-t.left+r.width/2;
    const half=Math.min(195,(window.innerWidth-42)/2);
    const x=Math.max(half,Math.min(t.width-half,center));
    section.style.setProperty('--popover-x',x+'px');
  };
  const activate=(item)=>{
    if(closeTimer){clearTimeout(closeTimer);closeTimer=null;}
    active=item;section.classList.add('has-active');document.body.classList.add('metric-focus');
    items.forEach(el=>{const on=el===item;el.classList.toggle('is-active',on);el.setAttribute('aria-expanded',String(on));});
    title.textContent=item.dataset.title;copy.textContent=item.dataset.description;
    panel.setAttribute('aria-hidden','false');movePill(item);
  };
  const deactivate=()=>{
    if(closeTimer)clearTimeout(closeTimer);
    closeTimer=setTimeout(()=>{
      if(section.matches(':hover')||items.includes(document.activeElement))return;
      active=null;section.classList.remove('has-active');document.body.classList.remove('metric-focus');
      items.forEach(el=>{el.classList.remove('is-active');el.setAttribute('aria-expanded','false');});
      panel.setAttribute('aria-hidden','true');
      pill.style.width='0px';pill.style.height='0px';pill.style.opacity='0';
    },110);
  };
  items.forEach(item=>{
    item.addEventListener('pointerenter',()=>activate(item));
    item.addEventListener('focus',()=>activate(item));
    item.addEventListener('click',()=>activate(item));
  });
  section.addEventListener('pointerleave',()=>{if(!items.includes(document.activeElement))deactivate();});
  section.addEventListener('focusout',e=>{if(!section.contains(e.relatedTarget))deactivate();});
  window.addEventListener('resize',()=>{if(active)movePill(active);});
  section.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const item=e.target.closest('.metric-item');if(item)activate(item);});
})();
