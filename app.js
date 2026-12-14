'use strict';
const M=window.Motor;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dstr=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pdate=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const TODAY=dstr(new Date());
const dn=(s=TODAY)=>Math.round(pdate(s).getTime()/864e5);
const TRM=['Oca','Şub','Mar','Nis','May','Haz','Tem','Ağu','Eyl','Eki','Kas','Ara'];
const TRD=['Pz','Pt','Sa','Ça','Pe','Cu','Ct'];
const fmt=s=>{const d=pdate(s);return d.getDate()+' '+TRM[d.getMonth()]};
const GAME=/github\.io$|localhost/.test(location.hostname)?'oyun/':'https://infinity056.github.io/p1-donem/oyun/';
const PHASE=n=>n<=5?1:n<=10?2:3;

/* ================= ikonlar ================= */
const I={
 home:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 book:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 8h6"/></svg>',
 cards:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><rect x="3" y="6" width="13" height="15" rx="2.5"/><path d="M8 3h11a2 2 0 0 1 2 2v12"/></svg>',
 redo:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20 4v5h-5"/></svg>',
 cal:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 user:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 game:'<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="12" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="12" r="1" fill="currentColor"/><circle cx="18" cy="14.5" r="1" fill="currentColor"/></svg>',
 flame:'<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2c1 3.5 5.5 6 5.5 11.2A5.6 5.6 0 0 1 12 19a5.6 5.6 0 0 1-5.5-5.8c0-2.4 1.2-4 2.4-5.2.3 1.6 1 2.6 2 3C11 8.5 11 5 12 2z"/><path fill="#fff" opacity=".55" d="M12 11.5c.6 1.6 2.6 2.6 2.6 4.6A2.6 2.6 0 0 1 12 18.8a2.6 2.6 0 0 1-2.6-2.7c0-1.6 1.6-2.4 2.6-4.6z"/></svg>',
 bolt:'<svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 2 4 13.5h6.5L9.5 22 20 9.8h-6.6z"/></svg>',
 flag:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
 spk:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
 slow:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h15a3 3 0 0 0 3-3v-1h-3"/><path d="M5 16a6 6 0 0 1 12 0"/><path d="M7 16v3M15 16v3"/></svg>',
 x:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
 check:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 star:'<svg width="34" height="34" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>',
 aa:'<svg width="38" height="30" viewBox="0 0 38 30"><text x="19" y="23" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="22" fill="currentColor">Aa</text></svg>',
 wcard:'<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"><rect x="3.5" y="5" width="12" height="15" rx="2.5" fill="currentColor" fill-opacity=".25"/><path d="M8.5 2.5h10a2 2 0 0 1 2 2v12"/></svg>',
 chest:'<svg width="46" height="40" viewBox="0 0 46 40"><rect x="4" y="14" width="38" height="22" rx="4" fill="#c9822e"/><path d="M4 18a9 9 0 0 1 9-9h20a9 9 0 0 1 9 9v2H4z" fill="#e39a3b"/><rect x="4" y="19" width="38" height="4" fill="#8f5a1c"/><rect x="19" y="16" width="8" height="11" rx="2" fill="#ffd34d" stroke="#8f5a1c" stroke-width="1.5"/></svg>',
 chestOpen:'<svg width="46" height="40" viewBox="0 0 46 40"><rect x="4" y="18" width="38" height="18" rx="4" fill="#c9822e"/><path d="M6 6h34l2 8H4z" fill="#e39a3b"/><rect x="4" y="18" width="38" height="4" fill="#8f5a1c"/><circle cx="23" cy="16" r="5" fill="#ffd34d"/></svg>',
 trophy:'<svg width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M7 3h10v3h3v2a5 5 0 0 1-4.3 5A5 5 0 0 1 13 15.9V18h3v3H8v-3h3v-2.1A5 5 0 0 1 8.3 13 5 5 0 0 1 4 8V6h3zm-1 5c0 1 .6 2 1.6 2.6L7 6H6zm11.4 2.6C18.4 10 19 9 19 8V6h-1z"/></svg>',
 down:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>'
};

/* Simit: Boğaz martısı. ruh hali: n, happy, sad, cheer, think */
function simit(mood='n',size=100){
  const eye=mood==='happy'||mood==='cheer'?'<path d="M37 41q4-5 8 0M57 41q4-5 8 0" stroke="#1d2742" stroke-width="3.4" fill="none" stroke-linecap="round"/>':
    `<circle cx="41" cy="41" r="5.2" fill="#1d2742"/><circle cx="61" cy="41" r="5.2" fill="#1d2742"/><circle cx="42.6" cy="39.2" r="1.8" fill="#fff"/><circle cx="62.6" cy="39.2" r="1.8" fill="#fff"/>`+
    (mood==='sad'?'<path d="M34 33l12 3M68 33l-12 3" stroke="#1d2742" stroke-width="3" stroke-linecap="round"/>':mood==='think'?'<path d="M55 31l12-2" stroke="#1d2742" stroke-width="3" stroke-linecap="round"/>':'');
  const wings=mood==='cheer'?'<path d="M22 58C8 50 6 34 10 26c6 10 14 16 20 22z" fill="#c9d3e3" stroke="#1d2742" stroke-width="3" stroke-linejoin="round"/><path d="M80 58c14-8 16-24 12-32-6 10-14 16-20 22z" fill="#c9d3e3" stroke="#1d2742" stroke-width="3" stroke-linejoin="round"/>':
    '<path d="M20 60c-8 4-10 14-6 20 8-2 14-8 16-14z" fill="#c9d3e3" stroke="#1d2742" stroke-width="3" stroke-linejoin="round"/><path d="M82 60c8 4 10 14 6 20-8-2-14-8-16-14z" fill="#c9d3e3" stroke="#1d2742" stroke-width="3" stroke-linejoin="round"/>';
  const ring=mood==='cheer'||mood==='happy'?'<g transform="translate(51 86)"><circle r="11" fill="none" stroke="#c97a2b" stroke-width="7"/><circle r="11" fill="none" stroke="#e8a24d" stroke-width="3" stroke-dasharray="2 4"/></g>':'';
  return `<svg width="${size}" height="${size}" viewBox="0 0 102 108" aria-hidden="true"><ellipse cx="51" cy="102" rx="26" ry="5" fill="#000" opacity=".08"/>${wings}
  <path d="M51 12c20 0 32 16 32 38 0 24-14 44-32 44S19 74 19 50c0-22 12-38 32-38z" fill="#fff" stroke="#1d2742" stroke-width="3.4"/>
  <path d="M30 22c6-8 14-11 21-11s15 3 21 11c-6 3-13 4-21 4s-15-1-21-4z" fill="#c9d3e3" stroke="#1d2742" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40 92l-3 8h8M62 92l3 8h-8" stroke="#f0a020" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  ${eye}<path d="M44 50h14l-7 9z" fill="#ffb81f" stroke="#1d2742" stroke-width="2.6" stroke-linejoin="round"/><circle cx="57" cy="52.5" r="1.6" fill="#ef4f4f"/>
  ${mood==='sad'?'<path d="M44 66q7-4 14 0" stroke="#1d2742" stroke-width="2.6" fill="none" stroke-linecap="round"/>':''}${ring}</svg>`;
}

/* ================= durum ================= */
const KEY='p1masa:v2';
const DEF={v:1,name:'',goal:30,ob:false,sound:true,rate:.9,xp:{},items:{},done:{},lessons:0,perfect:0,best:0,quests:{},qchest:{},chests:{},cs:null,vf:null};
let S;try{S=Object.assign({},DEF,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){S=Object.assign({},DEF)}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
const xpToday=()=>S.xp[TODAY]||0;
function streak(){let n=0,d=new Date();if(!S.xp[dstr(d)])d.setDate(d.getDate()-1);while(S.xp[dstr(d)]>0){n++;d.setDate(d.getDate()-1)}return n}
const item=id=>S.items[id];
const mast=id=>{const it=S.items[id];return it?Math.min(it.b,3)/3:0};
function rec(id,ok){
  if(!id)return {};
  const it=S.items[id]||(S.items[id]={b:0,c:0,w:0});const was=Object.assign({},it);
  if(ok){it.c++;it.b=Math.min(5,it.b+1)}else{it.w++;it.b=0}
  it.d=dn()+[0,1,2,4,7,15][it.b];it.t=dn();
  return {fresh:!was.c&&ok&&!was.w,fix:ok&&was.w>0&&was.b===0};
}
const focus=id=>{const it=S.items[id];if(!it)return 1.3;if(it.b===0&&it.w)return 3;if(it.d<=dn())return 2;return 1/(1+it.b)};

/* ================= ses ================= */
const snd={ctx:null,
  t(f,at,d,type='sine',v=.12){if(!S.sound)return;try{this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();const c=this.ctx,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;o.connect(g);g.connect(c.destination);const s=c.currentTime+at;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.015);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.start(s);o.stop(s+d+.05)}catch(_){}},
  ok(){this.t(784,0,.12,'triangle');this.t(1046,.09,.22,'triangle')},
  no(){this.t(220,0,.18,'square',.05);this.t(185,.12,.25,'square',.05)},
  tap(){this.t(520,0,.05,'triangle',.05)},
  combo(){[659,784,988,1318].forEach((f,i)=>this.t(f,i*.07,.16,'triangle',.09))},
  win(){[523,659,784,1046,784,1046].forEach((f,i)=>this.t(f,i*.11,.22,'triangle',.1))}
};
/* telaffuz: tek kelimede gerçek ses kaydı (dictionaryapi.dev, önce UK), yoksa cihazın İNGİLİZCE sesi.
   Ses listesi geç yüklenir; Türkçe sese düşmesin diye İngilizce ses açıkça seçilir. */
let VOICES=[];const loadV=()=>{try{VOICES=speechSynthesis.getVoices()||[]}catch(_){}};
if('speechSynthesis' in window){loadV();speechSynthesis.addEventListener&&speechSynthesis.addEventListener('voiceschanged',loadV)}
function enVoice(){const en=VOICES.filter(v=>/^en[-_]/i.test(v.lang));if(!en.length)return null;
  for(const r of [/Google UK English/i,/\b(Daniel|Kate|Serena|Arthur|Martha|Stephanie)\b/i,/Natural/i,/Google US English/i,/\b(Samantha|Alex|Karen|Moira)\b/i]){const v=en.find(v=>r.test(v.name));if(v)return v}
  return en.find(v=>/GB/i.test(v.lang)&&v.localService)||en.find(v=>/GB/i.test(v.lang))||en.find(v=>/US/i.test(v.lang))||en[0]}
