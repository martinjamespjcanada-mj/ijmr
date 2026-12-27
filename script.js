
document.getElementById('year').textContent = new Date().getFullYear();
const toggle=document.querySelector('.mobile-toggle');
const menu=document.querySelector('.mobile-menu');
if(toggle&&menu){toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));menu.classList.toggle('open',!open);});menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));}
document.querySelectorAll('a[href$=".html"]').forEach(link=>{link.addEventListener('click',e=>{const url=new URL(link.href,location.href);if(url.origin===location.origin&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.button===0){e.preventDefault();const overlay=document.querySelector('.page-transition');overlay.classList.remove('play');void overlay.offsetWidth;overlay.classList.add('play');setTimeout(()=>location.href=url.href,250);}});});
