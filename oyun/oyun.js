{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const M=window.Motor,A=window.Avatar;
const shuffle=M.shuffle,pick=M.pick;
const params=new URLSearchParams(location.search);
const app=$('#app');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(_){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}}};
const LET=['A','B','C','D'];
const SH=['<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path fill="#fff" d="M12 3 22.5 20.5h-21z"/></svg>','<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path fill="#fff" d="M12 1.5 22.5 12 12 22.5 1.5 12z"/></svg>','<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><circle fill="#fff" cx="12" cy="12" r="10"/></svg>','<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><rect fill="#fff" x="3" y="3" width="18" height="18" rx="2.5"/></svg>'];
const mark=(t,k)=>t==='tf'?(k?'✕':'✓'):SH[k];
const qfmt=s=>esc(s).replace(/_{3,}/g,'<span class="gap">&nbsp;</span>').replace(/⟪/g,'<u class="mk">').replace(/⟫/g,'</u>');
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2400)}
function countUp(el,from,to,ms){if(!el)return;if(RM){el.textContent=to;return}const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/ms);el.textContent=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- ses ---------- */
const snd=(()=>{let ctx=null,on=LS.get('p1arena-snd',true),loop=null;
  const ac=()=>{try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();return ctx}catch(_){return null}};
  function tone(f,t=0,d=.15,type='triangle',g=.1){const c=ac();if(!c||!on)return;const o=c.createOscillator(),v=c.createGain();o.type=type;o.frequency.value=f;o.connect(v);v.connect(c.destination);const s=c.currentTime+t;v.gain.setValueAtTime(0,s);v.gain.linearRampToValueAtTime(g,s+.012);v.gain.exponentialRampToValueAtTime(.0001,s+d);o.start(s);o.stop(s+d+.05)}
  return {tone,unlock:ac,get on(){return on},toggle(){on=!on;LS.set('p1arena-snd',on);if(!on)this.stopLoop();return on},
    join(){tone(660,0,.08);tone(990,.07,.12)},count(){tone(440,0,.12,'square',.05)},go(){tone(880,0,.25,'square',.06)},tick(){tone(1200,0,.04,'square',.03)},
    ok(){tone(784,0,.12);tone(1046,.1,.2)},no(){tone(220,0,.2,'sawtooth',.05);tone(170,.15,.25,'sawtooth',.05)},
    reveal(){[523,659,784].forEach((f,i)=>tone(f,i*.08,.2))},land(){tone(180,0,.12,'sine',.18);tone(360,.02,.08,'triangle',.06)},
    drum(){for(let i=0;i<16;i++)tone(110+i*6,i*.07,.06,'square',.03)},fanfare(){[523,659,784,1046,784,1046,1318].forEach((f,i)=>tone(f,i*.12,.3,'triangle',.1))},
    coin(){tone(988,0,.08,'square',.05);tone(1318,.08,.18,'square',.05)},
    startLoop(){if(loop||!on)return;const seq=[392,494,587,494,440,523,659,523];let i=0;loop=setInterval(()=>{tone(seq[i%8],0,.22,'triangle',.03);if(i%2===0)tone(seq[i%8]/2,0,.25,'sine',.04);i++},320)},
    stopLoop(){clearInterval(loop);loop=null}};
})();
const SPK_ON='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>';
const SPK_OFF='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
function soundBtn(){const b=document.createElement('button');b.className='icon-btn';b.setAttribute('aria-label','Ses');b.innerHTML=snd.on?SPK_ON:SPK_OFF;b.onclick=()=>{const on=snd.toggle();b.innerHTML=on?SPK_ON:SPK_OFF;if(on&&H.phase==='lobby')snd.startLoop()};return b}

/* ---------- konfeti ---------- */
const fx=(()=>{const c=$('#fx'),x=c.getContext('2d');let W,H,ps=[],run=false;const cols=['#ff5f5a','#3d7bf5','#ffc533','#14b39b','#fff','#c3a8ff'];
  const rs=()=>{const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)};rs();addEventListener('resize',rs);
  const step=()=>{x.clearRect(0,0,W,H);ps=ps.filter(p=>p.y<H+40&&p.life>0);for(const p of ps){p.vy+=.18;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life--;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);x.restore()}if(ps.length)requestAnimationFrame(step);else run=false};
  const go=()=>{if(!run){run=true;requestAnimationFrame(step)}};
  return {burst(n=120,fx=.5,fy=.4){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=4+Math.random()*9;ps.push({x:W*fx,y:H*fy,vx:Math.cos(a)*v,vy:Math.sin(a)*v-5,r:0,vr:(Math.random()-.5)*.3,s:7+Math.random()*7,c:pick(cols),life:240})}go()},
    rain(sec=4){if(RM)return;const end=Date.now()+sec*1000;const t=setInterval(()=>{if(Date.now()>end){clearInterval(t);return}for(let i=0;i<6;i++)ps.push({x:Math.random()*W,y:-20,vx:(Math.random()-.5)*2,vy:2+Math.random()*3,r:0,vr:(Math.random()-.5)*.2,s:7+Math.random()*7,c:pick(cols),life:400});go()},60)}};
})();

/* ---------- bağlantı (MQTT, wss:443) ---------- */
const BROKERS=[{url:'wss://public.cloud.shiftr.io',opt:{username:'public',password:'public'}},{url:'wss://broker.hivemq.com:8884/mqtt',opt:{}}];
const ROOT='p1arena/v3/';
function mq(bi,onMsg,onUp,onDown){const B=BROKERS[bi];
  const c=mqtt.connect(B.url,Object.assign({clientId:'p1a_'+Math.random().toString(36).slice(2,10),keepalive:20,reconnectPeriod:2000,connectTimeout:7000,clean:true},B.opt));
  c.on('connect',()=>onUp&&onUp());c.on('offline',()=>onDown&&onDown());c.on('close',()=>onDown&&onDown());
  c.on('message',(t,buf)=>{let m;try{m=JSON.parse(buf.toString())}catch(_){return}onMsg(t,m)});return c}
const pub=(c,t,m,q)=>{try{c.publish(ROOT+t,JSON.stringify(m),{qos:q||0})}catch(_){}};

/* ---------- modlar ---------- */
const MI={
 klasik:'<svg width="30" height="30" viewBox="0 0 24 24"><path fill="#fff" d="M13.5 2 4 13.5h6.5L9.5 22 20 9.8h-6.6z"/></svg>',
 dogruluk:'<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="#fff"/></svg>',
 takim:'<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><circle cx="8" cy="8" r="3.5"/><circle cx="16.5" cy="8" r="3.5"/><path d="M1.5 20c.6-4 3.2-6 6.5-6s5.9 2 6.5 6zM13 14.6c1-.4 2.2-.6 3.5-.6 3.3 0 5.9 2 6.5 6h-7.4c-.3-2.2-1.2-4-2.6-5.4z"/></svg>',
 sonkalan:'<svg width="30" height="30" viewBox="0 0 24 24"><path fill="#fff" d="M12 21C5 16 2 12.4 2 8.6 2 5.5 4.4 3 7.4 3c1.9 0 3.6 1 4.6 2.5C13 4 14.7 3 16.6 3 19.6 3 22 5.5 22 8.6c0 3.8-3 7.4-10 12.4z"/></svg>',
 hazine:'<svg width="32" height="28" viewBox="0 0 46 40"><rect x="4" y="14" width="38" height="22" rx="4" fill="#fff"/><path d="M4 18a9 9 0 0 1 9-9h20a9 9 0 0 1 9 9v2H4z" fill="#fff" opacity=".8"/><rect x="19" y="16" width="8" height="11" rx="2" fill="#ffb81f"/></svg>',
 tirmanis:'<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M3 21h18l-7-14-3 5-2-3z"/><path d="M2 21c3-1.6 5-1.6 7 0s5 1.6 7 0 4-1.6 6 0v2H2z" fill="#ffd0a0"/></svg>',
 yaris:'<svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M3 14l2-5h11l3 4h2v4h-2a2.5 2.5 0 0 1-5 0H9a2.5 2.5 0 0 1-5 0H3z"/></svg>'
};
const MODES=[
 {id:'klasik',t:'Klasik',d:'Hızlı ve doğru cevap en çok puanı alır, seri bonusu var.',c:'#3d7bf5'},
 {id:'dogruluk',t:'Doğruluk',d:'Süre puanı etkilemez. Acele etme, düşün.',c:'#14b39b'},
 {id:'takim',t:'Takım savaşı',d:'Sınıf takımlara ayrılır, takım ortalaması kazanır.',c:'#ff5f5a'},
 {id:'sonkalan',t:'Son kalan',d:'Herkesin 3 canı var. Yanlış cevap can götürür.',c:'#e05a7a'},
 {id:'hazine',t:'Hazine avı',d:'Doğru bilen sandık açar: altın, çarpan ya da çalma.',c:'#e29a00'},
 {id:'tirmanis',t:'Lav kaçışı',d:'Doğru cevap bir kat çıkarır, lav yükselir.',c:'#ff8a1f'},
 {id:'yaris',t:'Yarış pisti',d:'Hızlı doğru cevap ileri atar. Bitişe ilk varan kazanır.',c:'#239447'}
];
const MODE=Object.fromEntries(MODES.map(m=>[m.id,m]));
const TEAMS=[['Mercan','#ff5f5a'],['Gök','#3d7bf5'],['Altın','#ffb81f'],['Nane','#14b39b']];
const KIND={mc:'Çoktan seçmeli',tf:'Doğru / yanlış',type:'Yazarak cevap',order:'Cümle kur'};
/* Final paketleri: Writing ve Reading bölümlerindeki yeni içerikten sorular */
const PK=[
 {id:'tuzak',t:'Gramer tuzakları',d:'Paragrafta en sık yapılan hatalar: hangisi doğru?',c:'#ff5f5a',g:'✗'},
 {id:'kod',t:'Hata türü',d:'Altı çizili hata ne? Kelime türü, article, özne–fiil uyumu…',c:'#e05a7a',g:'✗'},
 {id:'yapi',t:'Paragraf yapısı',d:'Bu cümle topic sentence mı, ana fikir mi, örnek mi?',c:'#7b61e8',g:'¶'},
 {id:'wdil',t:'Writing dili',d:'because / because of, kelime türü, bağlaçlar',c:'#14b39b',g:'Aa'},
 {id:'oku',t:'MC2 Reading',d:'Kısa paragraf ve sınav tipi soru',c:'#3d7bf5',g:'R'}
];
const ROLE=['Topic sentence','Ana fikir','Açıklama / örnek','Concluding sentence'];
function packPool(id){const Y=window.YAZ||{},O=window.OKU||[],out=[];const G={kind:'g'};
  if(id==='tuzak')(Y.TRAPS||[]).forEach((x,k)=>{const o=shuffle([x[1],x[2]]);out.push({t:'mc',item:'pk:t'+k,p:'Gramer tuzağı',s:'Hangi cümle doğru?',o,a:o.indexOf(x[2]),w:x[3],topic:'Gramer tuzağı',src:G})});
  if(id==='kod'){const RX=/\{([^|}]*)\|([^|}]*)\|([^|}]*)\|([^}]*)\}/g;const all=[];
    (Y.HATA||[]).forEach(h=>all.push(...[...h.x.matchAll(RX)].map(m=>m[2])));const CL=Y.CL||{},codes=[...new Set(all)].map(c=>CL[c]||c);
    (Y.HATA||[]).forEach((h,hi)=>{const ms=[...h.x.matchAll(RX)];ms.forEach((m,mi)=>{let j=-1;const txt=h.x.replace(RX,(...a)=>{j++;return j===mi?'⟪'+a[1]+'⟫':a[1]});
      const sen=txt.split(/(?<=[.!?])\s+/).find(x=>x.includes('⟪'))||txt;const R=CL[m[2]]||m[2],o=shuffle([R,...shuffle(codes.filter(c=>c!==R)).slice(0,3)]);
      out.push({t:'mc',item:'pk:k'+hi+'.'+mi,p:'Altı çizili hata ne?',s:sen,o,a:o.indexOf(R),w:m[4]+' Doğrusu: '+m[3],topic:'Hata türü',src:G})})})}
  if(id==='yapi'){const by={T:[],M:[],D:[],C:[]};['cause','effect','ps','ad'].forEach(ty=>(((Y.MODELS||{})[ty])||[]).forEach((m,mi)=>m.s.forEach((x,si)=>{const r=x[0];if(by[r])by[r].push({t:'mc',item:'pk:y'+ty+mi+'.'+si,p:'Bu cümle paragrafın hangi parçası?',s:x.slice(2),o:ROLE.slice(),a:'TMDC'.indexOf(r),w:'Konu: '+m.t,topic:'Paragraf yapısı',src:G,fixed:1})})));
    const L=Object.values(by).map(a=>shuffle(a));while(L.some(a=>a.length))L.forEach(a=>{if(a.length)out.push(a.shift())})}
  if(id==='wdil')[...(Y.DRILLS||[]),...(Y.WFQ||[])].filter(q=>q.t==='mc').forEach(q=>out.push(Object.assign({},q,{item:'pk:'+q.id,topic:'Writing dili',src:G})));
  if(id==='oku')O.forEach((x,n)=>x.qs.forEach(([pr,ref,op,key,why],j)=>{if(!op||typeof key!=='number'||ref<0||!x.text[ref])return;const o=op.split('|');
    out.push({t:'mc',item:'pk:o'+n+'.'+j,p:x.title+' · paragraf '+(ref+1),s:pr,ctx:x.text[ref],o,a:key,w:why,topic:'MC2 Reading',src:G})}));
  return out}

