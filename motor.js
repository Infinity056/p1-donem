/* P1 soru motoru — uygulama ve sınıf oyunu birlikte kullanır.
   Veri: data/veri.json (haftalar, konular, plan) + data/kelimeler.json (2154 kart).
   Soru tipleri: mc (çoktan seçmeli), tf (doğru/yanlış), type (yazarak), order (cümle kur),
   match (eşleştir, yalnız uygulama), listen (dinle, yalnız uygulama), intro (yeni kelime kartı). */
(function(root){
'use strict';
const G='___';
const BOOK={hn:'High Note 1',ins:'Insight Pre-Int.',sk:'Skillful L&S 1',mc:'Making Connections 2',bk:'CC Booklet',ek:'Hoca ek materyali'};
const FL={n:'isim',n2:'isim',v:'fiil',adj:'sıfat',adj2:'sıfat',adv:'zarf',p:'kişi',conj:'bağlaç'};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.floor(Math.random()*a.length)];
const firstTr=t=>String(t).split(/[;,]/)[0].trim();
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

/* yazılı cevap karşılaştırma: büyük/küçük harf, noktalama, kısaltmalar */
function norm(s){
  return String(s||'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/[“”"]/g,'')
    .replace(/\bwon't\b/g,'will not').replace(/\bcan't\b/g,'cannot').replace(/\bcan not\b/g,'cannot')
    .replace(/n't\b/g,' not').replace(/'ll\b/g,' will').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/\bi'm\b/g,'i am')
    .replace(/[.!?,;:]+/g,' ').replace(/\s+/g,' ').trim();
}
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
/* 'ok' | 'typo' (1 harf hatası, uzun kelimede kabul) | 'no' */
function checkType(given,answers){
  const g=norm(given);if(!g)return 'no';
  for(const a of answers){if(norm(a)===g)return 'ok'}
  for(const a of answers){const n=norm(a);if(n.length>=6&&lev(n,g)===1)return 'typo'}
  return 'no';
}

let D=null;
function prep(veri,kel){
  const cards=kel.cards.map((c,i)=>{
    const F=(c.f||'').split(';').map(x=>{const k=x.indexOf(':');return k<0?null:[x.slice(0,k).trim(),x.slice(k+1).trim()]}).filter(Boolean);
    const o=c.o.map(x=>[x[0],x[1],x[2],Math.max(x[3],2),x[4]]);
    return Object.assign({},c,{i,F,o,k:Math.max(c.k,2),key:'v'+i,books:[...new Set(o.map(x=>x[0]))],skip:o.every(x=>x[4])});
  });
  const topics=veri.TOPICS.map(t=>Object.assign({},t,{qs:t.qs.map((q,j)=>Object.assign({},q,{id:'g:'+t.id+':'+j}))}));
  D={weeks:veri.WEEKS,exams:veri.EXAMS,dayplan:veri.DAYPLAN,topics,topic:Object.fromEntries(topics.map(t=>[t.id,t])),cards,units:kel.units,secs:kel.secs,book:BOOK};
  return D;
}
async function load(base){
  base=base||'';
  const [v,k]=await Promise.all([fetch(base+'data/veri.json').then(r=>{if(!r.ok)throw new Error('veri '+r.status);return r.json()}),fetch(base+'data/kelimeler.json').then(r=>{if(!r.ok)throw new Error('kelimeler '+r.status);return r.json()})]);
  return prep(v,k);
}
const weekNum=s=>parseInt(String(s).split('–').pop());

/* kart havuzu: {weeks:[2,3], books:['hn'], unit:i} */
function cardPool(f){
  f=f||{};const W=f.weeks&&f.weeks.length?new Set(f.weeks):null,B=f.books&&f.books.length?new Set(f.books):null;
  return D.cards.filter(c=>c.o.some(o=>!o[4]&&(!W||W.has(o[3]))&&(!B||B.has(o[0]))&&(f.unit==null||o[1]===f.unit)));
}

/* ---------- kelime soruları ---------- */
function blankIn(c){
  const ex=c.e;if(!ex)return null;
  const base=c.w.replace(/\s*\(.*?\)\s*/g,' ').split('/')[0].trim();
  if(base.split(' ').length>3)return null;
  const cands=[base].concat(c.F.flatMap(([l,w])=>w.split(',').map(x=>x.replace(/\(.*?\)/g,'').trim()))).filter(x=>x&&x.length>2);
  for(const cand of cands.sort((x,y)=>y.length-x.length)){
    const m=ex.match(new RegExp('\\b('+reEsc(cand)+')(s|es|ed|d|ing)?\\b','i'));
    if(m)return {s:ex.replace(m[0],G),a:m[0]};
  }
  if(!base.includes(' ')&&base.length>3){const m=ex.match(new RegExp('\\b'+reEsc(base.replace(/(e|y)$/,''))+'[a-z]*\\b','i'));if(m)return {s:ex.replace(m[0],G),a:m[0]}}
  return null;
}
function distract(c,P,n,fn){
  const pos=c.p.split('/')[0];
  let src=P.filter(x=>x!==c&&x.p.split('/')[0]===pos);if(src.length<n*2)src=src.concat(D.cards.filter(x=>x!==c&&x.p.split('/')[0]===pos).slice(0,400));
  const out=[],seen=new Set([String(fn(c)).toLowerCase()]);
  const take=arr=>{for(const x of shuffle(arr)){if(out.length>=n)break;const v=fn(x);if(!v)continue;const l=String(v).toLowerCase();if(seen.has(l))continue;seen.add(l);out.push(v)}};
  take(src);if(out.length<n)take(P.length>n*3?P:D.cards.slice(0,600));
  return out;
}
const mcQ=(o,ans,extra)=>{if(o.length<2)return null;const opts=shuffle(o);return Object.assign({t:'mc',o:opts,a:opts.indexOf(ans)},extra)};
const cleanW=w=>w.replace(/\s*\(.*?\)\s*/g,' ').replace(/\s+/g,' ').trim();

const VGEN={
  intro:c=>({t:'intro',c}),
  en:(c,P)=>mcQ([firstTr(c.t),...distract(c,P,3,x=>firstTr(x.t))],firstTr(c.t),{p:'Anlamı ne?',s:c.w,say:c.w}),
  tr:(c,P)=>mcQ([c.w,...distract(c,P,3,x=>x.w)],c.w,{p:'İngilizcesi hangisi?',s:c.t}),
  gap:(c,P)=>{const b=blankIn(c);if(!b)return null;const up=/^[A-Z]/.test(b.a)&&b.s.startsWith(G);
    const cs=w=>up?w.charAt(0).toUpperCase()+w.slice(1):(/^[A-Z][a-z]/.test(w)?w.charAt(0).toLowerCase()+w.slice(1):w);
    return mcQ([b.a,...distract(c,P,3,x=>{const bb=blankIn(x);return cs(bb?bb.a:cleanW(x.w).split(' ')[0])})],b.a,{p:'Boşluğa hangisi gelir?',s:b.s,full:c.e})},
  form:(c)=>{const fs=c.F.filter(([l,w])=>FL[l]&&w);const labs=[...new Set(fs.map(f=>FL[f[0]]))];if(labs.length<2)return null;
    const tg=pick(fs),lab=FL[tg[0]],ans=tg[1].split(',')[0].trim();
    const opts=[...new Set([ans,...fs.filter(f=>FL[f[0]]!==lab).map(f=>f[1].split(',')[0].trim())])].slice(0,4);if(opts.length<2)return null;
    return mcQ(opts,ans,{p:`"${c.w}" kelimesinin ${lab} hali hangisi?`,s:'',w:fs.map(([l,w])=>FL[l]+': '+w).join(' · ')})},
  spell:(c)=>{const w=cleanW(c.w);if(w.length>22)return null;return {t:'type',p:'İngilizcesini yaz',s:c.t,ans:[w,c.w,...(c.a||[])],hint:w.charAt(0)+' '+w.slice(1).replace(/[a-z]/gi,'_').split('').join(' ')}},
  gaptype:(c)=>{const b=blankIn(c);if(!b)return null;return {t:'type',p:'Boşluğu doldur',s:b.s,ans:[b.a],hint:`${c.t} · ${b.a.charAt(0)}…`}},
  tf:(c,P)=>{const real=Math.random()<.5;const tr=real?firstTr(c.t):distract(c,P,1,x=>firstTr(x.t))[0];if(!tr)return null;return {t:'tf',p:'Bu eşleşme doğru mu?',s:`${c.w} = ${tr}`,a:real?0:1,o:['Doğru','Yanlış'],w:`${c.w}: ${c.t}`}},
  order:(c)=>{const e=c.e||'';const toks=e.replace(/\s+/g,' ').trim().split(' ');if(toks.length<4||toks.length>10)return null;return {t:'order',p:'Kelimeleri sıraya koy',s:'',toks,hint:c.w}},
  listen:(c,P)=>mcQ([c.w,...distract(c,P,3,x=>x.w)],c.w,{t:'listen',p:'Duyduğuna dokun',s:'',say:c.w})
};
function vq(c,type,P){const q=VGEN[type](c,P||D.cards);if(!q)return null;q.id=q.id||('v'+c.i+':'+type);q.item=c.key;q.src={kind:'v',c:c.i};if(q.t!=='intro'&&!q.w)q.w=`${c.w} (${c.p}): ${c.t}`+(c.e?` · ${c.e}`:'');return q}
function matchQ(cs){const pairs=cs.slice(0,5).map(c=>[cleanW(c.w),firstTr(c.t),c.key]);return {t:'match',p:'Eşleri bul',pairs,id:'m:'+pairs.map(p=>p[2]).join(','),items:pairs.map(p=>p[2])}}

/* ---------- gramer soruları ---------- */
function gq(q,topic,type){
  const base={item:q.id,src:{kind:'g',t:topic.id},w:q.w||'',topic:topic.t};
  const hasGap=q.s.includes(G);
  if(q.t==='in'){
    if(type==='order'){const full=q.s.replace(G,q.a[0]).replace(/\s*\(.*?\)\s*/,' ');return orderFrom(full,base,q.id)}
    return Object.assign({t:'type',id:q.id+':type',p:'Boşluğu doldur',s:q.s,ans:q.a},base);
  }
  const correct=q.o[q.a];
  if(type==='order'){const full=hasGap?q.s.replace(G,correct):(/[a-z].*\s.*\s/i.test(correct)?correct:null);return full?orderFrom(full,base,q.id):null}
  if(type==='tf'){
    const k=Math.random()<.5?q.a:pick(q.o.map((_,i)=>i).filter(i=>i!==q.a));
    const sent=hasGap?q.s.replace(G,q.o[k]):(q.o[k].split(' ').length>=3?q.o[k]:null);if(!sent)return null;
    return Object.assign({t:'tf',id:q.id+':tf',p:'Bu cümle doğru mu?',s:sent,o:['Doğru','Yanlış'],a:k===q.a?0:1,w:(k===q.a?'':'Doğrusu: '+(hasGap?q.s.replace(G,correct):correct)+'. ')+(q.w||'')},base);
  }
  if(type==='type'&&hasGap&&correct.split(' ').length<=3&&q.o.length>=2)return Object.assign({t:'type',id:q.id+':type',p:'Boşluğu doldur',s:q.s,ans:[correct],hint:'Seçenekler: '+shuffle(q.o).join(' / ')},base);
  const opts=q.o.map((x,i)=>i);const sh=shuffle(opts);
  return Object.assign({t:'mc',id:q.id,p:hasGap?'Boşluğa hangisi gelir?':(q.s||'Hangisi doğru?'),s:hasGap?q.s:'',o:sh.map(i=>q.o[i]),a:sh.indexOf(q.a)},base);
}
function orderFrom(full,base,id){const toks=full.replace(/\s+/g,' ').trim().split(' ');if(toks.length<3||toks.length>11)return null;return Object.assign({t:'order',id:id+':order',p:'Cümleyi kur',s:'',toks},base)}

/* ---------- seçimden soru seti ----------
   sel = {topics:['be','pres'], weeks:[2,3], books:['hn'], cards:[kartlar], types:['mc','tf','type','order'],
          n:10, game:true (match/listen/intro yok), focus:fn(item)->ağırlık} */
function build(sel){
  const n=sel.n||10,game=!!sel.game;
  const types=new Set(sel.types&&sel.types.length?sel.types:['mc','tf','type','order']);
  const out=[];const used=new Set();
  const gItems=[];(sel.topics||[]).forEach(id=>{const t=D.topic[id];if(t)t.qs.forEach(q=>gItems.push([q,t]))});
  let cards=sel.cards||((sel.weeks&&sel.weeks.length)||(sel.books&&sel.books.length)?cardPool(sel):[]);
  if(sel.noSkip!==false)cards=cards.filter(c=>!c.skip);
  const P=cards.length>=8?cards:D.cards;
  const w=sel.focus||(()=>1);
  const wpick=(arr,kf)=>{if(!arr.length)return null;let tot=0;const ws=arr.map(x=>{const v=Math.max(.05,w(kf(x)));tot+=v;return v});let r=Math.random()*tot;for(let i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]};
  const gShare=gItems.length&&cards.length?.5:(gItems.length?1:0);
  const vt=[];if(types.has('mc'))vt.push('en','tr','gap','form');if(types.has('tf'))vt.push('tf');if(types.has('type'))vt.push('spell','gaptype');if(types.has('order'))vt.push('order');if(!game&&types.has('listen'))vt.push('listen');
  const gt=[];if(types.has('mc'))gt.push('mc','mc','mc');if(types.has('tf'))gt.push('tf');if(types.has('type'))gt.push('type');if(types.has('order'))gt.push('order');
  let guard=0;
  const gPool=gItems.slice(),cPool=cards.slice();
  while(out.length<n&&guard++<n*30){
    const useG=gPool.length&&(Math.random()<gShare||!cPool.length);
    if(useG){
      const pickIt=wpick(gPool,x=>x[0].id);
      const [q,t]=pickIt;let ty=gt.length?pick(gt):'mc';if(q.t==='in'&&ty==='mc')ty='type';
      let qq=gq(q,t,ty)||gq(q,t,q.t==='in'?'type':'mc');
      if(qq&&!types.has(qq.t)&&qq.t==='mc'&&!types.has('mc'))qq=null;
      if(qq&&!used.has(qq.id)){used.add(qq.id);out.push(qq);if(used.size>=gItems.length*2)gPool.splice(gPool.indexOf(pickIt),1)}
      else if(guard>n*15)gPool.splice(gPool.indexOf(pickIt),1);
    }else if(cPool.length){
      const c=wpick(cPool,x=>x.key);if(!vt.length)break;
      const q=vq(c,pick(vt),P)||vq(c,'en',P);
      if(q&&!used.has(q.item+(game?'':q.t))){used.add(q.item+(game?'':q.t));out.push(q)}
    }else break;
  }
  return shuffle(out).slice(0,n);
}

root.Motor={load,prep,build,vq,gq,matchQ,cardPool,checkType,norm,shuffle,pick,firstTr,weekNum,cleanW,BOOK,FL,G,get D(){return D}};
})(typeof window!=='undefined'?window:globalThis);
