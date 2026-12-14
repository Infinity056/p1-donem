/* P1 Masa · Final kampı + Writing stüdyosu
   app.js'teki ortak yardımcıları kullanır ($, $$, esc, S, save, D, M, lesson, rec, mast, toast, readiness...). */
'use strict';
const Y=window.YAZ;
const ICP={play:'<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',pause:'<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.2" height="14" rx="1.2"/><rect x="13.8" y="5" width="4.2" height="14" rx="1.2"/></svg>'};
const IC={
 pen:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4.2-1 10.6-10.6a2.1 2.1 0 0 0-3-3L5.2 16 4 20z"/><path d="M14 7l3 3"/></svg>',
 target:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
 clock:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 copy:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
 more:'<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
 tick:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 path:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4v5a3 3 0 0 0 3 3h6a3 3 0 0 1 3 3v5"/><circle cx="6" cy="4" r="1.6" fill="currentColor"/><circle cx="18" cy="20" r="1.6" fill="currentColor"/></svg>'
};
const TY=Object.fromEntries(Y.TYPES.map(t=>[t.id,t]));
const ROLE={T:'Topic sentence',M:'Ana fikir',D:'Açıklama / örnek',C:'Concluding sentence'};
const shuf=a=>M.shuffle(a);

/* sinyal kelimeleri: örnek paragraflarda fosforlu işaret */
const SIGNALS=['First of all','Firstly','First','Secondly','Second','Thirdly','Third','Finally','Lastly','In addition','Additionally','Furthermore','Moreover','Also','Another','The first reason','The first factor','The final','For example','For instance','such as','This means','This way','As a result','Therefore','therefore','so','because of','because','Because','Since','due to','This is because','leads to','lead to','causes','cause','results in','affects','affect','effect','effects','However','On the other hand','In conclusion','To conclude','To sum up','In summary','In short','All in all','For these reasons','Overall','If','should','could','will','can','Fortunately','To solve this problem','One advantage','One disadvantage','One drawback','One effect','One result','One solution','Another solution','Another reason','Another effect','Another benefit','One major disadvantage','One positive effect'];
const SIGRE=new RegExp('\\b('+SIGNALS.slice().sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b','g');
function markSig(s){return esc(s).replace(SIGRE,'<b class="sig">$1</b>')}
function paperHTML(m,opt={}){
  const words=m.s.map(x=>x.slice(2)).join(' ').split(/\s+/).length;
  return `<article class="paper ${opt.plain?'plain':''}" data-model>
   <header><div><h3>${esc(m.t)}</h3><small>${esc(m.p||'')}${m.hoca?' <span class="hoca-tag">Sınav tipi</span>':''}</small></div><span class="wc">${words} kelime</span></header>
   <p class="para">${m.s.map(x=>`<span class="rs r${x[0]}" title="${ROLE[x[0]]}">${markSig(x.slice(2))}</span>`).join(' ')}</p></article>`;
}
const legendHTML=()=>`<div class="legend"><span class="lg rT">Topic sentence</span><span class="lg rM">Ana fikir</span><span class="lg rD">Açıklama / örnek</span><span class="lg rC">Concluding</span><span class="lg sigl"><b class="sig">Bağlaç</b></span></div>`;

/* ================= yerel durum ================= */
const WK='p1masa:yazma';
let W;try{W=JSON.parse(localStorage.getItem(WK)||'{}')}catch(_){W={}}
W=Object.assign({drafts:{},done:0,plan:{},hist:[]},W);
const wsave=()=>{try{localStorage.setItem(WK,JSON.stringify(W))}catch(_){}};

/* ================= yazı denetleyici =================
   Writing kâğıtlarındaki standart düzeltme kodlarıyla işaretler. Kesin not değil, kaba ön kontrol. */
const VS='causes|makes|helps|has|does|goes|gets|leads|becomes|affects|spends|needs|feels|takes|gives|wants|likes|says|uses|comes|keeps|finds|lives|works|studies|tries|plays|learns|thinks|knows|reduces|improves|solves';
const MISSP={becuase:'because',beacuse:'because',bcause:'because',becouse:'because',becuse:'because',fist:'first',finaly:'finally',probem:'problem',problam:'problem',enviroment:'environment',goverment:'government',recieve:'receive',beleive:'believe',untill:'until',wich:'which',thier:'their',alot:'a lot',tommorow:'tomorrow',peaple:'people',poeple:'people',studing:'studying',sucess:'success',succesful:'successful',sucessful:'successful',begining:'beginning',diffrent:'different',libary:'library',realy:'really',additionaly:'additionally',befor:'before',healty:'healthy',wether:'whether',acommodation:'accommodation',solition:'solution',soluton:'solution',socity:'society',importand:'important',exemple:'example',exampel:'example',freind:'friend',freinds:'friends',lenguage:'language',languge:'language',busness:'business',buisness:'business',stres:'stress',addiciton:'addiction',adiction:'addiction',confidance:'confidence',excercise:'exercise',exersize:'exercise',neccessary:'necessary',necesary:'necessary',responsable:'responsible',transportion:'transportation',teenagerss:'teenagers',benefical:'beneficial',advantagous:'advantageous',dissadvantage:'disadvantage',disadvantege:'disadvantage',conclution:'conclusion',conculusion:'conclusion',beacause:'because',psycological:'psychological',psychologycal:'psychological',campain:'campaign',campaing:'campaign',neighbour:'neighbor (US: neighbor)',teh:'the'};
const LINKERS='Therefore|However|As a result|In addition|For example|For instance|Moreover|Furthermore|In conclusion|To conclude|Additionally|First of all|Firstly|Secondly|Thirdly|Lastly|In short|To sum up|In summary|On the other hand|All in all|Fortunately|Overall';
const RULES=[
 [/(^|[.!?]\s+)([a-zçğıöşü])/g,'C','Cümle büyük harfle başlar.',2],
 [/(?:^|\s)(i)(?=[\s,.'’])/g,'C','“I” her zaman büyük yazılır.',1],
 [/\b(can|could|should|must|may|might|will|would) to\b/gi,'NN','Modal + yalın fiil: “can to go” değil “can go”.'],
 [new RegExp('\\b(can|could|should|must|may|might|will|would|to) ('+VS+')\\b','gi'),'SVA','Modal / to + yalın fiil (sonuna -s gelmez).'],
 [/\bbecause of (I|you|he|she|it|we|they|there|this is|people are|people have|students are|it is)\b/gi,'WW','because of + isim öbeği; arkadan cümle geliyorsa “because”.'],
 [/\b(can|may|might|will|could|to|also|negatively|positively|directly|does|do|did|not|would|should|which|that|they|people|it) effects?\b/gi,'WWF','Fiil lazım: affect (etkilemek). effect = isim.'],
 [/\b(an|the|negative|positive|one|another|side|harmful|bad|good|big|great|serious|some|many|several|bigger|important) affects?\b/gi,'WWF','İsim lazım: effect (etki). affect = fiil.'],
 [/\bin addiction\b/gi,'WW','“In addition” (ayrıca). addiction = bağımlılık.'],
 [/\b(first off all|firstly of all|first of the all)\b/gi,'WW','“First of all” ya da “Firstly”.'],
 [/\bmore (better|easier|bigger|cheaper|faster|happier|healthier|harder|worse|larger|smaller|higher|longer|younger|older|stronger)\b/gi,'WWF','Çift karşılaştırma: “more better” değil “better”.'],
 [/(^|[.!?]\s+)(If [^,.!?]*\bwill\b)/g,'VERB','If cümlesinde will olmaz: If + present simple, … will …',2],
 [/\b(many|most|some|the|all|these|those|young|other|university|high school) (students|people|children|teenagers|parents|workers|employees|users) (doesn['’]?t|has|is|was|wants|needs|thinks|feels|spends|uses|prefers|studies|works|goes|gets|lives|likes)\b/gi,'SVA','Çoğul özne + çoğul fiil: students don’t / have / are / want.'],
 [/\b(my|his|her|our|their|the|a|this|every|each) (friend|mother|father|brother|sister|teacher|student|child|person|neighbor|neighbour|roommate|cousin|family|government|company|city|school|bully|victim|teenager|man|woman) (work|go|study|have|do|want|live|make|get|need|feel|think|like|spend|use|say|come|play|watch|try|leave|take|don['’]t)\b/gi,'SVA','Tekil özne + fiil-s: my friend works / has / goes / doesn’t.'],
 [/\b(he|she|it) (work|go|study|have|do|want|live|make|get|need|feel|think|like|spend|use|say|come|play|watch|try|leave|take)\b(?! to\b)/g,'SVA','he / she / it + fiil-s: he works, she has.'],
 [/\b(exams?|stress|bullying|it|this|technology|pollution|smoking|social media|noise|money|lack of \w+|they|which|that|can|will|may|might|also|negatively|seriously|directly) effects? (\w+)/gi,'WW','Fiil lazım: affect (etkilemek). effect bir isimdir: “have an effect on”.'],
 [/\b(doesnt|dont|cant|isnt|arent|wont|didnt|shouldnt|im|thats|theyre)\b/g,'✎','Kesme işareti eksik; akademik paragrafta zaten tam yaz: does not, cannot…'],
 [/\bpeople (is|has|was|does|doesn't|doesn’t|wants|needs|thinks|likes|feels|spends|uses|prefers)\b/gi,'SVA','people çoğul: people are / have / want.'],
 [/\bthere is (many|a lot of \w+s\b|some \w+s\b|several|two|three|four|lots of)/gi,'SVA','Çoğul isim → “there are”.'],
 [/\b(everyone|everybody|each student|each person|nobody|someone|somebody) (are|have|were|do|don't|don’t)\b/gi,'SVA','everyone / each / someone tekil: is / has / does.'],
 [/\b(he|she|it|this|that|the victim|the student|the bully|everyone) don['’]t\b/gi,'SVA','Tekil özne → doesn’t.'],
 [/\b(they|we|you|people|students|teenagers) doesn['’]t\b/gi,'SVA','Çoğul özne → don’t.'],
 [/\b(lead|leads|led) to (be|have|get|feel|make|become|go|lose|gain)\b/gi,'WWF','lead to + isim / -ing: “leads to feeling…”, “leads to weight gain”.'],
 [/\b(enjoy|enjoys|avoid|avoids|finish|finishes|mind|suggest|suggests|keep on) to \w+/gi,'WWF','enjoy / avoid / finish / suggest + -ing.'],
 [/\b(decide|decides|decided|want|wants|wanted|hope|hopes|plan|plans|planned|need|needs|agree) (\w+ing)\b/gi,'WWF','decide / want / hope / plan / need + to + fiil.'],
 [/\s+([,.;!?])/g,'P','Noktalama işaretinden önce boşluk olmaz.'],
 [/([,;!?]|\.(?!\d))([A-Za-z])/g,'P','Noktalama işaretinden sonra boşluk bırak.'],
 [/[a-z] therefore\b/g,'P','Therefore: önce nokta ya da noktalı virgül → “… . Therefore, …”.'],
 [new RegExp('(^|[.;!?]\\s+)('+LINKERS+')(?=\\s+[a-zA-Z])','g'),'P','Cümle başı bağlaçtan sonra virgül: “Therefore, …”',2],
 [/\ba (?!uni|use|one|eu|europ|uniq|usual|user|u\.)([aeio]\w+)/gi,'ART','Sesli harfle başlayan kelimeden önce “an”.'],
 [/\ban (?!hour|honest|honou?r|herb|mp\b)([bcdfgjklmnpqrstvwxyz]\w+)/gi,'ART','Sessiz harfle başlayan kelimeden önce “a”.'],
 [/\bmany (time|money|information|homework|advice|stress|traffic|pollution|furniture|work|food|knowledge|weight|noise)\b/gi,'WW','Sayılamayan isim → much / a lot of.'],
 [/\bmuch (people|students|problems|cars|things|friends|reasons|solutions|teenagers|children)\b/gi,'WW','Sayılabilen çoğul → many / a lot of.'],
 [/\b(two|three|four|five|several|many|various|a few|different|some main|main) (solution|reason|effect|problem|advantage|disadvantage|way|factor|benefit|drawback|student|person|cause|result|idea)\b/gi,'PL','Çoğul ister: solutions, reasons, effects…'],
 [/\bone of the (\w+ )?(reason|effect|solution|problem|way|factor|advantage|benefit|student|thing|cause|drawback)\b/gi,'PL','one of the + çoğul isim: “one of the reasons”.'],
 [/\b(each|every) (students|people|teenagers|children|reasons)\b/gi,'PL','each / every + tekil isim.'],
 [/\b(it['’]s|don['’]t|doesn['’]t|can['’]t|won['’]t|isn['’]t|aren['’]t|didn['’]t|they['’]re|we['’]re|I['’]m|you['’]re|there['’]s|shouldn['’]t)\b/g,'✎','Akademik paragrafta kısaltma yerine tam yaz: do not, cannot…'],
 [/(^|[.!?]\s+)(So|And|But)\b/g,'✎','Cümleye So / And / But ile başlama; Therefore, / In addition, / However, kullan.',2],
 [/\b(In this paragraph|I will write about|I am going to talk about)\b/gi,'✎','Duyuru yapma; doğrudan topic sentence yaz.']
];
const STOP=new Set('the a an and or but so to of in on at for with from by is are was were be been being it its this that these those they them their there he she his her we our you your i my me as if can could should will would may might must do does did have has had not no more most very also than then when while which who what how why because about into out up some any many much such other another one two three people'.split(' '));
const KW={cause:/\b(reasons?|causes?|factors?|why|contribute)\b/i,effect:/\b(effects?|affects?|impacts?|influences?|leads? to|results?|consequences?)\b/i,ps:/\b(solutions?|solve|ways? to|deal with|actions?|steps)\b/i,ad:/\b(advantages?|disadvantages?|benefits?|drawbacks?|pros|cons|downsides?|perks?)\b/i,desc:/./,essay:/./};
const LIST=/\b(First of all|Firstly|First|Secondly|Second|Thirdly|Third|Another|In addition|Additionally|Furthermore|Moreover|Finally|Lastly|Also|The first|The second|The final|The last)\b/g;
const EXRE=/\b(For example|For instance|such as|To illustrate|like)\b/g;
const CONCL=/^(In conclusion|To conclude|To sum up|To summarize|In summary|In short|In brief|All in all|For these reasons|For all these reasons|Overall|Therefore|If (people|students|cities|schools|we|they|governments?)|By (following|trying|addressing|applying)|Trying these|With these)/i;
const LANG={cause:[/\b(because|since|due to|because of|this is because)\b/i,'Sebep bağlacı (because, since, due to, because of)'],effect:[/\b(so|therefore|as a result|lead(s)? to|cause(s)?|result(s)? in|affect(s)?)\b/i,'Sonuç dili (so, therefore, as a result, leads to)'],ps:[/\b(should|could)\b[\s\S]*\bif\b|\bif\b[\s\S]*\b(will|can)\b/i,'Çözüm dili: should / could + if … will'],ad:[/\b(however|on the other hand|but)\b/i,'Geçiş: However / On the other hand'],desc:[/\b(is located|there (is|are)|famous for|you can)\b/i,'Betimleme kalıpları'],essay:[/./,'']};

function analyze(text,ty){
  const t=text.replace(/\r/g,'');
  const issues=[];
  RULES.forEach(([re,code,msg,grp])=>{re.lastIndex=0;let m;while((m=re.exec(t))){if(m[0]==='')break;let i=m.index,len=m[0].length;if(grp){const pre=m[1]||'';i+=pre.length;len=m[grp].length}issues.push({i,len,code,msg});if(!re.global)break}});
  t.replace(/[A-Za-z]+/g,(w,i)=>{const fx=MISSP[w.toLowerCase()];if(fx)issues.push({i,len:w.length,code:'SP',msg:`Yazım: “${fx}”`});return w});
  const sents=t.split(/(?<=[.!?])\s+/).map(s=>s.trim()).filter(Boolean);
  // because / since tek başına cümle (fragment)
  let pos=0;sents.forEach(s=>{const i=t.indexOf(s,pos);pos=i+s.length;
    if(/^(Because|Since)\b/.test(s)&&!s.includes(','))issues.push({i,len:Math.min(s.length,40),code:'P',msg:'Because / Since ile başlayan cümle iki parçalı olmalı ve virgül almalı: “Because …, …”. Tek başına cümle olamaz.'});
    const wc=s.split(/\s+/).length;if(wc>38)issues.push({i,len:Math.min(s.length,30),code:'✎',msg:`Çok uzun cümle (${wc} kelime): ikiye böl.`});
    if(wc<4&&!/^(However|Therefore)/.test(s))issues.push({i,len:s.length,code:'✎',msg:'Çok kısa cümle: fiil ve nesne var mı? (S + V + O)'});});
  // tekrar
  const words=(t.match(/[A-Za-z’']+/g)||[]);const freq={};words.forEach(w=>{const k=w.toLowerCase();if(k.length>3&&!STOP.has(k))freq[k]=(freq[k]||0)+1});
  const reps=Object.entries(freq).filter(([,n])=>n>=5).sort((a,b)=>b[1]-a[1]);
  // çakışmaları ayıkla
  issues.sort((a,b)=>a.i-b.i||b.len-a.len);const out=[];let end=-1;issues.forEach(x=>{if(x.i>=end){out.push(x);end=x.i+x.len}});
  // yapı
  const nW=words.length,nS=sents.length;
  const first=sents[0]||'',firstTwo=sents.slice(0,3).join(' '),last=sents[nS-1]||'';
  const lists=new Set((t.match(LIST)||[]).map(x=>x.toLowerCase()));
  const exs=(t.match(EXRE)||[]).length;
  const kw=KW[ty]||/./;const lg=LANG[ty]||[/./,''];
  const st=[
    [nW>=110&&nW<=230,`Uzunluk: ${nW} kelime`,nW<110?'Yarım sayfa ≈ 120–180 kelime. Her fikre bir açıklama/örnek ekle.':nW>230?'Biraz uzun: tekrar eden cümleleri çıkar.':'Yarım sayfaya uygun.'],
    [nS>=7,`${nS} cümle`,nS<7?'Paragraf en az 7–8 cümle olmalı: topic + 3 fikir × (fikir + açıklama) + sonuç.':'Yeterli cümle.'],
    [ty==='ps'?kw.test(firstTwo):kw.test(first),'Topic sentence konuyu ve odağı söylüyor',ty==='ps'?'İlk 2–3 cümlede problemi tanımla ve “there are several solutions to this problem” gibi çözüme geç.':'İlk cümle: “There are several reasons why …” / “X has several effects on …”'],
    [lists.size>=2,`Listing signals: ${lists.size?[...lists].join(', '):'yok'}`,'First, Another …, In addition, Finally gibi en az 3 sıralama ifadesi kullan.'],
    [exs>=1,`Örnek: ${exs} tane`,'En az bir “For example / For instance / such as” ile somut örnek ver.'],
    [CONCL.test(last),'Concluding sentence','Son cümle: “To conclude, …”, “In short, …”, “For these reasons, …” ile özetle; yeni fikir ekleme.'],
    [lg[0].test(t),lg[1]||'Tür dili',ty==='ps'?'Çözümü destekle: “If students …, they will …”, “Students should …”.':'Türün bağlaçlarını kullan.']
  ];
  if(ty==='ps'){const sol=(t.match(/\b(should|could|solution|solve|try to|this way|if)\b/gi)||[]).length;st.push([sol>=4,'Paragrafın çoğu çözüm',sol<4?'Sadece problemi anlatmak konu dışı sayılır; en az 2–3 çözüm ve nasıl işe yarayacağını yaz.':'Çözümlere ağırlık verilmiş.'])}
  if(ty==='cause'&&/\b(effects?|as a result of this,? people)\b/i.test(t)&&!/\bcause/i.test(t))st.push([false,'Konu dışı riski','Soru sebepleri istiyor; sonuçları anlatma.']);
  // tahmini rubrik
  const cnt=c=>out.filter(x=>x.code===c).length;
  const gram=out.filter(x=>['SVA','VERB','NN','WWF','PL','ART','S','modal'].includes(x.code)).length/Math.max(1,nW)*100;
  const mech=(cnt('C')+cnt('P')+cnt('SP'))/Math.max(1,nW)*100;
  const ttr=Object.keys(freq).length/Math.max(1,words.filter(w=>w.length>3&&!STOP.has(w.toLowerCase())).length);
  const lvl=x=>['Excellent','Adequate','Doubtful','Limited'][Math.max(0,Math.min(3,x))];
  const org=st.slice(2,6).filter(x=>!x[0]).length;
  const cont=(nW<90?2:nW<120?1:0)+(exs?0:1)+(lists.size>=2?0:1);
  const rub=[['Grammar',lvl(gram<1?0:gram<3?1:gram<6?2:3)],['Vocabulary',lvl((reps.length>2?1:0)+(ttr<.55?1:0)+(cnt('WW')>2?1:0))],['Paragraph Organization',lvl(org)],['Content and Analysis',lvl(cont)],['Mechanics',lvl(mech<.8?0:mech<2.5?1:mech<5?2:3)]];
  return {issues:out,st,reps,nW,nS,rub};
}
function markedHTML(t,issues){
  let h='',p=0;issues.forEach((x,k)=>{h+=esc(t.slice(p,x.i))+`<mark class="pen c${x.code==='✎'?'tip':''}" data-k="${k}">${esc(t.slice(x.i,x.i+x.len))}<sup>${esc(x.code)}</sup></mark>`;p=x.i+x.len});
  return h+esc(t.slice(p));
}
function reportHTML(text,ty){
  const R=analyze(text,ty);
  const errs=R.issues.filter(x=>x.code!=='✎'),tips=R.issues.filter(x=>x.code==='✎');
  const nw=(text.match(/[A-Za-z’']+/g)||[]).length,okS=R.st.filter(x=>x[0]).length;
  const sc={excellent:4,adequate:3,doubtful:2,limited:1};const av=R.rub.reduce((n,[,v])=>n+(sc[v.toLowerCase()]||2),0)/R.rub.length;
  const vd=av>=3.6?['g','Çok iyi gidiyor','Küçük işaretleri düzelt, bu haliyle güçlü bir paragraf.']:av>=2.8?['b','İyi, biraz cila lazım','Kırmızı işaretleri ve eksik yapı maddelerini düzelt.']:['o','Toparlamak gerek','Önce yapıya bak: topic sentence, 3 fikir + örnek, concluding.'];
  return `<div class="report">
   <div class="rep-head ${vd[0]}"><div><small>Ön kontrol</small><b>${vd[1]}</b><p>${vd[2]}</p></div><dl><div><dt>${errs.length}</dt><dd>kırmızı işaret</dd></div><div><dt>${okS}/${R.st.length}</dt><dd>yapı maddesi</dd></div><div><dt>${nw}</dt><dd>kelime</dd></div></dl></div>
   <div class="rub">${R.rub.map(([k,v])=>`<div class="rb ${v.toLowerCase()}"><small>${k}</small><b>${v}</b></div>`).join('')}</div>
   <p class="mute small">Tahmini bant: otomatik ön kontrol, gerçek not değil. Kodlar writing kâğıtlarındaki düzeltme kodlarıyla aynı.</p>
   <h4>Kırmızı kalem · ${errs.length} işaret${tips.length?` · ${tips.length} öneri`:''}</h4>
   <div class="marked">${markedHTML(text,R.issues)}</div>
   ${R.issues.length?`<ol class="ilist">${R.issues.map((x,k)=>`<li data-k="${k}"><span class="code ${x.code==='✎'?'tip':''}">${esc(x.code)}</span><span><q>${esc(text.slice(x.i,x.i+x.len).slice(0,60))}</q> ${esc(x.msg)}</span></li>`).join('')}</ol>`:'<p class="ok-line">Otomatik kontrolün yakaladığı bir hata yok. Yine de özne–fiil ve zamanları bir kez oku.</p>'}
   <h4>Paragraf yapısı</h4>
   <ul class="checks">${R.st.map(([ok,l,tip])=>`<li class="${ok?'ok':'no'}"><i>${ok?IC.tick:'!'}</i><span><b>${esc(l)}</b><small>${esc(tip)}</small></span></li>`).join('')}</ul>
   ${R.reps.length?`<h4>Tekrar eden kelimeler</h4><p class="reps">${R.reps.slice(0,6).map(([w,n])=>`<span>${esc(w)} ×${n}</span>`).join('')}</p><p class="mute small">Eş anlamlı kullan: advantage → benefit, perk · problem → issue · important → essential · people → individuals, they</p>`:''}
  </div>`;
}

/* ================= ortak parçalar ================= */
function tabsHTML(items,cur){return `<nav class="subtabs" role="tablist">${items.map(([h,t])=>`<a href="${h}" role="tab" ${cur===h?'aria-current="page"':''}>${t}</a>`).join('')}</nav>`}
function copyText(s){(navigator.clipboard?navigator.clipboard.writeText(s):Promise.reject()).then(()=>toast('Kopyalandı')).catch(()=>toast(s))}
function startDrills(n=15,filter){const pool=Y.DRILLS.filter(filter||(()=>true));lesson(shuf(pool).slice(0,n).map(q=>Object.assign({},q)),{title:'Writing alıştırması',kind:'w'})}
function trapQ(x,k){const o=shuf([x[1],x[2]]);return {t:'mc',id:'t:'+k,item:'t:'+k,p:'Hangisi doğru?',s:'',o,a:o.indexOf(x[2]),w:x[3],src:{kind:'g',t:x[0]},topic:(D.topic[x[0]]?D.topic[x[0]].t:'Gramer')}}
function startTraps(n=15){lesson(shuf(Y.TRAPS.map((x,k)=>[x,k])).slice(0,n).map(([x,k])=>trapQ(x,k)),{title:'Gramer tuzakları',kind:'r'})}
window.wqFor=function(id){if(id.startsWith('w:')){const q=Y.DRILLS.find(d=>d.id===id);return q?Object.assign({},q):null}if(id.startsWith('t:')){const k=+id.slice(2);return Y.TRAPS[k]?trapQ(Y.TRAPS[k],k):null}return null};
window.wLabel=function(id){if(id.startsWith('w:')){const q=Y.DRILLS.find(d=>d.id===id);return q?(q.s||q.p)+(q.t==='mc'?' → '+q.o[q.a]:''):id}if(id.startsWith('t:')){const x=Y.TRAPS[+id.slice(2)];return x?x[1]+' → '+x[2]:id}return null};

/* ================= FINAL ================= */
function finalHead(){return ''}
function finalHeadOld(){
  const fd=dn(finalDate())-dn();const d=pdate(finalDate());
  const gun=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'][d.getDay()];
  return `<section class="exam-head">
   <div class="eh-top"><span>BU YADYOK P1</span><span>Fall 2026–2027</span></div>
   <div class="eh-main"><div><small>Final 1</small><h1>${fd>1?fd+' gün kaldı':fd===1?'Yarın':fd===0?'Bugün':'Geçti'}</h1><p>${d.getDate()} Aralık ${gun} · Speaking 1: 16–17 Aralık</p></div>
   <div class="eh-fields"><span>Name: <i>${esc(S.name||'................')}</i></span><span>Section: <i>P1</i></span><span>Date: <i>${pad(d.getDate())}.12.2026</i></span></div></div></section>`;
}
const FTABS=[['#final','Özet'],['#final/dinle','Listening'],['#final/oku','Reading'],['#final/tuzak','Gramer'],['#final/kelime','Kelime'],['#final/deneme','Dil denemesi'],['#final/kapsam','Kapsam']];
const FSUB={dinle:['wt-effect','Listening','BBC ve British Council’ın gerçek kayıtları, kayda göre yazılmış sorular'],oku:['wt-ad','Reading','MC2 Unit 1–4 konularında metinler, sınav tipi sorular'],tuzak:['wt-cause','Paragraf içi gramer','Writing’de en çok puan götüren hatalar'],kelime:['wt-desc','Paragraf kelimeleri','Tekrar yerine eş anlamlılar, kelime aileleri'],deneme:['wt-essay','Dil denemesi','Paragraf gramerini ve kelimesini süreli ölç'],kapsam:['wt-ps','Kapsam','Final 1’de hangi konu ve metinler var']};
function vFinal(view,rest){
  const sub=rest[0]||'ozet';
  if(speechSynthesis&&speechSynthesis.speaking)try{speechSynthesis.cancel()}catch(_){}
  const H=FSUB[sub];
  const back=sub==='dinle'&&rest[1]==='ornek'?['#final/dinle','Kayıtlar']:sub==='oku'&&rest[1]==='kisa'?['#final/oku','Reading']:['#final','Final'];
  const tabs=H?`<a href="${back[0]}" class="wback">‹ ${back[1]}</a><div class="w-head ${H[0]}"><small>Final 1</small><h1>${H[1]}</h1><span>${H[2]}</span></div>`:'';
  if(sub==='deneme')return fDeneme(view,tabs);
  if(sub==='tuzak')return fTuzak(view,tabs);
  if(sub==='kapsam')return fKapsam(view,tabs);
  if(sub==='kelime')return fKelime(view,tabs);
  if(sub==='dinle'&&rest[1]!=='ornek')return rest[1]?fRecQ(view,'',rest[1]):fRec(view,tabs);
  if(sub==='oku'&&rest[1]!=='kisa')return rest[1]?fOkuQ(view,'',+rest[1]):fOku(view,tabs);
  if(sub==='dinle'||sub==='oku')return fComp(view,tabs,sub);
  const R=readiness();
  const wm=Y.DRILLS.reduce((s,q)=>s+mast(q.id),0)/Y.DRILLS.length;
  const tm=Y.TRAPS.reduce((s,x,k)=>s+mast('t:'+k),0)/Y.TRAPS.length;
  const cm=k=>{const h=W.comp&&W.comp[k];return h?h[0]/Math.max(1,h[1]):0};
  const rdone=Object.keys(W.rec||{}).length;
  const pDone=Y.PLAN.filter(p=>W.plan[p[0]]).length;
  const fd=dn(finalDate())-dn(),d=pdate(finalDate());
  const gun=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'][d.getDay()];
  const pc=x=>'%'+Math.round(x*100);
  view.innerHTML=`<div class="vh"><h1>Final 1</h1><p>Sınavda Reading, Listening ve Writing var. Gramer ve kelime ayrı bölüm değil; paragrafın içinde, writing puanının yarısını belirliyor.</p></div>
  <div class="w-exam f-hero"><div class="we-t"><small>${d.getDate()} Aralık ${gun} · Speaking 16–17 Aralık</small><h2 class="f-count">${fd>1?fd+' gün kaldı':fd===1?'Yarın':fd===0?'Bugün':'Geçti'}</h2><p>Bu gece için en verimli sıra: bir writing provası, iki gerçek kayıt, gramer tuzakları.</p><div class="row"><a class="b3 o" href="#yazma/sinav">Writing provası</a><a class="b3 w" href="#final/dinle">Listening</a></div></div>
   <div class="f-paper" aria-hidden="true"><b>P1 · Final 1</b><span><i>A</i>Reading</span><span><i>B</i>Listening</span><span><i>C</i>Writing</span><em>½ page</em></div></div>
  <div class="w-stats"><div><b>${rdone}<small class="of">/${REC.length}</small></b><small>kayıt dinlendi</small></div><div><b>${W.done||0}</b><small>paragraf kontrol edildi</small></div><div><b>${pDone}<small class="of">/${Y.PLAN.length}</small></b><small>plan adımı bitti</small></div></div>
  <section class="block"><h2 class="sec">Sınavın üç bölümü</h2><div class="wts">
   <a class="wt wt-effect big" href="#final/dinle"><span class="wt-g" aria-hidden="true">♪</span><span class="wt-k">Bölüm · gerçek sesler</span><b>Listening</b><span class="wt-en">BBC 6 Minute English, British Council</span><span class="wt-n">${REC.length} kayıt · ${REC.reduce((s,r)=>s+(r.qx||r.q).length,0)} soru${cm('dinle')?' · '+pc(cm('dinle'))+' doğru':''}</span></a>
   <a class="wt wt-ad big" href="#final/oku"><span class="wt-g" aria-hidden="true">¶</span><span class="wt-k">Bölüm · metin ve sorular</span><b>Reading</b><span class="wt-en">MC2 Unit 1–4 konularında metinler</span><span class="wt-n">${(window.OKU||[]).length} metin · ${(window.OKU||[]).reduce((n,x)=>n+x.qs.length,0)} soru${cm('oku')?' · '+pc(cm('oku'))+' doğru':''}</span></a>
   <a class="wt wt-cause big" href="#yazma"><span class="wt-g" aria-hidden="true">✎</span><span class="wt-k">Bölüm · yarım sayfa paragraf</span><b>Writing</b><span class="wt-en">Cause / effect, problem–solution</span><span class="wt-n">${W.done||0} paragraf · kalıplar ve kontrol</span></a></div></section>
  <section class="block"><h2 class="sec">Paragrafın içinde: gramer ve kelime</h2><div class="w-tools">
   <a class="w-tool" href="#final/tuzak"><span class="wtool-i red">✗</span><b>Gramer tuzakları · ${pc(tm)}</b><small>${Y.TRAPS.length} sık hata: people is, can to, effect / affect…</small></a>
   <a class="w-tool" href="#final/kelime"><span class="wtool-i">Aa</span><b>Paragraf kelimeleri</b><small>Eş anlamlılar ve kelime aileleri (WWF hatası)</small></a>
   <button class="w-tool" data-a="wf"><span class="wtool-i">${IC.target}</span><b>Kelime türü testi</b><small>${Y.WFQ.length} soru · isim mi, sıfat mı, zarf mı</small></button>
   <button class="w-tool" data-a="vmix"><span class="wtool-i">${IC.copy}</span><b>Hafta 8–12 kelimeleri · ${pc(R.v)}</b><small>20 soruluk karışık tekrar</small></button>
   <a class="w-tool" href="#final/deneme"><span class="wtool-i">${IC.clock}</span><b>Dil denemesi</b><small>Süreli, tek sayfa, konu konu döküm</small></a>
   <a class="w-tool" href="#final/kapsam"><span class="wtool-i">${IC.path}</span><b>Kapsam</b><small>Hangi konular ve metinler sınavda</small></a></div></section>
  <section class="block tonight"><div class="tn-h"><div><h2 class="sec">Bu gecenin planı</h2><p>${pDone===Y.PLAN.length?'Hepsi bitti. Şimdi uyku.':`${pDone} / ${Y.PLAN.length} adım · yaklaşık ${(()=>{const m=Y.PLAN.filter(p=>!W.plan[p[0]]).reduce((s,p)=>s+(parseInt(p[1])||0),0);return m>=60?Math.floor(m/60)+' sa '+(m%60?m%60+' dk':''):m+' dk'})()} kaldı`}</p></div><div class="tn-ring" style="--p:${pDone/Y.PLAN.length}"><b>${Math.round(pDone/Y.PLAN.length*100)}%</b></div></div>
   <ol class="tl">${Y.PLAN.map(([id,dur,t,dd,href],k)=>{const on=!!W.plan[id],next=!on&&Y.PLAN.findIndex(p=>!W.plan[p[0]])===k;return `<li class="${on?'done':''} ${next?'next':''}"><button class="tl-n" data-p="${id}" aria-pressed="${on}" aria-label="${esc(t)}: ${on?'tamamlandı, geri al':'tamamlandı olarak işaretle'}">${on?IC.tick:k+1}</button>
     <${href?`a href="${href}"`:'div'} class="tl-c"><div class="tl-t"><b>${esc(t)}</b>${dur&&dur!=='—'?`<span class="tl-d">${esc(dur)}</span>`:''}</div><p>${esc(dd)}</p>${next?'<span class="tl-now">Şimdi bu</span>':''}${href?'<span class="tl-go" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></span>':''}</${href?'a':'div'}></li>`}).join('')}</ol></section>
  <section class="block"><h2 class="sec">Sınav sabahı, son 10 dakika</h2><div class="last10">
   <details open><summary>Writing iskeleti</summary><p><b>Topic sentence</b> (konu + kaç sebep / etki / çözüm) → <b>First,</b> fikir + <b>For example,</b> … → <b>Another …</b> + açıklama → <b>Finally,</b> … → <b>To conclude,</b> özet. Yarım sayfa ≈ 150 kelime.</p></details>
   <details><summary>Zaman planı</summary><p>5 dk plan (fikirleri maddele) · 20 dk yaz · 5 dk kontrol (büyük harf, -s, noktalama).</p></details>
   <details><summary>En çok puan götüren 5 hata</summary><p>people is → are · can to → can · effect (fiil) → affect · fiilsiz cümle (VERB) · negative → negatively (WWF)</p></details>
   <details><summary>Noktalama</summary><p>… because + cümle · Because …, … · … . Therefore, … · …, so … · If + present, … will …</p></details>
   <details><summary>Listening ve reading</summary><p>Önce soruları oku, anahtar kelimelerin altını çiz. Sayı, isim ve sıralama sözcüklerini (first, another, finally) not al. Doğru cevap çoğu zaman aynı fikrin başka kelimelerle söylenmiş hâlidir.</p></details>
   <details><summary>Writing’de en sık düzeltilenler</summary><ul>${Y.HOCA_NOT.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><a class="b3 ghost sm" href="#yazma/kodlar">Düzeltme kodları</a></details></div></section>`;
  view.onclick=e=>{const p=e.target.closest('[data-p]');if(p){W.plan[p.dataset.p]=!W.plan[p.dataset.p];wsave();snd.tap();const y=scrollY;vFinal(view,rest);scrollTo(0,y);return}
    const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
    if(k==='wf')lesson(shuf(Y.WFQ).slice(0,12).map(q=>Object.assign({},q)),{title:'Kelime türü ve S + V + O',kind:'w'});
    if(k==='vmix')startCustom({weeks:[8,9,10,11,12],n:20,types:['mc','tf','type','match']},'Hafta 8–12 kelimeleri');
  };
}
function fKelime(view,tabs){
  view.innerHTML=`${finalHead()}${tabs}<p class="lede">Rubrikte Vocabulary: “a wide range of target vocabulary, almost no word choice or form errors”. Aynı kelimeyi tekrar etme, kelime türünü doğru seç.</p>
  <div class="row" style="margin-bottom:16px"><button class="btn pri" data-a="wf">Kelime türü testi · ${Y.WFQ.length} soru</button><button class="btn" data-a="vmix">Hafta 8–12 kelimeleri</button></div>
  <section class="block"><h2 class="sec">Tekrar yerine bunları kullan</h2><dl class="syn">${Y.SYN.map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl></section>
  <section class="block"><h2 class="sec">Kelime aileleri (WWF hatası için)</h2><div class="tbl wf"><table><thead><tr><th>İsim</th><th>Fiil</th><th>Sıfat</th><th>Zarf</th></tr></thead><tbody>${Y.WF.map(r=>`<tr>${r.map(x=>`<td>${x==='—'?'<span class="mute">—</span>':esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="mute small" style="margin-top:8px">Kural: a/the + <b>isim</b> · be/feel/become + <b>sıfat</b> · sıfat + isim · fiil + <b>zarf</b> (affects negatively) · modal/to + <b>yalın fiil</b>.</p></section>`;
  view.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;
    if(a.dataset.a==='wf')lesson(shuf(Y.WFQ).map(q=>Object.assign({},q)),{title:'Kelime türü ve S + V + O',kind:'w'});
    if(a.dataset.a==='vmix')startCustom({weeks:[8,9,10,11,12],n:20,types:['mc','tf','type','match']},'Hafta 8–12 kelimeleri')};
}

/* ---------- listening / reading provası: örnek paragraflardan ---------- */
const CMODELS=['cause','effect','ps','ad'].flatMap(k=>Y.MODELS[k].map(m=>Object.assign({ty:k},m)));
const short=s=>{const w=s.replace(/^(First of all|Firstly|First|Secondly|Second|Thirdly|Finally|Lastly|In addition|Additionally|Another (important )?(reason|effect|solution|benefit|factor) is( that)?|One (positive )?(advantage|effect|solution|reason|drawback|result) (of [^ ]+ )?is( that)?|The (first|second|final) (reason|factor|advantage) is( that)?|However, |Moreover, |Furthermore, ),?\s*/i,'').split(/\s+/);return (w.length>13?w.slice(0,13).join(' ')+'…':w.join(' ')).replace(/^./,c=>c.toUpperCase())};
function compQs(m,mode){
  const others=shuf(CMODELS.filter(x=>x!==m));const same=others.filter(x=>x.ty===m.ty);
  const qs=[];const mk=(p,o,a,w)=>{const sh=shuf(o.map((x,i)=>i));qs.push({p,o:sh.map(i=>o[i]),a:sh.indexOf(a),w})};
  mk('What is the paragraph mainly about?',[m.t,others[0].t,others[1].t],0,'Ana fikir topic sentence’ta ve concluding sentence’ta.');
  const tyN={cause:'reasons / causes',effect:'effects',ps:'solutions to a problem',ad:'advantages and/or disadvantages'};
  mk('What kind of paragraph is it?',[tyN[m.ty],...shuf(Object.entries(tyN).filter(([k])=>k!==m.ty).map(x=>x[1])).slice(0,2)],0,'Topic sentence’taki işaret kelimeler: reasons, effects, solutions, advantages.');
  const mine=m.s.filter(x=>x[0]==='M'&&!/^(However|On the other hand)/.test(x.slice(2)));const theirs=(same.length>=2?same:others).flatMap(x=>x.s.filter(y=>y[0]==='M').map(y=>y.slice(2)));
  if(mine.length){const pick=M.pick(mine).slice(2);const d=shuf(theirs).filter(t=>short(t)!==short(pick)).slice(0,2);if(d.length===2)mk('Which point does the writer mention?',[short(pick),short(d[0]),short(d[1])],0,'Doğru cevap metindeki ana fikirlerden biri; diğerleri başka paragraflardan.')}
  const det=m.s.filter(x=>x[0]==='D');if(det.length){const tr=Math.random()<.5;const s=tr?M.pick(det).slice(2):M.pick(shuf(others).slice(0,3).flatMap(x=>x.s.filter(y=>y[0]==='D'))).slice(2);mk(`True or false? “${short(s)}”`,['True','False'],tr?0:1,tr?'Bu detay metinde geçiyor.':'Bu cümle metinde yok (başka bir paragraftan).')}
  if(mine.length>=2){const n=mine.length;mk('How many main points does the writer give?',[String(n),String(n+1),String(Math.max(1,n-1))],0,'Listing signals’ı say: First, Another, In addition, Finally…')}
  if(mode==='oku'){const ts=m.s.find(x=>x[0]==='T').slice(2),cs=m.s.find(x=>x[0]==='C').slice(2),d1=(det[0]||m.s[2]).slice(2);
    mk('Which sentence is the topic sentence?',[short(ts),short(d1),short(cs)],0,'Topic sentence paragrafın ana fikrini ve odağını söyler, genelde ilk cümledir.');
    mk('What does the concluding sentence do?',['It summarizes the main ideas.','It gives a new example.','It introduces a new reason.'],0,'Concluding sentence yeni fikir eklemez; özetler veya öneri verir.')}
  return qs;
}
let CMP=null;

/* ---------- gerçek kayıtlar: British Council LearnEnglish (ses onların sayfasında çalar; sorular bizim) ---------- */
const BC='https://learnenglish.britishcouncil.org/free-resources/listening/';
const REC=[
 {id:'wlb',lv:'B1',t:'Work–life balance',u:BC+'b1/work-life-balance',k:'Radyo röportajı',d:'Bir sunucu, iş–özel hayat dengesi üzerine kitap yazan bir yazarla konuşuyor. Eskiye göre ne değişti; dezavantaj ve avantaj.',q:[
  ['What is the interview mainly about?',['How the line between work and private life has changed','How to find a new job quickly','Why phones should be banned at work'],0],
  ['In traditional jobs, working hours were usually…',['about 9 a.m. to 5 or 6 p.m.','about 7 a.m. to 3 p.m.','whenever the worker wanted'],0],
  ['Staying late to finish your work is called…',['working overtime','working part-time','working flexitime'],0],
  ['Why do many people now answer work emails in the evening or at weekends?',['They can access them on their phones.','Their boss checks every hour.','Offices are open at weekends.'],0],
  ['True or false? Chris says employees must answer emails within one hour.',['True','False'],1],
  ['Which advantage does Chris mention?',['Flexibility: you can leave early for family and finish work later at home','Higher salaries for everyone','Shorter holidays'],0],
  ['How is the interview organised?',['It describes a problem first and then the advantages.','It gives only advantages.','It gives only solutions.'],0]]},
 {id:'dec',lv:'B1',t:'Making a decision',u:BC+'b1/making-decision',k:'İş toplantısı',d:'Dört kişilik bir ekip yeni projenin takvimini tartışıyor: hemen mi başlamalı, önce her şeyi mi planlamalı?',q:[
  ['What is the main purpose of the meeting?',['To decide the timeline and when to start phase one','To choose a new project leader','To agree on a budget'],0],
  ['What does Emiko want?',['To start phase one as soon as possible','To wait until everything is planned','To cancel the project'],0],
  ['Why is David worried?',['Starting without a full plan could waste time or lead to a wrong decision.','The team is too small.','The client is unhappy.'],0],
  ['Why does Carolina want flexibility and speed?',['Because plans and business change often','Because the deadline is tomorrow','Because David is leaving'],0],
  ['True or false? The team holds a formal vote.',['True','False'],1],
  ['What do they finally decide?',['Start phase one soon and keep planning later phases in the background','Delay the project for three months','Let David plan everything first'],0]]},
 {id:'div',lv:'B1',t:'A team meeting about diversity',u:BC+'b1/team-meeting-about-diversity',k:'Toplantı · problem–çözüm',d:'Hızla büyüyen bir ekipte üç çalışma arkadaşı, farklılığa saygı ve kapsayıcılık için ne yapacaklarını planlıyor.',q:[
  ['What is the main topic of the meeting?',['How to support diversity and inclusion in a growing team','How to reduce the number of staff','Where to have the office party'],0],
  ['What problem does Stefano mention?',['Many people do not notice that some colleagues feel isolated.','The office is too small.','Nobody speaks English.'],0],
  ['What are they going to create?',['A workplace charter','A new website','A training course abroad'],0],
  ['Why will everyone help write it in workshops?',['So staff do not see it as only management’s idea','Because managers have no time','Because it is the law'],0],
  ['According to Nina, what happens in teams without diversity?',['People think and work alike, so there is less creativity.','People argue all the time.','People leave the company.'],0],
  ['What will happen before the workshops?',['Team-building sessions','A written exam','A new manager will start'],0],
  ['What is Stefano’s task?',['To find a diversity trainer','To find a venue','To research other organisations'],0]]},
 {id:'lec',lv:'B1',t:'An introduction to a lecture',u:BC+'b1/introduction-lecture',k:'Ders girişi (lecture)',d:'Bir hoca Positive Psychology dersinin ilk saatini açıyor: mutlu bir hayatı ne sağlar? “Flow” fikri.',q:[
  ['What is the course about?',['Positive psychology','Art history','Sports science'],0],
  ['According to the lecturer, a happy life is one in which you are…',['completely absorbed in what you do','rich and successful','always on holiday'],0],
  ['What is “flow”?',['Being fully focused on an activity','Sleeping well','Working with a team'],0],
  ['Where did the idea of flow come from?',['Watching artists in a studio who forgot time, hunger and tiredness','Watching athletes in a race','Watching children at school'],0],
  ['Flow is compared to…',['being carried by a river’s current','climbing a mountain','driving a fast car'],0],
  ['True or false? The lecturer promises that the course will make students happy for life.',['True','False'],1],
  ['What will the rest of the lecture cover?',['The psychologist’s life, conditions for flow and everyday activities that create it','The final exam','How to write an essay'],0]]},
 {id:'pan',lv:'A2',t:'Facts and figures',u:BC+'a2/facts-figures',k:'Kısa konuşma · sayılar',d:'Bir konuşmacı Panama Kanalı hakkında rakamlar veriyor. Sayı ve tarih yakalama alıştırması.',q:[
  ['The Panama Canal connects…',['the Atlantic and the Pacific','the Atlantic and the Indian Ocean','two lakes'],0],
  ['How long is the canal?',['82 km','150 km','15,000 km'],0],
  ['How long does it take to cross the canal?',['about 8–10 hours','about two days','about 30 minutes'],0],
  ['Who finished building the canal in 1914?',['The United States','France','Panama'],0],
  ['When did Panama take control of the canal?',['2000','1914','2016'],0],
  ['About how many ships use the canal every year?',['40,000','4,000','400,000'],0],
  ['True or false? The canal was made bigger in 2016.',['True','False'],0]]},
 {id:'fib',lv:'A2',t:'Understanding an explanation',u:BC+'a2/understanding-explanation',k:'Dersten sonra soru–cevap',d:'Bir öğrenci hocaya Fibonacci sayılarının ne olduğunu soruyor.',q:[
  ['Who was Fibonacci?',['A European mathematician in the Middle Ages','A Greek philosopher','A modern scientist'],0],
  ['How does the sequence begin?',['1, 1, 2, 3, 5, 8','0, 2, 4, 6, 8','1, 2, 4, 8, 16'],0],
  ['How do you find the next number?',['Add the two numbers before it.','Multiply the number by two.','Add one each time.'],0],
  ['Why are the numbers important?',['They appear in geometry and in nature, for example in plants.','They are used in banks.','They help you learn languages.'],0],
  ['True or false? The professor gives more examples immediately.',['True','False'],1]]}
];
const CUT={x8gkk79:[12.9,371.4],xnmg0q1:[29.8,390.0],xds0pw6:[12.5,371.3],x8p4rmk:[6.3,363.7]};
const REC2=[{"id": "x8gkk79", "t": "The food delivery revolution", "d": "İki sunucu yemek siparişi uygulamalarının yemek alışkanlıklarını nasıl değiştirdiğini konuşuyor: sonuçlar ve geleceğe etkisi.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Online sipariş", "u": "https://www.bbc.co.uk/programmes/p08gkk79", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p08gkbcv.mp3", "pdf": "https://downloads.bbc.co.uk/learningenglish/features/6min/200611_6min_english_food_delivery_revolution.pdf", "qx": [{"p": "How did delivery apps change the choice of food mentioned at the start?", "o": ["They made only local food available.", "They made a wider variety of meals available.", "They stopped restaurants from selling pizza."], "a": 1, "w": "Girişte eskiden yaygın olan birkaç öğünle bugünkü çeşitlilik karşılaştırılıyor."}, {"p": "Which TWO features describe the kitchens discussed in the programme?", "o": ["They prepare orders for delivery.", "They serve guests at tables.", "They operate without a dining area.", "They only sell cold dishes."], "a": [0, 2], "w": "Yemek hazırlayan çalışanlar var ama müşteriler için masa servisi yok."}, {"p": "How many kitchens was Anton responsible for at the time of the programme?", "typ": ["12", "twelve", "12 kitchens", "twelve kitchens"], "w": "Şehir sayısını değil, yönettiği mutfakların sayısını dinle."}, {"p": "Why does the journey to a customer influence the menu?", "o": ["Customers have to collect every dish.", "Chefs must ride a bicycle.", "The food needs to arrive in good condition."], "a": 2, "w": "Travel well burada yiyeceğin yolculuk boyunca niteliğini koruması."}, {"p": "What ability might people lose if they rely on deliveries?", "typ": ["cooking", "cooking skills", "basic cooking skills", "how to cook", "cook", "the ability to cook"], "w": "Kaygı insanların kendi yemeklerini hazırlama becerisiyle ilgili."}, {"p": "What might cooking become in Anton’s view?", "o": ["A legal requirement", "An occasional leisure activity", "An essential daily task for everyone"], "a": 1, "w": "Anton pazar günü örneğiyle yemek yapmanın boş zaman etkinliğine dönüşmesini anlatıyor."}], "help": [["virtual", "Fiziksel bir salon yerine çevrim içi görünen."], ["travel well", "Taşınırken niteliğini korumak."], ["underlying trend", "İlk bakışta belli olmayan genel eğilim."], ["might", "Geleceğe ilişkin olasılık, kesin bir öngörü değil."]]}, {"id": "xnmg0q1", "t": "Making cities feel quieter", "d": "Şehir gürültüsü insanları nasıl etkiliyor, şehirler nasıl daha sakin hissettirilebilir? Bir sorun ve çözümleri.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Şehir yaşamı", "u": "https://www.bbc.co.uk/programmes/p0nmg0q1", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0nmfyjw.mp3", "pdf": "https://downloads.bbc.co.uk/learningenglish/features/6min/260521_6_minute_english_making_cities_feel_quieter_transcript.pdf", "qx": [{"p": "What does the opening experiment demonstrate?", "o": ["Surrounding sounds can affect how we feel.", "People prefer planes to trains.", "Cities become silent at night."], "a": 0, "w": "Girişteki ses deneyi çevrenin dinleyici üzerindeki etkisine dikkat çekiyor."}, {"p": "Which city does Chhavi describe?", "typ": ["Mumbai", "Mumbai India", "Bombay"], "w": "Konuşmacı yurt dışından döndüğü şehirdeki ses ortamını anlatıyor."}, {"p": "How many years did she spend in the US and Europe in total?", "typ": ["12", "twelve", "12 years", "twelve years"], "w": "Süreyi desibel değerleriyle karıştırma."}, {"p": "What does the speaker mean when she says people dress loud?", "o": ["Their shoes make a noise.", "They wear bright, striking clothes.", "They talk while shopping."], "a": 1, "w": "Loud burada görsel olarak dikkat çeken bir tarzı ifade ediyor."}, {"p": "Which TWO recordings were used in the park?", "o": ["Car engines", "Ocean waves", "Footsteps on unusual sand", "An airport announcement"], "a": [1, 2], "w": "Dalga ve basıldığında ses çıkaran kum örnekleri veriliyor."}, {"p": "According to the quiz answer, how many decibels is a whisper?", "typ": ["30", "thirty", "30 db", "30 decibels", "thirty decibels"], "w": "13 ilk tahmindi. Son bölümdeki düzeltmeye dikkat et."}], "help": [["decibel", "Ses düzeyini belirten birim."], ["handle", "Bir durumla başa çıkmak."], ["squeaky", "Tiz ve ince ses çıkaran."], ["by adding", "By + -ing, sonuca hangi yöntemle ulaşıldığını gösterir."]]}, {"id": "xds0pw6", "t": "United against food waste", "d": "Gıda israfının sebepleri ve çiftçiyle alıcıyı doğrudan buluşturan bir çözüm.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Gıda israfı", "u": "https://www.bbc.co.uk/programmes/p0ds0pw6", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0ds0nvx.mp3", "pdf": "https://downloads.bbc.co.uk/learningenglish/features/6min/221229_6_minute_english_united_against_food_waste.pdf", "qx": [{"p": "What share of the food grown is wasted, according to the opening of the episode?", "o": ["One half", "One tenth", "One third"], "a": 2, "w": "Girişte aktarılan oran üçte bir. Daha sonra duyacağın yüzde farklı bir ölçü."}, {"p": "Why does the speaker question buying summer fruit in winter?", "o": ["Transporting it over long distances creates emissions.", "It cannot be sold in supermarkets.", "It is only available from local farms."], "a": 0, "w": "Uzak ülkelerden uçakla taşıma örneğinin çevresel sonucunu dinle."}, {"p": "What did Josefina set up to reach customers?", "typ": ["an online shop", "online shop", "online store", "an online store", "a website", "website"], "w": "Amaç çiftçi ve tüketiciyi doğrudan buluşturmak."}, {"p": "Why was the old system difficult for farmers?", "o": ["They had to buy their own trucks.", "They could not easily predict what would sell.", "They were unable to grow different crops."], "a": 1, "w": "Sorun hangi ürünün alıcı bulacağının belirsizliğiydi."}, {"p": "What uncertainty affects the dates manufacturers print on food?", "o": ["How buyers will store it", "Which farm grew it", "How much a truck costs"], "a": 0, "w": "Alışverişten sonra ürünün hemen buzdolabına konup konmayacağı örnek veriliyor."}, {"p": "Which vegetable was the answer to the British growing-season quiz?", "typ": ["kale"], "w": "Son bölümde her mevsim yetişebilen seçenek açıklanıyor."}], "help": [["middlemen", "Üreticiyle alıcı arasındaki aracılar."], ["predict", "Önceden tahmin etmek."], ["worst-case scenario", "Olası en olumsuz durum."], ["used to sell", "Geçmişte düzenli yapılan bir işi anlatır."]]}, {"id": "x8p4rmk", "t": "Will Covid-19 change cities?", "d": "Büyük krizler şehirleri nasıl değiştirir? Paris ve Mumbai örnekleri, sayılar ve planlar.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Nüfus ve ulaşım", "u": "https://www.bbc.co.uk/programmes/p08p4rmk", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p08p4r36.mp3", "pdf": "https://downloads.bbc.co.uk/learningenglish/features/6min/200820_6_minute_english_cities_post_covid_19.pdf", "qx": [{"p": "What change did the presenters describe in cities during lockdown?", "o": ["Taxi traffic became louder.", "People could hear more birds.", "Everyone moved to the countryside."], "a": 1, "w": "Azalan trafik gürültüsünün yerine hangi sesin duyulduğunu dinle."}, {"p": "What is the main subject of this programme?", "o": ["How cities change in response to major disruptions", "How tourists choose hotels", "How to get a job in London"], "a": 0, "w": "Tarihî örnekleri ve güncel planları birleştiren düşünce kentlerin değişmesi."}, {"p": "In the Paris proposal, how many minutes would people need to walk to reach services?", "typ": ["15", "fifteen", "15 minutes", "fifteen minutes"], "w": "Süre toplu taşıma için değil, yürüyerek erişim için veriliyor."}, {"p": "Why might moving away from the centre be difficult for workers in Mumbai?", "o": ["They dislike quieter areas.", "City jobs are disappearing.", "The journey back to work may be too expensive."], "a": 2, "w": "İşler şehirde kalıyor ve günlük ulaşım masrafı karşılanamayabiliyor."}, {"p": "Which word in the discussion means a way of earning money to live?", "typ": ["livelihood", "livelihoods"], "w": "İş veya geçimi sağlayan kazanç yolu anlamında."}, {"p": "What population estimate for the Mumbai metropolitan area did this episode accept?", "o": ["About 2 million", "About 20 million", "About 200 million"], "a": 1, "w": "2020 tarihli programda verilen cevabı seç. Bu bir güncel nüfus sorusu değil."}], "help": [["metropolis", "Büyük ve önemli şehir."], ["commute", "Ev ve iş arasındaki düzenli yolculuk."], ["affordable", "Bütçeye uygun."], ["aim to", "Bir planın neyi hedeflediğini gösterir."]]}, {"id": "xements", "t": "Transport announcements", "d": "Tren, havaalanı ve metro anonsları: peron, kapı, gecikme gibi sayı ve detay yakalama.", "src": "bc", "lv": "A2", "k": "British Council · Ulaşım", "u": "https://learnenglish.britishcouncil.org/free-resources/listening/a2/transport-announcements", "qx": [{"p": "In announcement A, where should first-class passengers sit?", "o": ["Near the front", "At the back", "In the middle"], "a": 1, "w": "Rear arka kısım demektir."}, {"p": "Approximately how many minutes late is the Bristol service?", "typ": ["8", "eight", "8 minutes", "eight minutes"], "w": "Approximately yaklaşık anlamına geliyor."}, {"p": "Which platform should Bristol passengers go to after the change?", "typ": ["9", "nine", "platform 9", "platform nine"], "w": "İlk anons ile güncel peron bilgisini ayır."}, {"p": "Which gate is used for the Paris flight?", "typ": ["13", "thirteen", "gate 13", "gate thirteen"], "w": "Uçuş kodu ile kapı numarasını karıştırma."}, {"p": "Which TWO items should passengers prepare?", "o": ["Train tickets", "Passports", "Boarding passes", "Cash"], "a": [1, 2], "w": "Yolculardan kimlik ve uçağa biniş belgelerini hazırlamaları isteniyor."}, {"p": "Why should passengers in the first carriage move back?", "o": ["The front doors will stay shut.", "Their tickets are invalid.", "The next stop is closed."], "a": 0, "w": "Ön kapılar açılmayacağı için arka tarafa geçmeleri isteniyor."}], "help": [["rear", "Arka tarafta."], ["delayed", "Gecikmiş."], ["boarding", "Uçağa binme."]]}, {"id": "xeclass", "t": "Arriving late to class", "d": "Derse geç kalan bir öğrenci yanındakiyle konuşuyor: gün, sayfa, sayı ve sonda bir sürpriz.", "src": "bc", "lv": "B1", "k": "British Council · Üniversite", "u": "https://learnenglish.britishcouncil.org/free-resources/listening/b1/arriving-late-class", "qx": [{"p": "How many minutes of the class has the late student missed?", "typ": ["5", "five", "5 minutes", "five minutes"], "w": "Dersin ne kadar önce başladığını dinle."}, {"p": "On which day will students get their tests back?", "typ": ["Tuesday", "next Tuesday", "on Tuesday"], "w": "Sınavın yapılacağı değil, kâğıtların geri verileceği gün soruluyor."}, {"p": "Which textbook page are they using?", "typ": ["34", "thirty four", "thirty-four", "page 34"], "w": "Kitabı paylaşma isteğinden hemen önce söyleniyor."}, {"p": "Why does the second student want the conversation to stop?", "o": ["To leave early", "To finish a test", "To follow the lecture"], "a": 2, "w": "İkinci öğrenci dersi dinlemeye çalışıyor."}, {"p": "What subject did the late student expect?", "o": ["American history", "Software engineering", "Economics"], "a": 0, "w": "Öğrencinin beklediği ders ile girdiği ders farklı."}, {"p": "What does the student discover at the end?", "o": ["The exam was cancelled.", "This is the wrong class.", "The teacher has changed."], "a": 1, "w": "SEO ve tarih arasındaki kopukluğun nedeni yanlış derse gelmesi."}], "help": [["hand back", "Geri vermek."], ["mark", "Sınav kâğıdını değerlendirmek."], ["catch", "Sözlü ifadeyi duyup anlamak."]]}];
/* 14 Ara: 8 yeni BBC 6 Minute English bölümü (anons/reklam/jingle kesildi, sorular transkripte göre yazıldı) */
REC2.push(...[{"id": "x8w5sh", "t": "Can apps teach you a language?", "d": "Dil öğrenme uygulamaları gerçekten işe yarıyor mu? Örtük ve açık öğrenme, bir araştırmanın bulguları ve sınırları.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Dil uygulamaları", "u": "https://www.bbc.co.uk/programmes/p0p8w5sh", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0p8w5by.mp3", "qx": [{"p": "Which of these is NOT a language you can learn on Duolingo?", "o": ["Latin", "Klingon", "Elvish"], "a": 2, "w": "Sonda cevap veriliyor: Latin ve Klingon var, Elvish yok."}, {"p": "How is an adult learner different from a child, according to Liz?", "o": ["Adults study only a few hours a week, but children are surrounded by the language all the time.", "Adults never need grammar rules.", "Children learn languages more slowly than adults."], "a": 0, "w": "Children are constantly exposed … compared with … a few hours a week. Karşılaştırma sinyaline dikkat."}, {"p": "Which word means “being completely surrounded by something”?", "typ": ["immersion", "full immersion"], "w": "Full immersion: çocukların yaptığı gibi dilin tamamen içinde olmak."}, {"p": "Who did the study compare?", "o": ["Spanish speakers learning English with an app and in classes", "Children and adults learning Spanish", "Teachers using two different apps"], "a": 0, "w": "Two groups of Spanish speakers learning English, one using an app and one attending classes."}, {"p": "Which TWO results did the study find?", "o": ["App users improved a bit more on written grammar tests.", "App users improved more on listening tests.", "Classroom learners improved more on listening tests.", "Neither group improved."], "a": [0, 2], "w": "Key finding: yazılı gramerde uygulama grubu, dinlemede sınıf grubu daha çok gelişti."}, {"p": "Why does Liz say the study is limited?", "o": ["It looked at only one language, one app and one school.", "It was too expensive.", "The learners stopped using the app."], "a": 0, "w": "One particular language, one particular app, one particular school: tekrar edilen ifade sınırı vurguluyor."}, {"p": "What is Liz’s conclusion?", "o": ["Apps alone are enough.", "Combine apps with human teaching and other ways of studying.", "Stop learning grammar rules."], "a": 1, "w": "Some combination of human teaching and these platforms: sonuç cümlesi."}], "help": [["implicit", "Doğrudan söylenmeden, dolaylı yoldan."], ["explicit", "Açıkça, doğrudan anlatılan."], ["key finding", "Bir araştırmanın en önemli sonucu."], ["promising", "Umut verici."]]}, {"id": "xxqs31", "t": "Should we cycle more?", "d": "Hollanda’da bisiklet kültürü nasıl oluştu, Dubai neden bisikleti teşvik ediyor? Sebepler, çözümler ve yaşam kalitesi.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Bisiklet ve şehir", "u": "https://www.bbc.co.uk/programmes/p0nxqs31", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0nxqqhc.mp3", "qx": [{"p": "Which TWO reasons for choosing cycling are given at the start?", "o": ["It is good for people’s health.", "It is cheaper than walking.", "It is good for the environment.", "It is faster than the train."], "a": [0, 2], "w": "Good for their health and the environment: iki sebep tek cümlede."}, {"p": "What is making cycling accessible to more people, including older people?", "typ": ["electric bikes", "e-bikes", "electric bicycles", "electric bike"], "w": "Electric bikes are making cycling accessible to more people."}, {"p": "How did the bicycle change in the Netherlands in the industrial era?", "o": ["It went from a toy for rich people to an everyday means of transport.", "It became too expensive for most people.", "It was used only for sport."], "a": 0, "w": "From a toy for rich people to an everyday tool for transportation: bir milestone."}, {"p": "Why did bikes become cheaper in the Netherlands in the 1890s?", "o": ["New factories made them.", "The government paid for them.", "They were imported from Britain."], "a": 0, "w": "New factories made bikes cheaper to buy: sebep–sonuç."}, {"p": "Why do Gulf cities like Dubai want more cycling?", "o": ["To improve quality of life and rank high in global rankings.", "Because petrol is too expensive.", "Because there is little traffic."], "a": 0, "w": "Competitive … ranked very high … cycling is part of that quality of life solution."}, {"p": "How many kilometres of cycle tracks have already been built in Dubai?", "typ": ["600", "600 km", "600 kilometres", "600 kilometers", "six hundred"], "w": "The 600 kilometres of cycle tracks already built. Sayıyı not al."}, {"p": "How is Dubai dealing with the heat for cyclists?", "o": ["Water stations and shaded rest areas", "Cycling only at night", "Indoor cycle tracks"], "a": 0, "w": "A range of measures, including water stations and shaded rest areas."}, {"p": "Roughly how many bikes are there in the Netherlands?", "o": ["20 million", "24 million", "34 million"], "a": 1, "w": "Neil 34 milyon dedi; doğru cevap yaklaşık 24 milyon."}], "help": [["deeply ingrained", "Köklü, kolay değişmeyen."], ["take off", "Birden popüler ya da başarılı olmak."], ["milestone", "Gelişimde önemli bir dönüm noktası."], ["liveability", "Bir yerin yaşamaya elverişliliği."]]}, {"id": "xsp28m", "t": "Limiting screen time for children", "d": "Çocukların ekran süresi: uzmanlar teknolojiyi yasaklamak yerine ne öneriyor? Sorun ve çözüm.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Çocuklar ve ekran süresi", "u": "https://www.bbc.co.uk/programmes/p0nsp28m", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0nsp04k.mp3", "qx": [{"p": "What did Australia do at the end of last year?", "o": ["It banned social media apps for under-16s.", "It banned smartphones in all schools.", "It gave free tablets to children."], "a": 0, "w": "Australia banned access to social media apps for under 16s."}, {"p": "According to the UK media regulator, how many children aged three to four have a smartphone?", "o": ["1 in 20", "1 in 10", "1 in 5"], "a": 2, "w": "Neil 1 in 20 dedi; doğru cevap C, 1 in 5."}, {"p": "What does Emily suggest parents should do?", "o": ["Take technology away from children completely.", "Be intentional about how children use technology.", "Let children decide their own screen time."], "a": 1, "w": "It’s not as much getting them away from technology but being really intentional."}, {"p": "Complete Emily’s idea: “The ___ needs to be higher.” (one word)", "typ": ["bar", "the bar"], "w": "The bar: standartlar, beklentiler. Set the bar higher."}, {"p": "Which TWO things does Becky say parents want?", "o": ["to understand what is really happening with technology and kids", "to buy their children more devices", "practical, realistic things they can do at home", "to stop using the internet at home"], "a": [0, 2], "w": "Eager to understand … and then have practical, realistic things they can do in their home."}, {"p": "What example of a small shift does Becky give?", "o": ["Moving the device somewhere it can’t be seen", "Turning off the Wi-Fi every evening", "Giving children a cheaper phone"], "a": 0, "w": "Moving the device somewhere it can’t be seen."}, {"p": "Why does this shift help?", "o": ["It is hard for a child to see a screen and not want to use it.", "Devices break easily.", "Parents need the phone themselves."], "a": 0, "w": "It’s a really hard thing … to see a screen in a room and not want to use it."}], "help": [["screen time", "Ekran başında geçen süre."], ["intentional", "Bilinçli, belli bir amaçla."], ["eager", "İstekli, hevesli."], ["shift", "Küçük değişiklik."]]}, {"id": "xg2d84", "t": "Why are we all so stressed?", "d": "Modern hayatta stres nereden geliyor, nasıl başa çıkılır? Sınav kaygısı ve somut öneriler.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Stres", "u": "https://www.bbc.co.uk/programmes/p0ng2d84", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0ng2c3n.mp3", "qx": [{"p": "What makes Neil feel stressed?", "o": ["Not having enough time to do something", "Trying something new", "Taking exams"], "a": 0, "w": "Not having enough time to do something. That really makes me stressed out."}, {"p": "What makes Becca feel stressed?", "o": ["Doing something she has never tried before and is not good at", "Reading the news", "Working in a noisy office"], "a": 0, "w": "When I’m trying to do something that I’ve never tried before and I’m not very good at it."}, {"p": "Which word means “mental or physical exhaustion caused by working too hard”?", "typ": ["burnout", "burn-out", "burn out"], "w": "Overwhelm can lead to burnout."}, {"p": "If a feeling becomes “chronic”, it …", "o": ["lasts for a long time.", "disappears quickly.", "is not serious."], "a": 0, "w": "Chronic, meaning that it lasts for a long time."}, {"p": "What does Claudia say about feeling nervous in an exam?", "o": ["Nerves can help you think more clearly and perform better.", "Nerves always make your performance worse.", "You should leave the exam if you feel nervous."], "a": 0, "w": "You may well perform better … nerves can help concentrate the mind."}, {"p": "Which TWO pieces of advice does Claudia give?", "o": ["Accept that your to-do list will never end.", "Work longer hours.", "Slow down.", "Avoid difficult tasks."], "a": [0, 2], "w": "Slowing down … ve accept that your to-do list is never going to end."}, {"p": "Which activity did Claudia’s research find the most relaxing?", "o": ["Reading", "Walking in nature", "Listening to music"], "a": 0, "w": "Neil walking in nature dedi; doğru cevap reading."}], "help": [["overwhelm", "Altından kalkamama, bunalma hâli."], ["burnout", "Aşırı çalışmaktan tükenme."], ["nerves", "Gerginlik, kaygı (gündelik dil)."], ["one size fits all", "Herkese aynı çözüm."]]}, {"id": "x1cztb", "t": "Why you need a good night’s sleep", "d": "İyi uykunun beyne ve bedene etkileri; uykusuzluğun kısa ve uzun vadeli sonuçları.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Uyku", "u": "https://www.bbc.co.uk/programmes/p0k1cztb", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0k1cywr.mp3", "qx": [{"p": "People who get enough sleep live about how many years longer?", "typ": ["5", "five", "5 years", "five years", "about five years"], "w": "People who get enough sleep live about five years longer."}, {"p": "What happens if you try to work after a bad night’s sleep?", "o": ["You can’t concentrate or take in new information.", "You work faster than usual.", "You remember everything better."], "a": 0, "w": "You just can’t concentrate. Your brain isn’t in the right state to take in new information."}, {"p": "What does the brain do with new information while we sleep?", "o": ["It moves it from short-term to long-term storage.", "It deletes most of it.", "It turns it into dreams only."], "a": 0, "w": "Consolidates the information, takes it from short term storage to long term storage."}, {"p": "“Sleep on it” means …", "o": ["delay a decision until you’ve had time to think.", "sleep at work.", "forget about the problem."], "a": 0, "w": "To sleep on it means to delay making a decision until you’ve had time to think about it."}, {"p": "Sleep deprivation activates which response in the body?", "typ": ["fight or flight", "fight-or-flight", "the fight or flight response", "fight or flight response"], "w": "It activates a fight or flight response."}, {"p": "Which TWO long-term problems can lack of sleep cause?", "o": ["heart disease", "a better memory", "a weakened immune system", "a longer life"], "a": [0, 2], "w": "Problems including heart disease and a weakened immune system: knock-on effects."}, {"p": "How much of the average person’s life is spent asleep?", "o": ["a half", "a quarter", "a third"], "a": 2, "w": "About a third: Phil doğru tahmin etti."}], "help": [["take in", "Anlamak, kavramak (bilgiyi)."], ["consolidate", "Pekiştirmek, kalıcı hâle getirmek."], ["deprivation", "Yoksunluk."], ["knock-on effect", "Dolaylı sonuç, zincirleme etki."]]}, {"id": "xvg0p7", "t": "Social media and teenage health", "d": "Sosyal medya gençlerin ruh sağlığını nasıl etkiliyor? Algoritmalar, reklam geliri ve ebeveynlerin sorumluluğu.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Sosyal medya ve gençler", "u": "https://www.bbc.co.uk/programmes/p0gvg0p7", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0gvfxst.mp3", "qx": [{"p": "Adolescents who spend more than three hours a day on social media have …", "o": ["double the risk of depression and anxiety.", "better grades at school.", "half the risk of anxiety."], "a": 0, "w": "Double the risk of developing depression and anxiety."}, {"p": "An adolescent is someone aged between … (write the ages, e.g. 5 to 9)", "typ": ["10 to 19", "10-19", "10–19", "ten to nineteen", "between 10 and 19", "10 and 19"], "w": "An adolescent is someone aged 10 to 19."}, {"p": "What percentage of teens say they are regularly exposed to hate-based content?", "typ": ["64", "64%", "64 %", "64 percent", "sixty-four", "sixty four"], "w": "64% of teens … regularly exposed to hate-based content."}, {"p": "What are algorithms?", "o": ["Rules and calculations that prioritise and personalise the content a user sees", "A type of advertisement", "Messages that disappear after a time"], "a": 0, "w": "A complex set of rules and calculations that prioritise and personalise the content."}, {"p": "Why do platforms want to keep users online for as long as possible?", "o": ["Their revenue comes from advertising.", "They want to improve users’ mental health.", "The government pays them."], "a": 0, "w": "Because the revenue comes from advertising: sebep cümlesi."}, {"p": "According to Professor Sridhar, the onus has been put on …", "o": ["parents and concerned adults.", "teachers and schools.", "the app companies."], "a": 0, "w": "The onus has really been put on parents and concerned adults to find solutions."}, {"p": "Why is it a “losing battle” for parents?", "o": ["Social media is the teenager’s entire social network.", "Phones are too expensive.", "Teenagers do not use social media much."], "a": 0, "w": "It’s a losing battle because it’s their entire social network."}, {"p": "What percentage of 13 to 24-year-olds use Snapchat?", "o": ["70%", "80%", "90%"], "a": 2, "w": "Beth 80% dedi; doğru cevap 90%."}], "help": [["adolescent", "10–19 yaş arası genç."], ["algorithm", "İçeriği seçen kurallar ve hesaplamalar."], ["revenue", "Gelir."], ["onus", "Sorumluluk, yük."]]}, {"id": "x3h5s0", "t": "Why do we procrastinate?", "d": "İşleri neden son dakikaya bırakırız? Ertelemenin sebepleri, sonuçları ve çözüm önerileri.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Erteleme", "u": "https://www.bbc.co.uk/programmes/p0f3h5s0", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0f3h4yj.mp3", "qx": [{"p": "Which TWO effects of procrastination are mentioned at the start?", "o": ["higher levels of stress", "more free time", "lower well-being", "better health"], "a": [0, 2], "w": "People who procrastinate have higher levels of stress and lower well-being."}, {"p": "Procrastination is also linked with …", "o": ["lower financial and career success.", "higher salaries.", "better relationships."], "a": 0, "w": "Linked with lower financial and career success."}, {"p": "Why does Ishan say he procrastinates?", "o": ["He tells himself he works better under pressure.", "He has too little work.", "His boss tells him to wait."], "a": 0, "w": "I procrastinate because I work better under pressure. That’s what I’ve told myself."}, {"p": "For Sam, procrastination is mainly …", "o": ["an emotional response.", "a time management problem.", "a health problem."], "a": 0, "w": "With me, it’s more of an emotional response."}, {"p": "Our cave-dwelling ancestors acted suddenly, without thinking about the consequences. They were ___.", "typ": ["impulsive"], "w": "Our ancestors were impulsive: acted suddenly on instinct."}, {"p": "Which TWO tips can help you stop procrastinating?", "o": ["Break the task down into smaller stages.", "Work only at night.", "Forgive yourself for procrastinating in the past.", "Wait until the deadline is close."], "a": [0, 2], "w": "Breaking down the task … also forgiving yourself for procrastinating in the past."}, {"p": "What percentage of people procrastinate so much that it interferes with daily life?", "o": ["10%", "20%", "30%"], "a": 1, "w": "Sam 10% dedi; doğru cevap yaklaşık 20%."}], "help": [["procrastinate", "Ertelemek, işi sonraya bırakmak."], ["under pressure", "Baskı altında."], ["impulsive", "Düşünmeden ani davranan."], ["gratification", "Haz, tatmin."]]}, {"id": "xzpcpf", "t": "Loneliness", "d": "Yalnızlık yeni bir duygu mu? Edebiyattaki izleri, hayatın zor dönemleri ve ne zaman sorun hâline geldiği.", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Yalnızlık", "u": "https://www.bbc.co.uk/programmes/p08zpcpf", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p08zp9td.mp3", "qx": [{"p": "What does Fay Bound Alberti say about loneliness?", "o": ["It is a relatively new emotional state.", "It is as old as humans.", "It is only a problem for old people."], "a": 0, "w": "Loneliness is a relatively new emotional state."}, {"p": "What is true about Robinson Crusoe, an 18th-century novel?", "o": ["There is not a single reference to loneliness.", "Loneliness is its main topic.", "The hero lives in a big city."], "a": 0, "w": "Not a single reference to loneliness; 19. yüzyıl romanları ise yalnız insanlarla dolu."}, {"p": "Which two-word phrase describes the shift in how people behaved and thought in the 19th century?", "typ": ["social change", "social changes"], "w": "Because of a shift … called social change."}, {"p": "Why did some female authors like Virginia Woolf look for solitude?", "o": ["It helped them be creative.", "They were afraid of people.", "They had no family."], "a": 0, "w": "Being alone … helped them be creative."}, {"p": "Which TWO are examples of “pinch points” in life?", "o": ["getting married or becoming a mother", "going on holiday", "getting divorced", "starting a new hobby"], "a": [0, 2], "w": "When we become married, we become mothers, we get divorced."}, {"p": "When does loneliness become a real problem?", "o": ["When it becomes chronic", "When it lasts one evening", "When you live with your family"], "a": 0, "w": "When it’s a problem is when it becomes chronic: so long-lasting."}, {"p": "How many years has Mauro Morandi lived alone on the island?", "o": ["6 years", "31 years", "44 years"], "a": 1, "w": "Rob 6 yıl dedi; doğru cevap 31 yıl."}], "help": [["keep someone company", "Biri yalnız kalmasın diye yanında olmak."], ["solitude", "Yalnız kalma (çoğu zaman isteyerek)."], ["pinch point", "Hayatın zor, değişim dönemleri."], ["chronic", "Uzun süren, süreğen."]]}]);
Object.assign(CUT,{x8w5sh:[29.75,389.6], xxqs31:[7.7,366.1], xsp28m:[31.4,398.8], xg2d84:[37.75,373.75], x1cztb:[7.7,334.7], xvg0p7:[8.5,361.5], x3h5s0:[8.2,366.25], xzpcpf:[13.25,371.3]});
const DUR={"p08gkbcv":377.94,"p08p4r36":363.78,"p08zp9td":379.25,"p0ds0nvx":378.1,"p0f3h4yj":374.26,"p0gvfxst":370.0,"p0k1cywr":374.96,"p0ng2c3n":402.89,"p0nmfyjw":397.53,"p0nsp04k":407.3,"p0nxqqhc":373.86,"p0p8w5by":397.4};
/* 14 Ara: syllabus’a göre 3 bölüm daha (Chocolate · Bilingualism · Extremes) */
REC2.push(...[{"id": "x63cwm", "t": "Should we pay more for chocolate?", "d": "Kakao neden pahalanıyor? Ormansızlaşmayı durdurmak için çıkan yeni AB yasası çiftçileri, şirketleri ve tüketiciyi nasıl etkiler? (CC Booklet: Chocolate)", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Çikolata", "u": "https://www.bbc.co.uk/programmes/p0n63cwm", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0n63bjf.mp3", "qx": [{"p": "What kind of chocolate does Neil like?", "o": ["Dark chocolate with chilli", "Milk chocolate with nuts", "Dark chocolate with sea salt"], "a": 0, "w": "Neil: the one that’s got some chilli in it. Sea salt Becca’nın tercihi."}, {"p": "What has happened to cocoa in recent years?", "o": ["It has become more expensive.", "It has become cheaper.", "Its price has not changed."], "a": 0, "w": "It’s become more expensive in recent years."}, {"p": "The new law would stop companies buying cocoa from land where trees were cut down in the last ___ years.", "typ": ["6", "six"], "w": "…cut down in the last six years."}, {"p": "Which word means “the process of cutting down trees”?", "typ": ["deforestation"], "w": "The process of cutting down trees is called deforestation."}, {"p": "Why does Albert think the law won’t change much for his company?", "o": ["His cocoa can already be traced back to the farms.", "He buys all his cocoa in Europe.", "His company is going to close."], "a": 0, "w": "All of our cocoa is already traced back to the plantation."}, {"p": "Why is giving a geolocation difficult for some farmers? Choose TWO.", "o": ["They live in remote places.", "Not all of them have mobile phones.", "They do not want to sell their cocoa.", "The law is written only in English."], "a": [0, 1], "w": "…they live in remote places and don’t all have mobile phones."}, {"p": "Why would the first chocolate lover pay more?", "o": ["The money would go to local people and help stop deforestation.", "Chocolate is already too expensive.", "She does not care where cocoa comes from."], "a": 0, "w": "The money will go to local people … also to tackle deforestation."}, {"p": "About how many tonnes of cocoa beans were imported to Europe in 2023?", "o": ["500,000 tonnes", "2 million tonnes", "10 million tonnes"], "a": 1, "w": "Neil 500,000 dedi; doğru cevap 2 million tonnes."}], "help": [["deforestation", "Ormansızlaşma, ağaç kesimi."], ["co-op", "Çalışanlarına ait çiftlik, kooperatif."], ["trace back", "Bir şeyin nereden geldiğini bulmak."], ["remote", "Uzak, ıssız."]]}, {"id": "x3hr2m", "t": "Learning multiple languages", "d": "Birden fazla dil bilmenin beyne etkileri ve göç eden bir ailenin yeni dil öğrenme hikâyesi. (CC Booklet: Bilingualism)", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Çok dillilik", "u": "https://www.bbc.co.uk/programmes/p0l3hr2m", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0l3hptj.mp3", "qx": [{"p": "What do we call someone who knows many languages?", "typ": ["polyglot", "a polyglot"], "w": "Someone who knows multiple languages is called a polyglot."}, {"p": "What do children who speak several languages have to do? Choose TWO.", "o": ["Focus on one language and ignore the other", "Switch languages depending on who they are speaking to", "Translate everything into English", "Stop using their first language"], "a": [0, 1], "w": "…focus on one language and ignore another … switch from one language to the other depending on who they’re speaking to."}, {"p": "What is true about bilingual adults with dementia?", "o": ["They show symptoms later than monolinguals.", "They never get dementia.", "They show symptoms earlier than monolinguals."], "a": 0, "w": "They seem to show symptoms later … compared to monolinguals."}, {"p": "Fredrik says juggling several languages is like a brain ___ . (one word)", "typ": ["workout"], "w": "It’s like a brain workout: beyin için egzersiz."}, {"p": "Why did Victoria learn so many languages?", "o": ["Her family moved from Rwanda to Kenya and then to Norway.", "She studied languages at university.", "Her parents were language teachers."], "a": 0, "w": "Her family moved from Rwanda to Kenya and then to Norway when she was a teenager."}, {"p": "How was learning Norwegian for Victoria’s parents?", "o": ["It was difficult, but they continued.", "It was very easy for them.", "They stopped after a few months."], "a": 0, "w": "It wasn’t easy … they soldier on: zor olsa da devam ettiler."}, {"p": "What tip does Victoria give?", "o": ["Go to places like a market to hear people using the language.", "Learn all the grammar rules first.", "Only study with a teacher."], "a": 0, "w": "Immerse yourself: go to the market or into the street."}, {"p": "Which country has the most official languages?", "o": ["Zimbabwe", "Switzerland", "Bolivia"], "a": 2, "w": "Neil Zimbabwe dedi; doğru cevap Bolivia (37 dil)."}], "help": [["polyglot", "Birçok dil bilen kişi."], ["juggle", "Birkaç şeyi aynı anda idare etmek."], ["pick up", "Ortamda kendiliğinden öğrenmek."], ["soldier on", "Zor olsa da devam etmek."]]}, {"id": "x7j4vf", "t": "How do we adapt to the cold?", "d": "İnsanlar soğuğu neden farklı hisseder? Giysiler, cinsiyet, alışkanlık ve Kuzey Finlandiya’daki ren geyiği çobanları. (Skillful Unit 6: Extremes)", "src": "bbc", "lv": "B1–B2", "k": "BBC 6 Minute English · Soğuk ve uç koşullar", "u": "https://www.bbc.co.uk/programmes/p0n7j4vf", "mp3": "https://open.live.bbc.co.uk/mediaselector/6/redir/version/2.0/mediaset/audio-nondrm-download/proto/https/vpid/p0n7j0wx.mp3", "qx": [{"p": "How cold can winter get in Finland?", "o": ["Minus 20 degrees Celsius", "Minus 89 degrees Celsius", "Minus 5 degrees Celsius"], "a": 0, "w": "Winter temperatures drop to minus 20 degrees Celsius. −89 rekor sıcaklık sorusu."}, {"p": "What does Becca prefer?", "o": ["Being too hot and cooling down", "Being too cold and warming up", "Staying at home all winter"], "a": 0, "w": "I’d rather be too hot and cool down than too cold and try to warm up."}, {"p": "Our experience of cold depends on which TWO things mentioned first?", "o": ["Our genes", "Our culture and place of birth", "Our height", "Our job"], "a": [0, 1], "w": "…depends on many things, including our genes, culture and place of birth."}, {"p": "According to Ganyan, what should we consider first and foremost?", "o": ["Gender", "Age", "The weather forecast"], "a": 0, "w": "First and foremost … the gender differs."}, {"p": "Who does Dr Cara Ocobock study?", "o": ["Reindeer herders in Northern Finland", "Scientists in Antarctica", "Football players in Brazil"], "a": 0, "w": "She studies reindeer herders in Northern Finland."}, {"p": "Do the reindeer herders deal better with the cold?", "o": ["Yes and no: there is no clear answer.", "Yes, always.", "No, never."], "a": 0, "w": "Yes and no: partly and partly not."}, {"p": "What is the shaking movement your muscles make when you are cold?", "typ": ["shiver", "a shiver", "shivering", "shivers"], "w": "They are far less likely to shiver."}, {"p": "Where was the lowest temperature ever recorded?", "o": ["The Arctic", "Antarctica", "The top of Mount Everest"], "a": 1, "w": "Becca doğru bildi: Antarctica, Vostok istasyonu, 1983."}], "help": [["first and foremost", "Her şeyden önce."], ["tolerant of", "Bir şeye dayanabilen."], ["be used to", "Alışık olmak."], ["shiver", "Titremek."]]}]);
Object.assign(CUT,{x63cwm:[32.3,373.8],x3hr2m:[5.55,411.4],x7j4vf:[38.8,398.4]});
Object.assign(DUR,{p0n63bjf:381.41,p0l3hptj:419.37,p0n7j0wx:406.23});
REC2.forEach(r=>{if(CUT[r.id])[r.s,r.e]=CUT[r.id];const v=(r.mp3||'').match(/vpid\/(\w+)\.mp3/);if(v)r.dur=DUR[v[1]]});REC.push(...REC2);
/* British Council kayıtları da sitenin içinde çalar (ses BC'nin sunucusundan akar; reklam/anons yok, kayıt baştan sona) */
const BCMP3={"wlb":["LE_listening_B1_Work_life_balance",179.27],"dec":["LE_listening_B1_Making_a_decision",209.35],"div":["LE_listening_B1_Team_meeting_about_diversity",176.94],"lec":["LE_listening_B1_An_introduction_to_a_lecture",210.53],"pan":["LE_listening_A2_Facts_and_figures",130.34],"fib":["LE_listening_A2_Understanding_an_explanation",157.29],"xements":["LE_listening_A2_Transport_announcements",148.47],"xeclass":["LE_listening_B1_Arriving_late_to_class",144.2]};
REC.forEach(r=>{const b=BCMP3[r.id];if(b&&!r.mp3){r.mp3='https://learnenglish.britishcouncil.org/sites/podcasts/files/'+b[0]+'.mp3';r.s=0;r.e=b[1];r.dur=b[1]}});
/* Syllabus bağlantısı: her kayıt P1 syllabus’ındaki bir üniteye denk geliyor; denk gelmeyenler çıkarıldı */
const SYL={x8gkk79:'Skillful U5 Food',xnmg0q1:'Skillful U3 Cities',xds0pw6:'Skillful U5 Food',x8p4rmk:'Skillful U3 Cities · MC2 U4',x8w5sh:'Booklet: Bilingualism · MC2 U2 Education',xxqs31:'Skillful U3 Cities · U4 Culture',xsp28m:'MC2 U1 The News Media',xg2d84:'Booklet: Work and Stress',x1cztb:'Booklet: Sleepy Teens',xvg0p7:'MC2 U1 The News Media · Booklet: Media Literacy',x3h5s0:'Skillful U2 Time',x63cwm:'Booklet: Chocolate · Skillful U5 Food',x3hr2m:'Booklet: Bilingualism · Skillful U4 Culture',x7j4vf:'Skillful U6 Extremes',wlb:'Booklet: Work and Stress · MC2 U3',dec:'MC2 U3 The World of Business',div:'MC2 U3 The World of Business',pan:'Booklet: Big Numbers',xements:'Booklet: Heathrow Airport · Skillful U3 Cities',xeclass:'MC2 U2 Education · Campus Life'};
for(let i=REC.length-1;i>=0;i--){const r=REC[i];if(!SYL[r.id])REC.splice(i,1);else r.sy=SYL[r.id]}
const RORD=r=>r.src==='bbc'?0:r.lv==='B1'?1:2;REC.sort((a,b)=>RORD(a)-RORD(b));
function fRec(view,tabs){
  const st=id=>{const h=(W.rec||{})[id];return h?`${h[0]}/${h[1]}`:''};
  view.innerHTML=`${finalHead()}${tabs}
  <p class="lede">Her kayıt syllabus’taki bir üniteye denk geliyor (Skillful Listening &amp; Speaking 1, CC Booklet, Making Connections 2). Hepsi burada çalar: BBC bölümlerinde sadece konuşma kısmı var (anons, reklam ve müzik kesildi), British Council kayıtları zaten baştan sona konuşma. Not alarak dinle, sonra soruları çöz.</p>
  <div class="recs">${REC.map((r,i)=>`<div class="rec ${r.src==='bbc'?'bbc':''}"><div class="rec-h"><span class="rec-lv">${r.lv}</span><small>${esc(r.k)}</small>${st(r.id)?`<span class="rec-s">${st(r.id)}</span>`:''}</div><b lang="en">${esc(r.t)}</b>${r.sy?`<span class="rec-sy">Syllabus: ${esc(r.sy)}</span>`:''}<p>${esc(r.d)}</p><div class="row"><a class="b3 sm" href="#final/dinle/${r.id}">${r.mp3?'Dinle ve ':''}${(r.qx||r.q).length} soruyu çöz</a></div></div>`).join('')}</div>
  <section class="block tips-box"><h2 class="sec">Sınavda dinlerken</h2><ul><li>Kayıt başlamadan soruları oku, anahtar kelimelerin altını çiz.</li><li>Sayı, tarih, isim ve sıralama sözcüklerini (first, another, finally) not al.</li><li>Seçenekte kayıttaki kelimenin aynısı varsa dikkat: doğru cevap çoğu zaman aynı fikrin farklı kelimelerle söylenmiş hâlidir.</li><li>İlk dinlemede ana fikri, ikinci dinlemede detayları yakala.</li></ul>
  <a class="b3 ghost sm" href="#final/dinle/ornek">Ek pratik: örnek paragrafları cihaz sesiyle dinle</a></section>
  <p class="mute small">Kaynaklar: BBC Learning English (6 Minute English) ve British Council LearnEnglish, ${REC.length} ücretsiz kayıt. Ses ve metinler onların sunucularından gelir; bu sitede kopyası yok.</p>`;
}
function fRecQ(view,tabs,id){
  const r=REC.find(x=>x.id===id);if(!r){location.hash='#final/dinle';return}
  const qs=r.qx?r.qx.map(q=>{if(q.typ)return {p:q.p,typ:q.typ,w:q.w};if(Array.isArray(q.a))return {p:q.p,o:q.o,a:q.a,w:q.w};const ix=q.o.length===2?[0,1]:shuf(q.o.map((x,i)=>i));return {p:q.p,o:ix.map(i=>q.o[i]),a:ix.indexOf(q.a),w:q.w}})
    :r.q.map(([p,o,a])=>{const ix=o.length===2?[0,1]:shuf(o.map((x,i)=>i));return {p,o:ix.map(i=>o[i]),a:ix.indexOf(a)}});
  const bbc=r.src==='bbc',play=!!r.mp3,SRC=bbc?'BBC':'British Council';
  const mm=x=>{x=Math.max(0,x);return Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0')};
  const player=play?`<div class="player rec-play ${bbc?'bbc':'bcp'}"><div><small>${esc(r.k)}</small><b lang="en">${esc(r.t)}</b>${r.sy?`<span class="rec-sy">Syllabus: ${esc(r.sy)}</span>`:''}
     <div class="ap"><button class="ap-pp" id="app" aria-label="Oynat">${ICP.play}</button><div class="ap-mid"><input type="range" class="ap-bar" id="apb" min="0" max="${(r.e-r.s).toFixed(1)}" step="0.1" value="0" aria-label="Kaydın konumu"><div class="ap-t"><span id="apc">0:00</span><span>${mm(r.e-r.s)}</span></div></div></div>
     <div class="ap-ctl"><button class="chip" id="apr">−10 sn</button><button class="chip" id="apf">+10 sn</button><span class="ap-sp">${[.75,.9,1].map(v=>`<button class="chip" data-rate="${v}" aria-pressed="${v===1}">${v}×</button>`).join('')}</span></div></div></div>
    <p class="mute small">${bbc?'Sadece bölümün kendisi çalar (baştaki anons ve kapanış müziği kesildi). Ses BBC’nin sunucusundan gelir.':'Kayıt baştan sona çalar. Ses British Council’ın sunucusundan gelir.'} Açılmazsa: <a href="${r.u}" target="_blank" rel="noopener">${SRC} sayfası ↗</a>${r.pdf?` · Metin: <a href="${r.pdf}" target="_blank" rel="noopener">BBC PDF ↗</a>`:''}</p>`
   :`<div class="player rec-play"><div><small>${r.lv} · ${esc(r.k)}</small><b lang="en">${esc(r.t)}</b><p class="mute small">1) Kaydı aç ve dinle · 2) Buraya dön · 3) Cevapla. Gerekirse ikinci kez dinle.</p></div><a class="b3" href="${r.u}" target="_blank" rel="noopener">Kaydı aç ↗</a></div>`;
  const help=r.help&&r.help.length?`<details class="reveal"><summary>Dinlemeden önce: ${r.help.length} anahtar ifade</summary><dl class="syn">${r.help.map(([w,m])=>`<dt lang="en" style="text-decoration:none">${esc(w)}</dt><dd>${esc(m)}</dd>`).join('')}</dl></details>`:'';
  const qh=(q,k)=>`<div class="exq" id="cq${k}"><div class="exq-h"><b>${k+1}.</b><div><p class="exq-p" lang="en">${esc(q.p)}</p>${Array.isArray(q.a)?'<small class="mute">İki seçenek işaretle.</small>':''}</div></div>`+
    (q.typ?`<div class="exo"><input class="typebox rin" data-t="${k}" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"></div>`
     :`<div class="exo">${q.o.map((o,j)=>`<button data-q="${k}" data-j="${j}" aria-pressed="false" lang="en"><span>${'abcd'[j]}</span>${esc(o)}</button>`).join('')}</div>`)+`<div class="exw"></div></div>`;
  view.innerHTML=`${finalHead()}${tabs}<a href="#final/dinle" class="wback">‹ Kayıtlar</a>
  <section class="comp">${player}${help}
  <textarea class="notes-box" placeholder="Notların: konuşanlar, ana fikir, sayılar, kararlar…"></textarea>
  <div class="cq">${qs.map(qh).join('')}</div>
  <div class="row"><button class="b3" id="cchk">Kontrol et</button></div><div id="cres"></div></section>`;
  const ans={};let done=false;let au=null;
  if(play){au=new Audio();au.preload='metadata';au.src=r.mp3+'#t='+r.s+','+r.e;const S0=r.s,E0=r.e,pp=$('#app',view),bar=$('#apb',view),cur=$('#apc',view);
    let bad=false;au.addEventListener('loadedmetadata',()=>{if(r.dur&&isFinite(au.duration)&&Math.abs(au.duration-r.dur)>2){bad=true;au.pause();pp.disabled=true;toast('Bu cihaza farklı bir ses sürümü geldi; '+SRC+' sayfasından dinle');const n=document.createElement('p');n.className='mute small';n.innerHTML='Ses beklenen sürümde gelmedi, burada çalmıyoruz. <a href="'+r.u+'" target="_blank" rel="noopener">'+SRC+' sayfası ↗</a>';pp.closest('.player').after(n)}});
    const inRange=()=>{if(au.currentTime<S0-.05||au.currentTime>=E0-.05)au.currentTime=S0};
    const ui=()=>{const rel=Math.min(E0-S0,Math.max(0,au.currentTime-S0));if(!bar.matches(':active'))bar.value=rel;cur.textContent=mm(rel);pp.innerHTML=au.paused?ICP.play:ICP.pause;pp.setAttribute('aria-label',au.paused?'Oynat':'Duraklat')};
    pp.onclick=()=>{if(bad)return;if(au.paused){if(au.readyState<1)au.addEventListener('loadedmetadata',inRange,{once:true});else inRange();au.play().catch(()=>toast('Ses açılamadı, '+SRC+' sayfasını dene'))}else au.pause();ui()};
    au.ontimeupdate=()=>{if(au.currentTime>=E0){au.pause();au.currentTime=E0}else if(!au.paused&&au.currentTime<S0-.05)au.currentTime=S0;ui()};
    au.onplay=au.onpause=au.onended=ui;
    bar.oninput=()=>{au.currentTime=S0+(+bar.value);ui()};
    $('#apr',view).onclick=()=>{au.currentTime=Math.max(S0,au.currentTime-10);ui()};
    $('#apf',view).onclick=()=>{au.currentTime=Math.min(E0-.5,Math.max(S0,au.currentTime)+10);ui()};
    addEventListener('hashchange',()=>au.pause(),{once:true});}
  view.onclick=e=>{const rb=e.target.closest('[data-rate]');if(rb&&au){au.playbackRate=+rb.dataset.rate;au.defaultPlaybackRate=+rb.dataset.rate;$$('[data-rate]',view).forEach(x=>x.setAttribute('aria-pressed',x===rb));return}
    const b=e.target.closest('[data-q]');if(!b||done)return;const k=b.dataset.q,j=+b.dataset.j,q=qs[k];
    if(Array.isArray(q.a)){const s=new Set(ans[k]||[]);s.has(j)?s.delete(j):s.add(j);if(s.size>2)s.delete([...s][0]);ans[k]=[...s];$$(`[data-q="${k}"]`,view).forEach(x=>x.setAttribute('aria-pressed',s.has(+x.dataset.j)))}
    else{ans[k]=j;$$(`[data-q="${k}"]`,view).forEach(x=>x.setAttribute('aria-pressed',x===b))}snd.tap()};
  view.oninput=e=>{const t=e.target.closest('[data-t]');if(t)ans[t.dataset.t]=t.value};
  const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/[.,!?£]/g,'').replace(/\s+/g,' ').trim();
  $('#cchk').onclick=()=>{if(done){const n=REC[(REC.indexOf(r)+1)%REC.length];location.hash='#final/dinle/'+n.id;return}
    const empty=qs.some((q,k)=>ans[k]===undefined||ans[k]===''||(Array.isArray(q.a)&&ans[k].length<2));
    if(empty&&!confirm('Boş soru var. Kontrol edilsin mi?'))return;done=true;let ok=0;if(au)au.pause();
    qs.forEach((q,k)=>{const a=ans[k],box=$('#cq'+k,view);let good;
      if(q.typ){good=q.typ.some(x=>norm(x)===norm(a));const inp=$('input',box);inp.disabled=true;inp.classList.add(good?'right':'wrong')}
      else if(Array.isArray(q.a)){good=Array.isArray(a)&&a.length===2&&q.a.every(x=>a.includes(x));$$('button',box).forEach((b,j)=>{b.disabled=true;if(q.a.includes(j))b.classList.add('right');else if((a||[]).includes(j))b.classList.add('wrong')})}
      else{good=a===q.a;$$('button',box).forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===a)b.classList.add('wrong')})}
      if(good)ok++;box.classList.add(good?'ok':'no');
      const right=q.typ?q.typ[0]:Array.isArray(q.a)?q.a.map(i=>q.o[i]).join(' + '):q.o[q.a];
      $('.exw',box).innerHTML=(good?'':`<b>Doğrusu: ${esc(right)}</b>${q.w?' · ':''}`)+(q.w?esc(q.w):'')});
    W.rec=W.rec||{};W.rec[r.id]=[ok,qs.length];W.comp=W.comp||{};const h=W.comp.dinle||[0,0];W.comp.dinle=[h[0]+ok,h[1]+qs.length];wsave();
    $('#cres',view).innerHTML=`<div class="ex-score small-score"><div class="big">${ok}/${qs.length}</div><div><b>${ok===qs.length?'Hepsi doğru.':'Yanlışlar için o bölümü bir kez daha dinle.'}</b><p>${bbc?`Takıldığın yeri <a href="${r.pdf||r.u}" target="_blank" rel="noopener">${r.pdf?'BBC metninde (PDF)':'BBC bölüm sayfasında'}</a> kontrol edebilirsin.`:'Kaydın sayfasında transkript ve kendi alıştırmaları da var.'}</p></div></div>`;
    $('#cchk').textContent='Sonraki kayıt';snd[ok===qs.length?'win':'ok']()};
}
/* ---------- Reading: MC2 tarzı metin setleri (okuma-veri.js) ---------- */
const OKU=window.OKU||[];
const qType=q=>{const p=q[0],o=q[2];
  if(/main idea|mainly about|main point|summari[sz]es|best expresses/i.test(p))return 'Ana fikir';
  if(/purpose|Which paragraph/i.test(p))return 'Paragraf';
  if(/refer to|“(it|they|she|he|who|this)[^”]*” in|“This /i.test(p))return 'Gönderim';
  if(/Find (a|the) (word|verb|noun|adjective)|mean in paragraph|completes the phrase/i.test(p))return 'Bağlamda kelime';
  if(o==='True|False')return 'Doğru / Yanlış';
  if(q[1]===-1||/table/i.test(p))return 'Tablo';
  if(/infer|suggest|imply/i.test(p))return 'Çıkarım';
  if(/\bTWO\b/.test(p))return 'İki cevap';
  return 'Detay'};
const QTIP={'Ana fikir':'İlk ve son paragrafa bak. Tek bir örneği anlatan şık çok dar, metinde olmayan genelleme çok geniş.','Paragraf':'Her paragrafın ilk cümlesi (topic sentence) amacını söyler. First, next, finally bir süreci gösterir.','Gönderim':'Zamirden hemen önceki cümleye bak. Tekil/çoğul uyumunu kontrol et ve bulduğun ismi zamirin yerine koyup oku.','Bağlamda kelime':'Kelimenin önüne ve arkasına bak: or, that is, such as, but gibi işaretler tanımı ya da zıttını verir.','Doğru / Yanlış':'every, always, only, never gibi tek bir kelime cümleyi yanlış yapabilir. Metindeki kanıt cümlesini bul.','Tablo':'Önce başlıkları oku, sonra iki satırı karşılaştır. Hesap gerekiyorsa farkı ya da oranı yaz.','Çıkarım':'Cevap metinde açıkça yazmaz ama metinle çelişmez. Aşırı kesin şıkları (all, always, proven) ele.','İki cevap':'Her şıkkı metinde ayrı ayrı doğrula. Metinde geçen ama "planned" olanlar henüz olmamıştır.','Detay':'Sorudaki anahtar kelimeyi (isim, sayı, tarih) tara; cevap çoğu zaman eş anlamlı kelimelerle yazılır.'};
function okuWords(t){return t.text.join(' ').split(/\s+/).length}
function fOku(view,tabs){
  const st=i=>{const h=(W.oku||{})[i];return h?`${h[0]}/${h[1]}`:''};
  const units=[...new Set(OKU.map(t=>t.theme))];
  view.innerHTML=`${finalHead()}${tabs}
  <p class="lede">Making Connections 2’deki Unit 1–4 konularında, aynı soru tipleriyle yazılmış ${OKU.length} özgün metin: ana fikir, paragraf amacı, detay, gönderim (it, they, who), bağlamda kelime, doğru/yanlış ve tablo. Her metin 300–350 kelime, 7–8 soru.</p>
  ${units.map(u=>`<section class="block oku-u"><h2 class="sec">${esc(u)}</h2><div class="recs">${OKU.map((t,i)=>t.theme!==u?'':`<a class="rec oku-c" href="#final/oku/${i}"><div class="rec-h"><span class="rec-lv">${t.qs.length} soru</span><small>${okuWords(t)} kelime${t.table?' · tablo':''}</small>${st(i)?`<span class="rec-s">${st(i)}</span>`:''}</div><b lang="en">${esc(t.title)}</b><p lang="en">${esc(t.text[0].split(/(?<=[.?!])\s/).slice(0,2).join(' '))}</p></a>`).join('')}</div></section>`).join('')}
  <section class="block tips-box"><h2 class="sec">Soru tipine göre</h2><dl class="syn oku-tips">${Object.entries(QTIP).map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
  <a class="b3 ghost sm" href="#final/oku/kisa">Ek pratik: kısa paragraflarla hızlı okuma</a></section>`;
}
function fOkuQ(view,tabs,n){
  const t=OKU[n];if(!t){location.hash='#final/oku';return}
  const qs=t.qs.map(q=>{const [p,ref,opt,key,why]=q,ty=qType(q);
    if(!opt)return {p,ref,ty,typ:String(key).split('|'),w:why};
    const o=opt.split('|');
    if(Array.isArray(key)||o.length===2||/^Paragraph /.test(o[0]))return {p,ref,ty,o,a:key,w:why};
    const ix=shuf(o.map((x,i)=>i));return {p,ref,ty,o:ix.map(i=>o[i]),a:ix.indexOf(key),w:why}});
  const help=t.help&&t.help.length?`<details class="reveal"><summary>Okumadan önce: ${t.help.length} anahtar ifade</summary><dl class="syn">${t.help.map(([w,m,pi])=>`<dt lang="en" style="text-decoration:none">${esc(w)}${pi>=0?` <small class="mute">¶${pi+1}</small>`:''}</dt><dd>${esc(m)}</dd>`).join('')}</dl></details>`:'';
  const tbl=t.table?`<figure class="oku-tbl" id="op-1"><table>${t.caption?`<caption>${esc(t.caption)}</caption>`:''}${t.table.map((r,i)=>'<tr>'+r.map(v=>i?`<td>${esc(v)}</td>`:`<th>${esc(v)}</th>`).join('')+'</tr>').join('')}</table></figure>`:'';
  const qh=(q,k)=>`<div class="exq" id="cq${k}"><div class="exq-h"><b>${k+1}.</b><div><span class="qtag">${q.ty}</span><p class="exq-p" lang="en">${esc(q.p)}</p>${Array.isArray(q.a)?'<small class="mute">İki seçenek işaretle.</small>':''}</div></div>`+
    (q.typ?`<div class="exo"><input class="typebox rin" data-t="${k}" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabını yaz"></div>`
     :`<div class="exo">${q.o.map((o,j)=>`<button data-q="${k}" data-j="${j}" aria-pressed="false" lang="en"><span>${'abcd'[j]}</span>${esc(o)}</button>`).join('')}</div>`)+`<div class="exw"></div></div>`;
  const mins=Math.max(8,Math.round(okuWords(t)/120+t.qs.length*1));
  view.innerHTML=`${finalHead()}<a href="#final/oku" class="wback">‹ Reading</a>
  <section class="comp oku">
   <div class="oku-h"><small>${esc(t.theme)}</small><h2 lang="en">${esc(t.title)}</h2><div class="oku-m"><span>${okuWords(t)} kelime</span><span>${qs.length} soru</span><span>önerilen ${mins} dk</span><button class="chip" id="otm" aria-pressed="false">Süre tut</button></div></div>
   ${help}
   <article class="paper plain read oku-t" lang="en">${t.text.map((p,i)=>`<p id="op${i}"><b class="pn" aria-label="Paragraf ${i+1}">${i+1}</b>${esc(p)}</p>`).join('')}${tbl}</article>
   <h3 class="sec oku-qh">Sorular</h3>
   <div class="cq">${qs.map(qh).join('')}</div>
   <div class="row"><button class="b3" id="cchk">Kontrol et</button></div><div id="cres"></div></section>`;
  let tm=null,t0=0;const tb=$('#otm',view);
  tb.onclick=()=>{if(tm){clearInterval(tm);tm=null;tb.setAttribute('aria-pressed','false');return}t0=Date.now();tb.setAttribute('aria-pressed','true');const up=()=>{const s=Math.floor((Date.now()-t0)/1000);tb.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0')+(s>mins*60?' · süre doldu':'')};up();tm=setInterval(up,1000)};
  addEventListener('hashchange',()=>{if(tm)clearInterval(tm)},{once:true});
  const ans={};let done=false;
  const flash=ref=>{const el=$('#op'+ref,view);if(!el)return;el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});el.classList.remove('hl');void el.offsetWidth;el.classList.add('hl')};
  view.onclick=e=>{const ev=e.target.closest('[data-ref]');if(ev){flash(ev.dataset.ref);return}
    const b=e.target.closest('[data-q]');if(!b||done)return;const k=b.dataset.q,j=+b.dataset.j,q=qs[k];
    if(Array.isArray(q.a)){const s=new Set(ans[k]||[]);s.has(j)?s.delete(j):s.add(j);if(s.size>2)s.delete([...s][0]);ans[k]=[...s];$$(`[data-q="${k}"]`,view).forEach(x=>x.setAttribute('aria-pressed',s.has(+x.dataset.j)))}
    else{ans[k]=j;$$(`[data-q="${k}"]`,view).forEach(x=>x.setAttribute('aria-pressed',x===b))}snd.tap()};
  view.oninput=e=>{const x=e.target.closest('[data-t]');if(x)ans[x.dataset.t]=x.value};
  const norm=s=>String(s||'').toLowerCase().replace(/[’']/g,"'").replace(/[.,!?£]/g,'').replace(/\s+/g,' ').trim();
  $('#cchk').onclick=()=>{if(done){location.hash='#final/oku/'+((n+1)%OKU.length);scrollTo(0,0);return}
    const empty=qs.some((q,k)=>ans[k]===undefined||ans[k]===''||(Array.isArray(q.a)&&ans[k].length<2));
    if(empty&&!confirm('Boş soru var. Kontrol edilsin mi?'))return;done=true;let ok=0;if(tm){clearInterval(tm);tm=null}
    qs.forEach((q,k)=>{const a=ans[k],box=$('#cq'+k,view);let good;
      if(q.typ){good=q.typ.some(x=>norm(x)===norm(a));const inp=$('input',box);inp.disabled=true;inp.classList.add(good?'right':'wrong')}
      else if(Array.isArray(q.a)){good=Array.isArray(a)&&a.length===2&&q.a.every(x=>a.includes(x));$$('button',box).forEach((b,j)=>{b.disabled=true;if(q.a.includes(j))b.classList.add('right');else if((a||[]).includes(j))b.classList.add('wrong')})}
      else{good=a===q.a;$$('button',box).forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===a)b.classList.add('wrong')})}
      if(good)ok++;box.classList.add(good?'ok':'no');
      const right=q.typ?q.typ[0]:Array.isArray(q.a)?q.a.map(i=>q.o[i]).join(' + '):q.o[q.a];
      const ev=`<button class="chip ev" data-ref="${q.ref}">Kanıt: ${q.ref===-1?'tablo':'¶'+(q.ref+1)}</button>`;
      $('.exw',box).innerHTML=(good?'':`<b>Doğrusu: ${esc(right)}</b> · `)+esc(q.w||'')+' '+ev+(good?'':`<p class="mute small qtip">${q.ty}: ${QTIP[q.ty]}</p>`)});
    W.oku=W.oku||{};W.oku[n]=[ok,qs.length];W.comp=W.comp||{};const h=W.comp.oku||[0,0];W.comp.oku=[h[0]+ok,h[1]+qs.length];wsave();
    const wrongT=[...new Set(qs.filter((q,k)=>$('#cq'+k,view).classList.contains('no')).map(q=>q.ty))];
    $('#cres',view).innerHTML=`<div class="ex-score small-score"><div class="big">${ok}/${qs.length}</div><div><b>${ok===qs.length?'Hepsi doğru.':'Yanlışların kanıt paragrafını bir daha oku.'}</b><p class="mute">${wrongT.length?'Zorlandığın tip: '+wrongT.join(', '):'Bir sonraki metinde süre tutmayı dene.'}</p></div></div>`;
    $('#cchk').textContent='Sonraki metin';snd[ok===qs.length?'win':'ok']()};
}
function fComp(view,tabs,mode){
  if(!CMP||CMP.mode!==mode){CMP={mode,i:Math.floor(Math.random()*CMODELS.length)}}
  const m=CMODELS[CMP.i];const qs=CMP.qs&&CMP.qi===CMP.i?CMP.qs:(CMP.qs=compQs(m,mode),CMP.qi=CMP.i,CMP.qs);
  const text=m.s.map(x=>x.slice(2)).join(' ');
  const L=mode==='dinle';
  view.innerHTML=`${finalHead()}${tabs}
  <section class="comp"><div class="comp-h"><div><small>${L?'Listening':'Reading'} provası · metin ${CMP.i+1} / ${CMODELS.length}</small><h2>${L?'Dinle, not al, cevapla':'Oku ve cevapla'}</h2></div><button class="btn sm" id="cnext">Başka metin</button></div>
  ${L?`<div class="player"><button class="btn pri" id="play">Dinle</button><button class="btn" id="slow">Yavaş dinle</button><button class="btn ghost" id="stop">Durdur</button><span class="mute small">${canSpeak?'Sınavda iki kez dinlersin; burada da iki kez dinle.':'Tarayıcın sesli okumayı desteklemiyor.'}</span></div>
   <textarea class="notes-box" placeholder="Notların: ana fikir, kaç fikir, sayılar, örnekler…"></textarea>
   <details class="reveal"><summary>Metni göster</summary><p class="para plain-t">${esc(text)}</p></details>`
   :`<article class="paper plain read"><p class="para">${esc(text)}</p></article>`}
  <div class="cq">${qs.map((q,k)=>`<div class="exq" id="cq${k}"><div class="exq-h"><b>${k+1}.</b><div><p class="exq-p">${esc(q.p)}</p></div></div><div class="exo">${q.o.map((o,j)=>`<button data-q="${k}" data-j="${j}" aria-pressed="false"><span>${'abcd'[j]}</span>${esc(o)}</button>`).join('')}</div><div class="exw"></div></div>`).join('')}</div>
  <div class="row"><button class="btn pri" id="cchk">Kontrol et</button></div><div id="cres"></div></section>`;
  const ans={};
  view.onclick=e=>{const b=e.target.closest('[data-q]');if(b&&!CMP.done){ans[b.dataset.q]=+b.dataset.j;$$(`[data-q="${b.dataset.q}"]`,view).forEach(x=>x.setAttribute('aria-pressed',x===b));snd.tap()}};
  CMP.done=false;
  $('#cnext').onclick=()=>{try{speechSynthesis.cancel()}catch(_){}CMP.i=(CMP.i+1+Math.floor(Math.random()*(CMODELS.length-1)))%CMODELS.length;CMP.qs=null;fComp(view,tabs,mode);scrollTo(0,0)};
  if(L){const sp=r=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-GB';const v=typeof enVoice==='function'?enVoice():null;if(v)u.voice=v;u.rate=r;speechSynthesis.speak(u)}catch(_){toast('Ses açılamadı')}};
    $('#play').onclick=()=>sp(.95);$('#slow').onclick=()=>sp(.75);$('#stop').onclick=()=>{try{speechSynthesis.cancel()}catch(_){}}}
  $('#cchk').onclick=()=>{if(CMP.done){$('#cnext').click();return}if(Object.keys(ans).length<qs.length&&!confirm('Boş soru var. Kontrol edilsin mi?'))return;CMP.done=true;let ok=0;
    qs.forEach((q,k)=>{const a=ans[k];const good=a===q.a;if(good)ok++;const box=$('#cq'+k,view);box.classList.add(good?'ok':'no');$$('button',box).forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===a)b.classList.add('wrong')});$('.exw',box).innerHTML=(good?'':`<b>Doğrusu: ${esc(q.o[q.a])}</b> · `)+esc(q.w)});
    W.comp=W.comp||{};const h=W.comp[mode]||[0,0];W.comp[mode]=[h[0]+ok,h[1]+qs.length];wsave();
    $('#cres',view).innerHTML=`<div class="ex-score small-score"><div class="big">${ok}/${qs.length}</div><div><b>${ok===qs.length?'Hepsi doğru.':'Yanlışlara bak, sonra metni bir daha '+(L?'dinle':'oku')+'.'}</b><p class="mute">Metin: ${esc(m.t)}</p></div></div>${L?'':''}`;
    if(L){const d=$('.reveal',view);if(d)d.open=true}
    $('#cchk').textContent='Sonraki metin';snd[ok===qs.length?'win':'ok']()};
}
function fKapsam(view,tabs){
  const sc=Y.SCOPE;
  view.innerHTML=`${finalHead()}${tabs}<p class="lede">P1A ve P1B syllabus’larına göre Final 1 kapsamı (hafta 1–12). Kesin bölüm ağırlıkları için hocanın duyurusu esas.</p>
  <section class="block"><h2 class="sec">Grammar</h2><dl class="scope">${sc.grammar.map(([w,t])=>`<dt>Hafta ${w}</dt><dd>${esc(t)}</dd>`).join('')}</dl>
   <div class="row" style="margin-top:12px"><a class="btn sm" href="#konular">Konu anlatımları</a></div></section>
  <section class="block"><h2 class="sec">Reading</h2><dl class="scope">${sc.reading.map(([w,t])=>`<dt>${esc(w)}</dt><dd>${esc(t)}</dd>`).join('')}</dl>
   ${sc.reading2?`<dl class="scope">${sc.reading2.map(([w,x])=>`<dt>${esc(w)}</dt><dd>${esc(x)}</dd>`).join('')}</dl>`:''}
   <div class="row" style="margin-top:12px"><a class="btn sm" href="#final/oku">MC2 tarzı reading setleri</a></div>
   <div class="tips"><p><b>Main idea</b> sorusunda ilk ve son cümleye bak; çok dar ya da çok geniş şıkları ele.</p><p><b>Detail</b> sorusunda soru kelimesini (isim, sayı, tarih) metinde tara, cevabı paraphrase hâlinde ara.</p><p><b>Vocabulary in context</b>: kelimenin önüne ve arkasına bak; örnek veya zıtlık bağlacı ipucudur.</p><p><b>Reference</b> (it, they, this): hemen önceki cümlede aynı sayıda (tekil/çoğul) ismi bul.</p><p><b>T/F</b>: tek kelime (always, only, never) cümleyi yanlış yapabilir.</p></div></section>
  ${sc.listening?`<section class="block"><h2 class="sec">Listening</h2><dl class="scope">${sc.listening.map(([w,x])=>`<dt>${esc(w)}</dt><dd>${esc(x)}</dd>`).join('')}</dl><div class="row" style="margin-top:12px"><a class="btn sm" href="#final/dinle">Ünitelere denk gelen kayıtlar</a></div></section>`:''}
  <section class="block"><h2 class="sec">Writing</h2><dl class="scope">${sc.writing.map(([w,t])=>`<dt>${esc(w)}</dt><dd>${esc(t)}</dd>`).join('')}</dl><div class="row" style="margin-top:12px"><a class="btn pri sm" href="#yazma">Writing stüdyosu</a></div></section>`;
}
function fTuzak(view,tabs){
  const byT={};Y.TRAPS.forEach((x,k)=>{(byT[x[0]]=byT[x[0]]||[]).push([x,k])});
  view.innerHTML=`${finalHead()}${tabs}<p class="lede">Final’de en çok puan götüren ${Y.TRAPS.length} klasik hata. Önce oku, sonra testi çöz; yanlışların Tekrar’a düşer.</p>
  <div class="row" style="margin:4px 0 18px"><button class="btn pri" data-t="15">15 soruluk tuzak testi</button><button class="btn" data-t="all">Hepsi (${Y.TRAPS.length})</button><button class="btn" data-hide aria-pressed="false">Doğruları gizle</button></div>
  <div class="traps">${Object.entries(byT).map(([tid,xs])=>`<section><h3>${esc(D.topic[tid]?D.topic[tid].t.split(' · ')[0]:tid)}<a href="#konu-${tid}">konu anlatımı</a></h3>${xs.map(([x,k])=>`<div class="trap-row"><p class="wrong-s">${esc(x[1])}</p><p class="right-s">${esc(x[2])}</p><small>${esc(x[3])}</small><i class="dot ${mast('t:'+k)>=2/3?'on':''}"></i></div>`).join('')}</section>`).join('')}</div>`;
  view.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t)startTraps(b.dataset.t==='all'?Y.TRAPS.length:15);
    if('hide' in b.dataset){const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);$('.traps',view).classList.toggle('quiz',on);b.textContent=on?'Doğruları göster':'Doğruları gizle'}};
  $('.traps',view).addEventListener('click',e=>{const r=e.target.closest('.trap-row');if(r)r.classList.toggle('peek')});
}

/* ---------- deneme sınavı ---------- */
let EX=null;
function fDeneme(view,tabs){
  const last=W.hist.slice(-5).reverse();
  view.innerHTML=`${finalHead()}${tabs}
  <section class="block exam-intro"><h2 class="sec">Paragraf dili denemesi</h2><p>Final’de ayrı gramer/kelime bölümü yok; ama writing rubriğinin Grammar ve Vocabulary puanı, reading’de de anlaman buna bağlı. Kâğıttaki gibi tek sayfa, süreli; sonunda konu konu döküm. Yanlışların Tekrar’a düşer.</p>
   <div class="exam-parts"><div><b>A · Grammar</b><span>20 soru · hafta 1–12</span></div><div><b>B · Vocabulary</b><span>10 soru · hafta 8–12</span></div><div><b>C · Writing dili</b><span>10 soru · bağlaç, topic/concluding, noktalama</span></div></div>
   <div class="row"><button class="btn pri" data-go="40">Başla · 40 soru · 35 dk</button><button class="btn" data-go="20">Kısa · 20 soru · 18 dk</button></div></section>
  ${last.length?`<section class="block"><h2 class="sec">Önceki denemeler</h2><ul class="hist">${last.map(h=>`<li><b>%${h.p}</b><span>${h.ok}/${h.n} doğru · ${h.d}</span><span class="mute">${esc(h.weak||'')}</span></li>`).join('')}</ul></section>`:''}`;
  view.onclick=e=>{const b=e.target.closest('[data-go]');if(b)startExam(+b.dataset.go)};
}
function startExam(n){
  const g=n===40?20:10,v=n===40?10:5,w=n===40?10:5;
  const topics=D.topics.filter(t=>Math.min(...t.w)<=12);
  const weight=id=>{const t=D.topic[id];return t&&Math.min(...t.w)>=8?2:1};
  let G=M.build({topics:topics.map(t=>t.id),n:g*2,types:['mc'],focus:k=>{const tid=String(k).split(':')[1];return weight(tid)}}).filter(q=>q.t==='mc');
  G=G.filter((q,i,a)=>a.findIndex(x=>x.id===q.id)===i).slice(0,g);
  let V=M.build({weeks:[8,9,10,11,12],n:v*3,types:['mc']}).filter(q=>q.t==='mc'&&q.o&&q.o.length>=3).filter((q,i,a)=>a.findIndex(x=>x.item===q.item)===i).slice(0,v);
  const Wq=shuf(Y.DRILLS.filter(q=>q.t==='mc')).slice(0,w).map(q=>Object.assign({},q));
  const secs=[['A','Grammar',G],['B','Vocabulary',V],['C','Writing dili',Wq]];
  EX={secs,ans:{},t0:Date.now(),lim:n===40?35*60:18*60,done:false};
  let k=0;secs.forEach(s=>s[2].forEach(q=>q._k=k++));EX.n=k;
  const l=$('#layer');
  l.innerHTML=`<div class="exam-ov" id="exam"><header class="ex-bar"><button class="x" id="exx" aria-label="Denemeyi kapat">${I.x}</button><span class="ex-t" id="ext">${IC.clock}<b>--:--</b></span><span class="ex-c" id="exc">0 / ${k}</span><button class="btn pri sm" id="exsub">Bitir</button></header>
   <div class="ex-body"><div class="ex-paper"><div class="ex-title"><small>BU YADYOK P1 · Final 1 deneme</small><h2>Deneme sınavı</h2><p>Her soru için bir şık seç. Süre bitince kâğıt otomatik toplanır.</p></div>
   ${secs.map(([L,name,qs])=>`<section class="ex-sec"><h3><span>${L}</span>${name}</h3>${qs.map(q=>`<div class="exq" id="q${q._k}"><div class="exq-h"><b>${q._k+1}.</b><div>${q.s?`<p class="exq-s">${fmtS(q.s)}</p>`:''}<p class="exq-p">${esc(q.p)}</p></div></div><div class="exo">${q.o.map((o,j)=>`<button data-q="${q._k}" data-j="${j}" aria-pressed="false"><span>${'abcd'[j]}</span>${esc(o)}</button>`).join('')}</div><div class="exw"></div></div>`).join('')}</section>`).join('')}
   <div class="ex-end"><button class="btn pri" id="exsub2">Kâğıdı teslim et</button></div></div></div></div>`;
  const all=secs.flatMap(s=>s[2]);
  const tick=()=>{if(!EX||EX.done)return;const left=EX.lim-Math.round((Date.now()-EX.t0)/1000);const el=$('#ext b');if(!el)return;el.textContent=Math.floor(Math.max(0,left)/60)+':'+pad(Math.max(0,left)%60);$('#ext').classList.toggle('late',left<120);if(left<=0)grade();else setTimeout(tick,1000)};tick();
  $('#exam').onclick=e=>{const b=e.target.closest('[data-q]');if(!b||EX.done)return;const q=+b.dataset.q;EX.ans[q]=+b.dataset.j;$$(`[data-q="${q}"]`).forEach(x=>x.setAttribute('aria-pressed',x===b));$('#exc').textContent=Object.keys(EX.ans).length+' / '+EX.n;snd.tap()};
  const ask=()=>{const miss=EX.n-Object.keys(EX.ans).length;if(miss&&!confirm(`${miss} boş soru var. Yine de teslim edilsin mi?`))return;grade()};
  $('#exsub').onclick=()=>EX.done?close():ask();$('#exsub2').onclick=()=>EX.done?close():ask();
  const close=()=>{EX=null;l.innerHTML='';render()};
  $('#exx').onclick=()=>{if(EX.done||!Object.keys(EX.ans).length||confirm('Deneme kapatılsın mı? Cevapların kaydedilmez.'))close()};
  function grade(){if(EX.done)return;EX.done=true;let ok=0;const per={};
    all.forEach(q=>{const a=EX.ans[q._k];const good=a===q.a;if(good)ok++;if(a!=null)rec(q.item,good);const key=q.topic?q.topic.split(' · ')[0]:'Kelime';per[key]=per[key]||[0,0];per[key][1]++;if(good)per[key][0]++;
      const box=$('#q'+q._k);box.classList.add(good?'ok':'no');$$('button',box).forEach((b,j)=>{b.disabled=true;if(j===q.a)b.classList.add('right');else if(j===a)b.classList.add('wrong')});
      $('.exw',box).innerHTML=good?'':`<b>Doğrusu: ${esc(q.o[q.a])}</b>${q.w?' · '+esc(q.w):''}`});
    save();const p=Math.round(ok/EX.n*100);const secs2=Math.round((Date.now()-EX.t0)/1000);
    const weak=Object.entries(per).filter(([,v])=>v[1]>=2).sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1]).slice(0,3);
    W.hist.push({p,ok,n:EX.n,d:new Date().toLocaleString('tr-TR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),weak:weak.map(x=>x[0]).join(', ')});W.hist=W.hist.slice(-20);wsave();
    $('.ex-title').insertAdjacentHTML('afterend',`<div class="ex-score"><div class="big">%${p}</div><div><b>${ok} / ${EX.n} doğru</b><p>${Math.floor(secs2/60)} dk ${secs2%60} sn · ${secs.map(([L,n,qs])=>`${L}: ${qs.filter(q=>EX.ans[q._k]===q.a).length}/${qs.length}`).join(' · ')}</p>
      ${weak.length?`<p>Önce çalış: <b>${weak.map(([k,v])=>`${esc(k)} (${v[0]}/${v[1]})`).join(', ')}</b></p>`:''}<div class="row"><button class="btn pri sm" id="exagain">Yeni deneme</button><a class="btn sm" href="#tekrar" id="exrev">Yanlışlarımı çalış</a></div></div></div>`);
    $('#exagain').onclick=()=>startExam(EX?EX.n:40);$('#exrev').onclick=()=>{l.innerHTML='';EX=null};
    $('#exsub').textContent='Kapat';$('#exsub2').textContent='Kapat';$('#exc').textContent='%'+p;$('.ex-body').scrollTo({top:0,behavior:'smooth'});snd.win();}
}

/* ================= WRITING ================= */
function vYazma(view,rest){
  const [a,b]=rest;
  if(a==='sinav')return ySinav(view);
  if(a==='kodlar')return yKodlar(view);
  if(a==='hata')return yHata(view,b);
  if(a==='kur')return yKur(view,b);
  if(a&&TY[a])return yTur(view,a,b||'yapi');
  const hm=Y.MODELS.ps[1]||Y.MODELS.ps[0];
  const GL={cause:'?',effect:'!',ps:'✓',ad:'±',desc:'◎',essay:'¶'};
  const FIN=['cause','effect','ps'];
  const tile=(t,big)=>{const nm=(Y.MODELS[t.id]||[]).length,ni=Y.IDEAS.filter(i=>i[0]===t.id).length,dr=W.drafts[t.id]&&W.drafts[t.id].text?W.drafts[t.id].text.trim().split(/\s+/).length:0;
    return `<a class="wt wt-${t.id} ${big?'big':''}" href="#yazma/${t.id}/yapi"><span class="wt-g" aria-hidden="true">${GL[t.id]||'¶'}</span><span class="wt-k">${esc(t.week)}</span><b>${esc(t.ad)}</b><span class="wt-en">${esc(t.en)}</span><span class="wt-n">${nm} örnek · ${ni} konu${dr?` · taslağın ${dr} kelime`:''}</span>${FIN.includes(t.id)?'<span class="wt-fin">Finalde</span>':''}</a>`};
  view.innerHTML=`<div class="vh"><h1>Writing</h1><p>Finalde muhtemelen cause/effect ya da problem–solution paragrafı çıkacak. Türünü seç, kalıpları öğren, yaz, kırmızı kalemle kontrol ettir.</p></div>
  <a class="w-exam" href="#yazma/sinav"><div class="we-t"><small>Sınav provası · 30 dakika</small><h2>Final formatında bir paragraf yaz</h2><p>Rastgele konu, fikir maddeleri, “Write about half a page.” Bitince otomatik kontrol ve örnek cevap.</p><span class="b3 o">Provaya başla</span></div>
   <div class="we-sheet" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><em>WWF</em><em>SVA</em></div></a>
  <div class="w-stats"><div><b>${W.done||0}</b><small>kontrol edilen paragraf</small></div><div><b>${Y.DRILLS.length}</b><small>alıştırma sorusu</small></div><div><b>${Y.CODES.length}</b><small>düzeltme kodu</small></div></div>
  <section class="block"><h2 class="sec">Finalde çıkabilecek türler</h2><div class="wts">${Y.TYPES.filter(t=>FIN.includes(t.id)).map(t=>tile(t,1)).join('')}</div></section>
  <section class="block"><h2 class="sec">Diğer türler</h2><div class="wts sm">${Y.TYPES.filter(t=>!FIN.includes(t.id)).map(t=>tile(t)).join('')}</div></section>
  <section class="block"><h2 class="sec">İyi bir paragrafın dört parçası</h2>
   <ol class="w-flow"><li class="f-T"><b>Topic sentence</b><span>Konu + kaç sebep / etki / çözüm</span></li><li class="f-M"><b>Ana fikirler</b><span>First, … Another … Finally, …</span></li><li class="f-D"><b>Açıklama ve örnek</b><span>For example, … This means …</span></li><li class="f-C"><b>Concluding sentence</b><span>To conclude, … (yeni fikir yok)</span></li></ol></section>
  <section class="block"><div class="sec-row"><h2 class="sec">Örnek paragraf</h2><a class="b3 ghost sm" href="#yazma/ps/ornek">Tüm örnekler</a></div>
   <div class="w-model" id="wmodel">${paperHTML(hm)}<button class="b3 w sm w-more" id="wmore">Tamamını oku</button></div>${legendHTML()}</section>
  <section class="block"><div class="w-tools"><button class="w-tool" data-a="drill"><span class="wtool-i">${IC.target}</span><b>Writing alıştırması</b><small>because / because of, therefore, affect / effect, cümle sıralama · 15 soru</small></button>
   <a class="w-tool" href="#yazma/hata"><span class="wtool-i red">SVA</span><b>Hata avı</b><small>${(Y.HATA||[]).length} öğrenci paragrafı, ${(Y.HATA||[]).reduce((n,h)=>n+(h.x.match(/\{/g)||[]).length,0)} hata: kodunu bul, düzelt</small></a>
   <a class="w-tool" href="#yazma/kur"><span class="wtool-i">1·2·3</span><b>Paragrafı kur</b><small>Karışık cümleleri sırala: topic sentence → ana fikirler → concluding</small></a>
   <a class="w-tool" href="#yazma/kodlar"><span class="wtool-i red">ART</span><b>Düzeltme kodları</b><small>ART, WWF, SVA, WWO, NN… kâğıdında ne anlama geliyor</small></a>
   <a class="w-tool" href="#final/tuzak"><span class="wtool-i">${IC.pen}</span><b>Paragraf içi gramer</b><small>Writing’de en çok puan götüren ${Y.TRAPS.length} hata</small></a>
   <a class="w-tool" href="#final/kelime"><span class="wtool-i">Aa</span><b>Paragraf kelimeleri</b><small>Tekrar yerine eş anlamlılar, kelime aileleri</small></a></div></section>`;
  const wm=$('#wmore',view);if(wm)wm.onclick=()=>{$('#wmodel',view).classList.add('open');wm.remove()};
  view.onclick=e=>{if(e.target.closest('[data-a=drill]'))startDrills()};
}
/* ---------- Hata avı (syllabus gramerine göre öğrenci paragrafları) ---------- */
const HRX=/\{([^|}]*)\|([^|}]*)\|([^|}]*)\|([^}]*)\}/g;
function yHata(view,n){
  const H=Y.HATA||[];n=Math.min(Math.max(0,+n||0),H.length-1);const h=H[n];
  const errs=[...h.x.matchAll(HRX)].map(m=>({w:m[1],c:m[2],r:m[3],y:m[4]}));
  const allC=[...new Set(Y.CODES.map(c=>c[0]).filter(c=>c.length<6))];
  const opts=errs.map(e=>shuf([e.c,...shuf(allC.filter(c=>c!==e.c)).slice(0,3)]));
  let k=0;const para=esc(h.x).replace(/\{([^|}]*)\|([^|}]*)\|([^|}]*)\|([^}]*)\}/g,(_,w)=>`<mark class="hx" id="hx${k}"><sup>${++k}</sup>${w}</mark>`);
  const prog=W.hata||{};
  view.innerHTML=`<a href="#yazma" class="wback">‹ Writing</a><div class="w-head wt-cause"><small>Hata avı · ${n+1} / ${H.length}</small><h1>${esc(h.t)}</h1><span>${esc(h.p)} · ${errs.length} hata</span></div>
  <p class="lede">Bir öğrencinin paragrafı. Altı çizili her yerin düzeltme kodunu seç; sonra doğrusunu ve nedenini gör. Kodlar kâğıdındaki işaretlerle aynı (<a href="#yazma/kodlar">kodlar</a>).</p>
  <div class="hx-nav">${H.map((x,i)=>`<a class="chip" href="#yazma/hata/${i}" aria-current="${i===n}">${i+1}${prog[i]?` · ${prog[i][0]}/${prog[i][1]}`:''}</a>`).join('')}</div>
  <article class="paper plain hx-p" lang="en"><p class="para">${para}</p></article>
  <div class="hx-list">${errs.map((e,i)=>`<div class="hx-q" id="hq${i}"><div class="hx-w"><b>${i+1}</b><q lang="en">${esc(e.w)}</q></div><div class="hx-o">${opts[i].map(c=>`<button class="chip" data-h="${i}" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div><div class="hx-a"></div></div>`).join('')}</div>
  <div id="hres"></div>`;
  let done=0,ok=0;
  view.onclick=e=>{const b=e.target.closest('[data-h]');if(!b)return;const i=+b.dataset.h,q=$('#hq'+i,view);if(q.classList.contains('ok')||q.classList.contains('no'))return;
    const er=errs[i],good=b.dataset.c===er.c;done++;if(good)ok++;q.classList.add(good?'ok':'no');
    $$('button',q).forEach(x=>{x.disabled=true;if(x.dataset.c===er.c)x.classList.add('right');else if(x===b)x.classList.add('wrong')});
    $('.hx-a',q).innerHTML=`<span class="code">${esc(er.c)}</span> <s lang="en">${esc(er.w)}</s> → <b lang="en">${esc(er.r)}</b><small>${esc(er.y)}</small>`;
    const m=$('#hx'+i,view);m.classList.add('fixed');m.innerHTML=`<sup>${i+1}</sup>${esc(er.r)}`;snd[good?'ok':'tap']();
    if(done===errs.length){W.hata=W.hata||{};W.hata[n]=[ok,errs.length];wsave();
      $('#hres',view).innerHTML=`<div class="ex-score small-score"><div class="big">${ok}/${errs.length}</div><div><b>${ok===errs.length?'Hepsi doğru.':'Yanlış kodları kodlar sayfasında bir daha oku.'}</b><p class="mute">Paragrafın düzeltilmiş hâli yukarıda.</p></div></div><div class="row"><a class="b3" href="#yazma/hata/${(n+1)%H.length}">Sonraki paragraf</a></div>`;
      $('#hres',view).scrollIntoView({block:'center'});snd[ok===errs.length?'win':'ok']()}};
}
/* ---------- Paragrafı kur: karışık cümleleri sırala ---------- */
let KUR=null;
function yKur(view,ty){
  const types=['cause','effect','ps'];if(!types.includes(ty))ty=null;
  const pool=(ty?[ty]:types).flatMap(t=>(Y.MODELS[t]||[]).map(m=>[t,m]));
  if(!KUR||KUR.ty!==ty){const [t,m]=pool[Math.floor(Math.random()*pool.length)];KUR={ty,t,m}}
  const {t,m}=KUR;const S=m.s.map((x,i)=>({i,r:x[0],x:x.slice(2)}));
  let ix=shuf(S.map(x=>x.i));let tries=0;while(ix.every((v,j)=>v===j)&&tries++<5)ix=shuf(ix);
  const picked=[];let checked=false;
  view.innerHTML=`<a href="#yazma" class="wback">‹ Writing</a><div class="w-head wt-${t}"><small>Paragrafı kur · ${esc(TY[t]?TY[t].ad:t)}</small><h1 lang="en">${esc(m.t)}</h1><span>${esc(m.p||'')} · ${S.length} cümle</span></div>
  <p class="lede">Cümleleri doğru sıraya koy: önce topic sentence, sonra her ana fikir ve onun açıklaması/örneği, en sonda concluding sentence. Bağlaçlar (First, Another, For example, In conclusion) ipucu.</p>
  <div class="row kur-f">${['','cause','effect','ps'].map(x=>`<a class="chip" href="#yazma/kur${x?'/'+x:''}" aria-current="${(ty||'')===x}">${x?esc(TY[x].ad):'Hepsi'}</a>`).join('')}</div>
  <h3 class="sec">Senin paragrafın</h3><ol class="kur-out" id="kout"><li class="kur-empty">Aşağıdan sırayla cümleye dokun.</li></ol>
  <h3 class="sec">Cümleler</h3><div class="kur-in" id="kin">${ix.map(i=>`<button class="kur-s" data-k="${i}" lang="en">${markSig(S[i].x)}</button>`).join('')}</div>
  <div class="row"><button class="b3" id="kchk" disabled>Kontrol et</button><button class="b3 ghost" id="knew">Başka paragraf</button></div><div id="kres"></div>`;
  const out=$('#kout',view),inb=$('#kin',view),chk=$('#kchk',view);
  const draw=()=>{out.innerHTML=picked.length?picked.map((i,p)=>`<li><button class="kur-s on" data-o="${p}" lang="en">${markSig(S[i].x)}</button></li>`).join(''):'<li class="kur-empty">Aşağıdan sırayla cümleye dokun.</li>';
    $$('[data-k]',inb).forEach(b=>b.hidden=picked.includes(+b.dataset.k));chk.disabled=picked.length<S.length};
  view.onclick=e=>{if(checked)return;const a=e.target.closest('[data-k]'),o=e.target.closest('[data-o]');
    if(a){picked.push(+a.dataset.k);snd.tap();draw()}else if(o){picked.splice(+o.dataset.o,1);draw()}};
  $('#knew',view).onclick=()=>{KUR=null;yKur(view,ty);scrollTo(0,0)};
  chk.onclick=()=>{if(checked){KUR=null;yKur(view,ty);scrollTo(0,0);return}checked=true;let ok=0;
    $$('li',out).forEach((li,p)=>{const g=picked[p]===p;if(g)ok++;li.classList.add(g?'ok':'no')});
    W.kur=(W.kur||0)+1;wsave();
    $('#kres',view).innerHTML=`<div class="ex-score small-score"><div class="big">${ok}/${S.length}</div><div><b>${ok===S.length?'Paragraf doğru kuruldu.':'Yerinde olmayan cümleler kırmızı. Doğru sıra aşağıda.'}</b><p class="mute">Renkler: topic sentence, ana fikir, açıklama/örnek, concluding.</p></div></div>${paperHTML(m)}${legendHTML()}`;
    chk.textContent='Yeni paragraf';snd[ok===S.length?'win':'ok']()};
}
function yKodlar(view){
  view.innerHTML=`<a href="#yazma" class="wback">‹ Writing</a><div class="vh"><h1>Düzeltme kodları</h1><p>Writing kâğıtlarında kullanılan düzeltme işaretleri. Stüdyodaki kontrol de bu kodlarla işaretler.</p></div>
  <div class="codes">${Y.CODES.map(([c,ad,d])=>`<div class="code-row"><span class="code">${esc(c)}</span><div><b>${esc(ad)}</b><p>${esc(d)}</p></div></div>`).join('')}</div>
  <section class="block note-card"><h2 class="sec">Sınıfta en sık işaretlenenler</h2><ul><li>Cümlede fiil yok (VERB) ya da özne yok (S): her cümle <b>S + V + O</b>.</li><li>Yardımcı fiil ve modal: “bullies ^ each other less” → <b>will bully</b>; “can to” → <b>can</b>.</li><li>Kelime türü (WWF): negative → <b>negatively</b>, suspend → <b>suspension</b>.</li><li>Article (ART): “the bully”, “a problem”.</li><li>Tekrar (Repetition): aynı ifadeyi üç kez yazma, zamir kullan.</li></ul></section>`;
}
function yTur(view,ty,tab){
  const T=TY[ty];const base='#yazma/'+ty;
  const tabs=tabsHTML([[base+'/yapi','Yapı'],[base+'/kaliplar','Kalıplar'],[base+'/ornek','Örnekler'],[base+'/fikir','Fikirler'],[base+'/yaz','Yaz ve kontrol et']],base+'/'+tab);
  const head=`<a href="#yazma" class="wback">‹ Writing</a><div class="w-head wt-${ty}"><small>${esc(T.week)}</small><h1>${esc(T.ad)}</h1><span>${esc(T.en)}</span></div>${tabs}`;
  if(tab==='kaliplar')return yKalip(view,ty,head);
  if(tab==='ornek')return yOrnek(view,ty,head);
  if(tab==='fikir')return yFikir(view,ty,head);
  if(tab==='yaz')return yYaz(view,ty,head);
  view.innerHTML=`${head}<p class="lede">${T.ne}</p>
  <section class="block"><h2 class="sec">İskelet</h2><ol class="skel">${T.sk.map(([r,l,h,ex])=>`<li class="sk r${r}"><div class="sk-l"><b>${esc(l)}</b>${h?`<small>${esc(h)}</small>`:''}</div><p>${markSig(ex)}</p></li>`).join('')}</ol></section>
  <section class="block"><h2 class="sec">Bu türde gelen sorular</h2><ul class="prompts">${T.prompts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></section>
  <section class="block note-card"><h2 class="sec">Kontrol listesi (P1 rubric)</h2><dl class="rubric">${Y.RUBRIC.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl></section>
  <div class="row next-row"><a class="btn pri" href="${base}/kaliplar">Kalıplara geç</a><a class="btn" href="${base}/yaz">Hemen yaz</a></div>`;
}
function yKalip(view,ty,head){
  const G=Y.FR[ty]||[];
  view.innerHTML=`${head}<div class="row" style="margin:4px 0 14px"><button class="btn sm" id="ktest" aria-pressed="false">Kendini test et</button><span class="mute small">Bir satıra dokun: kalıp kopyalanır.</span></div>
  <div class="frames" id="fr">${G.map(([g,items])=>`<section><h3>${esc(g)}</h3>${items.map(([f,tr,ex])=>`<button class="frame" data-copy="${esc(f.replace(/\s*\+\s*(cümle|isim|fiil|isim öbeği|-ing|isimler)\.?/g,' …').replace(/\s+/g,' ').trim())}"><span class="f-en">${esc(f).replace(/(\+ (cümle|isim|fiil|-ing|isimler|isim öbeği)|X|Y|Z|A|B|C)(?=[\s.,;)]|$)/g,'<i>$1</i>')}</span>${tr?`<span class="f-tr">${esc(tr)}</span>`:''}${ex?`<span class="f-ex">${markSig(ex)}</span>`:''}</button>`).join('')}</section>`).join('')}</div>
  <div class="row next-row"><a class="btn pri" href="#yazma/${ty}/ornek">Örneklerde gör</a></div>`;
  $('#fr').onclick=e=>{const b=e.target.closest('.frame');if(!b)return;if($('#fr').classList.contains('test')&&!b.classList.contains('peek')){b.classList.add('peek');return}copyText(b.dataset.copy)};
  $('#ktest').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);$('#fr').classList.toggle('test',on);$$('.frame.peek').forEach(x=>x.classList.remove('peek'))};
}
function yOrnek(view,ty,head){
  const ms=Y.MODELS[ty]||[];
  view.innerHTML=`${head}<div class="row" style="margin:4px 0 14px;justify-content:space-between">${legendHTML()}<button class="btn sm" id="plain" aria-pressed="false">İşaretleri gizle</button></div>
  <div class="papers" id="pp">${ms.map((m,i)=>`<div class="pwrap">${paperHTML(m)}<div class="row"><button class="btn sm" data-w="${i}">Bu konuda yaz</button><button class="btn ghost sm" data-c="${i}">${IC.copy} Kopyala</button></div></div>`).join('')}</div>`;
  $('#plain').onclick=e=>{const on=e.currentTarget.getAttribute('aria-pressed')!=='true';e.currentTarget.setAttribute('aria-pressed',on);e.currentTarget.textContent=on?'İşaretleri göster':'İşaretleri gizle';$('#pp').classList.toggle('plain',on)};
  $('#pp').onclick=e=>{const w=e.target.closest('[data-w]');if(w){const m=ms[+w.dataset.w];W.drafts[ty]=Object.assign(W.drafts[ty]||{},{prompt:m.t,text:(W.drafts[ty]&&W.drafts[ty].prompt===m.t)?W.drafts[ty].text:''});wsave();location.hash='#yazma/'+ty+'/yaz';return}
    const c=e.target.closest('[data-c]');if(c)copyText(ms[+c.dataset.c].s.map(x=>x.slice(2)).join(' '))};
}
function yFikir(view,ty,head){
  const list=Y.IDEAS.filter(i=>i[0]===ty);
  view.innerHTML=`${head}<p class="lede">Sınavda “ne yazacağım” diye donmamak için: her konuda 3–4 ana fikir ve her fikre bir açıklama/örnek.</p>
  <div class="ideas">${list.map(([,p,pts],i)=>`<section class="idea"><h3>${esc(p)}</h3><ol>${pts.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ol><button class="btn sm" data-i="${i}">Bu konuda yaz</button></section>`).join('')||'<p class="mute">Bu tür için fikir bankası yok; Örnekler sekmesine bak.</p>'}</div>`;
  view.querySelector('.ideas').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const it=list[+b.dataset.i];W.drafts[ty]={prompt:it[1].replace(/\s*\((WT\d)\)/,''),text:(W.drafts[ty]||{}).text||'',ideas:it[2].map(x=>x[0])};wsave();location.hash='#yazma/'+ty+'/yaz'};
}

/* ---------- yazma alanı ---------- */
let TIMER=null;
function editorHTML(ty,dr,opt={}){
  const T=TY[ty];const G=Y.FR[ty]||[];
  const grp=r=>{if(r==='T')return G[0];if(r==='C')return G[G.length-1];if(r==='M')return G[1]||G[0];return G.find(g=>/açıklama|destekle|örnek|bağlaç/i.test(g[0]))||G[2]||G[1]};
  const clean=f=>f.replace(/\s*\+\s*(cümle|isim|fiil|isim öbeği|-ing|isimler)\.?/g,' …').replace(/\s+/g,' ').trim();
  const step=!opt.exam&&dr.mode==='step';
  return `<div class="editor ${opt.exam?'exam-mode':''}">
   ${opt.exam?'':`<div class="seg wz-mode" role="group" aria-label="Yazma biçimi"><button data-mode="free" aria-pressed="${!step}">Serbest yaz</button><button data-mode="step" aria-pressed="${step}">Adım adım kur</button></div>
   <section class="builder wz-steps" ${step?'':'hidden'}><p class="wz-note">Her kutuya bir cümle yaz; hazır kalıba dokunursan kutuya eklenir. Bitince hepsini kâğıda aktar.</p>
    <ol class="slots">${T.sk.map(([r,l,h],k)=>{const g=grp(r);return `<li class="slot r${r}"><label for="sl${k}"><b>${esc(l)}</b>${h?`<small>${esc(h)}</small>`:''}</label>${g?`<div class="chips wz-chips">${g[1].slice(0,4).map(([f])=>`<button class="mini" data-ins="${k}" data-f="${esc(clean(f))}">${esc(clean(f))}</button>`).join('')}</div>`:''}<textarea id="sl${k}" rows="2" data-slot="${k}" placeholder="${esc(T.sk[k][3])}">${esc((dr.slots||[])[k]||'')}</textarea></li>`}).join('')}</ol>
    <div class="row"><button class="btn pri" id="toText">Kâğıda aktar</button><button class="btn ghost sm" id="slClear">Kutuları temizle</button></div></section>`}
   <div class="sheet-paper wz-sheet"><div class="ruled-head wz-head"><div class="wz-count"><span><b id="wc">0</b> kelime</span><span><b id="sc">0</b> cümle</span><span class="wz-goal">hedef 120–180</span></div><button class="wz-timer" id="tmgo" aria-label="Sayacı başlat">${IC.clock}<b id="tmb">${opt.exam?'30:00':'25:00'}</b><span id="tml">başlat</span></button>
     <div class="wz-meter" aria-hidden="true"><i id="wm"></i><span class="g1"></span><span class="g2"></span></div></div>
    <textarea id="wt" spellcheck="false" autocapitalize="sentences" aria-label="Paragrafın" placeholder="Paragrafını buraya yaz. Topic sentence ile başla, 3 fikir ve örnekleri, sonra concluding sentence.">${esc(dr.text||'')}</textarea></div>
   <div class="wz-bar"><button class="btn ghost sm" id="wclear">Temizle</button><button class="btn pri" id="chk">Kırmızı kalemle kontrol et</button></div>
   <div id="rep"></div></div>`;
}
function wireEditor(root,ty,key,opt={}){
  const dr=W.drafts[key]||(W.drafts[key]={});
  const wt=$('#wt',root);
  const upd=()=>{const t=wt.value;const nw=(t.match(/[A-Za-z’']+/g)||[]).length;const ns=t.split(/(?<=[.!?])\s+/).filter(s=>s.trim()).length;$('#wc',root).textContent=nw;$('#sc',root).textContent=ns;const m=$('#wm',root);if(m){m.style.width=Math.min(100,nw/230*100)+'%';m.className=nw>=120&&nw<=200?'ok':nw>200?'over':''}$('.wz-count',root).classList.toggle('good',nw>=120&&nw<=200)};
  let tmo;wt.oninput=()=>{dr.text=wt.value;upd();clearTimeout(tmo);tmo=setTimeout(wsave,400)};upd();
  $$('[data-slot]',root).forEach(s=>s.oninput=()=>{dr.slots=dr.slots||[];dr.slots[+s.dataset.slot]=s.value;clearTimeout(tmo);tmo=setTimeout(wsave,400)});
  root.addEventListener('click',e=>{const b=e.target.closest('[data-ins]');if(!b)return;const ta=$('#sl'+b.dataset.ins,root);const f=b.dataset.f;ta.value=(ta.value?ta.value.trim()+' ':'')+f;ta.focus();const i=ta.value.indexOf('…');if(i>=0)ta.setSelectionRange(i,i+1);ta.dispatchEvent(new Event('input'))});
  const tt=$('#toText',root);if(tt)tt.onclick=()=>{const txt=$$('[data-slot]',root).map(s=>s.value.trim()).filter(Boolean).map(s=>/[.!?]$/.test(s)?s:s+'.').join(' ');if(!txt){toast('Önce kutuları doldur');return}wt.value=(wt.value.trim()?wt.value.trim()+' ':'')+txt;dr.text=wt.value;wsave();upd();setMode('free');wt.focus()};
  const setMode=m=>{dr.mode=m;wsave();const bd=$('.wz-steps',root);if(bd)bd.hidden=m!=='step';$$('[data-mode]',root).forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m))};
  $$('[data-mode]',root).forEach(b=>b.onclick=()=>{snd.tap&&snd.tap();setMode(b.dataset.mode)});
  const sc=$('#slClear',root);if(sc)sc.onclick=()=>{$$('[data-slot]',root).forEach(s=>s.value='');dr.slots=[];wsave()};
  $('#wclear',root).onclick=()=>{if(wt.value&&!confirm('Metin silinsin mi?'))return;wt.value='';dr.text='';wsave();upd();$('#rep',root).innerHTML=''};
  $('#chk',root).onclick=()=>{const t=wt.value.trim();if((t.match(/[A-Za-z]+/g)||[]).length<15){toast('Kontrol için biraz daha yaz');return}
    $('#rep',root).innerHTML=reportHTML(t,ty)+(opt.after?opt.after():'');W.done++;wsave();$('#rep',root).scrollIntoView({behavior:'smooth',block:'start'});
    $('#rep',root).onclick=e=>{const li=e.target.closest('[data-k]');if(!li)return;$$('#rep [data-k]').forEach(x=>x.classList.toggle('hl',x.dataset.k===li.dataset.k))}};
  const lim=opt.exam?30*60:25*60;let left=lim,run=false;clearInterval(TIMER);
  const show=()=>{const b=$('#tmb',root);if(!b){clearInterval(TIMER);return}b.textContent=Math.floor(left/60)+':'+pad(left%60);$('#tmgo',root).classList.toggle('late',left<180)};
  $('#tmgo',root).onclick=e=>{run=!run;$('#tml',root).textContent=run?'durdur':'devam';e.currentTarget.classList.toggle('run',run);clearInterval(TIMER);if(run)TIMER=setInterval(()=>{left--;show();if(left<=0){clearInterval(TIMER);toast('Süre doldu');snd.no()}},1000)};
  if(opt.exam)$('#tmgo',root).click();
}
function yYaz(view,ty,head){
  const dr=W.drafts[ty]||(W.drafts[ty]={});
  const ps=[...new Set([...Y.EXAM.filter(x=>x.ty===ty).map(x=>x.p),...TY[ty].prompts])];
  if(!dr.prompt)dr.prompt=ps[0]||'';
  view.innerHTML=`${head}
  <section class="wz-prompt"><small>Writing task</small><p lang="en">${esc(dr.prompt)}</p>${dr.ideas?`<div class="wz-ideas">${dr.ideas.map(i=>`<span>${esc(i)}</span>`).join('')}</div>`:''}
   <label class="wz-change"><span>Konuyu değiştir</span><select id="psel">${ps.map(p=>`<option ${p===dr.prompt?'selected':''}>${esc(p)}</option>`).join('')}${dr.prompt&&!ps.includes(dr.prompt)?`<option selected>${esc(dr.prompt)}</option>`:''}<option value="__">Kendi konum…</option></select></label></section>
  ${editorHTML(ty,dr)}`;
  $('#psel').onchange=e=>{let v=e.target.value;if(v==='__'){v=prompt('Konunu yaz:')||dr.prompt}dr.prompt=v;dr.ideas=null;wsave();yYaz(view,ty,head)};
  wireEditor(view,ty,ty,{after:()=>{const m=findModel(dr.prompt,ty);return m?`<h4 class="rep-sub">Karşılaştır: örnek paragraf</h4>${paperHTML(m)}`:''}});
}
function findModel(p,ty){const pl=String(p||'').toLowerCase();const ms=Y.MODELS[ty]||[];
  const score=m=>m.t.toLowerCase().split(/\W+/).filter(w=>w.length>3&&pl.includes(w)).length;let best=null,bs=0;ms.forEach(m=>{const s=score(m);if(s>bs){bs=s;best=m}});return bs>=2?best:null}

/* ---------- sınav provası ---------- */
function ySinav(view){
  if(!W.exam||W.exam.fresh){const x=M.pick(Y.EXAM);W.exam={i:Y.EXAM.indexOf(x)};W.drafts.__exam={};wsave()}
  const x=Y.EXAM[W.exam.i];
  view.innerHTML=`<a href="#yazma" class="wback">‹ Writing</a>
  <section class="task-sheet"><div class="ts-head"><span>BU YADYOK P1</span><span>Fall 2026–2027</span><span>Writing</span></div>
   <h2><b>Writing Task:</b> ${esc(x.p)}</h2><p>You can use the ideas below and/or your own ideas.</p><ul>${x.ideas.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>
   <p class="job"><b>The job:</b> ${esc(x.job)}</p><p><b>Write about half a page.</b></p>
   <div class="row"><button class="btn sm" id="newx">Başka konu</button><a class="btn ghost sm" href="#yazma/${x.ty}/kaliplar">Kalıplara göz at</a></div></section>
  ${editorHTML(x.ty,W.drafts.__exam||{},{exam:true})}`;
  $('#newx').onclick=()=>{if((W.drafts.__exam||{}).text&&!confirm('Yazdığın silinecek. Yeni konu?'))return;W.exam.fresh=true;ySinav(view)};
  wireEditor(view,x.ty,'__exam',{exam:true,after:()=>{const m=findModel(x.p,x.ty)||Y.MODELS[x.ty][0];return `<h4 class="rep-sub">Örnek cevap</h4>${paperHTML(m)}${legendHTML()}`}});
}