/* ============================ YÖNETİCİ ============================ */
const H={c:null,bi:0,pin:null,players:new Map(),qs:[],i:-1,phase:'setup',t0:0,timer:null,answers:new Map(),prevRank:new Map(),C:null,feed:[],teams:[]};
let D=null;
const DEFC={mode:'klasik',topics:[],weeks:[],books:[],packs:[],types:['mc','tf','type','order'],n:15,time:20,teams:2,streak:true,power:true,shuffle:true,gold:true};
const LOGO=()=>`<div class="logo"><span class="av3">${A.svg('1.0.1.1.2.0.1',64)}${A.svg('5.9.2.3.0.5.1',72)}${A.svg('3.5.6.0.7.0.1',64)}</span><h1>P1 Arena</h1></div>`;

function hostSetup(){
  const C=H.C=Object.assign({},DEFC,LS.get('p1arena-cfg',{}));
  if(params.get('demo')==='bot'){H.demo=true;const md=params.get('mode');if(MODE[md])C.mode=md;if(!C.topics.length&&!(C.packs||[]).length){C.packs=PK.map(p=>p.id);C.topics=D.topics.filter(t=>Math.min(...t.w)<=13).map(t=>t.id)}C.n=6;C.time=15}
  const tops=D.topics,weeks=D.weeks.map(w=>M.weekNum(w.n));
  const byWeek=D.weeks.map(w=>[w,[...new Set(w.a.g)].filter(g=>D.topic[g])]);const seen=new Set();byWeek.forEach(x=>{x[1]=x[1].filter(g=>!seen.has(g)&&seen.add(g))});
  const draw=()=>{
    const nC=C.weeks.length?M.cardPool({weeks:C.weeks,books:C.books}).filter(c=>!c.skip).length:0;
    C.packs=C.packs||[];const ok=C.topics.length||nC>=8||C.packs.length;
    app.innerHTML=`<div class="screen" style="align-content:start;padding-top:34px">${LOGO()}
    <div class="setup">
     <section class="panel" style="grid-column:1/-1"><h2>Oyun modu <small>${esc(MODE[C.mode].d)}</small></h2><div class="modes">${MODES.map(m=>`<button class="mode" data-mode="${m.id}" aria-pressed="${C.mode===m.id}" style="--mc:${m.c}"><span class="mi">${MI[m.id]}</span><b>${m.t}</b><span>${m.d}</span></button>`).join('')}</div></section>
     <section class="panel" style="grid-column:1/-1"><h2>Final paketleri <small>Writing ve Reading’den yeni sorular · gramerle karışık da oynanır</small></h2><div class="modes packs">${PK.map(p=>`<button class="mode pack" data-pk="${p.id}" aria-pressed="${C.packs.includes(p.id)}" style="--mc:${p.c}"><span class="mi">${p.g}</span><b>${p.t}</b><span>${p.d}</span><em>${packPool(p.id).length} soru</em></button>`).join('')}</div></section>
     <section class="panel"><h2>Konular <small>${C.topics.length} gramer konusu · ${nC} kelime</small></h2>
      <div class="chips" style="margin-bottom:10px"><button class="chip" data-pre="mix">Final karması (hepsi)</button><button class="chip" data-pre="final">Final 1 (hafta 1–13)</button><button class="chip" data-pre="week">Bu hafta</button><button class="chip" data-pre="gram">Sadece gramer</button><button class="chip" data-pre="clear">Temizle</button></div>
      <div class="scroll">${byWeek.filter(x=>x[1].length).map(([w,gs])=>`<div class="wkrow"><b>Hafta ${esc(w.n)}</b><div class="chips">${gs.map(g=>`<button class="chip" data-t="${g}" aria-pressed="${C.topics.includes(g)}">${esc(D.topic[g].t.split(' · ')[0])}</button>`).join('')}</div></div>`).join('')}</div>
      <h2 style="margin-top:16px;font-size:18px">Kelime haftaları</h2><div class="chips">${D.weeks.map(w=>{const n=M.weekNum(w.n);return `<button class="chip" data-w="${n}" aria-pressed="${C.weeks.includes(n)}">H${esc(w.n)}</button>`}).join('')}</div>
      <h2 style="margin-top:16px;font-size:18px">Kitaplar <small>boşsa hepsi</small></h2><div class="chips">${Object.entries(M.BOOK).map(([k,v])=>`<button class="chip" data-b="${k}" aria-pressed="${C.books.includes(k)}">${esc(v)}</button>`).join('')}</div></section>
     <section class="panel"><h2>Ayarlar</h2>
      <div class="opts-grid"><label class="field">Soru<select id="cn">${[10,15,20,25,30].map(n=>`<option ${C.n===n?'selected':''}>${n}</option>`).join('')}</select></label>
       <label class="field">Süre<select id="ct">${[10,15,20,30,45].map(n=>`<option value="${n}" ${C.time===n?'selected':''}>${n} sn</option>`).join('')}</select></label>
       ${C.mode==='takim'?`<label class="field">Takım<select id="ctm">${[2,3,4].map(n=>`<option ${C.teams===n?'selected':''}>${n}</option>`).join('')}</select></label>`:''}</div>
      <h2 style="margin-top:16px;font-size:18px">Soru tipleri</h2><div class="chips">${Object.entries(KIND).map(([k,v])=>`<button class="chip" data-ty="${k}" aria-pressed="${C.types.includes(k)}">${v}</button>`).join('')}</div>
      <div style="margin-top:14px">${[['streak','Seri bonusu ve cezası','Üst üste doğru +100 kazandırır, üst üste yanlış −100 götürür'],['power','Güçler','Herkese 1 tane 2x puan, yarı yarıya ve kalkan'],['gold','Altın sorular','Her 5. soru 2 kat puan; geri sayımda duyurulur'],['shuffle','Soruları karıştır','Kapalıysa konu sırasıyla']].map(([k,t,s])=>`<div class="toggle"><span>${t}<small>${s}</small></span><button class="sw" role="switch" data-sw="${k}" aria-checked="${C[k]}" aria-label="${t}"></button></div>`).join('')}</div></section>
     <div class="go-bar"><p class="mute" style="max-width:60ch;font-size:16px">Bu ekranı projeksiyona yansıt. Oyuncular telefondan QR'ı okutup kendi karakterini yapar ve katılır.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="b3 ghost sm" href="../">Çalışma masası</a><button class="b3 ghost sm" id="asp">Oyuncu olarak katıl</button><button class="b3 o big" id="open" ${ok?'':'disabled'}>Oyunu aç</button></div></div>
    </div></div>`;
  };
  draw();if(H.demo)setTimeout(()=>{LS.set('p1arena-cfg-demo',C);startRoom()},900);
  app.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;const tog=(a,v)=>{const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)};
    if(d.mode)C.mode=d.mode;else if(d.pk){C.packs=C.packs||[];tog(C.packs,d.pk)}else if(d.t)tog(C.topics,d.t);else if(d.w)tog(C.weeks,+d.w);else if(d.b)tog(C.books,d.b);else if(d.ty){tog(C.types,d.ty);if(!C.types.length)C.types=['mc']}
    else if(d.sw)C[d.sw]=!C[d.sw];
    else if(d.pre){if(d.pre==='mix'){C.topics=tops.filter(t=>Math.min(...t.w)<=13).map(t=>t.id);C.weeks=[8,9,10,11,12];C.packs=PK.map(p=>p.id)}if(d.pre==='final'){C.topics=tops.filter(t=>Math.min(...t.w)<=13).map(t=>t.id);C.weeks=weeks.filter(n=>n<=13)}if(d.pre==='week'){const t=new Date();let w=D.weeks[0];D.weeks.forEach(x=>{if(new Date(x.s+'T00:00')<=t)w=x});C.topics=w.a.g.filter(g=>D.topic[g]);C.weeks=[M.weekNum(w.n)]}if(d.pre==='gram'){C.topics=tops.map(t=>t.id);C.weeks=[]}if(d.pre==='clear'){C.topics=[];C.weeks=[];C.books=[];C.packs=[]}}
    else if(b.id==='asp'){app.onclick=null;playerJoin('');return}
    else if(b.id==='open'){snd.unlock();LS.set('p1arena-cfg',C);startRoom();return}
    else return;
    LS.set('p1arena-cfg',C);const sc=$('.scroll')?$('.scroll').scrollTop:0;const y=scrollY;draw();if($('.scroll'))$('.scroll').scrollTop=sc;scrollTo(0,y)};
  app.onchange=e=>{if(e.target.id==='cn')C.n=+e.target.value;if(e.target.id==='ct')C.time=+e.target.value;if(e.target.id==='ctm')C.teams=+e.target.value;LS.set('p1arena-cfg',C)};
}
function makeQs(){const C=H.C;const packs=C.packs||[];
  const gq=(C.topics.length||C.weeks.length)?M.build({topics:C.topics,weeks:C.weeks,books:C.books,n:C.n,types:C.types,game:true}):[];
  const L=[gq,...packs.map(id=>shuffle(packPool(id)))].filter(l=>l.length);let qs=[];
  while(qs.length<C.n&&L.some(l=>l.length))for(const l of L){if(l.length&&qs.length<C.n)qs.push(l.shift())}
  if(C.shuffle)qs=shuffle(qs);else qs=qs.sort((a,b)=>String(a.item).localeCompare(String(b.item)));
  qs=qs.map(q=>{if(q.t==='mc'&&!q.fixed&&q.o.length>4){const keep=[q.o[q.a],...shuffle(q.o.filter((_,i)=>i!==q.a)).slice(0,3)];const o=shuffle(keep);return Object.assign({},q,{o,a:o.indexOf(q.o[q.a])})}return Object.assign({},q)});
  if(C.gold)qs.forEach((q,i)=>{if(i%5===4)q.gold=true});
  return qs}
