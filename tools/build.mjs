import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..'),data=JSON.parse(fs.readFileSync(root+'/content/data.json','utf8')),base='https://gett1.github.io/';
const pages=['home','music','plugins','expertise','about','studio','media','development','delivery','contact'];
const names={it:['Home','Musica','Plugin','Competenze','Chi sono','Studio','Media','Sviluppo','Consegna','Contatti'],en:['Home','Music','Plugins','Expertise','About','Studio','Media','Development','Delivery','Contact']};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const url=(lang,p)=>base+lang+'/'+(p==='home'?'':p+'/');
const link=(href,label,primary=false)=>'<a class="btn '+(primary?'primary':'')+'" href="'+esc(href)+'">'+esc(label)+' <span aria-hidden="true">↗</span></a>';
const routeScript = '/assets/entry.js';
const pannerRelease = 'Space Panner FREE '+data.plugins[0].version;
const imageSizes = {
  'gettone-live.webp': [1100, 733],
  'gettone-session.webp': [1100, 617],
  'napoli-crew.webp': [1100, 728],
  'napoli-performance.webp': [1100, 728],
  'napoli-stage.webp': [1100, 728],
  'space-panner.webp': [1005, 566]
};
const image = (src, alt, priority = false) => {
  const [width, height] = imageSizes[path.basename(src)] ?? [1005, 565];
  return `<img src="${esc(src)}" alt="${esc(alt)}" width="${width}" height="${height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
};
const badge='<a href="https://soundbetter.com/profiles/754557-gett1" rel="noopener noreferrer" target="_blank" title="gett1 profile on SoundBetter"><img alt="gett1, Mixing Engineer on SoundBetter" src="https://d2p6ecj15pyavq.cloudfront.net/assets/SoundBetterBadge-c84cb3e75c4267f5bee41f7f617a81d9.svg" width="130" height="48" style="max-width:130px"/></a>';
for(const l of ['it','en']){const t=(it,en)=>l==='it'?it:en,go=p=>url(l,p).replace(base,'/'),head=(label,title,desc)=>'<div class="pagehead"><div class="eyebrow">'+label+'</div><h1>'+title+'</h1><p>'+desc+'</p></div>',section=(label,title,body)=>'<section class="section"><div class="sectionhead"><div>'+(label?'<div class="eyebrow">'+label+'</div>':'')+'<h2>'+title+'</h2></div></div>'+body+'</section>',grid=(items,n='')=>'<div class="grid '+n+'">'+items.join('')+'</div>',card=(title,desc,extra='')=>'<article class="card"><h3>'+title+'</h3><p>'+desc+'</p>'+extra+'</article>';
const plugin = (p, detailed = false) => `<article class="card plugin-card">
  <div class="art">${image(p.cover, p.name)}</div>
  <div class="product-copy">
    <div class="meta"><span>${t('EFFETTO STEREO','STEREO EFFECT')}</span><span class="tag">${p.status} ${p.version}</span></div>
    <h3>${esc(p.name)}</h3>
    <p>${esc(p[l])}</p>
    ${detailed ? `<ul class="product-features">${p.features[l].map(feature => `<li>${esc(feature)}</li>`).join('')}</ul>` : ''}
    <p class="product-platform">${esc(p.platform)}</p>
    <div class="actions">${link(p.product,t('Scarica gratis','Download free'),true)}
      ${detailed ? link(p.manual,t('Manuale IT','Italian manual')) + link(p.repo,t('Documentazione','Documentation')) + link(p.changelog,'Changelog') : link(go('plugins')+'#space-panner',t('Funzioni e manuale','Features and manual'))}
    </div>
    <p class="purchase-note">${t('Download gratuito su Gumroad, con donazione facoltativa.','Free download on Gumroad, with an optional contribution.')}</p>
  </div>
</article>`;

const offer = data.essentialOffer;
const templateCard = p => {
  const essential = p.tier === 'Essential';
  const price = t(`${p.price} €`, `€${p.price}`);
  const offerState = essential ? ` data-offer-price="${esc(t('Gratis · 0 €','Free · €0'))}"` : '';
  const regularPrice = essential ? t(`Prezzo regolare ${price}`, `Regular price ${price}`) : price;
  return `<article class="card template-card" id="${p.id}">
    <div class="art">${image(p.cover, '')}</div>
    <h4>${esc(p.name)}</h4>
    <p>${esc(p[l])}</p>
    <p class="product-platform">${esc(data.templateRequirements)}</p>
    <p>${esc(p.guide[l])}</p>
    <div class="template-price"><strong${offerState}>${esc(regularPrice)}</strong></div>
    <div class="actions">${link(p.product, t(`${p.name} su Gumroad`, `${p.name} on Gumroad`))}</div>
  </article>`;
};
const templateTier = (tier, desc) => `<div class="template-tier">
  <h3>${tier}</h3><p>${desc}</p>
  ${grid(data.templates.filter(p => p.tier === tier).map(templateCard))}
</div>`;
const services=[
  ['Mixing','Mixing','Bilancio strumenti e voci, controllo le basse e lavoro su dinamica, punch e profondità.','I balance instruments and vocals and shape the low end, dynamics, punch and depth.'],
  ['Mastering','Mastering','Rifinisco il bilanciamento tonale e il livello, verificando come il brano si traduce su ascolti diversi.','I refine tonal balance and level, then check how the track translates across listening systems.'],
  ['Editing vocale','Vocal editing','Pulizia, timing e allineamento di lead, doppie, cori e ad-lib.','Cleanup, timing and alignment for leads, doubles, harmonies and ad-libs.'],
  ['Vocal tuning','Vocal tuning','Correggo l’intonazione in base al fraseggio, dal trattamento trasparente all’effetto creativo.','I tune around the performance, from transparent correction to creative effects.'],
  ['Produzione musicale','Music production','Sviluppo arrangiamento, suoni e direzione del brano a partire dalle reference concordate.','I develop the arrangement, sounds and direction around the agreed references.'],
  ['Beatmaking','Beatmaking','Costruisco beat tra hip hop, trap e R&B, con spazio per la voce.','I build hip-hop, trap and R&B beats with room for the vocal.'],
  ['Sound design','Sound design','Creo texture, movimento e prospettiva sonora per gli elementi del brano.','I shape textures, movement and perspective for the sounds in the track.']
];
const quoteLabel = t('Richiedi un preventivo','Get a quote');
const quoteLink = () => link(go('contact')+'#quote',quoteLabel,true);
let body={};
body.home='<section class="hero"><div><div class="eyebrow">GETTONE / GETT1 · NAPOLI, ITALIA</div><h1>Music.<br>Meet <em>engineering.</em></h1><p>'+t('Sono Gettone, produttore musicale, mixing & mastering engineer e sviluppatore di software audio. Unisco intuizione musicale e precisione tecnica.','I’m Gettone, a music producer, mixing & mastering engineer and audio software developer. Musical intuition meets technical precision.')+'</p><div class="actions">'+quoteLink()+link(go('plugins'),t('Plugin e template','Plugins & templates'))+'</div></div><div class="hero-right"><div class="photo">'+image('/assets/media/gettone-live.webp',t('Gettone alla sua postazione musicale','Gettone at his music setup'),true)+'</div><div class="pixel-deck"><button class="pixel-cat" aria-label="'+t('Accarezza il gatto','Pet the cat')+'"><img src="/assets/cat.svg" alt=""></button><span class="status" aria-live="polite">'+t('CIAO! Accarezzami','HEY! Pet me')+'</span><div class="signal" aria-hidden="true">'+Array.from({length:12},(_,i)=>'<i style="--h:'+(12+((i*17)%29))+'px;--d:'+(-i*.07)+'s"></i>').join('')+'</div><button data-motion aria-pressed="false" aria-label="'+t('Pausa animazioni','Pause animations')+'">Ⅱ FX</button></div></div></section>'+section('GETT1 / AUDIO ENGINEERING',t('Mixing e mastering','Mixing and mastering'),
  '<div class="split"><p>'+t('Lavoro da Napoli con artisti ed etichette su hip hop, trap e R&B. Porto il brano dal rough mix a un suono coerente con le tue reference.','Based in Naples, I work with artists and labels on hip-hop, trap and R&B. I take your track from the rough mix to a sound that fits your references.')+'</p><div class="actions">'+link(go('expertise'),t('Vedi i servizi','Explore services'),true)+link(go('music'),t('Ascolta il portfolio','Listen to my work'))+'</div></div>')
  +section('GETT1 / AUDIO SOFTWARE',t('Strumenti di studio','Studio tools'),
    data.plugins.map(p => plugin(p)).join('')+'<div class="actions">'+link(go('plugins')+'#ableton-templates',t('Confronta i template Ableton','Compare Ableton templates'))+'</div>')
  +section('GETT1 / SOCIAL',t('Segui il lavoro.','Follow the work.'),grid([card('Instagram',t('Beatmaking, mix e aggiornamenti.','Beatmaking, mixes and updates.'),link(data.links.Instagram,'@gett_1')),card('YouTube',t('Video e contenuti musicali.','Music and video content.'),link(data.links.YouTube,'Gettone'))]));
const beatDeck='<div class="beatbox"><div class="beat-top"><div><div class="eyebrow">GETT1 / CAT RHYTHM</div><h3>'+t('Programma il ballo.','Program the dance.')+'</h3><p>'+t('Accendi gli step, scegli il tempo e fai ballare il gatto. Solo visuale, nessun audio automatico.','Switch steps on, choose the tempo and make the cat dance. Visual only, no autoplay audio.')+'</p></div><img class="beat-cat" src="/assets/cat.svg" alt=""></div><div class="beat-controls"><button class="btn primary" data-beat-play aria-pressed="false">▶ START</button><label>BPM <input type="range" min="60" max="180" value="120" data-tempo> <output data-tempo-out>120</output></label></div><div class="beat-steps">'+Array.from({length:8},(_,i)=>'<button data-step="'+i+'" aria-pressed="'+(i%2===0)+'" aria-label="Step '+(i+1)+'">'+(i+1)+'</button>').join('')+'</div></div>';
body.home+=section('04 / PIXEL LAB',t('Un po’ di groove.','A little groove.'),beatDeck)+section('05 / LIVE',t('Dal vivo.','Live in action.'),'<div class="home-gallery">'+data.gallery.slice(1,3).map(g=>'<a href="'+go('media')+'">'+image(g.src,g[l])+'</a>').join('')+'</div><div class="actions">'+link(go('media'),t('Esplora la galleria','Explore the gallery'))+'</div>');
const projectCards = data.music.map(project => `<article class="card project-card">
  <h3>${esc(project.title)}</h3>
  <dl>
    <div><dt>${t('Ruolo','Role')}</dt><dd>${esc(project.role[l])}</dd></div>
    <div><dt>${t('Confronto pubblico','Public comparison')}</dt><dd>${t('Mix e versione masterizzata, selezionabili nel player di SoundBetter.','Mix and mastered version, selectable in the SoundBetter player.')}</dd></div>
  </dl>
  <div class="actions">${link(project.url,t('Ascolta il confronto su SoundBetter','Hear the comparison on SoundBetter'),true)}</div>
</article>`);
body.music=head('01 / PORTFOLIO',t('Portfolio musicale.','Music portfolio.'),t('Produzione, beatmaking, mix e mastering: un percorso tra hip hop, trap, R&B e sperimentazione.','Production, beatmaking, mixing and mastering: a journey through hip hop, trap, R&B and experimentation.'))
  +section('',t('Lavori selezionati','Selected work'),projectCards.join('')
    +'<div class="actions">'+link(data.links.Spotify,t('Playlist dei lavori su Spotify','Work playlist on Spotify'))+'</div>')
  +section('',t('Crediti artista','Artist credits'),'<div class="creditboard">'+data.credits.map(c=>'<div>'+esc(c)+'</div>').join('')+'</div><div class="actions">'+link(data.links.SoundBetter,t('Crediti su SoundBetter','Credits on SoundBetter'))+'</div>')
  +section('',t('Hai un brano da farmi ascoltare?','Have a track for me to hear?'),'<div class="actions">'+quoteLink()+'</div>');
if(data.comparisons.length)body.music+=section('A/B','Before / After',grid(data.comparisons.filter(c=>c.before&&c.after).map(c=>'<article class="card comparison"><h3>'+esc(c.title)+'</h3><audio data-before preload="metadata" src="'+esc(c.before)+'"></audio><audio data-after preload="metadata" src="'+esc(c.after)+'"></audio><div><button data-play aria-label="Play / pause">▶</button> <button data-mode="before" aria-pressed="true">Before</button> <button data-mode="after" aria-pressed="false">After</button></div><label>Seek<input data-seek type="range" min="0" max="0" step=".01" value="0"></label><span data-time></span><label>Volume<input data-volume type="range" min="0" max="1" step=".01" value="1"></label></article>')));
body.plugins=head('GETT1 / AUDIO TOOLS',t('Plugin e template Ableton.','Audio plugins & Ableton templates.'),
  t('Space Panner FREE e quattro sessioni Ableton Live 12 per mixing e mastering.','Space Panner FREE and four Ableton Live 12 sessions for mixing and mastering.'))
  + `<div class="actions catalogue-nav">${link('#space-panner','Space Panner FREE')}${link('#ableton-templates',t('Confronta i template','Compare templates'))}</div>
  <section class="section" id="space-panner" aria-labelledby="plugin-heading">
    <div class="sectionhead"><h2 id="plugin-heading">${t('Plugin gratuito','Free plugin')}</h2></div>
    ${data.plugins.map(p => plugin(p,true)).join('')}
  </section>
  <section class="section" id="ableton-templates" aria-labelledby="template-heading">
    <div class="sectionhead"><h2 id="template-heading">Ableton Live Templates</h2></div>
    <p>${t('Scegli Mixing per organizzare le multitracce, Mastering per rifinire il mix stereo. Entrambe le versioni includono set modificabili e guide.','Choose Mixing to organise multitrack sessions or Mastering to refine a stereo mix. Both editions include editable sets and guides.')}</p>
    <p class="template-offer" data-template-offer data-start="${offer.startsAt}" data-end="${offer.endsAt}" role="status" hidden>${esc(offer[l])}</p>
    ${templateTier('Essential',t('Effetti nativi di Live e routing stereo standard. Per chi vuole aprire la sessione con la sola Suite.','Native Live effects and standard stereo routing. For producers who want to open the session with Suite alone.'))}
    ${templateTier('Pro',t('Routing e catene originali GETT1. Verifica la lista completa dei plugin e dei formati richiesti sulla scheda Gumroad prima di acquistare.','Original GETT1 routing and chains. Check the full list of plugins and required formats on the Gumroad listing before buying.'))}
  </section>
  <div class="coming"><div class="eyebrow">IN THE LAB</div><h3>Coming soon...</h3><img class="coming-cat" src="/assets/cat.svg" width="24" height="24" alt=""></div>`;

body.expertise=head('GETT1 / AUDIO ENGINEERING',t('Servizi di mixing e mastering.','Mixing & mastering services.'),
  t('Lavoro da Napoli con artisti ed etichette su hip hop, trap e R&B. Posso seguire anche le voci o la produzione.','I work from Naples with artists and labels on hip-hop, trap and R&B. I can also help with vocals or production.'))
  + '<div class="actions service-actions">'+quoteLink()+link(go('music'),t('Ascolta il portfolio','Listen to my work'))+'</div>'
  + grid(services.map(s=>card(t(s[0],s[1]),t(s[2],s[3]))),'three')
  + section('GETT1 / STUDIO',t('Come iniziamo','How we start'),'<p>'+t('Mandami un rough mix, una o due reference e le tue priorità. Da lì possiamo definire il lavoro sul brano, dalla voce alle basse, e verificare come preparare le multitracce.','Send me a rough mix, one or two references and your priorities. From there we can define the work, from vocals to low end, and check how to prepare the multitracks.')+'</p><div class="actions">'+quoteLink()+link(data.links.SoundBetter,'SoundBetter')+'</div>');
body.about=head('04 / GIUSEPPE AMBROSINO','Gettone / gett1.',t('Napoli, musica e ingegneria informatica.','Naples, music and computer engineering.'))+section('BIO',t('Due mondi, un linguaggio.','Two worlds, one language.'),'<div class="split stack"><p>'+t('Sono Giuseppe Ambrosino, in arte Gettone. Studio Ingegneria Informatica e lavoro sul suono attraverso produzione musicale, mixing, mastering e sviluppo di software audio.','I’m Giuseppe Ambrosino, also known as Gettone. I study Computer Engineering and work with sound through music production, mixing, mastering and audio software development.')+'</p><p>'+t('Mi interessa il punto in cui creatività, acustica e programmazione si incontrano: non soltanto usare gli strumenti, ma capire come funzionano e costruirne di nuovi.','I’m drawn to the intersection of creativity, acoustics and programming: not just using tools, but understanding how they work and building new ones.')+'</p></div>');
body.about+=section('OFF STAGE',t('Musica senza filtri','Music without filters'),
  '<div class="home-gallery">'+image('/assets/media/gettone-session.webp',t('Sessione musicale','Music session'))+image('/assets/media/napoli-performance.webp',t('Sul palco','On stage'))+'</div>');
body.studio=head('05 / SETUP', 'Studio.',t('Strumenti di produzione, ascolto e sviluppo audio.','Tools for production, monitoring and audio development.'))+section('GEAR & SOFTWARE',t('Configurazione','Setup'),'<ul class="list">'+data.gear.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>');
body.media=head('06 / MEDIA',t('Oltre il suono.','Beyond sound.'),t('Segui il processo creativo, i contenuti di produzione e le demo dei plugin attraverso i miei canali ufficiali.','Follow the creative process, production content and plugin demos through my official channels.'))+grid([card('Instagram','Beatmaking · Deconstructed mixes · Studio',link(data.links.Instagram,'Instagram')),card('YouTube','Music · Video',link(data.links.YouTube,'YouTube'))])+ (data.gallery.length?section('GALLERY','Gallery',grid(data.gallery.map(g=>'<figure class="card"><button class="gallery-button" aria-label="'+esc(g[l])+'">'+image(g.src,'')+'</button><figcaption>'+esc(g[l])+'</figcaption></figure>'))):'');
body.media+='<dialog class="gallery-dialog"><button aria-label="'+t('Chiudi','Close')+'">✕</button><img alt=""></dialog>';
body.development=head('07 / CODE','Development.',t('L’ingegneria dietro la musica: C++, JUCE e digital signal processing.','The engineering behind music: C++, JUCE and digital signal processing.'))+grid([card('DSP',t('Ricerca e sperimentazione sul segnale digitale.','Research and experimentation with digital signals.')),card('C++ / JUCE',t('Sviluppo di plugin audio e interfacce per DAW.','Audio plugin and DAW interface development.')),card('VST3 / AU',t('Formati audio per Windows e macOS.','Audio formats for Windows and macOS.'))],'three')+section('OPEN SOURCE',t('Progetti pubblicati','Published projects'),data.plugins.filter(p=>p.repo).map(p=>plugin(p,true)).join(''));
const deliveryPdf='/assets/downloads/GETT1_Delivery_Guide_v3.pdf';
const deliveryLink='<a class="btn primary" href="'+deliveryPdf+'" download="GETT1_Delivery_Guide_v3.pdf">'+t('Scarica la guida PDF','Download PDF guide')+' <span aria-hidden="true">↓</span></a>';
body.delivery=head('08 / CLIENT RESOURCES',t('Consegna multitracce.','Multitrack delivery.'),t('Come preparare le tracce da inviarmi per il mixing e il mastering.','How to prepare your tracks for mixing and mastering.'))+'<article class="card delivery-card"><div class="eyebrow">GETT1 AUDIO / STUDIO NOTES 001</div><h2>GETT1 Delivery Guide</h2><p>'+t('La guida completa in un unico PDF: formato, allineamento, effetti, materiale da allegare e controllo finale.','A one-page PDF covering export settings, alignment, effects, supporting files and final checks.')+'</p><p class="mono">PDF · 1 '+t('pagina · Italiano','page · Italian')+' · 646 KB</p><div class="actions">'+deliveryLink+link(deliveryPdf,t('Apri il PDF','Open PDF'))+'</div></article>'+section('QUICK CHECK',t('Prima di esportare','Before exporting'),grid([card(t('Formato','Format'),'WAV · 32-bit float / 24-bit · '+t('Sample rate originale · Normalize OFF','Original sample rate · Normalize OFF')),card(t('Allineamento','Alignment'),t('Stesso inizio e stessa fine, incluse le code degli effetti.','Same start and end, including effect tails.')),card(t('Sorgenti separate','Separate sources'),t('Una traccia per elemento, con nomi chiari.','One track per source, with clear names.')),card(t('Materiale da allegare','Supporting files'),t('Rough mix, BPM, tonalità se nota, reference e indicazioni artistiche.','Rough mix, BPM, key if known, references and artistic notes.'))],'two'))+section('CONTACT',t('Hai dubbi?','Any questions?'),'<p>'+t('Contattami prima di esportare se hai dubbi sulla consegna.','Get in touch before exporting if you have questions about delivery.')+'</p><div class="actions">'+link(go('contact'),t('Contattami','Contact me'))+'</div>');
const guideCTA=section('CLIENT RESOURCES',t('Devi inviarmi le tracce?','Sending me your tracks?'),'<p>'+t('Consulta la guida alla consegna delle multitracce prima di esportare.','Read the multitrack delivery guide before exporting.')+'</p><div class="actions">'+link(go('delivery'),t('Guida alla consegna','Delivery guide'),true)+'</div>');
body.home+=guideCTA;
body.expertise+=guideCTA;
const quoteFields=[
  ['tracks',t('Numero di brani','Number of tracks'),'number',' min="1" step="1"'],
  ['genre',t('Genere musicale','Genre'),'text',''],
  ['reference',t('Reference (titolo o link)','References (title or link)'),'text',''],
  ['rough',t('Link al rough mix','Rough mix link'),'url',''],
  ['deadline',t('Scadenza desiderata','Preferred deadline'),'date','']
];
const quoteForm = `<section class="section quote-section" id="quote" aria-labelledby="quote-heading">
  <div class="sectionhead"><h2 id="quote-heading">${quoteLabel}</h2></div>
  <p>${t('Indicami il servizio, il materiale a disposizione e la scadenza desiderata. Puoi contattarmi via email o SoundBetter.','Tell me what service you need, what material you have and when you need it. You can reach me by email or SoundBetter.')}</p>
  <div class="actions"><a class="btn" href="${esc(data.links.Email)}" target="_blank" rel="noopener">${t('Scrivimi via email','Email me')} <span aria-hidden="true">↗</span></a>${link(data.links.SoundBetter,t('Contattami su SoundBetter','Contact me on SoundBetter'))}</div>
  <form class="card quote-form" data-quote-form data-email="${esc(data.links.Email)}" data-subject="${quoteLabel} — GETT1" aria-describedby="quote-help" hidden>
    <h3>${t('Prepara una bozza email','Prepare an email draft')}</h3>
    <p id="quote-help">${t('Il pulsante apre una bozza nella tua app email. Potrai rivederla e inviarla da lì. Compila solo i campi che ti servono.','The button opens a draft in your email app so you can review and send it there. Fill in the fields you need.')}</p>
    <div class="grid">
      <label>${t('Servizio','Service')}<select name="service">
        <option value="">${t('Scegli un servizio','Choose a service')}</option>
        ${services.map(s=>`<option>${t(s[0],s[1])}</option>`).join('')}
        <option>${t('Più servizi / Altro','Multiple services / Other')}</option>
      </select></label>
      ${quoteFields.map(([name,label,type,attrs])=>`<label>${label}<input name="${name}" type="${type}"${attrs}${['text','url'].includes(type)?' maxlength="250"':''}></label>`).join('')}
    </div>
    <label>${t('Note aggiuntive','Additional notes')}<textarea name="notes" rows="4" maxlength="700"></textarea></label>
    <button class="btn primary" type="submit">${t('Apri bozza email','Open email draft')} <span aria-hidden="true">↗</span></button>
    <a class="btn" data-quote-draft target="_blank" rel="noopener" hidden>${t('Apri di nuovo la bozza','Open the draft again')}</a>
    <p role="status" data-quote-status data-message="${t('Bozza pronta. Se l’app email non si apre, usa il link SoundBetter qui sopra.','Draft prepared. If your email app does not open, use the SoundBetter link above.')}"></p>
  </form>
</section>`;
body.contact=head('GETT1 / CONTATTI',t('Parliamo del tuo progetto.','Let’s talk about your project.'),
  t('Contattami per mixing, mastering, produzione o domande sui prodotti.','Reach out about mixing, mastering, production or product questions.'))
  +quoteForm+section('',t('Profili ufficiali','Official profiles'),
    '<ul class="list">'+Object.entries(data.links).map(([k,v])=>'<li><a href="'+esc(v)+'">'+k+' <span aria-hidden="true">↗</span></a></li>').join('')+'</ul>')
  +guideCTA;

const seo = {
  home: [t('Mixing e mastering a Napoli','Mixing & mastering in Naples'),t('Gettone, mixing e mastering engineer a Napoli. Servizi per hip hop, trap e R&B, Space Panner FREE e template Ableton Live 12.','Gettone, a mixing and mastering engineer in Naples. Hip-hop, trap and R&B services, Space Panner FREE and Ableton Live 12 templates.')],
  music: [t('Portfolio musicale','Music portfolio'),t('Ascolta i lavori di Gettone e il confronto pubblico del mix e master di CIOVI su SoundBetter.','Hear Gettone’s work and the public mix and master comparison for CIOVI on SoundBetter.')],
  plugins: [t('Space Panner FREE e template Ableton Live 12','Space Panner FREE & Ableton Live 12 templates'),t(`Scarica ${pannerRelease}, effetto stereo VST3/AU. Confronta i template Ableton Live 12 Essential e Pro per mixing e mastering.`,`Download ${pannerRelease}, a VST3/AU stereo effect. Compare Essential and Pro Ableton Live 12 mixing and mastering templates.`)],
  expertise: [t('Servizi di mixing, mastering e produzione','Mixing, mastering & production services'),t('Mixing, mastering, editing e tuning vocale, produzione, beatmaking e sound design per artisti ed etichette.','Mixing, mastering, vocal editing and tuning, production, beatmaking and sound design for artists and labels.')],
  about: [t('Gettone, produttore e audio engineer','Gettone, producer & audio engineer'),t('Giuseppe Ambrosino, produttore, sound engineer e sviluppatore audio di Napoli.','Giuseppe Ambrosino, music producer, audio engineer and audio developer in Naples.')],
  studio: [t('Configurazione dello studio','Studio setup'),t('Lo studio GETT1 con Ableton Live 12 Suite, Audient iD2 MK3, RØDE NT1 e SoundID Reference.','The GETT1 studio with Ableton Live 12 Suite, Audient iD2 MK3, RØDE NT1 and SoundID Reference.')],
  media: [t('Foto e canali ufficiali','Photos & official channels'),t('Foto autentiche di GETT1 in sessione e dal vivo, con i canali per produzione, mixing e demo.','Original photos of GETT1 in sessions and on stage, plus channels for production, mixing and demos.')],
  development: [t('Sviluppo audio con C++ e JUCE','Audio development with C++ & JUCE'),t(`${pannerRelease}, sviluppo del DSP stereo, download, manuale e changelog open source.`,`${pannerRelease}, stereo DSP development, download, manual and open-source changelog.`)],
  delivery: [t('Guida alla consegna delle multitracce','Multitrack delivery guide'),t('Impostazioni WAV, allineamento, effetti e rough mix per preparare le tracce da inviare a GETT1.','WAV settings, alignment, effects and a rough mix checklist for preparing tracks to send to GETT1.')],
  contact: [t('Contatti e preventivi','Contact & quotes'),t('Richiedi un preventivo a GETT1 per mixing, mastering o produzione via email o SoundBetter.','Request a mixing, mastering or production quote from GETT1 by email or SoundBetter.')]
};
const schemas = {
  home: {
    '@type':'Person', name:'Giuseppe Ambrosino', alternateName:['Gettone','GETT1'],
    url:url(l,'home'), jobTitle:t('Mixing e mastering engineer','Mixing and mastering engineer'),
    workLocation:{'@type':'Place',name:'Napoli, Italia'},
    sameAs:[data.links.SoundBetter,data.links.Instagram,data.links.YouTube,data.links.GitHub]
  },
  expertise: {
    '@type':'Service', name:t('Mixing e mastering','Mixing and mastering'),
    serviceType:t('Mixing e mastering audio','Audio mixing and mastering'),
    provider:{'@type':'Person',name:'Giuseppe Ambrosino',url:url(l,'home')},
    url:url(l,'expertise')
  },
  plugins: {
    '@type':'SoftwareApplication', name:data.plugins[0].name, softwareVersion:data.plugins[0].version,
    applicationCategory:'MultimediaApplication', operatingSystem:'Windows x64, macOS 12+ (Apple Silicon and Intel)',
    description:data.plugins[0][l], downloadUrl:data.plugins[0].product, isAccessibleForFree:true,
    offers:{'@type':'Offer',price:0,priceCurrency:'USD',url:data.plugins[0].product}
  }
};
for (const p of pages) {
  const [heading, description] = seo[p];
  const title = esc(heading+' | GETT1');
  const desc = esc(description);
  const panner = ['plugins','development'].includes(p);
  const share = base+'assets/media/og-'+(panner?'space-panner':'gett1')+'.jpg';
  const shareAlt = panner ? `GETT1 ${pannerRelease}` : t('Gettone alla postazione musicale','Gettone at his music setup');
  const schema = schemas[p] ? '<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org',...schemas[p]}).replaceAll('<','\\u003c')+'</script>' : '';
  const langHref = loc => url(loc,p).replace(base,'/');
  const dir = path.join(root,l,p==='home'?'':p);
  fs.mkdirSync(dir,{recursive:true});
  fs.writeFileSync(path.join(dir,'index.html'),`<!doctype html>
<html lang="${l}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="#100f17">
  <meta property="og:site_name" content="GETT1">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:url" content="${url(l,p)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${t('it_IT','en_US')}">
  <meta property="og:locale:alternate" content="${t('en_US','it_IT')}">
  <meta property="og:image" content="${share}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${esc(shareAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url(l,p)}">
  <link rel="alternate" hreflang="it" href="${url('it',p)}">
  <link rel="alternate" hreflang="en" href="${url('en',p)}">
  <link rel="alternate" hreflang="x-default" href="${url('it',p)}">
  <link rel="icon" href="/assets/favicon.svg">
  <link rel="stylesheet" href="/assets/style.css?v=gett1-2027">
  <script defer src="/assets/main.js?v=gett1-2027"></script>
${schema ? '  '+schema+'\n' : ''}</head>
<body>
  <a class="skip" href="#main">${t('Vai al contenuto','Skip to content')}</a>
  <header><div class="shell head">
    <a class="brand" href="${go('home')}">gett<b>1</b>.</a>
    <button class="menu" aria-expanded="false" aria-controls="nav" hidden>Menu ☰</button>
    <nav id="nav" aria-label="${t('Navigazione','Navigation')}">
      ${pages.map((q,j)=>`<a ${p===q?'aria-current="page" ':''}href="${go(q)}">${names[l][j]}</a>`).join('')}
    </nav>
    <div class="lang" aria-label="${t('Lingua','Language')}">
      <a lang="it" hreflang="it" ${l==='it'?'aria-current="true" ':''}href="${langHref('it')}">IT</a>
      <a lang="en" hreflang="en" ${l==='en'?'aria-current="true" ':''}href="${langHref('en')}">EN</a>
    </div>
  </div></header>
  <main id="main" class="shell" tabindex="-1">${body[p]}</main>
  <footer class="shell footer"><div><a class="brand" href="${go('home')}">gett<b>1</b>.</a><p>© 2026 Giuseppe Ambrosino · Napoli, IT</p></div>${badge}<a href="${go('contact')}">${t('Contatti','Contact')} ↗</a></footer>
  <!-- Cloudflare Web Analytics -->
  <script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "ccfff3281f0549e885ecb64c05bba9fd"}'></script>
</body>
</html>
`.replace(/^[ \t]+$/gm,''));
}
}

function entry(page, fragment = '') {
  const legacy = page === 'plugins';
  const paths = ['it','en'].map(lang => new URL(url(lang,page)).pathname);
  return `<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="canonical" href="${url('it',page)}">
  <link rel="alternate" hreflang="it" href="${url('it',page)}">
  <link rel="alternate" hreflang="en" href="${url('en',page)}">
  <link rel="stylesheet" href="/assets/style.css?v=gett1-2027">
  <title>${legacy ? 'Plugin e template | ' : ''}GETT1</title>
  <script defer src="${routeScript}"></script>
</head>
<body>
  <main class="shell pagehead" data-entry>
    <h1>${legacy ? 'Plugin e template' : 'Gettone / GETT1'}</h1>
    <p>Scegli la lingua. <span lang="en">Choose your language.</span></p>
    <div class="actions">
      <a class="btn primary" lang="it" hreflang="it" href="${paths[0]+fragment}">Italiano</a>
      <a class="btn" lang="en" hreflang="en" href="${paths[1]+fragment}">English</a>
    </div>
  </main>
</body>
</html>
`;
}

fs.writeFileSync(path.join(root,'index.html'),entry('home'));
const legacyDir = path.join(root,'plugins');
fs.mkdirSync(legacyDir,{recursive:true});
fs.writeFileSync(path.join(legacyDir,'index.html'),entry('plugins','#ableton-templates'));
fs.writeFileSync(path.join(root,'404.html'),`<!doctype html>
<html lang="it"><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<link rel="stylesheet" href="/assets/style.css?v=gett1-2027"><title>404 — GETT1</title>
<main class="shell pagehead"><h1>404</h1><p>Pagina non trovata / <span lang="en">Page not found</span></p>
<div class="actions"><a class="btn primary" href="/it/">Home IT</a><a class="btn" href="/en/" lang="en">Home EN</a></div></main></html>
`);
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${['it','en'].flatMap(l=>pages.map(p=>`  <url>
    <loc>${url(l,p)}</loc>
    <xhtml:link rel="alternate" hreflang="it" href="${url('it',p)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url('en',p)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url('it',p)}"/>
  </url>`)).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n');
