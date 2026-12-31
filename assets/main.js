const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
if (menu && nav) {
  document.documentElement.classList.add('nav-enhanced');
  menu.hidden = false;
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open') && menu.getClientRects().length) {
      setMenu(false);
      menu.focus();
    }
  });
  const mobile = matchMedia('(max-width: 850px)');
  mobile.addEventListener('change', () => setMenu(false));
}
document.querySelectorAll('.lang a').forEach(anchor => {
  const section = location.hash;
  if (section) anchor.hash = section;
  addEventListener('hashchange', () => { anchor.hash = location.hash; });
  anchor.addEventListener('click', () => {
    try { localStorage.setItem('language', anchor.hreflang); } catch {}
  });
});

const offer = document.querySelector('[data-template-offer]');
if (offer) {
  const starts = Date.parse(offer.dataset.start);
  const ends = Date.parse(offer.dataset.end);
  const prices = [...document.querySelectorAll('[data-offer-price]')].map(element => ({
    element,
    regular: element.textContent
  }));
  let timer;
  function renderOffer() {
    clearTimeout(timer);
    const now = Date.now();
    const active = now >= starts && now < ends;
    offer.hidden = !active;
    for (const { element, regular } of prices) {
      element.textContent = active ? `${element.dataset.offerPrice} · ${regular}` : regular;
    }
    const nextChange = now < starts ? starts : ends;
    if (nextChange > now) timer = setTimeout(renderOffer, Math.min(nextChange - now, 2147483647));
  }
  renderOffer();
  document.addEventListener('visibilitychange', renderOffer);
}

const quoteForm = document.querySelector('[data-quote-form]');
if (quoteForm) {
  const status = quoteForm.querySelector('[data-quote-status]');
  const draft = quoteForm.querySelector('[data-quote-draft]');
  quoteForm.addEventListener('submit', event => {
    event.preventDefault();
    const details = [...new FormData(quoteForm)]
      .filter(([, value]) => value.trim())
      .map(([name,value]) => {
        const label = quoteForm.elements.namedItem(name).labels[0].firstChild.textContent.trim();
        return `${label}: ${value.trim()}`;
      });
    const text = details.length ? '\r\n\r\n'+details.join('\r\n') : '';
    const greeting = document.documentElement.lang === 'it' ? 'Ciao Gettone,' : 'Hi Gettone,';
    status.textContent = status.dataset.message;
    draft.href = quoteForm.dataset.email+'?subject='+encodeURIComponent(quoteForm.dataset.subject)+'&body='+encodeURIComponent(greeting+text);
    draft.hidden = false;
    draft.click();
  });
  quoteForm.hidden = false;
}