function startRoom(){app.onclick=null;app.onchange=null;H.qs=makeQs();if(!H.qs.length){toast('Bu seçimle soru üretilemedi');hostSetup();return}openRoom(+(params.get('b')||0)||0)}
function openRoom(bi){
  H.pin=H.pin||String(Math.floor(100000+Math.random()*900000));H.bi=bi;
  app.innerHTML=`<div class="screen"><div class="waitdots"><i></i><i></i><i></i></div><p class="mute">Oda açılıyor…</p></div>`;
  let opened=false;
  const c=mq(bi,hostRecv,()=>{c.subscribe(ROOT+H.pin+'/up',{qos:1});if(!opened){opened=true;$('#corner').append(soundBtn());lobby()}else toast('Bağlantı geri geldi')},()=>{if(opened)toast('Sunucu bağlantısı koptu, yeniden bağlanıyor…')});
  H.c=c;
  setTimeout(()=>{if(!opened){try{c.end(true)}catch(_){}if(bi+1<BROKERS.length)openRoom(bi+1);else app.innerHTML=`<div class="screen"><h2>Sunucuya bağlanılamadı</h2><p class="mute">İnternet bağlantını kontrol edip sayfayı yenile.</p></div>`}},8000);
  setInterval(()=>{const now=Date.now();let ch=false;for(const p of H.players.values()){const on=now-p.seen<15000;if(on!==p.online){p.online=on;ch=true}}if(ch&&H.phase==='lobby')renderCrowd()},3000);
  addEventListener('beforeunload',e=>{if(H.phase!=='setup'&&H.phase!=='end'){e.preventDefault();e.returnValue=''}});
}
const joinURL=()=>{const u=new URL(location.href);u.search='?pin='+H.pin+(H.bi?'&b='+H.bi:'');u.hash='';return u.toString()};
function lobby(){
  H.phase='lobby';const u=new URL(location.href),m=MODE[H.C.mode];
  app.innerHTML=`<div class="screen" style="align-content:start;padding-top:30px"><div class="lobby"><div class="qrwrap"><div id="qr"></div>Telefon kamerasıyla okut</div>
   <div class="joininfo"><span class="lab">ya da gir</span><span class="url">${esc(u.host+u.pathname)}</span><span class="lab" style="margin-top:6px">Oyun PIN'i</span><span class="pin">${H.pin.slice(0,3)} ${H.pin.slice(3)}</span>
    <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin-top:8px"><span class="tag" style="background:${m.c}">${MI[m.id]}${m.t}</span><span class="tag">${H.qs.length} soru</span><span class="tag"><b id="pc">0</b>&nbsp;oyuncu</span></div>
    <button class="b3 g big" id="hstart" disabled style="justify-self:start;margin-top:10px">Başlat</button></div></div>
   <div id="crowd" class="crowd"></div></div>`;
  new QRCode($('#qr'),{text:joinURL(),width:240,height:240,colorDark:'#14204a',correctLevel:QRCode.CorrectLevel.M});
  $('#hstart').onclick=()=>{snd.stopLoop();beginGame()};
  demoBadge();if(H.demo&&!H.botsIn){setTimeout(()=>{snd.stopLoop&&snd.stopLoop();beginGame()},400+8*350+1500);H.botsIn=true;['Elif','Kerem','Ayşe','Mert','Zeynep','Arda','Selin','Can'].forEach((nm,i)=>setTimeout(()=>{hostRecv('',{type:'join',pid:'bot'+i,name:nm,av:A.random()});const p=H.players.get('bot'+i);if(p){p.bot=true;p.skill=.45+Math.random()*.45}},400+i*350));setInterval(()=>{for(const p of H.players.values())if(p.bot)p.seen=Date.now()},4000)}
  renderCrowd(true);snd.startLoop();
}
let shownPl=new Set();
function renderCrowd(reset){const box=$('#crowd');if(!box)return;if(reset)shownPl=new Set();const all=[...H.players.values()];
  box.innerHTML=all.length?all.map((p,i)=>`<div class="pl ${p.online?'':'off'}" style="${shownPl.has(p.pid)?'animation:none;':''}--dl:${(i%7)*.3}s">${A.svg(p.av,84)}<span>${esc(p.name)}</span></div>`).join(''):'<p class="mute" style="font-size:22px">Karakterler burada belirecek…</p>';
  all.forEach(p=>shownPl.add(p.pid));const pc=$('#pc');if(pc)countUp(pc,+pc.textContent,all.length,300);const b=$('#hstart');if(b)b.disabled=!all.length}
function send(pl,m){if(pl.bot)return;pub(H.c,H.pin+'/d/'+pl.pid,m,1)}
const DORD=['klasik','dogruluk','takim','sonkalan','hazine','tirmanis','yaris'];
function demoBadge(){if(!H.demo)return;let b=$('#demob');if(!b){b=document.createElement('div');b.id='demob';b.className='demob';document.body.append(b)}const m=MODE[H.C.mode],k=DORD.indexOf(H.C.mode),nx=MODE[DORD[k+1]];
  b.innerHTML=`<small>Demo · mod ${k+1} / ${DORD.length}</small><b style="color:${m.c}">${m.t}</b><span>${esc(m.d)}</span>${nx?`<em>Sıradaki: ${nx.t}</em>`:'<em>Son mod</em>'}`}
const autoClick=(id,ms)=>{if(H.demo)setTimeout(()=>{const b=$('#'+id);if(b)b.click()},ms)};
function botAnswer(){const q=H.qs[H.i],T=qTime(q)*1000,i=H.i;
  for(const p of H.players.values()){if(!p.bot||!canPlay(p))continue;const ok=Math.random()<p.skill;
    setTimeout(()=>{if(H.phase!=='question'||H.i!==i)return;const m={type:'ans',pid:p.pid,i};
      if(q.t==='mc'||q.t==='tf'){const w=q.o.map((_,k)=>k).filter(k=>k!==q.a);m.k=ok||!w.length?q.a:pick(w)}
      else if(q.t==='type')m.txt=ok?q.ans[0]:'dont know';
      else if(q.t==='order'){const ord=q.shown.map((x,k)=>[x.i,k]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);m.ord=ok?ord:shuffle(ord)}
      if(H.C.power&&Math.random()<.15&&p.pw.x2)m.p='x2';
      hostRecv('',m)},1200+Math.random()*Math.min(T*.6,9000))}}
function broadcast(fn){for(const pl of H.players.values())send(pl,typeof fn==='function'?fn(pl):fn)}
const ranked=()=>{const arr=[...H.players.values()];const md=H.C.mode;
  return arr.sort((a,b)=>{if(md==='sonkalan'){const ao=a.out==null?1e9:a.out,bo=b.out==null?1e9:b.out;if(ao!==bo)return bo-ao;return b.lives-a.lives||b.score-a.score}
    if(md==='tirmanis'){if(!!a.burnt!==!!b.burnt)return a.burnt?1:-1;return b.floor-a.floor||b.score-a.score}
    if(md==='yaris'){const af=a.fin==null?1e9:a.fin,bf=b.fin==null?1e9:b.fin;if(af!==bf)return af-bf;return b.dist-a.dist||b.score-a.score}
    return b.score-a.score})};
