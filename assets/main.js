const menu=document.querySelector('.menu'),nav=document.querySelector('nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
try{document.querySelectorAll('.lang a').forEach(a=>a.addEventListener('click',()=>localStorage.setItem('language',a.hreflang)))}catch{}
for(const el of document.querySelectorAll('.comparison')){
 const a=el.querySelector('[data-before]'),b=el.querySelector('[data-after]'),play=el.querySelector('[data-play]'),seek=el.querySelector('[data-seek]'),volume=el.querySelector('[data-volume]'),time=el.querySelector('[data-time]');let active=a;
 const fmt=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00';
 const refresh=()=>{seek.max=Number.isFinite(active.duration)?active.duration:0;seek.value=active.currentTime;time.textContent=fmt(active.currentTime)+' / '+fmt(active.duration);play.textContent=active.paused?'▶':'Ⅱ';};
 [a,b].forEach(x=>{x.addEventListener('timeupdate',refresh);x.addEventListener('loadedmetadata',refresh);x.addEventListener('ended',refresh);x.addEventListener('pause',refresh);x.addEventListener('play',refresh)});
 play.addEventListener('click',()=>active.paused?active.play().catch(refresh):active.pause());
 el.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{const next=btn.dataset.mode==='before'?a:b;if(active===next)return;const playing=!active.paused,t=active.currentTime;active.pause();next.currentTime=Math.min(t,Number.isFinite(next.duration)?next.duration:t);active=next;el.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));if(playing)active.play().catch(refresh);refresh()}));
 seek.addEventListener('input',()=>{active.currentTime=Number(seek.value);refresh()});volume.addEventListener('input',()=>a.volume=b.volume=Number(volume.value));refresh();
}