for(const el of document.querySelectorAll('.comparison')){
 const a=el.querySelector('[data-before]'),b=el.querySelector('[data-after]'),play=el.querySelector('[data-play]'),seek=el.querySelector('[data-seek]'),volume=el.querySelector('[data-volume]'),time=el.querySelector('[data-time]');let active=a;
 const fmt=n=>Number.isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00';
 const refresh=()=>{seek.max=Number.isFinite(active.duration)?active.duration:0;seek.value=active.currentTime;time.textContent=fmt(active.currentTime)+' / '+fmt(active.duration);play.textContent=active.paused?'▶':'Ⅱ';};
 [a,b].forEach(x=>{x.addEventListener('timeupdate',refresh);x.addEventListener('loadedmetadata',refresh);x.addEventListener('ended',refresh);x.addEventListener('pause',refresh);x.addEventListener('play',refresh)});
 play.addEventListener('click',()=>active.paused?active.play().catch(refresh):active.pause());
 el.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{const next=btn.dataset.mode==='before'?a:b;if(active===next)return;const playing=!active.paused,t=active.currentTime;active.pause();next.currentTime=Math.min(t,Number.isFinite(next.duration)?next.duration:t);active=next;el.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));if(playing)active.play().catch(refresh);refresh()}));
 seek.addEventListener('input',()=>{active.currentTime=Number(seek.value);refresh()});volume.addEventListener('input',()=>a.volume=b.volume=Number(volume.value));refresh();
}
const pet=document.querySelector('.pixel-cat'),status=document.querySelector('.pixel-deck .status'),toggle=document.querySelector('[data-motion]');
let pets=0,timer;
pet?.addEventListener('click',()=>{pets++;pet.classList.add('dance');status.textContent=document.documentElement.lang==='it'?'MIAO! · '+pets+' carezze':'MEOW! · '+pets+' pets';clearTimeout(timer);timer=setTimeout(()=>pet.classList.remove('dance'),1800)});
toggle?.addEventListener('click',()=>{const off=document.documentElement.classList.toggle('motion-off');toggle.setAttribute('aria-pressed',String(off));toggle.textContent=off?'▶ FX':'Ⅱ FX';try{localStorage.setItem('motion',off?'off':'on')}catch{}});
try{if(localStorage.getItem('motion')==='off'){document.documentElement.classList.add('motion-off');if(toggle){toggle.setAttribute('aria-pressed','true');toggle.textContent='▶ FX'}}}catch{}
const dialog=document.querySelector('.gallery-dialog');document.querySelectorAll('.gallery-button').forEach(b=>b.addEventListener('click',()=>{const img=b.querySelector('img');dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=b.getAttribute('aria-label');dialog.showModal()}));dialog?.querySelector('button').addEventListener('click',()=>dialog.close());dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const beat=document.querySelector('.beatbox');
if(beat){
 const steps=[...beat.querySelectorAll('[data-step]')],start=beat.querySelector('[data-beat-play]'),tempo=beat.querySelector('[data-tempo]'),out=beat.querySelector('[data-tempo-out]'),cat=beat.querySelector('.beat-cat');
 const rest=cat.getAttribute('src');
 const sprite=(pose)=>{const left=pose%2===0,up=pose%4<2;return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges"><g fill="#292331"><path d="M6 2h4v4h12V2h4v7h3v12h-3v3H6v-3H3V9h3z"/><path d="M10 22h12v7H10z"/></g><path fill="#f7c778" d="M7 5h2v4h14V5h2v5h3v9h-3v3H7v-3H4v-9h3z"/><path fill="#ff8fa4" d="M8 7h2v2H8zm14 0h2v2h-2z"/><path fill="#292331" d="M9 13h3v3H9zm11 0h3v3h-3zm-5 5h2v1h-2z"/><path fill="#fff0d0" d="M11 23h10v5H11z"/><path fill="#f7c778" d="'+(left?'M7 24H3v-5H1v7h6zm18 0h4v4h-4z':'M25 24h4v-5h2v7h-6zM7 24H3v4h4z')+(up?'M10 27h5v5h-5zm8 0h5v3h-5z':'M10 27h5v3h-5zm8 0h5v5h-5z')+'"/><path fill="#ff8fa4" d="M5 1h2v2H5zm22 1h2v2h-2z"/></svg>')};
 const frames=Array.from({length:4},(_,i)=>sprite(i));
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 const allowDance=()=>!reducedMotion.matches&&!document.documentElement.classList.contains('motion-off');
 let active=false,index=0,pose=0,clock;
 const tick=()=>{steps.forEach((s,i)=>s.classList.toggle('current',i===index));const hit=steps[index].getAttribute('aria-pressed')==='true';if(hit&&allowDance()){cat.src=frames[pose%4];cat.dataset.pose=String(pose%4);pose++}else{cat.src=rest;cat.removeAttribute('data-pose')}index=(index+1)%8;clock=setTimeout(tick,30000/Number(tempo.value))};
 const stop=()=>{active=false;clearTimeout(clock);steps.forEach(s=>s.classList.remove('current'));cat.src=rest;cat.removeAttribute('data-pose');start.setAttribute('aria-pressed','false');start.textContent='▶ START'};
 steps.forEach(s=>s.addEventListener('click',()=>s.setAttribute('aria-pressed',String(s.getAttribute('aria-pressed')!=='true'))));tempo.addEventListener('input',()=>out.value=tempo.value);start.addEventListener('click',()=>{if(active){stop();return}active=true;index=0;pose=0;start.setAttribute('aria-pressed','true');start.textContent='Ⅱ STOP';tick()});document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
}