function newPlayer(pid,name,av){return {pid,name,av:av||A.random(),score:0,streak:0,miss:0,pen:0,last:0,prev:0,online:true,seen:Date.now(),lives:3,out:null,floor:0,burnt:false,dist:0,fin:null,pw:{x2:1,ff:1,sh:1},shield:false,team:0,chest:null}}
function hostRecv(topic,m){
  if(!m||typeof m!=='object')return;const pid=String(m.pid||'').slice(0,40);if(!pid)return;let pl=H.players.get(pid);
  if(m.type==='join'){
    let name=String(m.name||'').trim().slice(0,18)||'Oyuncu';const av=A.enc(A.parse(String(m.av||'')));
    if(pl){pl.online=true;pl.seen=Date.now();pl.av=av}
    else{const taken=new Set([...H.players.values()].map(p=>p.name.toLowerCase()));let base=name,n=2;while(taken.has(name.toLowerCase()))name=base+' '+(n++);
      pl=newPlayer(pid,name,av);H.players.set(pid,pl);if(H.phase!=='lobby'){pl.late=true;if(H.C.mode==='takim')pl.team=teamFor()}if(H.phase==='lobby')snd.join()}
    send(pl,welcome(pl));
    if(H.phase==='question')send(pl,qMsg(pl));
    else if(H.phase==='end'){const r=ranked();send(pl,{type:'end',rank:r.indexOf(pl)+1,total:r.length,score:pl.score})}
    else send(pl,{type:'wait',msg:H.phase==='lobby'?'Karakterin ekranda! Başlamayı bekle.':'Sıradaki soruyu bekle'});
    if(H.phase==='lobby')renderCrowd();return;
  }
  if(!pl)return;pl.seen=Date.now();if(!pl.online){pl.online=true;if(H.phase==='lobby')renderCrowd()}
  if(m.type==='av'){pl.av=A.enc(A.parse(String(m.av||'')));if(H.phase==='lobby')renderCrowd();return}
  if(m.type==='pw'&&H.phase==='question'&&m.i===H.i&&m.p==='ff'&&pl.pw.ff){const q=H.qs[H.i];if(q.t!=='mc'||q.o.length<3)return;pl.pw.ff=0;const wrong=shuffle(q.o.map((_,i)=>i).filter(i=>i!==q.a));send(pl,{type:'ff',hide:wrong.slice(0,q.o.length-2)});return}
  if(m.type==='chest'&&pl.chest&&!pl.chest.done){openChest(pl,+m.k);return}
  if(m.type==='ans'&&H.phase==='question'&&m.i===H.i){
    if(H.answers.has(pl.pid))return;if(!canPlay(pl))return;
    const a={ms:Math.max(0,Date.now()-H.t0-250)};const q=H.qs[H.i];
    if(q.t==='mc'||q.t==='tf'){const k=+m.k;if(!(k>=0&&k<q.o.length))return;a.k=k}
    else if(q.t==='type')a.txt=String(m.txt||'').slice(0,60);
    else if(q.t==='order'){if(!Array.isArray(m.ord))return;a.ord=m.ord.slice(0,20).map(Number)}
    const p=String(m.p||'');if(H.C.power&&p&&pl.pw[p]&&p!=='ff'){pl.pw[p]=0;a.p=p}
    H.answers.set(pl.pid,a);send(pl,{type:'got'});
    const el=$('#ansn b');if(el)el.textContent=H.answers.size;const av=$('#ansav');if(av&&av.children.length<18)av.insertAdjacentHTML('beforeend',`<span title="${esc(pl.name)}">${A.svg(pl.av,40,{noShadow:1})}</span>`);snd.tap&&snd.tap();
    if(H.answers.size>=playingCount())setTimeout(reveal,500);
  }
}
const canPlay=p=>!(H.C.mode==='sonkalan'&&p.out!=null)&&!(H.C.mode==='tirmanis'&&p.burnt);
const playingCount=()=>[...H.players.values()].filter(p=>p.online&&canPlay(p)).length||1;
function welcome(pl){return {type:'welcome',name:pl.name,av:pl.av,score:pl.score,mode:H.C.mode,team:H.C.mode==='takim'?TEAMS[pl.team]:null,pw:H.C.power?pl.pw:null,lives:pl.lives}}
function teamFor(){const cnt=Array(H.C.teams).fill(0);for(const p of H.players.values())if(p.team!=null)cnt[p.team]++;return cnt.indexOf(Math.min(...cnt))}
const qTime=q=>H.C.time+(q.t==='type'||q.t==='order'?10:0)+(q.ctx?15:0);
function qMsg(pl){const q=H.qs[H.i];const T=qTime(q)*1000;const left=Math.max(0,T-(Date.now()-H.t0));
  const base={type:'q',i:H.i,n:H.qs.length,kind:q.t,p:q.p,s:q.s||'',left,answered:H.answers.has(pl.pid),score:pl.score,pw:H.C.power?pl.pw:null,spect:!canPlay(pl),lives:pl.lives,gold:!!q.gold,ctx:q.ctx||''};
  if(q.t==='mc'||q.t==='tf')base.o=q.o;if(q.t==='order')base.toks=q.shown;if(q.t==='type')base.hint=q.hint&&q.hint.startsWith('Seçenekler')?q.hint:'';return base}

async function beginGame(){
  const ps=shuffle([...H.players.values()]);
  if(H.C.mode==='takim'){ps.forEach((p,i)=>p.team=i%H.C.teams);broadcast(pl=>welcome(pl));
    app.innerHTML=`<div class="screen"><h1 style="font-size:clamp(34px,5vw,56px)">Takımlar hazır</h1><div class="teamcols">${TEAMS.slice(0,H.C.teams).map((t,i)=>`<div class="teamcol" style="--tc:${t[1]}"><h3>${t[0]}</h3><div class="crowd" style="min-height:0">${ps.filter(p=>p.team===i).map(p=>`<div class="pl">${A.svg(p.av,64)}<span>${esc(p.name)}</span></div>`).join('')}</div></div>`).join('')}</div></div>`;
    await wait(RM?500:4500)}
  H.i=-1;nextQ();
}
async function nextQ(){
  H.i++;
  if(H.C.mode==='sonkalan'&&H.i>0){const alive=[...H.players.values()].filter(p=>p.out==null);if(alive.length<=1&&H.players.size>1)return finale()}
  if(H.C.mode==='tirmanis'&&H.i>0&&[...H.players.values()].every(p=>p.burnt))return finale();
  if(H.i>=H.qs.length)return finale();
  H.phase='count';broadcast({type:'ready',i:H.i,n:H.qs.length});
  const q=H.qs[H.i];if(q.t==='order')q.shown=shuffle(q.toks.map((t,i)=>({t,i})));
  for(const n of [3,2,1]){app.innerHTML=`<div class="screen ${q.gold?'goldq':''}"><span class="tag">Soru ${H.i+1} / ${H.qs.length} · ${q.topic&&q.src&&q.src.kind==='g'&&/tuzak|kod|yapı|Writing|Reading/i.test(q.topic)?esc(q.topic):KIND[q.t]}</span>${q.gold?'<div class="goldban">★ Altın soru · 2 kat puan</div>':''}<div class="cd"><div class="num">${n}</div></div></div>`;snd.count();await wait(RM?250:850)}
  snd.go();H.phase='question';H.answers=new Map();
  const T=qTime(q),R=56,C=2*Math.PI*R;
  let body='';
  if(q.t==='mc'||q.t==='tf')body=`<div class="tiles" id="tiles">${q.o.map((o,k)=>`<div class="tile t${k}" style="animation-delay:${150+k*90}ms"><span class="L">${mark(q.t,k)}</span><span>${esc(o)}</span><span></span></div>`).join('')}</div>`;
  else if(q.t==='order')body=`<div class="tokrow">${q.shown.map(x=>`<span>${esc(x.t)}</span>`).join('')}</div><p class="mute" style="text-align:center">Telefonundan kelimelere doğru sırayla dokun</p>`;
  else body=`<div class="typebig"><span>Cevabını telefonuna yaz</span>${q.hint&&q.hint.startsWith('Seçenekler')?`<span class="mute">${esc(q.hint)}</span>`:''}</div>`;
  app.innerHTML=`<div class="qhost"><div class="qtop"><span class="tag ${q.gold?'goldtag':''}">${q.gold?'★ ':''}Soru <b>&nbsp;${H.i+1}&nbsp;</b> / ${H.qs.length} · ${KIND[q.t]}${q.topic?' · '+esc(q.topic.split(' · ')[0]):''}${q.gold?' · 2x':''}</span><button class="b3 ghost sm" id="skip">Süreyi bitir</button></div>
   <div class="qmid"><div class="timer" id="tm"><svg viewBox="0 0 130 130"><circle cx="65" cy="65" r="${R}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/><circle id="tbar" cx="65" cy="65" r="${R}" fill="none" stroke="#ffc533" stroke-width="10" stroke-linecap="round" stroke-dasharray="${C}" transform="rotate(-90 65 65)"/></svg><b id="tmn">${T}</b></div>
    <div class="qtext"><small>${esc(q.p)}</small>${q.ctx?`<div class="qctx">${esc(q.ctx)}</div>`:''}${q.s?qfmt(q.s):(q.t==='order'?'Kelimeleri doğru sıraya diz':'')}</div><div class="ansn" id="ansn"><b>0</b><span>/ ${playingCount()} cevap</span><div class="ansav" id="ansav"></div></div></div>
   ${body}<div class="pbar"><i id="pbar"></i></div></div>`;
  $('#skip').onclick=reveal;
  await wait(RM?0:450);H.t0=Date.now();broadcast(pl=>qMsg(pl));if(H.demo)botAnswer();
  clearInterval(H.timer);let lastS=T;
  H.timer=setInterval(()=>{const left=T*1000-(Date.now()-H.t0),s=Math.max(0,Math.ceil(left/1000)),p=Math.max(0,left/(T*1000));
    const n=$('#tmn');if(n){n.textContent=s;$('#tbar').style.strokeDashoffset=C*(1-p);$('#pbar').style.transform=`scaleX(${p})`;$('#tm').classList.toggle('late',s<=5)}
    if(s!==lastS){lastS=s;if(s<=5&&s>0)snd.tick()}if(left<=0)reveal()},100);
}
function grade(q,a){if(!a)return false;if(q.t==='mc'||q.t==='tf')return a.k===q.a;if(q.t==='type')return M.checkType(a.txt,q.ans)!=='no';if(q.t==='order')return M.norm(a.ord.map(k=>(q.shown[k]||{}).t).join(' '))===M.norm(q.toks.join(' '));return false}
const correctText=q=>q.t==='mc'||q.t==='tf'?q.o[q.a]:q.t==='type'?q.ans[0]:q.toks.join(' ');