const spoken=x=>String(x||'').replace(/\([^)]*\)/g,' ').replace(/\bsb\b/gi,'somebody').replace(/\bsth\b/gi,'something').replace(/\bsw\b/gi,'somewhere').replace(/\s*\/\s*/g,', ').replace(/\.{2,}|…/g,' ').replace(/\s+/g,' ').trim();
const AUD={};let TEL={};
fetch('data/telaffuz.json?v=2').then(r=>r.ok?r.json():{}).then(j=>{TEL=j||{};for(const k in TEL){if(!(k in AUD)||typeof AUD[k]!=='string')AUD[k]=TEL[k]&&TEL[k].a?TEL[k].a:null}}).catch(()=>{});
const ipa=w=>{const x=TEL[spoken(w).toLowerCase()];return x&&x.i?`<span class="ipa" lang="en">${esc(x.i)}</span>`:''};
function dictAudio(w){w=spoken(w).toLowerCase();if(!/^[a-z][a-z' -]*$/.test(w)||w.split(' ').length>3)return Promise.resolve(null);if(w in AUD)return Promise.resolve(AUD[w]);
  AUD[w]=fetch('https://api.dictionaryapi.dev/api/v2/entries/en/'+encodeURIComponent(w)).then(r=>r.ok?r.json():[]).then(j=>{const ph=(Array.isArray(j)?j:[]).flatMap(e=>e.phonetics||[]).filter(p=>p.audio);const pk=ph.find(p=>/-uk\.mp3$/.test(p.audio))||ph.find(p=>/-(us|au)\.mp3$/.test(p.audio))||ph[0];return AUD[w]=pk?pk.audio.replace(/^\/\//,'https://'):null}).catch(()=>AUD[w]=null);
  return AUD[w]}
const prefetch=ws=>ws.slice(0,40).forEach(w=>w&&dictAudio(w));
let curAudio=null;
function say(text,slow){const s=spoken(text);if(!s)return;const key=s.toLowerCase();
  try{curAudio&&curAudio.pause()}catch(_){}
  if(typeof AUD[key]==='string'){const a=new Audio(AUD[key]);curAudio=a;a.playbackRate=slow?.7:1;a.play().catch(()=>tts(s,slow));return}
  if(!(key in AUD))dictAudio(s);tts(s,slow)}
function tts(s,slow){if(!('speechSynthesis' in window))return;
  const go=()=>{try{const u=new SpeechSynthesisUtterance(s);const v=enVoice();if(v){u.voice=v;u.lang=v.lang}else u.lang='en-GB';u.rate=slow?.6:S.rate;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(_){}};
  if(!VOICES.length)loadV();
  if(VOICES.length)return go();
  let done=false;const f=()=>{if(done)return;done=true;loadV();go()};speechSynthesis.addEventListener('voiceschanged',f,{once:true});setTimeout(f,600)}
const canSpeak='speechSynthesis' in window;
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2200)}

/* ================= veri + yol ================= */
let D=null,UNITS=[],NODE={};
const BORD=['hn','ins','sk','mc','bk','ek'];
function buildPath(){
  const seen=new Set();UNITS=[];NODE={};
  D.weeks.forEach((w,wi)=>{
    const n=M.weekNum(w.n),nodes=[];
    w.a.g.forEach(g=>{if(!seen.has(g)&&D.topic[g]){seen.add(g);nodes.push({id:'g-'+g,k:'g',topic:g,title:D.topic[g].t.split(' · ')[0],sub:'Gramer'})}});
    BORD.forEach(b=>{const cards=D.cards.filter(c=>c.o.some(o=>!o[4]&&o[3]===n&&o[0]===b));if(cards.length>=8)nodes.push({id:`v-${n}-${b}`,k:'v',week:n,book:b,cards,title:M.BOOK[b],sub:cards.length+' kelime'})});
    nodes.push({id:'r-'+n,k:'r',week:n,title:'Hafta '+w.n+' tekrarı',sub:'Karışık 15 soru'});
    const u={w,wi,n,phase:PHASE(n),nodes};UNITS.push(u);nodes.forEach(x=>{x.u=u;NODE[x.id]=x});
  });
}
function nodeM(x){
  if(x.k==='g'){const qs=D.topic[x.topic].qs;return qs.reduce((s,q)=>s+mast(q.id),0)/qs.length}
  if(x.k==='v')return x.cards.reduce((s,c)=>s+mast(c.key),0)/x.cards.length;
  if(x.k==='r')return Math.min(1,(S.done[x.id]||0)/2);
  if(x.k==='c')return S.chests[x.id]?1:0;
  return 0;
}
function currentNode(){for(const u of UNITS)for(const x of u.nodes){if(x.k==='c')continue;if(nodeM(x)<.7)return x}return null}
const curWeek=()=>{const t=dn();let best=UNITS[0];for(const u of UNITS){if(dn(u.w.s)<=t)best=u}return best};
const finalDate=()=>(D.exams.find(e=>/final/i.test(e[0]))||[0,'2026-12-15'])[1];
function readiness(){
  const tops=D.topics.filter(t=>Math.min(...t.w)<=13);
  const g=tops.reduce((s,t)=>s+t.qs.reduce((a,q)=>a+mast(q.id),0)/t.qs.length,0)/tops.length;
  const cs=D.cards.filter(c=>c.o.some(o=>!o[4]&&o[3]<=13));const v=cs.reduce((s,c)=>s+mast(c.key),0)/cs.length;
  return {g,v,all:g*.55+v*.45,nCards:cs.length,learned:cs.filter(c=>mast(c.key)>=2/3).length};
}

/* ================= görevler ================= */
const QPOOL=[{id:'l2',t:'2 ders bitir',n:2,ev:'lesson'},{id:'g1',t:'1 gramer dersi bitir',n:1,ev:'glesson'},{id:'p1',t:'Hatasız 1 ders bitir',n:1,ev:'perfect'},
 {id:'c10',t:'Üst üste 10 doğru yap',n:10,ev:'combo',max:true},{id:'fix',t:'5 hatanı düzelt',n:5,ev:'fix'},{id:'w10',t:'10 yeni kelime öğren',n:10,ev:'fresh'},
 {id:'ty',t:'Yazarak 8 doğru cevap ver',n:8,ev:'type'},{id:'l3',t:'3 ders bitir',n:3,ev:'lesson'},{id:'od',t:'4 cümle kur',n:4,ev:'order'}];
function quests(){
  let h=0;for(const ch of TODAY)h=(h*31+ch.charCodeAt(0))>>>0;
  const rest=QPOOL.slice();const out=[{id:'xp',t:`${S.goal} XP kazan`,n:S.goal,ev:'xp'}];
  while(out.length<3){const i=h%rest.length;out.push(rest.splice(i,1)[0]);h=Math.floor(h/7)+13}
  const st=S.quests[TODAY]||{};return out.map(q=>Object.assign({},q,{p:Math.min(q.n,st[q.id]||0)}));
}
function qev(ev,v=1){const st=S.quests[TODAY]||(S.quests[TODAY]={});const before=quests().filter(q=>q.p>=q.n).length;
  quests().forEach(q=>{if(q.ev!==ev)return;st[q.id]=q.max?Math.max(st[q.id]||0,v):(st[q.id]||0)+v});
  return quests().filter(q=>q.p>=q.n).length>before}
for(const k of Object.keys(S.quests))if(dn(k)<dn()-3)delete S.quests[k];

/* ================= iskelet ================= */
const NAV=[['yol','Öğren',I.home],['final','Final',I.flag],['yazma','Writing',IC.pen],['konular','Konular',I.book],['kelimeler','Kelimeler',I.cards],['tekrar','Tekrar',I.redo],['plan','Plan',I.cal],['profil','Profil',I.user]];
function chrome(view){
  $('#brand').innerHTML=`${simit('n',40)}<span>P1 Masa<small>Boğaziçi YADYOK · Güz</small></span>`;
  $('#nav').innerHTML=NAV.map(([k,t,ic])=>`<a href="#${k}" ${k==='yazma'?'lang="en"':''} ${view===k||(k==='konular'&&view.startsWith('konu-'))?'aria-current="page"':''}><span class="ic">${ic}</span><span>${t}</span></a>`).join('')+`<a href="${GAME}"><span class="ic">${I.game}</span><span>Sınıf oyunu</span></a>`;
  const TB=['yol','final','yazma','konular','kelimeler'],on=k=>view===k||(k==='konular'&&view.startsWith('konu-'));
  $('#tabbar').innerHTML=NAV.filter(n=>TB.includes(n[0])).map(([k,t,ic])=>`<a href="#${k}" ${k==='yazma'?'lang="en"':''} ${on(k)?'aria-current="page"':''}>${ic}<span>${t}</span></a>`).join('')+`<button type="button" id="tbmore" ${TB.some(on)?'':'aria-current="page"'}>${IC.more}<span>Daha</span></button>`;
  $('#tbmore').onclick=()=>sheet(`<div style="display:flex;justify-content:space-between;align-items:center"><h2>Diğer bölümler</h2><button class="x" data-close aria-label="Kapat">${I.x}</button></div><div class="more-list">${NAV.filter(n=>!TB.includes(n[0])).map(([k,t,ic])=>`<a href="#${k}" data-close>${ic}<span>${t}</span></a>`).join('')}<a href="${GAME}">${I.game}<span>Sınıf oyunu</span></a></div>`);
  $('#top').innerHTML=`<a href="#yol" style="display:flex;align-items:center;gap:6px;text-decoration:none;font-weight:900;color:var(--blue)">${simit('n',34)}P1 Masa</a>${statsHTML()}`;
  $('#rail').innerHTML=railCards();
  wireRail($('#rail'));
}
function statsHTML(){
  const fd=dn(finalDate())-dn();
  return `<div class="stats"><span class="stat fd" title="Final 1'e kalan gün">${I.flag}Final ${fd>0?fd+' gün':fd===0?'bugün':'bitti'}</span></div>`;
}
function railCards(){
  const R=readiness(),fd=dn(finalDate())-dn();
  const mist=Object.values(S.items).filter(it=>it.w&&it.b===0).length;
  return `<div class="card fin-card"><div style="display:flex;justify-content:space-between;align-items:flex-end;gap:10px"><div><small style="font-weight:900;opacity:.85">Final 1 · ${fmt(finalDate())}</small><div class="big">${Math.max(0,fd)}<span style="font-size:18px"> gün</span></div></div><div style="text-align:right"><b style="font-size:28px">%${Math.round(R.all*100)}</b><div style="font-size:13px;font-weight:800;opacity:.9">hazırsın</div></div></div>
   <div style="display:grid;gap:6px;margin-top:12px;font-size:14px;font-weight:800">Gramer<div class="bar sm"><i style="width:${R.g*100}%"></i></div>Kelime · ${R.learned}/${R.nCards}<div class="bar sm"><i style="width:${R.v*100}%"></i></div></div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px"><a class="b3 w sm" href="#final" style="--t:var(--coral)">Final kampı</a><a class="b3 w sm" href="#yazma/sinav" style="--t:var(--coral)">Writing provası</a></div>
   <button class="b3 w full sm" data-act="finalmix" style="margin-top:8px;--t:var(--coral)">Final karması · 20 soru</button></div>
  ${mist?`<div class="card game-card"><div><b style="font-size:17px">${mist} hatan bekliyor</b><p class="mute" style="font-size:14px">Yanlış yaptıklarını düzeltmek en hızlı kazanç.</p></div><button class="b3 r sm" data-act="mistakes">Düzelt</button></div>`:''}
  <a class="card game-card" href="${GAME}" style="text-decoration:none;color:inherit"><div><b style="font-size:17px">Sınıf oyunu</b><p class="mute" style="font-size:14px">7 oyun modu, konunu seç, projeksiyona yansıt.</p></div><span class="b3 sm">Aç</span></a>`;
}
function wireRail(r){
  r.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=b.dataset.act;
    if(a==='qchest'){S.qchest[TODAY]=1;addXP(15);save();chestFx('Görev sandığı','+15 XP');render()}
    if(a==='finalmix')startCustom({topics:D.topics.filter(t=>Math.min(...t.w)<=13).map(t=>t.id),weeks:[2,3,4,5,6,7,8,9,10,11,12,13],n:20,types:['mc','tf','type','order']},'Final karması');
    if(a==='mistakes')startMistakes();
  });
}
function addXP(n){S.xp[TODAY]=(S.xp[TODAY]||0)+n;qev('xp',n)}

/* ================= görünümler ================= */
function render(){
  const h=decodeURIComponent((location.hash||'#yol').slice(1))||'yol';
  const parts=h.split('/'),b=parts[0];
  const v=b.startsWith('konu-')?b:(NAV.some(n=>n[0]===b)?b:'yol');
  chrome(v);
  topH();
  const view=$('#view');view.onclick=null;
  if(v==='final'){vFinal(view,parts.slice(1));return}
  if(v==='yazma'){vYazma(view,parts.slice(1));return}
  if(v==='yol')vPath(view);else if(v==='konular')vTopics(view);else if(v.startsWith('konu-'))vNotes(view,v.slice(5));
  else if(v==='kelimeler')vWords(view);else if(v==='tekrar')vReview(view);else if(v==='plan')vPlan(view);else if(v==='profil')vProfile(view);
}
addEventListener('hashchange',()=>{render();scrollTo(0,0)});
const topH=()=>{const el=document.getElementById('top');if(el&&el.offsetHeight)document.documentElement.style.setProperty('--toph',el.offsetHeight+'px')};
addEventListener('resize',topH);addEventListener('load',topH);setTimeout(topH,300);

/* ---------- yol ---------- */
const OFF=[0,-1,-1.55,-1,0,1,1.55,1];
function vPath(view){
  const cur=currentNode();let html='';
  const exams=D.exams.map(e=>[e[0],dn(e[1]),e[1]]);
  UNITS.forEach((u,ui)=>{
    const ex=exams.filter(e=>e[1]>=dn(u.w.s)&&e[1]<=dn(u.w.e)+2);
    const gs=u.w.a.g.map(g=>D.topic[g]&&D.topic[g].t.split(' · ')[0]).filter(Boolean);
    html+=`<section class="unit p${u.phase}" id="u-${u.n}"><div class="uhead"><div><small>Hafta ${esc(u.w.n)} · ${esc(u.w.d)}</small><h2>${esc(gs.slice(0,3).join(', ')||'Tekrar haftası')}</h2></div><button class="guide" data-guide="${ui}">${I.book.replace(/26/g,'20')}<span>REHBER</span></button></div><div class="path">`;
    u.nodes.forEach((x,i)=>{
      const m=nodeM(x),off=OFF[i%8]*46,isCur=cur&&cur.id===x.id;
      const cls=x.k==='c'?'chest'+(m?' gold':''):x.k==='r'?'trophy'+(m>=1?' gold':(m>0||isCur?'':' new')):(m>=.999?'gold':(m>0||isCur||dn(u.w.s)<=dn()?'':'new'));
      const icon=x.k==='g'?I.aa:x.k==='v'?I.wcard:x.k==='c'?(m?I.chestOpen:I.chest):x.k==='r'?I.trophy:I.star;
      const C=2*Math.PI*42;
      const ring=(x.k==='g'||x.k==='v')?`<svg class="mring" viewBox="0 0 100 100"><circle class="bgc" cx="50" cy="50" r="42"/><circle class="fg" cx="50" cy="50" r="42" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-m)}" transform="rotate(-90 50 50)"/></svg>`:'';
      const side=off<=0?'left:calc(50% + 60px)':'right:calc(50% + 60px);text-align:right';
      html+=`<div class="node-w" style="transform:translateX(${off}px)">${isCur?`<span class="bubble">${m>0?'DEVAM':'BAŞLA'}</span>`:''}${ring}<button class="node ${cls}" data-node="${x.id}" aria-label="${esc(x.title)}">${icon}</button>
        <span class="nlabel" style="${side}"><b>${esc(x.title)}</b>${esc(x.sub)}${(x.k==='g'||x.k==='v')&&m>0?` · %${Math.round(m*100)}`:''}</span></div>`;
      if(i===1&&u.nodes.length>4)html+=`<div class="mascot-float" style="${ui%2?'left:2%':'right:2%'};top:46%;opacity:.95">${simit(['n','happy','think','cheer'][ui%4],ui%2?92:104)}</div>`;
    });
    html+=`</div></section>`;
    ex.forEach(e=>{html+=`<div class="divider exam">${esc(e[0])} · ${fmt(e[2])}</div>`});
  });
  view.innerHTML=html+`<div class="mob-rail">${railCards()}</div><button class="jump" id="jump" aria-label="Sıradaki derse git">${I.down}</button>`;
  wireRail($('.mob-rail',view));
  view.onclick=e=>{
    const g=e.target.closest('[data-guide]');if(g){guideSheet(UNITS[+g.dataset.guide]);return}
    const b=e.target.closest('[data-node]');
    const old=$('.pop',view);
    if(b&&old&&old.dataset.for===b.dataset.node){old.remove();return}
    if(old&&!e.target.closest('.pop'))old.remove();
    if(b){snd.tap();nodePop(b,NODE[b.dataset.node])}
    const a=e.target.closest('[data-go]');if(a)goNode(NODE[a.dataset.go],a.dataset.mode);
  };
  {const jb=$('#jump'),c0=cur&&$(`[data-node="${cur.id}"]`);if(c0&&'IntersectionObserver' in window){new IntersectionObserver(([en])=>{jb.classList.toggle('show',!en.isIntersecting);jb.style.transform=en.boundingClientRect.top<0?'rotate(180deg)':''}).observe(c0)}else jb.classList.add('show')}
  $('#jump').onclick=()=>{const c=cur&&$(`[data-node="${cur.id}"]`);(c||$('#u-'+curWeek().n)).scrollIntoView({block:'center',behavior:'smooth'})};
  requestAnimationFrame(()=>{if(!sessionStorage.getItem('p1masa:scrolled')){sessionStorage.setItem('p1masa:scrolled',1);const c=cur&&$(`[data-node="${cur.id}"]`);if(c)c.scrollIntoView({block:'center'})}});
}
function nodePop(btn,x){
  const m=nodeM(x),w=btn.parentElement;let body='',acts='';
  if(x.k==='g'){body=`Gramer · ${D.topic[x.topic].qs.length} temel soru · ustalık %${Math.round(m*100)}`;acts=`<button class="b3 full" data-go="${x.id}">${m>0?'Devam et':'Başla'}</button><button class="b3 ghost full" data-go="${x.id}" data-mode="notes">Konu anlatımı</button>`}
  else if(x.k==='v'){const learned=x.cards.filter(c=>mast(c.key)>=2/3).length;body=`${x.cards.length} kelime · ${learned} tanesi oturdu`;acts=`<button class="b3 full" data-go="${x.id}">${m>0?'Devam et':'Başla'}</button><button class="b3 ghost full" data-go="${x.id}" data-mode="cards">Kartlarla çalış</button>`}
  else if(x.k==='c'){body=m?'Bu sandığı açtın.':'Bu haftanın sürprizi.';acts=m?'':`<button class="b3 full" data-go="${x.id}">Aç</button>`}
  else {body='Haftanın gramer konuları ve kelimeleri karışık. ';acts=`<button class="b3 full" data-go="${x.id}">Başla</button>`}
  w.insertAdjacentHTML('beforeend',`<div class="pop" data-for="${x.id}"><h4>${esc(x.title)}</h4><p>${esc(body)}</p>${acts}</div>`);
}
function goNode(x,mode){
  if(x.k==='g'){if(mode==='notes'){location.hash='konu-'+x.topic;return}startTopic(x.topic,x.id)}
  else if(x.k==='v'){if(mode==='cards'){flashcards(x.cards,x.title+' · Hafta '+x.week);return}startVocab(x.cards,x.id,x.title)}
  else if(x.k==='c'){if(!S.chests[x.id]){S.chests[x.id]=1;const n=[10,15,20,25][Math.floor(Math.random()*4)];addXP(n);save();chestFx('Sandık açıldı','+'+n+' XP');render()}}
  else if(x.k==='r'){const u=x.u;startCustom({topics:u.w.a.g.filter(g=>D.topic[g]),weeks:[u.n],n:15,types:['mc','tf','type','order','match']},x.title,x.id)}
}
function guideSheet(u){
  const tops=[...new Set(u.w.a.g)].filter(g=>D.topic[g]);
  const books=BORD.map(b=>[b,D.cards.filter(c=>c.o.some(o=>!o[4]&&o[3]===u.n&&o[0]===b)).length]).filter(x=>x[1]);
  sheet(`<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px"><div><small class="mute" style="font-weight:900">Hafta ${esc(u.w.n)} · ${esc(u.w.d)}</small><h2 style="font-size:26px">Haftanın rehberi</h2></div><button class="x" data-close aria-label="Kapat">${I.x}</button></div>
   ${u.w.exam?`<div class="tip" style="background:var(--red-s);color:var(--red-t);font-weight:900">${esc(u.w.exam)}</div>`:''}
   <div><b>P1A · ders kitabı ve gramer</b><p class="mute">${esc(u.w.a.t)}</p></div><div><b>P1B · okuma ve dinleme</b><p class="mute">${esc(u.w.b.t)}</p></div>
   <div style="display:grid;gap:8px"><b>Gramer konuları</b>${tops.map(g=>`<a class="tcard" href="#konu-${g}" data-close><b>${esc(D.topic[g].t)}</b><small>Ustalık %${Math.round(D.topic[g].qs.reduce((s,q)=>s+mast(q.id),0)/D.topic[g].qs.length*100)} · anlatımı aç</small></a>`).join('')}</div>
   <div><b>Kelimeler</b><p class="mute">${books.map(b=>M.BOOK[b[0]]+' '+b[1]).join(' · ')}</p></div>`);
}

/* ---------- konu seçici ---------- */
const TYPES=[['mc','Çoktan seçmeli'],['tf','Doğru / yanlış'],['type','Yazarak'],['order','Cümle kurma'],['match','Eşleştirme'],['listen','Dinleme']];
function cs(){if(!S.cs)S.cs={topics:[],weeks:[],books:[],types:['mc','tf','type','order','match','listen'],n:15};return S.cs}
const ring=(m,sz=44)=>`<span class="mring" style="--p:${Math.round(m*100)};--rc:${m>=.67?'var(--green)':m>0?'var(--gold)':'var(--line2)'};--sz:${sz}px" aria-label="ustalık %${Math.round(m*100)}"><b>${m>=.67?'✓':m>0?Math.round(m*100):''}</b></span>`;
function vTopics(view){
  const C=cs();const T=new Set(C.topics),W=new Set(C.weeks),B=new Set(C.books),TY=new Set(C.types);
  const tm=t=>t.qs.reduce((s,q)=>s+mast(q.id),0)/t.qs.length;
  const byWeek=UNITS.map(u=>[u,u.nodes.filter(x=>x.k==='g').map(x=>D.topic[x.topic])]).filter(x=>x[1].length);
  const nCards=C.weeks.length||C.books.length?M.cardPool({weeks:C.weeks,books:C.books}).filter(c=>!c.skip).length:0;
  const tab=S.ktab==='kur'?'kur':'ders';
  const done=D.topics.filter(t=>tm(t)>=.67).length,began=D.topics.filter(t=>tm(t)>0&&tm(t)<.67).length;
  const head=`<div class="vh"><h1>Konular</h1><p>Syllabus’taki ${D.topics.length} gramer konusu: kısa anlatım, örnekler ve alıştırma. İstersen konuları seçip kendi dersini kur.</p></div>
  <div class="k-sum">${ring(done/D.topics.length,64).replace(/<b>[^<]*<\/b>/,`<b>${done}</b>`)}<div><b>${done} / ${D.topics.length} konu oturdu</b><small>${began?began+' konu yolda · ':''}${D.topics.length-done-began} konuya hiç başlamadın</small></div></div>
  <div class="seg k-tabs" role="group" aria-label="Görünüm"><button data-tab="ders" aria-pressed="${tab==='ders'}">Konu anlatımları</button><button data-tab="kur" aria-pressed="${tab==='kur'}">Kendi dersini kur</button></div>`;
  if(tab==='ders'){
    view.innerHTML=head+`<label class="k-search"><span class="sr">Konu ara</span><input type="search" id="kq" placeholder="Konu ara: passive, articles, should…" autocomplete="off"></label>
    ${byWeek.map(([u,ts])=>`<section class="k-wk"><header class="k-wh"><b>Hafta ${esc(u.w.n)}</b><small>${esc(u.w.d)}</small>${u.w.exam?`<span class="k-ex">${esc(u.w.exam)}</span>`:''}</header><div class="k-list">${ts.map(t=>{const m=tm(t);return `<a class="k-row" href="#konu-${t.id}" data-s="${esc(t.t.toLowerCase())}">${ring(m)}<span class="k-tx"><b lang="en">${esc(t.t.split(' · ').join(', '))}</b><small>${esc(t.src.map(s=>s.slice(2)).join(' · '))}</small></span><svg class="k-go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`}).join('')}</div></section>`).join('')}
    <p class="mute k-none" hidden>Bu aramayla konu yok.</p>`;
    const q=$('#kq');q.oninput=()=>{const v=q.value.trim().toLowerCase();let any=0;$$('.k-wk',view).forEach(s=>{let n=0;$$('.k-row',s).forEach(r=>{const on=!v||r.dataset.s.includes(v);r.hidden=!on;n+=on});s.hidden=!n;any+=n});$('.k-none',view).hidden=!!any};
  }else{
    view.innerHTML=head+`<div class="k-pre">${[['final','Final 1 kapsamı','Hafta 1–13, bütün konular'],['week','Bu haftanın konuları','Son haftanın gramer ve kelimesi'],['weak','Zayıf 5 konum','En düşük ustalıktaki konular'],['clear','Seçimi temizle','Baştan başla']].map(([k,t,s])=>`<button class="k-p" data-pre="${k}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>
    <ol class="k-steps">
    <li><h2>Gramer konuları</h2>${byWeek.map(([u,ts])=>`<div class="wk"><header><span>Hafta ${esc(u.w.n)}</span><button data-allw="${u.n}">${ts.every(t=>T.has(t.id))?'Kaldır':'Hepsi'}</button></header><div class="tchips">${ts.map(t=>{const m=tm(t);return `<button class="chip" data-t="${t.id}" aria-pressed="${T.has(t.id)}"><i class="dot" style="background:${m>=.67?'var(--green)':m>0?'var(--gold)':'var(--line2)'}"></i>${esc(t.t.split(' · ')[0])}</button>`}).join('')}</div></div>`).join('')}</li>
    <li><h2>Kelimeler</h2><div class="wk"><header><span>Haftalar</span><button data-allweeks>${W.size===14?'Kaldır':'Hepsi'}</button></header><div class="tchips">${UNITS.map(u=>`<button class="chip" data-w="${u.n}" aria-pressed="${W.has(u.n)}">Hafta ${esc(u.w.n)}</button>`).join('')}</div></div>
    <div class="wk"><header><span>Kitaplar <small class="mute">(boşsa hepsi)</small></span></header><div class="tchips">${BORD.map(b=>`<button class="chip" data-b="${b}" aria-pressed="${B.has(b)}">${esc(M.BOOK[b])}</button>`).join('')}</div></div></li>
    <li><h2>Soru tipleri ve uzunluk</h2><div class="tchips">${TYPES.map(([k,t])=>`<button class="chip" data-ty="${k}" aria-pressed="${TY.has(k)}">${t}</button>`).join('')}</div>
    <div class="seg" role="group" aria-label="Soru sayısı" style="margin-top:12px">${[10,15,20,30].map(n=>`<button data-n="${n}" aria-pressed="${C.n===n}">${n} soru</button>`).join('')}</div></li></ol>
    <div class="dock"><div><b>${C.topics.length} konu · ${nCards} kelime</b><p class="mute" style="font-size:14px">${C.topics.length||nCards?C.n+' soruluk ders hazır':'Yukarıdan en az bir şey seç'}</p></div><button class="b3 g" id="csgo" ${C.topics.length||nCards?'':'disabled'}>Başla</button></div>`;
  }
  view.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    const tog=(arr,v)=>{const i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1)};
    if(d.tab){S.ktab=d.tab;snd.tap();save();vTopics(view);return}
    if(d.t)tog(C.topics,d.t);else if(d.w)tog(C.weeks,+d.w);else if(d.b)tog(C.books,d.b);else if(d.ty){tog(C.types,d.ty);if(!C.types.length)C.types=['mc']}
    else if(d.n)C.n=+d.n;
    else if(d.allw){const ts=byWeek.find(x=>x[0].n===+d.allw)[1].map(t=>t.id);const all=ts.every(id=>C.topics.includes(id));C.topics=all?C.topics.filter(id=>!ts.includes(id)):[...new Set(C.topics.concat(ts))]}
    else if('allweeks' in d)C.weeks=C.weeks.length===14?[]:UNITS.map(u=>u.n);
    else if(d.pre){if(d.pre==='final'){C.topics=D.topics.filter(t=>Math.min(...t.w)<=13).map(t=>t.id);C.weeks=UNITS.filter(u=>u.n<=13).map(u=>u.n)}
      if(d.pre==='week'){const u=curWeek();C.topics=u.w.a.g.filter(g=>D.topic[g]);C.weeks=[u.n]}
      if(d.pre==='weak'){C.topics=D.topics.map(t=>[t.id,tm(t)]).sort((a,b)=>a[1]-b[1]).slice(0,5).map(x=>x[0]);C.weeks=[]}
      if(d.pre==='clear'){C.topics=[];C.weeks=[];C.books=[]}}
    else if(b.id==='csgo'){save();startCustom({topics:C.topics,weeks:C.weeks.length?C.weeks:(C.books.length?UNITS.map(u=>u.n):[]),books:C.books,n:C.n,types:C.types},'Kendi dersin');return}
    else return;
    snd.tap();save();const y=scrollY;vTopics(view);scrollTo(0,y);
  };
}

/* ---------- konu anlatımı ---------- */
function vNotes(view,id){
  const t=D.topic[id];if(!t){view.innerHTML='<p>Konu bulunamadı. <a href="#konular">Konulara dön</a></p>';return}
  const i=D.topics.indexOf(t),pv=D.topics[i-1],nx=D.topics[i+1];
  const m=t.qs.reduce((s,q)=>s+mast(q.id),0)/t.qs.length;
  view.innerHTML=`<a href="#konular" class="b3 ghost sm" style="padding-left:0">‹ Konular</a>
  <div class="vh"><small class="mute" style="font-weight:900">Hafta ${t.w.join(', ')} · ${esc(t.src.map(s=>s.slice(2)).join(' · '))}</small><h1>${esc(t.t)}</h1></div>
  <div class="card" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:14px;align-items:center;margin-bottom:22px"><div><b>Ustalık %${Math.round(m*100)}</b><div class="bar sm" style="margin-top:6px"><i style="width:${m*100}%;--c:var(--green)"></i></div></div><button class="b3 g" id="tgo">Bu konuyla ders</button></div>
  <div class="notes">${t.h}</div>
  <div class="row" style="justify-content:space-between;margin-top:28px">${pv?`<a class="b3 w sm" href="#konu-${pv.id}">‹ ${esc(pv.t.split(' · ')[0])}</a>`:'<span></span>'}${nx?`<a class="b3 w sm" href="#konu-${nx.id}">${esc(nx.t.split(' · ')[0])} ›</a>`:''}</div>`;
  $('#tgo').onclick=()=>startTopic(id,'g-'+id);
}

/* ---------- kelimeler ---------- */
let wShown=60;
function vWords(view){
  const F=S.vf||(S.vf={q:'',week:'',book:'',st:''});
  const q=F.q.trim().toLowerCase();
  let base=D.cards.filter(c=>!c.skip);const total=base.length;
  if(F.week)base=base.filter(c=>c.o.some(o=>!o[4]&&o[3]===+F.week));
  if(F.book)base=base.filter(c=>c.books.includes(F.book));
  if(q)base=base.filter(c=>(c.w+' '+c.t+' '+c.f).toLowerCase().includes(q));
  const stOf=c=>mast(c.key)>=2/3?'ok':item(c.key)?'weak':'new';
  const cnt={ok:0,weak:0,new:0};base.forEach(c=>cnt[stOf(c)]++);
  let list=F.st?base.filter(c=>stOf(c)===F.st):base;
  list=list.slice().sort((a,b)=>a.w.localeCompare(b.w,'en',{sensitivity:'base'}));
  const pc=n=>base.length?n/base.length*100:0;
  const ST=[['','Hepsi',base.length],['ok','Öğrendiğim',cnt.ok],['weak','Oturmayan',cnt.weak],['new','Yeni',cnt.new]];
  view.innerHTML=`<div class="vh"><h1>Kelimeler</h1><p>Syllabus’taki kitapların ${total} kelimesi: türü, Türkçesi, diğer halleri ve örnek cümlesiyle. Dokun, dinle, kartlarla çalış.</p></div>
  <div class="kw-sum card"><div class="kw-top"><b>${cnt.ok}</b><span>/ ${base.length} kelimeyi öğrendin${F.week||F.book||q?' (bu filtrede)':''}</span></div>
   <div class="kw-stack" aria-hidden="true"><i class="ok" style="width:${pc(cnt.ok)}%"></i><i class="weak" style="width:${pc(cnt.weak)}%"></i></div>
   <div class="kw-leg" role="group" aria-label="Duruma göre süz">${ST.map(([k,t,n])=>`<button class="kw-st ${k||'all'}" data-st="${k}" aria-pressed="${F.st===k}"><i></i>${t}<b>${n}</b></button>`).join('')}</div></div>
  <div class="kw-f"><label class="field q"><span class="sr">Ara</span><input type="search" id="fq" value="${esc(F.q)}" placeholder="Kelime ara: decide, karar…" autocomplete="off"></label>
   <label class="field"><span class="sr">Hafta</span><select id="fw"><option value="">Bütün haftalar</option>${UNITS.map(u=>`<option value="${u.n}" ${+F.week===u.n?'selected':''}>Hafta ${esc(u.w.n)}</option>`).join('')}</select></label>
   <label class="field"><span class="sr">Kitap</span><select id="fb"><option value="">Bütün kitaplar</option>${BORD.map(b=>`<option value="${b}" ${F.book===b?'selected':''}>${esc(M.BOOK[b])}</option>`).join('')}</select></label></div>
  <div class="kw-act"><button class="b3 w" id="wfc" ${list.length?'':'disabled'}>Kartlarla çalış</button><button class="b3" id="wls" ${list.length>=4?'':'disabled'}>Bu ${list.length} kelimeyle ders</button></div>
  <div class="wlist" id="wl">${list.length?'':'<p class="mute" style="padding:20px;text-align:center">Bu filtreyle kelime yok. Aramayı ya da hafta seçimini değiştir.</p>'}</div>
  ${list.length>wShown?`<button class="b3 w full" id="wmore" style="margin-top:12px">${Math.min(60,list.length-wShown)} kelime daha göster</button>`:''}`;
  let last='';
  $('#wl').innerHTML+=list.slice(0,wShown).map(c=>{const b=item(c.key)?Math.min(3,item(c.key).b):0;const L=q?'':c.w[0].toUpperCase();const h=L&&L!==last?`<div class="wl-h" aria-hidden="true">${esc(L)}</div>`:'';last=L||last;
    return h+`<button class="wrow" data-c="${c.i}"><span><span class="w" lang="en">${esc(c.w)}</span>${c.p?`<span class="p">${esc(c.p)}</span>`:''}<br><span class="t">${esc(c.t)}</span></span><span class="mdots" aria-label="ustalık ${b}/3">${[0,1,2].map(i=>`<i class="${i<b?'on':''}"></i>`).join('')}</span></button>`}).join('');
  const upd=()=>{wShown=60;save();const p=$('#fq').selectionStart;vWords(view);const f=$('#fq');if(document.activeElement!==f&&F.q){f.focus();try{f.setSelectionRange(p,p)}catch(_){}}};
  let tm;$('#fq').oninput=e=>{F.q=e.target.value;clearTimeout(tm);tm=setTimeout(upd,250)};
  $('#fw').onchange=e=>{F.week=e.target.value;upd()};$('#fb').onchange=e=>{F.book=e.target.value;upd()};
  $$('[data-st]',view).forEach(b=>b.onclick=()=>{F.st=b.dataset.st;snd.tap();const y=scrollY;upd();scrollTo(0,y)});
  $('#wfc').onclick=()=>flashcards(list.slice(0,200),'Kelime kartları');
  $('#wls').onclick=()=>startVocab(list,null,'Seçili kelimeler');
  const more=$('#wmore');if(more)more.onclick=()=>{wShown+=60;const y=scrollY;vWords(view);scrollTo(0,y)};
  $('#wl').onclick=e=>{const r=e.target.closest('.wrow');if(r){const nx=r.nextElementSibling;if(nx&&nx.classList.contains('wdet')){nx.remove();r.classList.remove('open');return}$$('.wdet',$('#wl')).forEach(x=>{x.previousElementSibling?.classList.remove('open');x.remove()});r.classList.add('open');const c=D.cards[+r.dataset.c];dictAudio(c.w);
      r.insertAdjacentHTML('afterend',`<div class="wdet">${ipa(c.w)}${canSpeak?`<button class="spk" data-say="${esc(c.w)}" aria-label="Dinle">${I.spk}</button>`:''}${c.F.length?`<div class="forms">${c.F.map(([l,w])=>`<span><b>${esc(M.FL[l]||l)}</b>${esc(w)}</span>`).join('')}</div>`:''}${c.e?`<span class="ex">${esc(c.e)}</span>`:''}<small class="mute">${esc(c.o.filter(o=>!o[4]).map(o=>M.BOOK[o[0]]+' · hafta '+o[3]).join(' / '))}</small></div>`);return}
    const s=e.target.closest('[data-say]');if(s)say(s.dataset.say)};
}

/* ---------- tekrar ---------- */
function vReview(view){
  const its=Object.entries(S.items);const mist=its.filter(([,it])=>it.w&&it.b===0);const due=its.filter(([,it])=>it.d<=dn()&&it.b>0);
  const tops=D.topics.map(t=>{const tried=t.qs.filter(q=>item(q.id));const acc=tried.length?tried.reduce((s,q)=>s+item(q.id).c/(item(q.id).c+item(q.id).w),0)/tried.length:null;return [t,acc,tried.length]}).filter(x=>x[1]!=null).sort((a,b)=>a[1]-b[1]);
  const label=id=>{if(/^[wt]:/.test(id))return wLabel(id);if(id[0]==='v'){const c=D.cards[+id.slice(1)];return c?`${c.w} · ${c.t}`:id}const [,tid,j]=id.split(':');const q=D.topic[tid]&&D.topic[tid].qs[+j];return q?q.s.replace(M.G,'___')+(q.t==='mc'?' → '+q.o[q.a]:' → '+q.a[0]):id};
  const box=[0,1,2,3,4,5].map(b=>its.filter(([,it])=>b?it.b===b:(it.b===0&&it.w)).length);const bmax=Math.max(1,...box);
  const BL=['Hata','1 gün','2 gün','4 gün','7 gün','15 gün'];
  const msg=mist.length||due.length?`Bugün ${[mist.length?mist.length+' hata':'',due.length?due.length+' tekrar':''].filter(Boolean).join(' ve ')} seni bekliyor. Küçük bir tur bile hafızayı tazeler.`:its.length?'Bugünlük tekrar yok. Yeni bir ders çöz ya da aşağıdan hızlı tekrar seç.':'Henüz hiç soru çözmedin. Ders çözdükçe yanlışların buraya düşer ve doğru zamanda geri gelir.';
  view.innerHTML=`<div class="vh"><h1>Tekrar</h1><p>Yanlış yaptığın her soru ve kelime burada birikir; doğru bildikçe 1, 2, 4, 7 ve 15 gün sonra geri gelir.</p></div>
  <div class="rv-hero">${simit(mist.length?'think':'happy',72)}<p>${esc(msg)}</p></div>
  <div class="wts sm rv-acts"><button class="wt rv-mist" id="rm" ${mist.length?'':'disabled'}><span class="wt-g" aria-hidden="true">✗</span><span class="wt-k">Yanlışların</span><b>Hatalarımı düzelt</b><span class="wt-n">${mist.length?mist.length+' soru bekliyor':'Hata yok'}</span></button>
   <button class="wt rv-due" id="rd" ${due.length?'':'disabled'}><span class="wt-g" aria-hidden="true">↻</span><span class="wt-k">Aralıklı tekrar</span><b>Akıllı tekrar</b><span class="wt-n">${due.length?due.length+' soru zamanı geldi':'Bugün yok'}</span></button></div>
  <h2 class="sec">Hafıza kutuları</h2><div class="card rv-box"><div class="rv-cols">${box.map((n,b)=>`<div class="rv-col ${b?'':'bad'}"><b>${n}</b><span class="rv-bar"><i style="height:${n/bmax*100}%"></i></span><small>${BL[b]}</small></div>`).join('')}</div><p class="mute">Doğru bildiğin soru bir sonraki kutuya geçer ve daha geç gelir. Yanlış yaparsan “Hata” kutusuna döner.</p></div>
  <h2 class="sec">Final öncesi hızlı tekrar</h2><div class="w-tools">
   <a class="w-tool" href="#final/tuzak"><span class="wtool-i red">✗</span><b>Gramer tuzakları</b><small>Paragrafta en sık yapılan hatalar</small></a>
   <a class="w-tool" href="#yazma/hata"><span class="wtool-i red">SVA</span><b>Hata avı</b><small>Öğrenci paragraflarında düzeltme kodunu bul</small></a>
   <a class="w-tool" href="#final/kelime"><span class="wtool-i">Aa</span><b>Paragraf kelimeleri</b><small>Eş anlamlılar ve kelime aileleri</small></a>
   <a class="w-tool" href="#konular"><span class="wtool-i">${I.book.replace(/26/g,'24')}</span><b>Konu anlatımları</b><small>${D.topics.length} gramer konusu, kısa ve örnekli</small></a></div>
  ${tops.length?`<h2 class="sec">Zayıftan güçlüye konular</h2><div class="k-list">${tops.slice(0,10).map(([t,acc])=>`<a class="k-row" href="#konu-${t.id}"><span class="rv-pc ${acc<.6?'lo':acc<.8?'mid':'hi'}">%${Math.round(acc*100)}</span><span class="k-tx"><b lang="en">${esc(t.t.split(' · ').join(', '))}</b><span class="meter sm"><i style="width:${acc*100}%;background:${acc<.6?'var(--red)':acc<.8?'var(--gold)':'var(--green)'}"></i></span></span><svg class="k-go" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>`).join('')}</div>`:''}
  ${mist.length?`<h2 class="sec">Son hataların</h2><div class="wlist rv-mlist">${mist.sort((a,b)=>b[1].t-a[1].t).slice(0,25).map(([id])=>`<div class="wrow"><span class="t">${esc(label(id))}</span></div>`).join('')}</div>`:''}`;
  $('#rm').onclick=startMistakes;$('#rd').onclick=()=>startItems(due.map(x=>x[0]),'Akıllı tekrar');
}

/* ---------- plan ---------- */
function vPlan(view){
  const fd=dn(finalDate())-dn(),now=dn();
  const long=s=>pdate(s).toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
  const dayLi=([d,t,items,tops])=>{const n=dn(d);const ex=D.exams.find(e=>e[1]===d);const dt=pdate(d);const btn=tops.length||/hafta/i.test(items.join(' '));
    return `<li class="pl-d ${n===now?'today':n<now?'past':''} ${ex?'exam':''}"><div class="pl-date"><small>${TRD[dt.getDay()]}</small><b>${dt.getDate()}</b><small>${TRM[dt.getMonth()]}</small></div><div class="pl-body"><div class="pl-t"><b>${esc(t)}</b>${n===now?'<span class="pl-tag">Bugün</span>':n===now+1?'<span class="pl-tag soon">Yarın</span>':''}</div><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${btn?`<button class="b3 ${n===now?'g':'w'} sm" data-day="${d}">${n===now?'Bugünün dersini başlat':'Bu günün dersi'}</button>`:''}</div></li>`};
  const past=D.dayplan.filter(x=>dn(x[0])<now),next=D.dayplan.filter(x=>dn(x[0])>=now);
  const cw=curWeek();
  view.innerHTML=`<div class="vh"><h1>Plan</h1><p>Final 1’e kadar her günün konuları ve kelime haftaları; altta sınav takvimi ve 15 haftalık syllabus.</p></div>
  <div class="pl-hero"><div class="pl-hh"><div><small>Final 1 · ${esc(long(finalDate()))}</small><div class="big">${fd<=0?(fd===0?'Bugün':'Bitti'):fd===1?'Yarın':fd+' gün'}</div><p>${fd===1?'Bu gece kısa tekrar, sonra erken uyku.':fd>1?'Her gün planın bir kartı.':'Kolay gelsin!'}</p></div>${simit(fd<=2?'think':'cheer',84)}</div>
   <ol class="pl-track">${D.exams.map(e=>{const n=dn(e[1]);return `<li class="${n<now?'past':n===now?'now':''} ${e[1]===finalDate()?'fin':''}"><i></i><b>${pdate(e[1]).getDate()} ${TRM[pdate(e[1]).getMonth()]}</b><span>${esc(e[0])}</span><small>${n<now?'geçti':n===now?'bugün':(n-now)+' gün'}</small></li>`}).join('')}</ol></div>
  <h2 class="sec">Günlük plan</h2>
  ${past.length?`<details class="pl-past"><summary>Geçen günler <small>${past.length} gün · ${fmt(past[0][0])}–${fmt(past[past.length-1][0])}</small></summary><ol class="pl-tl">${past.map(dayLi).join('')}</ol></details>`:''}
  <ol class="pl-tl">${next.map(dayLi).join('')}</ol>
  <h2 class="sec">15 haftalık syllabus</h2><div class="pl-weeks">${UNITS.map(u=>`<details class="pl-w ${u===cw?'cur':''}" ${u===cw?'open':''}><summary><span class="pl-wn">H${esc(u.w.n)}</span><span class="pl-ws"><b>${esc(u.w.d)}${u===cw?' <small>bu hafta</small>':''}</b>${u.w.exam?`<span class="k-ex">${esc(u.w.exam)}</span>`:''}</span></summary><div class="pl-wb"><div><small>P1A · kitap, gramer, okuma, writing</small><p>${esc(u.w.a.t)}</p></div><div><small>P1B · okuma ve listening</small><p>${esc(u.w.b.t)}</p></div></div></details>`).join('')}</div>`;
  view.onclick=e=>{const b=e.target.closest('[data-day]');if(!b)return;const day=D.dayplan.find(x=>x[0]===b.dataset.day);
    const weeks=[];day[2].join(' ').replace(/hafta (\d+)(?:–(\d+))?/gi,(_,a,c)=>{for(let i=+a;i<=+(c||a);i++)weeks.push(Math.max(2,i))});
    startCustom({topics:day[3],weeks:[...new Set(weeks)],n:15,types:['mc','tf','type','order','match']},day[1])};
}

/* ---------- profil ---------- */
function vProfile(view){
  const tot=Object.values(S.xp).reduce((a,b)=>a+b,0),its=Object.values(S.items);
  const c=its.reduce((s,i)=>s+i.c,0),w=its.reduce((s,i)=>s+i.w,0);
  const words=D.cards.filter(x=>mast(x.key)>=2/3).length;
  const start=new Date();start.setDate(start.getDate()-34-((start.getDay()+6)%7)+6);
  const cells=[];for(let i=0;i<35;i++){const d=new Date(start);d.setDate(start.getDate()+i);const x=S.xp[dstr(d)]||0;cells.push(`<i class="${x>=40?'l3':x>=20?'l2':x?'l1':''}" title="${dstr(d)}${x?' · çalıştın':''}"></i>`)}
  view.innerHTML=`<div class="vh"><div class="row">${simit('happy',72)}<div><h1>${esc(S.name||'Profil')}</h1><p>${S.lessons} ders bitirdin</p></div></div></div>
  <div class="kpis"><div class="kpi"><span style="color:var(--blue)">${I.book.replace(/26/g,'24')}</span><div><b>${D.topics.filter(x=>x.qs.reduce((s,q)=>s+mast(q.id),0)/x.qs.length>=.67).length}/${D.topics.length}</b><small>oturan konu</small></div></div>
   <div class="kpi"><span style="color:var(--green)">${I.check.replace(/34/g,'24')}</span><div><b>%${c+w?Math.round(c/(c+w)*100):0}</b><small>doğruluk</small></div></div><div class="kpi"><span style="color:var(--blue)">${I.cards.replace(/26/g,'24')}</span><div><b>${words}</b><small>oturan kelime</small></div></div></div>
  <h2 class="sec">Çalıştığın günler</h2><div class="card"><div class="heat">${['Pt','Sa','Ça','Pe','Cu','Ct','Pz'].map(d=>`<small class="mute" style="text-align:center;font-weight:900">${d}</small>`).join('')}${cells.join('')}</div></div>
  <h2 class="sec">Ayarlar</h2><div class="card" style="display:grid;gap:16px">
   <label class="field">Adın (sınıf oyununda da kullanılır)<input id="pn" value="${esc(S.name)}" maxlength="18" autocomplete="off"></label>
   <div class="row"><button class="chip" id="psnd" aria-pressed="${S.sound}">Ses efektleri</button>${canSpeak?`<button class="chip" id="prate" aria-pressed="${S.rate<.9}">Yavaş telaffuz</button>`:''}</div></div>
  <h2 class="sec">İlerlemeni taşı</h2><div class="card" style="display:grid;gap:12px"><p class="mute">İlerlemen sadece bu tarayıcıda duruyor. Başka cihaza geçmek için kodu kopyala, orada yapıştır.</p>
   <div class="row"><button class="b3 w sm" id="pexp">Kodu kopyala</button><button class="b3 w sm" id="pimp">Kod yapıştır</button><button class="b3 ghost sm" id="preset" style="--t:var(--red)">Sıfırla</button></div><textarea id="pcode" rows="3" hidden placeholder="Kodu buraya yapıştır"></textarea><button class="b3 sm" id="pload" hidden>Yükle</button></div>`;
  $('#pn').onchange=e=>{S.name=e.target.value.trim().slice(0,18);save();try{sessionStorage.setItem('p1arena-name',S.name);localStorage.setItem('p1arena-name',S.name)}catch(_){}};
  view.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.goal){S.goal=+b.dataset.goal;save();render()}
    if(b.id==='psnd'){S.sound=!S.sound;save();render()}
    if(b.id==='prate'){S.rate=S.rate<.9?.9:.7;save();render()}
    if(b.id==='pexp'){const code=btoa(unescape(encodeURIComponent(JSON.stringify(S))));(navigator.clipboard?navigator.clipboard.writeText(code):Promise.reject()).then(()=>toast('Kod kopyalandı')).catch(()=>{const t=$('#pcode');t.hidden=false;t.value=code;t.select()})}
    if(b.id==='pimp'){$('#pcode').hidden=false;$('#pload').hidden=false;$('#pcode').value='';$('#pcode').focus()}
    if(b.id==='pload'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#pcode').value.trim()))));if(!o.items)throw 0;S=Object.assign({},DEF,o);save();toast('İlerleme yüklendi');render()}catch(_){toast('Kod okunamadı')}}
    if(b.id==='preset')confirmBox('Tüm ilerleme silinsin mi?','Kelime ve konu ustalığın, hataların sıfırlanır. Geri alınamaz.','Sil',()=>{S=Object.assign({},DEF,{ob:true,name:S.name});save();render()});
  };
}

/* ================= katmanlar ================= */
function sheet(html){const l=$('#layer');l.innerHTML=`<div class="sheet"><div class="in">${html}</div></div>`;const sh=$('.sheet',l);sh.onclick=e=>{if(e.target===sh||e.target.closest('[data-close]'))l.innerHTML=''}}
function confirmBox(t,p,ok,fn){const l=$('#layer');l.innerHTML=`<div class="modal"><div class="card"><h3>${esc(t)}</h3><p class="mute">${esc(p)}</p><div class="row" style="justify-content:flex-end"><button class="b3 w sm" data-n>Vazgeç</button><button class="b3 r sm" data-y>${esc(ok)}</button></div></div></div>`;
  $('[data-n]',l).onclick=()=>l.innerHTML='';$('[data-y]',l).onclick=()=>{l.innerHTML='';fn()}}
function chestFx(t,s){const l=$('#layer');l.innerHTML=`<div class="modal"><div class="card" style="text-align:center;justify-items:center">${I.chestOpen.replace('width="46" height="40"','width="120" height="104"')}<h3>${esc(t)}</h3><b style="font-size:30px;color:var(--gold-d)">${esc(s)}</b><button class="b3 full" data-ok>Harika</button></div></div>`;snd.win();$('[data-ok]',l).onclick=()=>l.innerHTML=''}

/* ---------- kartlar ---------- */
function flashcards(cards,title){
  let list=M.shuffle(cards).slice(0,60),i=0,ok=0,drawn=false;const l=$('#layer');prefetch(list.map(c=>c.w));
  const draw=()=>{if(i>=list.length){l.innerHTML=`<div class="lesson still"><div></div><div class="lbody"><div class="fin">${simit('cheer',140)}<h1>Kartlar bitti</h1><p class="mute">${ok} / ${list.length} kelimeyi bildin. Bilmediklerin tekrar listene eklendi.</p><button class="b3 full" data-x>Tamam</button></div></div><div></div></div>`;$('[data-x]',l).onclick=()=>{l.innerHTML='';render()};return}
    const c=list[i];
    l.innerHTML=`<div class="lesson${drawn?' still':''}"><div class="lhead"><button class="x" data-x aria-label="Kapat">${I.x}</button><div class="bar lprog"><i style="width:${i/list.length*100}%"></i></div><span class="combo" style="color:var(--mute)">${i+1}/${list.length}</span></div>
    <div class="lbody"><div class="lin"><span class="qtag">${esc(title)}</span><div class="flash${drawn?' nextc':''}"><div class="fc" id="fc"><div><span class="w">${esc(c.w)}</span>${ipa(c.w)}<span class="mute">${esc(c.p)}</span>${canSpeak?`<button class="spk" data-say aria-label="Dinle">${I.spk}</button>`:''}<small class="mute">Çevirmek için dokun</small></div>
      <div class="back"><b style="font-size:24px">${esc(c.t)}</b>${c.F.length?`<div class="forms" style="justify-content:center">${c.F.map(([k,w])=>`<span><b>${esc(M.FL[k]||k)}</b>${esc(w)}</span>`).join('')}</div>`:''}${c.e?`<span class="ex">${esc(c.e)}</span>`:''}</div></div></div></div></div>
    <div class="lfoot"><div class="in"><button class="b3 r" data-k="0" style="flex:1">Tekrar</button><button class="b3 g" data-k="1" style="flex:1">Biliyorum</button></div></div></div>`;
    drawn=true;
    $('#fc').onclick=e=>{if(e.target.closest('[data-say]')){say(c.w);return}$('#fc').classList.toggle('flip')};
    $('[data-x]',l).onclick=()=>{save();l.innerHTML='';render()};
    $$('[data-k]',l).forEach(b=>b.onclick=()=>{const k=+b.dataset.k;rec(c.key,!!k);if(k){ok++;snd.ok()}else{snd.no();list.push(c)}i++;save();draw()});
  };draw();
}

/* ================= DERS MOTORU ================= */
let L=null;
const PRAISE=['Harika!','Süper!','Aynen öyle!','Çok iyi!','Mükemmel!','Doğru!'];
function startTopic(id,nodeId){const qs=M.build({topics:[id],n:10,types:['mc','tf','type','order'],focus});lesson(qs,{title:D.topic[id].t.split(' · ')[0],node:nodeId,kind:'g'})}
function startVocab(cards,nodeId,title){
  const sorted=M.shuffle(cards).sort((a,b)=>(item(a.key)?item(a.key).b+1:0)-(item(b.key)?item(b.key).b+1:0)+(focus(b.key)-focus(a.key))*.5);
  const pick=sorted.slice(0,8);const fresh=pick.filter(c=>!item(c.key)).slice(0,3);
  const qs=[];fresh.forEach(c=>{const q=M.vq(c,'en',cards);if(q){q.learn=true;qs.push(q)}});
  if(pick.length>=4)qs.push(M.matchQ(M.shuffle(pick).slice(0,5)));
  const types=['mc','tf','type','order'];if(canSpeak)types.push('listen');
  qs.push(...M.build({cards:pick,n:Math.max(6,12-qs.length),types,focus}));
  lesson(qs,{title,node:nodeId,kind:'v'});
}
function startCustom(sel,title,nodeId){
  const types=(sel.types||[]).filter(t=>t!=='match'&&(t!=='listen'||canSpeak));
  let qs=M.build(Object.assign({},sel,{types,focus}));
  if((sel.types||[]).includes('match')&&sel.weeks&&sel.weeks.length){const p=M.cardPool(sel).filter(c=>!c.skip);if(p.length>=5){qs.splice(Math.min(3,qs.length),0,M.matchQ(M.shuffle(p).sort((a,b)=>focus(b.key)-focus(a.key)).slice(0,5)));qs=qs.slice(0,sel.n)}}
  if(!qs.length){toast('Bu seçimle soru çıkmadı');return}
  lesson(qs,{title,node:nodeId,kind:'r'});
}
function qFor(id){
  if(/^[wt]:/.test(id))return wqFor(id);
  if(id[0]==='v'){const c=D.cards[+id.slice(1)];if(!c)return null;const t=M.pick(['en','tr','gap','spell','tf']);return M.vq(c,t)||M.vq(c,'en')}
  const [,tid,j]=id.split(':');const t=D.topic[tid];if(!t||!t.qs[+j])return null;const q=t.qs[+j];return M.gq(q,t,M.pick(['mc','mc','tf','type','order']))||M.gq(q,t,q.t==='in'?'type':'mc');
}
function startItems(ids,title){const qs=M.shuffle(ids).slice(0,15).map(qFor).filter(Boolean);if(!qs.length){toast('Tekrar edilecek bir şey yok');return}lesson(qs,{title,kind:'r'})}
function startMistakes(){startItems(Object.entries(S.items).filter(([,it])=>it.w&&it.b===0).sort((a,b)=>b[1].t-a[1].t).map(x=>x[0]),'Hatalarını düzelt')}

function lesson(qs,meta){
  qs=qs.filter(Boolean);if(!qs.length){toast('Soru üretilemedi');return}
  prefetch(qs.map(q=>q.say).filter(Boolean));
  L={qs,meta,i:0,total:qs.length,okN:0,wrongN:0,combo:0,maxCombo:0,t0:Date.now(),xp0:xpToday(),state:'ask',ans:null,fixed:0,fresh:0,typeOk:0,orderOk:0,noListen:false};
  speechSynthesis&&speechSynthesis.getVoices&&speechSynthesis.getVoices();
  $('#layer').innerHTML=`<div class="lesson" id="les" role="dialog" aria-label="Ders"><div class="lhead"><button class="x" id="lx" aria-label="Dersi kapat">${I.x}</button><div class="bar lprog"><i id="lp" style="width:0"></i></div><span class="combo" id="lc"></span></div><div class="lbody"><div class="lin" id="lq"></div></div><div class="lfoot" id="lf"></div></div>`;
  $('#lx').onclick=()=>{if(L.okN+L.wrongN===0){closeLesson();return}confirmLeave()};
  document.addEventListener('keydown',keys);
  showQ();
}
function confirmLeave(){const les=$('#les');les.insertAdjacentHTML('beforeend',`<div class="modal" id="leave"><div class="card" style="text-align:center;justify-items:center">${simit('sad',110)}<h3>Gidiyor musun?</h3><p class="mute">Bu dersteki ilerlemen kaydedilmeyecek, ama doğru bildiğin sorular tekrar listene işlendi.</p><button class="b3 full" id="stay">Devam et</button><button class="b3 ghost full" id="go" style="--t:var(--red)">Dersten çık</button></div></div>`);
  $('#stay').onclick=()=>$('#leave').remove();$('#go').onclick=()=>{save();closeLesson()}}
function closeLesson(){document.removeEventListener('keydown',keys);$('#layer').innerHTML='';L=null;render()}
function keys(e){if(!L||$('#leave'))return;const tag=(e.target.tagName||'').toLowerCase();
  if(e.key==='Enter'){const b=$('#lmain');if(b&&!b.disabled){e.preventDefault();b.click()}return}
  if(tag==='input'||tag==='textarea')return;
  const n=parseInt(e.key);if(n>=1&&n<=9){const o=$$('#lq .opt,#lq .tok:not(.ghost)')[n-1];if(o&&L.state==='ask')o.click()}}
function prog(){$('#lp').style.width=(Math.min(L.okN,L.total)/L.total*100)+'%';$('#lc').innerHTML=`${Math.min(L.okN,L.total)}/${L.total}`}

function foot(mode,data){
  const f=$('#lf');f.className='lfoot'+(mode==='ok'?' ok':mode==='no'?' no':'');
  if(mode==='ask'){f.innerHTML=`<div class="in"><button class="b3 w skip" id="lskip">Atla</button><button class="b3 g" id="lmain" disabled>Kontrol et</button></div>`;$('#lskip').onclick=()=>check(true);$('#lmain').onclick=()=>check(false)}
  else if(mode==='cont'){f.innerHTML=`<div class="in"><span></span><button class="b3 g" id="lmain">Devam et</button></div>`;$('#lmain').onclick=next}
  else{const ok=mode==='ok';f.innerHTML=`<div class="in"><div class="verdict"><span class="vi">${ok?I.check:I.x.replace(/22/g,'30')}</span><div><h3>${ok?esc(data.title||M.pick(PRAISE)):(data.body&&data.body.includes('wcard')?'Yanlış, doğrusu:':'Doğru cevap:')}</h3>${data.body?`<p>${data.body}</p>`:''}</div></div><button class="b3 ${ok?'g':'r'}" id="lmain">Devam et</button></div>`;$('#lmain').onclick=next;setTimeout(()=>$('#lmain')&&$('#lmain').focus(),50)}
}
const ready=v=>{const b=$('#lmain');if(b)b.disabled=!v};
const fmtS=s=>esc(s).replace(/_{3,}/g,'<span class="gap">&nbsp;</span>');

function showQ(){
  if(L.i>=L.qs.length)return finish();
  let q=L.qs[L.i];
  if(q.t==='listen'&&(L.noListen||!canSpeak)){q=L.qs[L.i]=Object.assign({},q,{t:'mc',p:'İngilizcesi hangisi?',s:M.D.cards[q.src.c].t})}
  L.q=q;L.state='ask';L.ans=null;prog();
  const box=$('#lq');box.style.animation='none';box.offsetWidth;box.style.animation='up .25s ease-out';
  const tag=q.t==='intro'||q.learn?'Yeni kelime':q.retry?'Önceki hata':(q.topic?esc(q.topic.split(' · ')[0]):'');
  const tagH=tag?`<span class="qtag" style="${q.retry?'color:var(--red-t)':''}">${q.t==='intro'||q.learn?I.star.replace(/34/g,'20'):''}${tag}</span>`:'';
  if(q.t==='intro'){const c=q.c;
    box.innerHTML=`${tagH}<div class="intro"><div class="row" style="justify-content:space-between"><span><span class="w">${esc(c.w)}</span>${ipa(c.w)}</span>${canSpeak?`<button class="spk" data-say aria-label="Dinle">${I.spk}</button>`:''}</div><span class="mute" style="font-weight:800">${esc(c.p)}</span><b style="font-size:22px">${esc(c.t)}</b>${c.F.length?`<div class="forms">${c.F.map(([k,w])=>`<span><b>${esc(M.FL[k]||k)}</b>${esc(w)}</span>`).join('')}</div>`:''}${c.e?`<span class="ex" style="font-size:17px">${esc(c.e)}</span>`:''}</div>`;
    const sb=$('[data-say]',box);if(sb){sb.onclick=()=>say(c.w);say(c.w)}
    foot('cont');return}
  foot('ask');
  const qp=`<h2 class="qp">${esc(q.p)}</h2>`;
  const speech=q.s?`<div class="qs">${simit(q.t==='tf'?'think':'n',86)}<div class="speech">${fmtS(q.s)}${q.say&&canSpeak&&q.t==='mc'&&q.p==='Anlamı ne?'?` <button class="spk" data-say style="vertical-align:middle;margin-left:6px" aria-label="Dinle">${I.spk}</button>`:''}</div></div>`:'';
  if(q.t==='mc'||q.t==='listen'){
    const lis=q.t==='listen'?`<div class="row" style="justify-content:center;gap:16px"><button class="bigspk" data-say aria-label="Dinle">${I.spk.replace(/24/g,'44')}</button><button class="spk" data-slow aria-label="Yavaş dinle" style="width:56px;height:56px">${I.slow}</button></div>`:'';
    box.innerHTML=`${tagH}${qp}${speech}${lis}<div class="opts">${q.o.map((o,k)=>`<button class="opt" data-k="${k}" aria-pressed="false"><span class="k">${k+1}</span><span>${esc(o)}</span></button>`).join('')}</div>${q.t==='listen'?'<button class="b3 ghost sm" id="nolis" style="justify-self:center">Şimdi dinleyemem</button>':''}`;
    $$('.opt',box).forEach(b=>b.onclick=()=>{if(L.state!=='ask')return;snd.tap();$$('.opt',box).forEach(x=>x.setAttribute('aria-pressed',x===b));L.ans=+b.dataset.k;ready(true)});
    if(q.t==='listen'){say(q.say);$('[data-say]',box).onclick=()=>say(q.say);$('[data-slow]',box).onclick=()=>say(q.say,true);$('#nolis').onclick=()=>{L.noListen=true;showQ()}}
    else{const sb=$('[data-say]',box);if(sb)sb.onclick=()=>say(q.say)}
  }else if(q.t==='tf'){
    box.innerHTML=`${tagH}${qp}${speech}<div class="opts two">${q.o.map((o,k)=>`<button class="opt tfbtn" data-k="${k}" aria-pressed="false"><span style="font-size:22px">${k?'✕':'✓'} ${esc(o)}</span></button>`).join('')}</div>`;
    $$('.opt',box).forEach(b=>b.onclick=()=>{if(L.state!=='ask')return;snd.tap();$$('.opt',box).forEach(x=>x.setAttribute('aria-pressed',x===b));L.ans=+b.dataset.k;ready(true)});
  }else if(q.t==='type'){
    box.innerHTML=`${tagH}${qp}${speech}<input class="typebox" id="ti" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Cevabını yaz" enterkeyhint="done">${q.hint?`<p class="hint">${esc(q.hint)}</p>`:''}`;
    const ti=$('#ti');ti.oninput=()=>{L.ans=ti.value;ready(ti.value.trim().length>0)};setTimeout(()=>ti.focus(),60);
  }else if(q.t==='order'){
    const toks=M.shuffle(q.toks.map((t,i)=>({t,i})));L.ans=[];
    box.innerHTML=`${tagH}${qp}${q.hint?`<p class="hint">Anahtar kelime: <b style="color:var(--blue)">${esc(q.hint)}</b></p>`:''}<div class="answer-line" id="al"></div><div class="bank" id="bk">${toks.map((x,k)=>`<button class="tok" data-k="${k}">${esc(x.t)}</button>`).join('')}</div>`;
    const al=$('#al'),bk=$('#bk');
    bk.onclick=e=>{const b=e.target.closest('.tok');if(!b||L.state!=='ask'||b.classList.contains('ghost'))return;snd.tap();const k=+b.dataset.k;b.classList.add('ghost');L.ans.push(k);
      const nb=document.createElement('button');nb.className='tok';nb.textContent=toks[k].t;nb.dataset.k=k;al.append(nb);ready(L.ans.length===toks.length)};
    al.onclick=e=>{const b=e.target.closest('.tok');if(!b||L.state!=='ask')return;snd.tap();const k=+b.dataset.k;L.ans.splice(L.ans.indexOf(k),1);b.remove();$(`.tok[data-k="${k}"]`,bk).classList.remove('ghost');ready(L.ans.length===toks.length)};
    L.toks=toks;
  }else if(q.t==='match'){
    const left=M.shuffle(q.pairs.map((p,i)=>[p[0],i])),right=M.shuffle(q.pairs.map((p,i)=>[p[1],i]));let selL=null,selR=null,done=0,bad=new Set();
    box.innerHTML=`${tagH}${qp}<div class="mgrid"><div class="col">${left.map(([t,i])=>`<button class="mt" data-s="l" data-i="${i}">${esc(t)}</button>`).join('')}</div><div class="col">${right.map(([t,i])=>`<button class="mt" data-s="r" data-i="${i}">${esc(t)}</button>`).join('')}</div></div>`;
    $('#lskip').style.visibility='hidden';
    box.onclick=e=>{const b=e.target.closest('.mt');if(!b||b.classList.contains('done'))return;snd.tap();
      if(b.dataset.s==='l'){selL=b;$$('[data-s=l]',box).forEach(x=>x.setAttribute('aria-pressed',x===b))}else{selR=b;$$('[data-s=r]',box).forEach(x=>x.setAttribute('aria-pressed',x===b))}
      if(selL&&selR){const a=selL,c=selR;selL=selR=null;
        if(a.dataset.i===c.dataset.i){[a,c].forEach(x=>{x.classList.add('good');x.setAttribute('aria-pressed','false')});snd.ok();setTimeout(()=>[a,c].forEach(x=>{x.classList.remove('good');x.classList.add('done')}),350);done++;
          if(done===q.pairs.length){q.pairs.forEach((p,i)=>rec(p[2],!bad.has(i)));const okAll=!bad.size;L.okN++;if(okAll){L.combo++;L.maxCombo=Math.max(L.maxCombo,L.combo)}else{L.wrongN++;L.combo=0}L.state='done';prog();setTimeout(()=>foot('ok',{title:okAll?'Hepsi eşleşti!':'Tamamlandı',body:okAll?'':'Karıştırdıkların tekrar listene eklendi.'}),380)}}
        else{bad.add(+a.dataset.i);bad.add(+c.dataset.i);[a,c].forEach(x=>{x.classList.add('bad');x.setAttribute('aria-pressed','false')});snd.no();setTimeout(()=>[a,c].forEach(x=>x.classList.remove('bad')),400)}}};
  }
}
function check(skip){
  if(L.state!=='ask')return;const q=L.q;let ok=false,body='',title='';
  if(q.t==='mc'||q.t==='listen'||q.t==='tf'){ok=!skip&&L.ans===q.a;$$('#lq .opt').forEach((b,k)=>{b.disabled=true;if(k===q.a)b.classList.add('ok');else if(k===L.ans)b.classList.add('no')});
    body=ok?(q.t==='tf'&&q.w?esc(q.w):''):(q.t==='tf'?`<b>${esc(q.o[q.a])}</b>${q.w?' · '+esc(q.w):''}`:`<b>${esc(q.o[q.a])}</b>${q.w&&q.src.kind==='g'?' · '+esc(q.w):''}`)}
  else if(q.t==='type'){const r=skip?'no':M.checkType(L.ans,q.ans);ok=r!=='no';$('#ti').disabled=true;
    if(r==='typo'){title='Neredeyse!';body=`Küçük bir yazım hatası var: <b>${esc(q.ans[0])}</b>`}else if(!ok)body=`<b>${esc(q.ans[0])}</b>${q.w&&q.src.kind==='g'?' · '+esc(q.w):''}`;
    if(ok)L.typeOk++}
  else if(q.t==='order'){const got=(L.ans||[]).map(k=>L.toks[k].t).join(' ');ok=!skip&&M.norm(got)===M.norm(q.toks.join(' '));if(!ok)body=`<b>${esc(q.toks.join(' '))}</b>`;if(ok)L.orderOk++}
  if(q.src&&q.src.kind==='v'&&title!=='Neredeyse!'){const c=D.cards[q.src.c];if(c){const bt=M.norm(body.replace(/<[^>]+>/g,'').split(' · ')[0]);const keep=!ok&&bt&&!M.norm(c.w+' '+c.t).includes(bt)?body+'<br>':'';body=keep+`<span class="wcard"><b>${esc(c.w)}</b>${ipa(c.w)}<span>${esc(c.t)}</span>${c.e&&(q.learn||!ok)?`<i>${esc(c.e)}</i>`:''}</span>`;if(q.learn||!ok)setTimeout(()=>say(c.w),ok?350:600)}}
  L.state='done';
  const r=rec(q.item,ok);if(r.fix)L.fixed++;if(r.fresh&&q.src&&q.src.kind==='v')L.fresh++;
  if(ok){L.okN++;L.combo++;L.maxCombo=Math.max(L.maxCombo,L.combo);snd.ok();}
  else{L.wrongN++;L.combo=0;snd.no();if(!q.retry){L.qs.push(Object.assign({},q,{retry:true}))}}
  prog();foot(ok?'ok':'no',{title,body});
}
function burst(t){const b=document.createElement('div');b.className='burst';b.textContent=t;document.body.append(b);setTimeout(()=>b.remove(),1400)}
function next(){if(L.q&&L.q.t==='intro'){L.okN++}L.i++;showQ()}

function finish(){
  document.removeEventListener('keydown',keys);
  const secs=Math.round((Date.now()-L.t0)/1000),acc=L.okN+L.wrongN?Math.round((L.okN-Math.min(L.okN,L.wrongN*0))/(L.okN+L.wrongN)*100):100;
  const perfect=L.wrongN===0;
  const xp=10+(perfect?5:0)+Math.floor(L.maxCombo/5)*2+(L.meta.kind==='r'?5:0);
  const first=L.xp0===0;
  let qDone=false;
  addXP(xp);S.lessons++;
  qDone=qev('lesson')||qDone;if(L.meta.kind==='g')qDone=qev('glesson')||qDone;if(perfect)qDone=qev('perfect')||qDone;
  qDone=qev('combo',L.maxCombo)||qDone;if(L.fixed)qDone=qev('fix',L.fixed)||qDone;if(L.fresh)qDone=qev('fresh',L.fresh)||qDone;if(L.typeOk)qDone=qev('type',L.typeOk)||qDone;if(L.orderOk)qDone=qev('order',L.orderOk)||qDone;
  if(L.meta.node&&L.meta.node[0]==='r')S.done[L.meta.node]=(S.done[L.meta.node]||0)+1;
  S.best=Math.max(S.best,streak());save();
  const st=streak();
  const tile=(c,t,v,ic)=>`<div class="tile" style="--c:${c}"><small>${t}</small><b>${ic}${v}</b></div>`;
  const screens=[];
  screens.push(`<div class="fin">${simit(perfect?'cheer':'happy',150)}<h1>${perfect?'Hatasız bitirdin!':'Ders bitti'}</h1><p class="mute">${esc(L.meta.title||'')}</p>
   <div class="tiles">${tile('var(--gold)','Doğru',L.okN-(L.qs.filter(q=>q.t==='intro').length),'')}${tile('var(--green)','Doğruluk','%'+acc,'')}${tile('var(--blue)','Süre',Math.floor(secs/60)+':'+pad(secs%60),'')}</div>
   ${L.wrongN?'<p class="mute">Yanlış yaptıkların Tekrar sekmesine eklendi.</p>':''}</div>`);
  let si=0;const lq=$('#lq');
  const step=()=>{if(si>=screens.length){closeLesson();return}lq.innerHTML=screens[si];lq.style.animation='none';lq.offsetWidth;lq.style.animation='up .3s ease-out';si++;
    const f=$('#lf');f.className='lfoot';f.innerHTML=`<div class="in"><span></span><button class="b3 g" id="lmain">Devam et</button></div>`;$('#lmain').onclick=step;$('#lmain').focus()};
  $('#lp').style.width='100%';$('#lc').innerHTML='';snd.win();step();
  document.addEventListener('keydown',function k(e){if(!$('#lmain')){document.removeEventListener('keydown',k);return}if(e.key==='Enter'){e.preventDefault();$('#lmain').click()}});
}

/* ================= açılış (funboarding) ================= */
function onboarding(){
  let step=0;const l=$('#layer');const data={name:S.name,goal:30};
  const steps=[
    ()=>({m:'cheer',say:'Selam! Ben Simit, Boğaz\'ın en çalışkan martısı. Final 1\'e kadar seninle her gün biraz çalışacağız.',body:'',ok:'Hadi başlayalım'}),
    ()=>({m:'n',say:'Sana ne diye seslenelim? Sınıf oyununda da bu adı kullanırız.',body:`<input class="typebox" id="obn" maxlength="18" value="${esc(data.name)}" placeholder="Adın" autocomplete="off">`,ok:'Devam et'}),
    ()=>({m:'think',say:'Günde ne kadar çalışmak istersin? Her ders yaklaşık 10 XP.',body:`<div class="choice">${[[20,'Rahat','günde 2 ders'],[30,'Normal','günde 3 ders'],[50,'Ciddi','günde 5 ders'],[80,'Final modu','günde 8 ders']].map(([n,t,s])=>`<button class="opt" data-g="${n}" aria-pressed="${data.goal===n}"><span class="k" style="width:auto;padding:0 6px;border:0;color:var(--gold-d)">${n}</span><span>${t} <small class="mute">· ${s}</small></span></button>`).join('')}</div>`,ok:'Devam et'}),
    ()=>({m:'happy',say:'Nereden başlayalım?',body:`<div class="choice"><button class="opt" data-s="week" aria-pressed="false"><span class="k">${I.cal.replace(/26/g,'18')}</span><span>Bu haftanın konusu<br><small class="mute">${esc(curWeek().w.a.g.map(g=>D.topic[g]&&D.topic[g].t.split(' · ')[0]).filter(Boolean).join(', '))}</small></span></button><button class="opt" data-s="start" aria-pressed="false"><span class="k">1</span><span>En baştan<br><small class="mute">be, present simple, çoğullar</small></span></button><button class="opt" data-s="mix" aria-pressed="false"><span class="k">${I.flag.replace(/22/g,'18')}</span><span>Final karması<br><small class="mute">Hafta 1–13'ten karışık 12 soru, nerede olduğunu gör</small></span></button></div>`,ok:'Başla'})
  ];
  const draw=()=>{const s=steps[step]();
    l.innerHTML=`<div class="ob"><div class="lhead"><button class="x" id="obx" aria-label="Geç" style="${step?'':'visibility:hidden'}">‹</button><div class="bar lprog"><i style="width:${(step+1)/steps.length*100}%"></i></div><span></span></div>
    <div class="lbody"><div class="lin"><div class="say">${simit(s.m,step?110:150)}<div class="speech">${esc(s.say)}</div></div>${s.body}</div></div>
    <div class="lfoot"><div class="in"><span></span><button class="b3 g" id="obok" ${step===3?'disabled':''}>${s.ok}</button></div></div></div>`;
    const ob=$('.ob',l);
    $('#obx').onclick=()=>{step=Math.max(0,step-1);draw()};
    let start=null;
    ob.onclick=e=>{const g=e.target.closest('[data-g]');if(g){data.goal=+g.dataset.g;$$('[data-g]',ob).forEach(x=>x.setAttribute('aria-pressed',x===g));snd.tap()}
      const st=e.target.closest('[data-s]');if(st){start=st.dataset.s;$$('[data-s]',ob).forEach(x=>x.setAttribute('aria-pressed',x===st));$('#obok').disabled=false;snd.tap()}};
    const n=$('#obn');if(n){n.focus();n.oninput=()=>data.name=n.value.trim()}
    $('#obok').onclick=()=>{snd.tap();if(step<steps.length-1){step++;draw();return}
      S.name=data.name.slice(0,18);S.goal=data.goal;S.ob=true;save();try{localStorage.setItem('p1arena-name',S.name)}catch(_){}l.innerHTML='';render();
      if(start==='week'){const g=curWeek().w.a.g.find(g=>D.topic[g]);startTopic(g,'g-'+g)}else if(start==='start')startTopic('be','g-be');
      else startCustom({topics:D.topics.filter(t=>Math.min(...t.w)<=13).map(t=>t.id),weeks:[2,3,4,5,6,7,8,9,10,11,12,13],n:12,types:['mc','tf']},'Final karması')};
  };draw();
}

/* ================= başlat ================= */
M.load('').then(d=>{D=d;buildPath();render()}).catch(err=>{$('#view').innerHTML=`<div class="card" style="margin-top:40px;text-align:center;display:grid;gap:12px;justify-items:center">${simit('sad',100)}<h2>Veriler yüklenemedi</h2><p class="mute">${esc(err.message)} · Sayfayı yenilemeyi dene.</p></div>`});