async function reveal(){
  if(H.phase!=='question')return;clearInterval(H.timer);H.phase='reveal';
  const q=H.qs[H.i],md=H.C.mode,T=qTime(q)*1000;
  H.prevRank=new Map(ranked().map((p,i)=>[p.pid,i]));H.fell=[];H.feed=[];
  const okList=[];
  for(const pl of H.players.values()){
    const a=H.answers.get(pl.pid),ok=grade(q,a),sh=a&&a.p==='sh';pl.last=0;pl.pen=0;pl.prev=pl.score;pl.prevFloor=pl.floor;pl.prevDist=pl.dist;pl.lastOk=ok;pl.lastNone=!a;
    if(!canPlay(pl)){continue}
    pl.log=pl.log||[];pl.log.push({i:H.i,ok,none:!a});
    if(ok){pl.streak++;pl.best=Math.max(pl.best||0,pl.streak);pl.miss=0;okList.push([pl,a.ms]);
      let g=md==='dogruluk'?1000:md==='hazine'?200:Math.round(1000*(1-a.ms/T/2));
      if(H.C.streak&&md!=='hazine')g+=Math.min(pl.streak-1,5)*100;if(a.p==='x2')g*=2;if(q.gold)g*=2;pl.last=g;pl.score+=g;
      if(md==='tirmanis')pl.floor+=1;if(md==='yaris')pl.dist+=Math.round((60+40*(1-a.ms/T))*(a.p==='x2'?1.5:1));
    }else{if(!sh){pl.streak=0;pl.miss=(pl.miss||0)+1;if(H.C.streak&&['klasik','dogruluk','takim','hazine'].includes(md)&&pl.miss>=2){pl.pen=Math.min(pl.score,Math.min(pl.miss-1,5)*100);pl.score-=pl.pen}}
      if(md==='sonkalan'&&!sh){pl.lives--;if(pl.lives<=0){pl.out=H.i;H.fell.push(pl)}}}
  }
  okList.sort((x,y)=>x[1]-y[1]);
  if(md==='tirmanis'){okList.slice(0,3).forEach(([p])=>p.floor+=1);H.lava=Math.floor((H.i+1)/3);const willBurn=[...H.players.values()].filter(p=>!p.burnt&&p.floor<H.lava&&!((H.answers.get(p.pid)||{}).p==='sh'));const aliveNow=[...H.players.values()].filter(p=>!p.burnt);if(willBurn.length&&willBurn.length===aliveNow.length){H.lava=Math.max(0,H.lava-1);toast('Lav bu sefer geri çekildi!')}for(const p of H.players.values()){if(!p.burnt&&p.floor<H.lava){const a=H.answers.get(p.pid);if(a&&a.p==='sh'){p.floor=H.lava}else{p.burnt=true;H.fell.push(p)}}}}
  if(md==='yaris'){const goal=raceGoal();let ord=0;for(const p of [...H.players.values()].filter(p=>p.fin==null&&p.dist>=goal).sort((a,b)=>b.dist-a.dist)){p.fin=H.i*100+(ord++)}}
  if(md==='takim')H.teams=teamScores();
  const r=ranked();
  r.forEach((pl,i)=>{const a=H.answers.get(pl.pid);send(pl,{type:'res',ok:pl.lastOk,none:!a,gained:pl.last,gold:!!q.gold,score:pl.score,rank:i+1,total:r.length,streak:pl.streak,miss:pl.miss||0,pen:pl.pen||0,correct:correctText(q),lives:pl.lives,out:pl.out!=null,burnt:pl.burnt,floor:pl.floor,dist:pl.dist,spect:!canPlay(pl)&&!H.fell.includes(pl),fell:H.fell.includes(pl)})});
  if(md==='hazine')for(const [pl] of okList){pl.chest={done:false};if(pl.bot)setTimeout(()=>openChest(pl,Math.floor(Math.random()*3)),1500+Math.random()*3000);else send(pl,{type:'chest'})}
  snd.reveal();
  const tiles=$('#tiles');
  if(tiles){tiles.classList.add('rev');[...tiles.children].forEach((t,k)=>{t.style.animation='none';t.classList.add(k===q.a?'yes':'no')})}
  $('#skip').remove();
  await wait(RM?0:900);
  let res='';
  if(q.t==='mc'||q.t==='tf'){const counts=q.o.map(()=>0);for(const a of H.answers.values())if(a.k!=null)counts[a.k]++;const mx=Math.max(1,...counts);
    res=`<div class="dist">${counts.map((n,k)=>{const c=['c0','c1','c2','c3'][k];return `<div class="dcol ${k===q.a?'yes':'no'}"><span style="font-size:26px">${n}</span><div class="bar" style="--h:${Math.max(8,n/mx*100)}%;--c:var(--${c});--d:var(--${c}d);animation-delay:${k*80}ms">${k===q.a?'✓':''}</div><span class="dl" style="--c:var(--${c})">${mark(q.t,k)}</span></div>`}).join('')}</div>`}
  else if(q.t==='type'){const cnt=new Map();for(const a of H.answers.values()){const k=M.norm(a.txt);if(!k)continue;cnt.set(k,(cnt.get(k)||0)+1)}const arr=[...cnt.entries()].sort((a,b)=>b[1]-a[1]).slice(0,14);
    res=`<div class="answers-cloud">${arr.map(([t,n])=>`<span class="${M.checkType(t,q.ans)!=='no'?'ok':''}">${esc(t)} · ${n}</span>`).join('')||'<span>Cevap yok</span>'}</div>`}
  else{const okN=[...H.players.values()].filter(p=>p.lastOk).length;res=`<p style="font-size:26px">${okN} kişi doğru kurdu</p>`}
  const played=[...H.players.values()].filter(p=>canPlay(p)||H.fell.includes(p));const pct=played.length?Math.round(okList.length/played.length*100):0;const fast=okList[0];
  res=`<div class="rv-stats"><div class="rv-pct" style="--p:${pct}"><b>%${pct}</b><span>doğru</span></div>${fast?`<div class="rv-fast">${A.svg(fast[0].av,64,{noShadow:1})}<div><small>En hızlı doğru</small><b>${esc(fast[0].name)}</b><span>${(fast[1]/1000).toFixed(1)} sn${q.gold?' · ★ 2x':''}</span></div></div>`:''}</div>`+res;
  const fellH=H.fell.length?`<div class="arena">${H.fell.map(p=>`<div class="pl fall">${A.svg(p.av,70)}<span>${esc(p.name)}</span></div>`).join('')}</div><p class="mute">${md==='sonkalan'?'Canı bitenler izleyici oldu':'Lava yakalandılar'}</p>`:'';
  app.innerHTML=`<div class="qhost" style="grid-template-rows:auto auto minmax(0,1fr) auto"><div class="qtop"><span class="tag">Soru ${H.i+1} / ${H.qs.length}</span><button class="b3 o" id="tob">${md==='hazine'?'Sandıklar ve tablo':'Tablo'}</button></div>
   <div class="qtext" style="animation:none;font-size:clamp(22px,2.8vw,40px)"><small>${esc(q.p)}</small>${q.s?qfmt(q.s.replace(/_{3,}/,'['+correctText(q)+']')):''}<div style="color:var(--green-d);margin-top:10px">${esc(correctText(q))}</div>${q.w&&q.src&&q.src.kind==='g'?`<small style="margin-top:8px">${esc(q.w)}</small>`:''}</div>
   <div style="display:grid;gap:18px;align-content:center">${res}${fellH}${md==='hazine'?'<div class="feed" id="feed"></div>':''}</div><span></span></div>`;
  $('#tob').onclick=board;autoClick('tob',H.C.mode==='hazine'?6500:2200);
  const okAll=[...H.players.values()].filter(p=>canPlay(p)||H.fell.includes(p));if(okAll.length&&okAll.every(p=>p.lastOk)){fx.burst(120,.5,.5);toast('Herkes bildi!')}
}
const raceGoal=()=>Math.round(H.qs.length*70);
function teamScores(){const t=TEAMS.slice(0,H.C.teams).map((x,i)=>({i,name:x[0],c:x[1],sum:0,n:0}));for(const p of H.players.values()){const tt=t[p.team];if(tt){tt.sum+=p.score;tt.n++}}t.forEach(x=>x.avg=x.n?Math.round(x.sum/x.n):0);return t.sort((a,b)=>b.avg-a.avg)}

/* hazine sandıkları */
function openChest(pl,k){
  if(!pl.chest||pl.chest.done)return;pl.chest.done=true;const r=Math.random();let txt,amt=0,ic='🪙';
  const others=[...H.players.values()].filter(p=>p!==pl&&p.score>0);
  if(r<.42){amt=pick([200,300,400,500,800]);pl.score+=amt;txt=`${amt} altın buldu`}
  else if(r<.57){amt=Math.min(1500,Math.round(pl.score*.5));pl.score+=amt;txt=`puanını 1,5 katına çıkardı (+${amt})`}
  else if(r<.64){amt=Math.min(2500,pl.score);pl.score+=amt;txt=`puanını İKİYE KATLADI (+${amt})`}
  else if(r<.84&&others.length){const tg=pick(others.sort((a,b)=>b.score-a.score).slice(0,Math.max(1,Math.ceil(others.length/2))));
    if(tg.shield){tg.shield=false;txt=`${tg.name}'den çalmaya çalıştı ama kalkana çarptı`}else{amt=Math.min(1200,Math.round(tg.score*(.12+Math.random()*.13)));tg.score-=amt;pl.score+=amt;txt=`${tg.name}'den ${amt} puan çaldı`;send(tg,{type:'robbed',by:pl.name,amt,score:tg.score})}}
  else if(r<.93){pl.shield=true;txt='kalkan aldı, çalınamaz'}
  else {txt='sandığı boş çıktı'}
  send(pl,{type:'chestres',txt:txt.charAt(0).toUpperCase()+txt.slice(1),score:pl.score});snd.coin();
  H.feed.push([pl,txt]);const f=$('#feed');if(f)f.insertAdjacentHTML('afterbegin',`<div>${A.svg(pl.av,44,{noShadow:1})}<b>${esc(pl.name)}</b><span class="mute">${esc(txt)}</span></div>`);
}

async function board(){
  if(H.C.mode==='hazine'){for(const p of H.players.values())if(p.chest&&!p.chest.done)openChest(p,0)}
  H.phase='board';const md=H.C.mode,last=H.i>=H.qs.length-1;
  broadcast({type:'wait',msg:last?'Sonuçlar geliyor…':'Sıradaki soruyu bekle'});
  const r=ranked();let html='';
  if(md==='takim'){const t=teamScores();const mx=Math.max(1,...t.map(x=>x.avg));html=`<div class="teambars">${t.map(x=>`<div class="tbar" style="--tc:${x.c}"><b style="color:${x.c}">${x.name}</b><div class="tr"><i style="width:${x.avg/mx*100}%"></i></div><b>${x.avg}</b></div>`).join('')}</div>`+rowsHTML(r.slice(0,3))}
  else if(md==='sonkalan'){html=`<div class="arena">${r.map(p=>`<div class="pl ${p.out!=null?'out':''}">${A.svg(p.av,78)}<span>${esc(p.name)}</span><span class="hearts">${p.out!=null?'—':'♥'.repeat(p.lives)}</span></div>`).join('')}</div>`}
  else if(md==='tirmanis')html=towerHTML(r);
  else if(md==='yaris')html=trackHTML(r);
  else html=rowsHTML(r.slice(0,6));
  app.innerHTML=`<div class="screen" style="align-content:start;padding-top:34px"><span class="tag">${last?'Son soru bitti':'Soru '+(H.i+1)+' sonrası'}</span><h1 style="font-size:clamp(34px,5vw,58px)">${md==='tirmanis'?'Lav kaçışı':md==='yaris'?'Yarış pisti':md==='sonkalan'?'Ayakta kalanlar':md==='takim'?'Takımlar':'Puan tablosu'}</h1>${html}
   <button class="b3 g big" id="nx">${last?'Kule törenini başlat':'Sonraki soru'}</button></div>`;
  if(md==='tirmanis')animTower();if(md==='yaris')animTrack();
  const rows=$$('#board .brow');
  if(rows.length&&!RM){const h=rows[0].getBoundingClientRect().height+12;rows.forEach((row,i)=>{const prev=H.prevRank.get(row.dataset.pid);const from=(prev==null?i:Math.min(prev,6))-i;row.animate([{transform:`translateY(${from*h}px)`,opacity:prev==null||prev>5?0:1},{transform:'none',opacity:1}],{duration:800,delay:400+i*50,easing:'cubic-bezier(.16,1,.3,1)',fill:'both'})})}
  rows.forEach(row=>{const el=row.querySelector('.pts');setTimeout(()=>countUp(el,+el.dataset.from,+el.dataset.to,900),300)});
  $('#nx').onclick=nextQ;
  autoClick('nx',2200);
}
function rowsHTML(r){return `<div class="board" id="board">${r.map((p,i)=>`<div class="brow" data-pid="${esc(p.pid)}"><span class="rk">${i+1}</span>${A.svg(p.av,58,{noShadow:1})}<span class="nm">${esc(p.name)}${p.last?`<span class="gain">+${p.last}</span>`:''}${p.streak>=3?`<span class="streak">${p.streak} seri</span>`:''}${p.miss>=2?`<span class="streak" style="background:#5ea8ee">❄ ${p.miss} bilememe</span>`:''}${p.pen?`<span class="gain" style="background:#ff5a5f">−${p.pen}</span>`:''}${H.C.mode==='takim'?`<span class="gain" style="background:${TEAMS[p.team][1]}">${TEAMS[p.team][0]}</span>`:''}</span><span class="pts" data-from="${p.prev||0}" data-to="${p.score}">${p.prev||0}</span></div>`).join('')}</div>`}
function towerHTML(r){const maxF=Math.max(6,...r.map(p=>p.floor),(H.lava||0)+3);const shown=r.slice(0,24);
  return `<div class="tower" id="tower" data-max="${maxF}">${Array.from({length:maxF+1},(_,f)=>`<div class="floor" style="bottom:${f/(maxF+1)*100}%">${f}. kat</div>`).join('')}<div class="lava" id="lava" style="height:${(H.prevLava||0)/(maxF+1)*100}%"></div>
   ${shown.map((p,i)=>`<div class="climber ${p.burnt?'burnt':''}" data-f="${p.floor}" style="left:${8+((i*37)%84)}%;bottom:${(p.prevFloor||0)/(maxF+1)*100}%">${A.svg(p.av,52,{noShadow:1})}<span>${esc(p.name)}</span></div>`).join('')}</div>`}
function animTower(){const t=$('#tower');if(!t)return;const mx=+t.dataset.max+1;requestAnimationFrame(()=>{setTimeout(()=>{$$('.climber',t).forEach((c,i)=>setTimeout(()=>{c.style.bottom=(+c.dataset.f/mx*100)+'%'},i*60));setTimeout(()=>{const lv=$('#lava');if(lv)lv.style.height=((H.lava||0)/mx*100)+'%';H.prevLava=H.lava},900)},300)})}
function trackHTML(r){const goal=raceGoal();const shown=r.slice(0,10);return `<div class="track" id="track">${shown.map(p=>`<div class="lane"><div class="racer" data-d="${Math.min(goal,p.dist)}" style="left:${Math.min(goal,p.prevDist||0)/goal*100}%">${A.svg(p.av,48,{noShadow:1})}<span>${esc(p.name)}${p.fin!=null?' 🏁':''}</span></div></div>`).join('')}</div>${r.length>10?`<p class="mute">+${r.length-10} yarışçı daha</p>`:''}`}
function animTrack(){const goal=raceGoal();setTimeout(()=>$$('.racer').forEach((x,i)=>setTimeout(()=>{x.style.left=(+x.dataset.d/goal*100)+'%'},i*80)),300)}

/* ---------- final: karakter kulesi ---------- */
async function finale(){
  H.phase='end';clearInterval(H.timer);const r=ranked();const md=H.C.mode;
  r.forEach((pl,i)=>{const lg=pl.log||[];const okN=lg.filter(x=>x.ok).length;const miss=lg.filter(x=>!x.ok).slice(0,10).map(x=>{const q=H.qs[x.i];return {p:q.p,s:(q.s||'').slice(0,160),c:correctText(q),w:(q.w||'').slice(0,200),none:x.none}});
    send(pl,{type:'end',rank:i+1,total:r.length,score:pl.score,team:md==='takim'?TEAMS[pl.team]:null,ok:okN,n:lg.length,best:pl.best||0,miss})});
  if(md==='takim'){const t=teamScores();app.innerHTML=`<div class="screen"><span class="tag">Takım sonucu</span><h1 style="font-size:clamp(40px,6vw,72px);color:${t[0].c}">${t[0].name} kazandı!</h1><div class="teambars">${t.map(x=>`<div class="tbar" style="--tc:${x.c}"><b style="color:${x.c}">${x.name}</b><div class="tr"><i style="width:${x.avg/Math.max(1,t[0].avg)*100}%"></i></div><b>${x.avg}</b></div>`).join('')}</div></div>`;snd.fanfare();fx.burst(160,.5,.4);await wait(RM?600:4200)}
  const n=r.length;const W=innerWidth,Hh=innerHeight;
  const size=n>24?78:n>12?92:110,step=Math.round(size*.74);
  app.innerHTML=`<div class="stage" id="stage"><div class="title"><span class="tag">Final sıralaması</span><h1 id="ttl">Kule kuruluyor…</h1></div><div class="cam" id="cam" style="bottom:${Math.round(Hh*.08)}px"><div class="ground"></div></div><div style="position:absolute;bottom:20px;left:0;right:0;display:flex;gap:10px;justify-content:center;z-index:6" id="fbtn"></div></div>`;
  const cam=$('#cam');snd.drum();await wait(RM?200:1200);
  const winner=r[0];const order=r.slice(1).reverse();const items=[];
  for(let k=0;k<order.length;k++){
    const p=order[k],rank=n-k;
    const el=document.createElement('div');el.className='stack-item';el.style.bottom=(k*step)+'px';el.style.marginLeft=(-size/2)+'px';el.style.zIndex=k+1;
    el.innerHTML=`<div class="body">${A.svg(p.av,size,{noShadow:k>0})}</div><div class="who ${k%2?'l':''}"><span class="rk">${rank}.</span><b>${esc(p.name)}</b><span style="opacity:.8">${scoreLabel(p)}</span></div>`;
    items.push(el);
    const dramatic=rank<=3,quick=n>10&&rank>5;
    const topY=k*step+size;cam.style.transform=`translateY(${Math.max(0,topY-Hh*.55)}px)`;
    if(dramatic){
      $('#ttl').textContent=rank+'. sırada…';snd.drum();
      const sp=document.createElement('div');sp.className='spot';sp.style.bottom=(k*step)+'px';cam.append(sp);
      await wait(RM?100:1400);
      cam.append(el);
      if(!RM)el.animate([{transform:`translateY(${-Hh}px) rotate(${k%2?-14:14}deg)`,opacity:1},{transform:'translateY(-14px) rotate(0)',offset:.78},{transform:'none'}],{duration:620,easing:'cubic-bezier(.55,0,.9,.55)',fill:'backwards'});
      setTimeout(()=>sp.remove(),RM?0:1500);
    }else{
      cam.append(el);
      const fromX=(k%2?-1:1)*(W*.45),peak=-(size*1.6);
      if(!RM)el.animate([{transform:`translate(${fromX}px,${peak*.4}px) rotate(${k%2?-20:20}deg)`},{transform:`translate(${fromX*.35}px,${peak}px) rotate(${k%2?-8:8}deg)`,offset:.55},{transform:'none'}],{duration:quick?420:700,easing:'cubic-bezier(.35,.1,.4,1)',fill:'backwards'});
    }
    await wait(RM?0:(quick?400:dramatic?600:680));
    snd.land();if(dramatic&&!RM)cam.animate([{translate:'0 0'},{translate:'0 6px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:260});const body=el.querySelector('.body');body.classList.add('squash');
    items.slice(Math.max(0,k-3),k).forEach(it=>{const b=it.querySelector('.body');b.classList.remove('squash');void b.offsetWidth;b.classList.add('squash')});
    if(dramatic)fx.burst(60,.5,.35);
    await wait(RM?0:(quick?120:dramatic?600:380));
  }
  /* birinci geliyor ve kuleyi deviriyor */
  $('#ttl').textContent='Ve birinci…';snd.drum();await wait(RM?200:1600);
  const camShift=parseFloat((cam.style.transform.match(/translateY\(([-\d.]+)px/)||[0,0])[1])||0;
  const big=Math.min(Hh*.42,260);
  const wEl=document.createElement('div');wEl.className='stack-item top';wEl.style.cssText=`position:absolute;left:50%;bottom:${Math.round(Hh*.08)}px;margin-left:${-big/2}px;z-index:50`;
  wEl.innerHTML=`<div class="body">${A.svg(winner.av,big,{crown:true})}</div><div class="who" style="opacity:0"><span class="rk">1.</span><b>${esc(winner.name)}</b><span style="opacity:.8">${scoreLabel(winner)}</span></div>`;
  $('#stage').append(wEl);
  // koşarak gelip çarpar
  if(!RM){await wEl.animate([{transform:`translateX(${-W*.6}px) scale(.45)`},{transform:`translateX(${-W*.25}px) translateY(-40px) scale(.45) rotate(-8deg)`,offset:.5},{transform:`translateX(${-size*.6}px) scale(.45) rotate(10deg)`}],{duration:900,easing:'cubic-bezier(.5,0,.8,.6)',fill:'forwards'}).finished}
  snd.tone(90,0,.35,'sawtooth',.12);snd.tone(60,.05,.5,'square',.08);
  items.forEach((it,i)=>{if(RM){it.remove();return}const dir=Math.random()<.75?1:-1;const h=i*step;
    it.animate([{transform:'none'},{transform:`translate(${dir*(120+h*.6+Math.random()*200)}px,${-60-Math.random()*120}px) rotate(${dir*(40+Math.random()*80)}deg)`,offset:.35},{transform:`translate(${dir*(W*.4+h)}px,${Hh+h}px) rotate(${dir*(200+Math.random()*200)}deg)`,opacity:.9}],{duration:1400+Math.random()*500,delay:(items.length-i)*25,easing:'cubic-bezier(.3,.2,.6,1)',fill:'forwards'})});
  await wait(RM?0:900);
  cam.style.transform='translateY(0)';
  // tek başına sahnede büyür
  if(!RM){await wEl.animate([{transform:`translateX(${-size*.6}px) scale(.45) rotate(10deg)`},{transform:'translateY(-90px) scale(1.08) rotate(-4deg)',offset:.55},{transform:'none'}],{duration:900,easing:'cubic-bezier(.3,1.4,.5,1)',fill:'forwards'}).finished}
  wEl.querySelector('.body').classList.add('squash');snd.land();
  wEl.querySelector('.who').style.cssText='opacity:1;animation:none;left:auto;right:auto;top:calc(100% + 6px);position:absolute;left:50%;transform:translateX(-50%);font-size:clamp(26px,3vw,40px)';
  $('#ttl').innerHTML=`${esc(winner.name)} kuleyi devirdi!`;snd.fanfare();fx.burst(240,.5,.4);fx.rain(6);
  setTimeout(()=>items.forEach(it=>it.remove()),2600);
  await wait(RM?0:2200);
  const list=document.createElement('div');list.className='finlist';list.innerHTML=r.slice(1,12).map((p,i)=>`<span>${A.svg(p.av,34,{noShadow:1})}<b>${i+2}.</b> ${esc(p.name)}</span>`).join('')+(r.length>12?`<span>+${r.length-12}</span>`:'');
  $('#stage').append(list);wEl.style.bottom=Math.round(Hh*.36)+'px';wEl.style.transition='bottom .6s';
  if(H.demo){const k=DORD.indexOf(H.C.mode);setTimeout(()=>{const nx=DORD[k+1];if(nx){const u=new URL(location.href);u.searchParams.set('mode',nx);location.href=u.toString()}else{$('#ttl').textContent='Demo bitti: 7 modun hepsini gördün'}},5000)}
  $('#fbtn').innerHTML=`<button class="b3 o" id="again">Aynı oyuncularla yeniden</button><button class="b3 ghost" id="newg">Yeni oyun</button>`;
  $('#again').onclick=()=>{for(const p of H.players.values()){Object.assign(p,newPlayer(p.pid,p.name,p.av),{online:p.online,seen:p.seen,team:p.team})}H.qs=makeQs();H.i=-1;H.prevLava=0;H.lava=0;lobby();broadcast(pl=>welcome(pl));broadcast({type:'wait',msg:'Yeni oyun başlıyor!'})};
  $('#newg').onclick=()=>{try{H.c.end(true)}catch(_){}location.href=location.pathname};
}
function scoreLabel(p){const md=H.C.mode;if(md==='tirmanis')return p.floor+'. kat';if(md==='yaris')return p.fin!=null?'bitirdi':p.dist+' m';if(md==='sonkalan')return p.out==null?'ayakta':'';return p.score+' puan'}

/* ============================ OYUNCU ============================ */
const P={c:null,bi:0,pin:null,name:'',pid:null,av:'',welcomed:false,score:0,pw:null,mode:'klasik',team:null,lives:3,q:null,usePw:null,hide:[]};
const NICK_A=['Brave','Sleepy','Clever','Happy','Lucky','Quiet','Fluffy','Tiny','Mighty','Curious','Sunny','Jolly','Gentle','Busy','Witty','Cosy'];
const NICK_B=['Otter','Panda','Seagull','Fox','Koala','Penguin','Owl','Bunny','Tiger','Dolphin','Hedgehog','Llama','Kitten','Sloth','Puffin','Beaver'];
function getPid(){try{let v=sessionStorage.getItem('p1arena-pid');if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);sessionStorage.setItem('p1arena-pid',v)}return v}catch(_){return P.pid||(P.pid=Math.random().toString(36).slice(2))}}
function playerJoin(pin){
  $('#corner').innerHTML='';
  let saved='';try{saved=sessionStorage.getItem('p1arena-name')||localStorage.getItem('p1arena-name')||''}catch(_){}
  saved=saved.replace(/^"|"$/g,'');
  P.av=LS.get('p1arena-av','')||A.random();
  app.innerHTML=`<div class="screen">${LOGO()}<form class="join panel" id="jf"><label>Oyun PIN'i<input class="inp" id="jpin" inputmode="numeric" autocomplete="off" maxlength="7" value="${esc(pin)}" placeholder="123 456"></label>
   <label>Adın<span class="namewrap"><input class="inp" id="jname" maxlength="18" autocomplete="off" autocapitalize="words" value="${esc(saved)}" placeholder="ör. Deniz"><button type="button" class="b3 ghost" id="dice" aria-label="Rastgele takma ad" style="padding:0">🎲</button></span></label>
   <button class="b3 g big" type="submit">Karakterini yap</button><span class="mute" id="jmsg" style="text-align:center"></span></form></div>`;
  if(pin)$('#jname').focus();
  $('#dice').onclick=()=>{$('#jname').value=pick(NICK_A)+' '+pick(NICK_B)};
  $('#jf').onsubmit=e=>{e.preventDefault();snd.unlock();const p=$('#jpin').value.replace(/\D/g,''),n=$('#jname').value.trim();
    if(p.length!==6){$('#jmsg').textContent='PIN 6 haneli olmalı.';$('#jf').classList.add('shake');setTimeout(()=>$('#jf')&&$('#jf').classList.remove('shake'),450);return}
    if(!n){$('#jmsg').textContent='Bir ad yaz ya da zara dokun.';return}
    try{sessionStorage.setItem('p1arena-name',n)}catch(_){}P.pin=p;P.name=n;P.pid=getPid();P.bi=+(params.get('b')||0)||0;
    editor(()=>connect(true),'Katıl')};
}
const ETABS=[['b','Gövde',A.BODY],['c','Renk',A.COL],['d','Desen',A.PAT],['e','Göz',A.EYES],['m','Ağız',A.MOUTH],['h','Başlık',A.HAT],['a','Aksesuar',A.ACC],['k','Yanak',A.CHEEK]];
function editor(done,label){
  let o=A.parse(P.av),tab='b';
  const draw=()=>{const opts=ETABS.find(t=>t[0]===tab)[2];
    app.innerHTML=`<div class="screen" style="align-content:start;padding-top:calc(20px + env(safe-area-inset-top))"><div class="editor"><h2 style="font-size:26px">Karakterini yap</h2>
     <div class="preview"><div class="pv-stage">${A.svg(A.enc(o),190)}</div><button class="icon-btn dice" id="rnd" aria-label="Rastgele karakter">🎲</button><b class="pv-name">${esc(P.name)}</b><small class="pv-count">${ETABS.reduce((n,t)=>n*t[2].length,1).toLocaleString('tr-TR')} farklı karakter</small></div>
     <div class="etabs" role="tablist">${ETABS.map(([k,t])=>`<button role="tab" data-tab="${k}" aria-selected="${tab===k}">${t}</button>`).join('')}</div>
     <div class="egrid">${opts.map((name,i)=>{const t=Object.assign({},o,{[tab]:i});const lbl=Array.isArray(name)?name[0]:name;
       return `<button data-v="${i}" aria-pressed="${o[tab]===i}">${tab==='c'?`<span class="sw-c" style="background:${name[1]}"></span>`:A.svg(A.enc(t),62,{noShadow:1})}${esc(lbl)}</button>`}).join('')}</div>
     <button class="b3 g big" id="edone" style="position:sticky;bottom:calc(14px + env(safe-area-inset-bottom))">${label}</button></div></div>`;
  };
  draw();
  app.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.tab){tab=b.dataset.tab;draw();return}
    if(b.dataset.v!=null){o[tab]=+b.dataset.v;snd.tone(700,0,.05);draw();return}
    if(b.id==='rnd'){o=A.parse(A.random());snd.tone(500,0,.05);snd.tone(800,.05,.08);draw();return}
    if(b.id==='edone'){P.av=A.enc(o);LS.set('p1arena-av',P.av);app.onclick=null;done()}};
}
function me(){let c=$('#me');if(!c){c=document.createElement('div');c.id='me';c.className='me';document.body.append(c)}
  c.innerHTML=`${A.svg(P.av,38,{noShadow:1})}<b>${esc(P.name)}</b>${P.team?`<span class="sc" style="background:${P.team[1]};color:#fff">${esc(P.team[0])}</span>`:''}<span class="sc" id="mysc">${P.score}</span>${P.mode==='sonkalan'?`<span class="hearts">${'♥'.repeat(Math.max(0,P.lives))}</span>`:''}`;
  $('#corner').innerHTML='';$('#corner').append(soundBtn())}
function pscreen(html,wash){app.innerHTML=(wash?`<div class="wash ${wash}"></div>`:'')+`<div class="pscreen"><div></div><div class="pbody">${html}</div></div>`;me()}
const DOTS='<div class="waitdots"><i></i><i></i><i></i></div>';
let hb,joinT;
function connect(first){
  pscreen(`${DOTS}<p class="mute">Bağlanıyor…</p>`);try{P.c&&P.c.end(true)}catch(_){}P.welcomed=false;
  const sendJoin=()=>pub(P.c,P.pin+'/up',{type:'join',name:P.name,pid:P.pid,av:P.av},1);
  P.c=mq(P.bi,(t,m)=>playerMsg(m),()=>{P.c.subscribe(ROOT+P.pin+'/d/'+P.pid,{qos:1},()=>sendJoin())},()=>{if(P.welcomed)toast('Bağlantı koptu, yeniden bağlanıyor…')});
  clearInterval(hb);hb=setInterval(()=>{if(P.c&&P.c.connected)pub(P.c,P.pin+'/up',{type:'ping',pid:P.pid})},5000);
  clearTimeout(joinT);joinT=setTimeout(()=>{if(P.welcomed)return;if(first&&P.bi+1<BROKERS.length&&!params.get('b')){P.bi++;connect(false);return}
    pscreen(`<h2>Oyun bulunamadı</h2><p class="mute">PIN'i kontrol et ya da öğretmenin oyunu açtığından emin ol.</p><div style="display:flex;gap:10px;justify-content:center"><button class="b3 ghost" id="back">Geri</button><button class="b3 g" id="rt">Tekrar dene</button></div>`);
    $('#back').onclick=()=>playerJoin(P.pin);$('#rt').onclick=()=>{P.bi=+(params.get('b')||0)||0;connect(true)}},9000);
}
const up=m=>pub(P.c,P.pin+'/up',Object.assign({pid:P.pid},m),1);
let qTimer;
function setScore(v){const el=$('#mysc');if(el)countUp(el,P.score,v,700);P.score=v}
function lobbyWait(msg){pscreen(`<div class="preview" style="background:none">${A.svg(P.av,180)}</div><h2>${esc(msg)}</h2><p class="mute">Gözün projeksiyonda olsun.</p><button class="b3 ghost sm" id="chav" style="justify-self:center">Karakteri değiştir</button>`);
  $('#chav').onclick=()=>editor(()=>{up({type:'av',av:P.av});lobbyWait(msg)},'Kaydet')}
function playerMsg(m){
  if(!m)return;
  if(m.type==='welcome'){P.welcomed=true;P.name=m.name;P.score=m.score||0;P.mode=m.mode;P.team=m.team;P.pw=m.pw;P.lives=m.lives;me();return}
  P.welcomed=true;
  if(m.type==='wait'){clearInterval(qTimer);if(/Karakterin|başlıyor/.test(m.msg))lobbyWait(m.msg);else pscreen(`${DOTS}<h2>${esc(m.msg)}</h2>`);return}
  if(m.type==='ready'){clearInterval(qTimer);pscreen(`<span class="tag" style="justify-self:center">Soru ${m.i+1} / ${m.n}</span><h1 style="font-size:64px">Hazır ol!</h1>`);return}
  if(m.type==='q')return showPQ(m);
  if(m.type==='got'){clearInterval(qTimer);pscreen(`${DOTS}<h2>Cevabın alındı</h2><p class="mute">Bakalım doğru mu…</p>`);return}
  if(m.type==='ff'){P.hide=m.hide;m.hide.forEach(k=>{const t=$(`.ptile[data-k="${k}"]`);if(t)t.classList.add('hide')});return}
  if(m.type==='res'){clearInterval(qTimer);P.lives=m.lives;
    const sub=P.mode==='tirmanis'?`${m.floor}. kattasın`:P.mode==='yaris'?`${m.dist} m yol aldın`:`${m.rank}. sıradasın`;
    if(m.fell){pscreen(`${A.svg(P.av,140)}<h1>${P.mode==='sonkalan'?'Canın bitti':'Lava yakalandın'}</h1><p>Doğrusu: <b>${esc(m.correct)}</b></p><p class="mute">Artık izleyicisin, oyunu ekrandan takip et.</p>`,'no');setScore(m.score);snd.no();return}
    if(m.spect){pscreen(`${A.svg(P.av,120)}<h2>İzleyicisin</h2><p>Doğrusu: <b>${esc(m.correct)}</b></p>`);return}
    pscreen(`<div class="result"><div class="preview" style="background:none;padding:0">${A.svg(P.av,130)}</div><h1 class="big">${m.ok?'Doğru!':m.none?'Süre doldu':'Yanlış'}</h1>
     ${m.ok&&m.gained?`<span class="sc" style="font-size:26px;background:rgba(255,255,255,.2);border-radius:14px;padding:6px 16px">+${m.gained}${m.gold?' ★':''}</span>`:''}${!m.ok?`<p>Doğrusu: <b>${esc(m.correct)}</b></p>`:''}
     ${m.ok&&m.streak>=2?`<p>🔥 ${m.streak} üst üste</p>`:''}${!m.ok&&m.miss>=2?`<p>❄ ${m.miss} bilememe serisi${m.pen?` · <b>−${m.pen}</b>`:''}</p><p class="mute" style="color:#fff">Bir doğruyla buz kırılır</p>`:''}${P.mode==='sonkalan'&&!m.ok?`<p>${m.lives} canın kaldı</p>`:''}<p class="mute" style="color:#fff;opacity:.85">${sub}</p></div>`,m.ok?'ok':'no');
    setScore(m.score);m.ok?snd.ok():snd.no();return}
  if(m.type==='chest'){pscreen(`<h1>Sandık seç!</h1><p class="mute">Birinde altın, birinde sürpriz var…</p><div class="chests">${[0,1,2].map(k=>`<button data-k="${k}"><svg width="80" height="70" viewBox="0 0 46 40"><rect x="4" y="14" width="38" height="22" rx="4" fill="#c9822e"/><path d="M4 18a9 9 0 0 1 9-9h20a9 9 0 0 1 9 9v2H4z" fill="#e39a3b"/><rect x="4" y="19" width="38" height="4" fill="#8f5a1c"/><rect x="19" y="16" width="8" height="11" rx="2" fill="#ffd34d"/></svg></button>`).join('')}</div>`);
    $$('.chests button').forEach(b=>b.onclick=()=>{$$('.chests button').forEach(x=>x.disabled=true);b.style.transform='scale(1.15)';up({type:'chest',k:+b.dataset.k})});snd.coin();return}
  if(m.type==='chestres'){pscreen(`<svg width="120" height="104" viewBox="0 0 46 40"><rect x="4" y="18" width="38" height="18" rx="4" fill="#c9822e"/><path d="M6 6h34l2 8H4z" fill="#e39a3b"/><circle cx="23" cy="16" r="6" fill="#ffd34d"/></svg><h1>${esc(m.txt)}</h1>`);setScore(m.score);snd.coin();fx.burst(60,.5,.4);return}
  if(m.type==='robbed'){toast(`${m.by} senden ${m.amt} puan çaldı!`);setScore(m.score);return}
  if(m.type==='end'){clearInterval(qTimer);P.score=m.score;
    pscreen(`${A.svg(P.av,150,{crown:m.rank===1})}<h1 style="font-size:56px">${m.rank}.</h1><p>${m.total} kişi arasında${m.team?` · ${esc(m.team[0])} takımı`:''}</p><p class="mute">Gözün ekranda: kule kuruluyor!</p>
     ${m.n?`<div class="rep"><div class="rep-k"><div><b>%${Math.round(m.ok/m.n*100)}</b><span>doğruluk</span></div><div><b>${m.ok}/${m.n}</b><span>doğru</span></div><div><b>${m.best}</b><span>en uzun seri</span></div></div>
     ${m.miss&&m.miss.length?`<h3>Kaçırdıkların</h3><ol class="rep-l">${m.miss.map(x=>`<li><small>${esc(x.p)}</small>${x.s?`<p>${qfmt(x.s)}</p>`:''}<b>✓ ${esc(x.c)}</b>${x.w?`<span>${esc(x.w)}</span>`:''}</li>`).join('')}</ol><p class="mute">Bunları sitede Tekrar ve Gramer tuzaklarında çalış.</p>`:'<h3>Hepsini bildin!</h3>'}</div>`:''}`);
    if(m.rank<=3){snd.fanfare();fx.burst(140,.5,.35)}return}
}
function showPQ(m){
  clearInterval(qTimer);P.q=m;P.usePw=null;P.hide=[];
  if(m.spect){pscreen(`${A.svg(P.av,110)}<h2>İzleyicisin</h2><p class="mute">Soru ekranda, takipte kal.</p>`);return}
  if(m.answered){pscreen(`${DOTS}<h2>Cevabın alındı</h2>`);return}
  const pw=m.pw?`<div class="pw">${m.pw.x2?'<button data-pw="x2" aria-pressed="false">2x puan</button>':''}${m.pw.ff&&m.kind==='mc'&&m.o&&m.o.length>=3?'<button data-pw="ff">Yarı yarıya</button>':''}${m.pw.sh?'<button data-pw="sh" aria-pressed="false">Kalkan</button>':''}</div>`:'';
  const head=`<div class="phead"><span class="tag ${m.gold?'goldtag':''}">${m.gold?'★ 2x · ':''}Soru ${m.i+1}/${m.n}</span><span class="peye">Soru tahtada</span><span class="tag ptm" id="ptm">${Math.ceil(m.left/1000)}</span></div>`;
  let body='';
  if(m.kind==='mc'||m.kind==='tf')body=`<div class="ptiles n${m.o.length}">${m.o.map((o,k)=>`<button class="ptile t${k}" data-k="${k}" aria-label="${m.kind==='tf'?(k?'Yanlış':'Doğru'):'Şık '+LET[k]}"><span class="L">${mark(m.kind,k)}</span></button>`).join('')}</div>`;
  else if(m.kind==='type')body=`<form id="tf" style="display:grid;gap:10px"><input class="inp" id="tx" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Tahtadaki soruya cevabını yaz" style="font-size:22px;text-align:center;min-height:60px">${m.hint?`<p class="mute">${esc(m.hint)}</p>`:''}<button class="b3 g big">Gönder</button></form>`;
  else body=`<div class="pline" id="pl"></div><div class="ptok" id="pt">${m.toks.map((x,k)=>`<button data-k="${k}">${esc(x.t)}</button>`).join('')}</div><div style="display:flex;gap:10px;justify-content:center"><button class="b3 ghost" id="clr">Temizle</button><button class="b3 g" id="osend" disabled>Gönder</button></div>`;
  pscreen(`<div class="pqw ${m.kind}">${head}${pw}${body}</div>`);
  const t0=Date.now(),left=m.left;qTimer=setInterval(()=>{const s=Math.max(0,Math.ceil((left-(Date.now()-t0))/1000));const e=$('#ptm');if(e)e.textContent=s;if(s<=0)clearInterval(qTimer)},250);
  const sendAns=x=>{up(Object.assign({type:'ans',i:m.i,p:P.usePw||''},x));if(P.usePw&&P.pw)P.pw[P.usePw]=0};
  $$('.pw button').forEach(b=>b.onclick=()=>{const p=b.dataset.pw;if(p==='ff'){up({type:'pw',i:m.i,p:'ff'});P.pw.ff=0;b.disabled=true;return}
    const on=b.getAttribute('aria-pressed')!=='true';$$('.pw button[data-pw="x2"],.pw button[data-pw="sh"]').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed',on);P.usePw=on?p:null});
  $$('.ptile').forEach(b=>b.onclick=()=>{sendAns({k:+b.dataset.k});b.style.transform='scale(.95)'});
  const tf=$('#tf');if(tf){setTimeout(()=>$('#tx').focus(),80);tf.onsubmit=e=>{e.preventDefault();const v=$('#tx').value.trim();if(v)sendAns({txt:v})}}
  if(m.kind==='order'){const ord=[];const pl=$('#pl');
    $('#pt').onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('used'))return;b.classList.add('used');ord.push(+b.dataset.k);const n=document.createElement('button');n.className='';n.style.cssText='background:#fff;color:#14204a;border-radius:12px;padding:8px 12px;font-size:17px';n.textContent=b.textContent;n.dataset.k=b.dataset.k;pl.append(n);$('#osend').disabled=ord.length!==m.toks.length};
    pl.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k;ord.splice(ord.indexOf(k),1);b.remove();$(`#pt button[data-k="${k}"]`).classList.remove('used');$('#osend').disabled=true};
    $('#clr').onclick=()=>{ord.length=0;pl.innerHTML='';$$('#pt button').forEach(b=>b.classList.remove('used'));$('#osend').disabled=true};
    $('#osend').onclick=()=>sendAns({ord:ord.slice()})}
}

/* ---------- başlat ---------- */
const pin=params.get('pin');
if(pin!=null){playerJoin(pin.replace(/\D/g,''))}
else if(params.get('demo')==='kule'){/* tören önizlemesi: ?demo=kule[&n=12] */
  H.C=Object.assign({},DEFC,{mode:'klasik'});const N=Math.max(2,Math.min(30,+(params.get('n')||12)));
  ['Elif','Kerem','Ayşe','Musa','Zeynep','Arda','Selin','Ece','Yazgan','Mert','Defne','Can','Nil','Ozan','Ada','Efe','İpek','Kaan','Lara','Deniz'].slice(0,N).forEach((nm,i)=>{const p=newPlayer('d'+i,nm);p.score=7000-i*430-Math.floor(Math.random()*200);H.players.set(p.pid,p)});
  app.innerHTML=`<div class="screen"><span class="tag">Önizleme</span><h1>Kule töreni</h1><p class="mute">${N} örnek oyuncu</p><button class="b3 g big" id="dgo">Töreni başlat</button></div>`;
  $('#dgo').onclick=()=>{snd.unlock();finale()};
}
else M.load('../').then(d=>{D=d;hostSetup()}).catch(err=>{app.innerHTML=`<div class="screen"><h2>Sorular yüklenemedi</h2><p class="mute">${esc(err.message)}</p></div>`});
}
