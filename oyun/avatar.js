/* P1 Arena karakterleri: mürekkep konturlu çıkartma tarzı. Kod: "gövde.renk.göz.ağız.başlık.aksesuar.yanak.desen" (eski 7 parçalı kodlar da çalışır) */
(function(root){
const BODY=['Mochi','Kedi','Ayıcık','Tavşan','Hayalet','Martı','Tilki','Kurbağa','Robot','Ejder','Rakun'];
const COL=[['Şeftali','#ffb59a','#f0967a'],['Mercan','#ff7f7a','#e45e5a'],['Tereyağı','#ffd86b','#efbd3e'],['Nane','#8fe0bf','#62c49e'],['Gök','#8cc8ff','#5ea8ee'],['Lila','#c3a8ff','#a283ef'],
  ['Pembe','#ffaad0','#f082b3'],['Adaçayı','#b5d68d','#93b966'],['Kum','#e8cfa8','#cfb083'],['Bulut','#f4f6fb','#d6dce8'],['Kömür','#4a4f63','#353a4c'],['Vişne','#e05a7a','#c03e5e'],
  ['Turuncu','#ffa24a','#f07f1c'],['Limon','#e6f06a','#c8d23f'],['Okyanus','#4fc3d9','#2a9db4'],['Lavanta','#9d8cf0','#7a68d6'],['Çikolata','#a8744f','#875636'],['Gece','#3f5bd0','#2c43a8']];
const EYES=['Nokta','Mutlu','Parlak','Uykulu','Göz kırp','Yıldız','Kalp','Kocaman','Kararlı','Şaşkın','Spiral'];
const MOUTH=['Gülümse','Kahkaha','Şaşkın','Dil','Kedi','Sakin','Sırıtış','Tavşan dişi','Vampir','Islık'];
const HAT=['Yok','Kep','Taç','Bere','Parti','Çiçek','Fiyonk','Filiz','Kulaklık','Hale','Sihirbaz','Kovboy','Aşçı','Viking','Korsan','Ponponlu bere'];
const ACC=['Yok','Gözlük','Güneş gözlüğü','Papyon','Atkı','Simit','Kitap','Madalya','Kahve','Balon','Kalem'];
const CHEEK=['Yok','Pembe','Çil'];
const PAT=['Yok','Göbek','Benek','Çizgi','Kalpler','Yıldızlar','Parıltı','Yama'];
const K='#16163a';let UID=0;
const P={b:BODY.length,c:COL.length,e:EYES.length,m:MOUTH.length,h:HAT.length,a:ACC.length,k:CHEEK.length,d:PAT.length};
const KEYS=['b','c','e','m','h','a','k','d'];
function parse(code){const p=String(code||'').split('.').map(n=>parseInt(n,10));const o={};KEYS.forEach((k,i)=>{const v=p[i];o[k]=Number.isFinite(v)&&v>=0&&v<P[k]?v:0});if(!code)o.k=1;return o}
const enc=o=>KEYS.map(k=>o[k]|0).join('.');
function random(){const o={};KEYS.forEach(k=>o[k]=Math.floor(Math.random()*P[k]));if(Math.random()<.3)o.h=0;if(Math.random()<.4)o.a=0;if(Math.random()<.35)o.d=0;o.k=Math.random()<.75?1:Math.random()<.5?2:0;return enc(o)}
const mix=(h,w,t)=>{const a=parseInt(h.slice(1),16),b=parseInt(w.slice(1),16);const r=(x,s)=>Math.round(((x>>s)&255)*(1-t)+((b>>s)&255)*t);return '#'+[16,8,0].map(s=>r(a,s).toString(16).padStart(2,'0')).join('')};
const st=(w=3)=>`stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

function svg(code,size,opt){
  const uid=++UID;const o=parse(code),[,c,d]=COL[o.c],dark=[10,16,17].includes(o.c);const ink=dark&&o.b!==10?'#fff':K;opt=opt||{};
  const hi=mix(c,'#ffffff',.38);
  const B=o.b;
  const body=B===4?'M50 24C75 24 88 44 88 68V98l-9.5-6-9.5 6-9.5-6-9.5 6-9.5-6-9.5 6-9.5-6-9.5 6V68C12 44 25 24 50 24Z'
    :B===8?'M24 28h52a12 12 0 0 1 12 12v46a14 14 0 0 1-14 14H26a14 14 0 0 1-14-14V40a12 12 0 0 1 12-12Z'
    :'M50 25C76 25 88 45 88 69 88 90 73 100 50 100S12 90 12 69C12 45 24 25 50 25Z';
  let ears='',front='';
  if(B===1)ears=`<path d="M20 46 16 13 44 31Z" fill="${c}" ${st()}/><path d="M80 46 84 13 56 31Z" fill="${c}" ${st()}/><path d="M23 37 22 22 34 30Z" fill="#ffb3c7"/><path d="M77 37 78 22 66 30Z" fill="#ffb3c7"/>`;
  if(B===2)ears=`<circle cx="24" cy="33" r="12" fill="${c}" ${st()}/><circle cx="76" cy="33" r="12" fill="${c}" ${st()}/><circle cx="24" cy="33" r="5.5" fill="${d}"/><circle cx="76" cy="33" r="5.5" fill="${d}"/>`;
  if(B===3)ears=`<ellipse cx="36" cy="16" rx="8.5" ry="20" fill="${c}" transform="rotate(-10 36 16)" ${st()}/><ellipse cx="64" cy="16" rx="8.5" ry="20" fill="${c}" transform="rotate(10 64 16)" ${st()}/><ellipse cx="36" cy="17" rx="3.6" ry="13" fill="#ffb3c7" transform="rotate(-10 36 17)"/><ellipse cx="64" cy="17" rx="3.6" ry="13" fill="#ffb3c7" transform="rotate(10 64 17)"/>`;
  if(B===6){ears=`<path d="M17 50 14 6 46 30Z" fill="${c}" ${st()}/><path d="M83 50 86 6 54 30Z" fill="${c}" ${st()}/><path d="M21 38 19 16 35 29Z" fill="${K}" opacity=".75"/><path d="M79 38 81 16 65 29Z" fill="${K}" opacity=".75"/>`;
    front=`<path d="M26 74c6 14 16 22 24 22s18-8 24-22c-8 4-16 6-24 6s-16-2-24-6Z" fill="#fff8ef"/><circle cx="50" cy="74" r="3" fill="${K}"/>`}
  if(B===7)ears=`<circle cx="31" cy="34" r="14" fill="${c}" ${st()}/><circle cx="69" cy="34" r="14" fill="${c}" ${st()}/>`;
  if(B===8){ears=`<path d="M50 28V12" ${st(3)}/><circle cx="50" cy="10" r="5" fill="#ff5d7d" ${st(2.5)}/><rect x="6" y="56" width="8" height="18" rx="3" fill="${d}" ${st(2.5)}/><rect x="86" y="56" width="8" height="18" rx="3" fill="${d}" ${st(2.5)}/>`;
    front=`<rect x="34" y="82" width="32" height="9" rx="3" fill="${d}" ${st(2)}/><path d="M40 82v9M46 82v9M52 82v9M58 82v9" stroke="${K}" stroke-width="1.4"/>`}
  if(B===9){ears=`<path d="M30 34 22 12 40 28Z" fill="#ffd86b" ${st()}/><path d="M70 34 78 12 60 28Z" fill="#ffd86b" ${st()}/><path d="M86 66l10-6-4 12 8 2-12 6" fill="${d}" ${st(2.5)}/>`;
    front=`<path d="M38 26l4-7 4 6 4-8 4 8 4-6 4 7" fill="${d}" ${st(2)}/><circle cx="45" cy="80" r="1.5" fill="${K}"/><circle cx="55" cy="80" r="1.5" fill="${K}"/>`}
  if(B===10){ears=`<defs><clipPath id="rt${uid}"><ellipse cx="88" cy="70" rx="8" ry="21" transform="rotate(28 88 70)"/></clipPath></defs><ellipse cx="88" cy="70" rx="8" ry="21" transform="rotate(28 88 70)" fill="${c}"/><g clip-path="url(#rt${uid})"><path d="M70 62l30 12M74 52l30 12M66 72l30 12" stroke="#3a3550" stroke-width="5"/></g><ellipse cx="88" cy="70" rx="8" ry="21" transform="rotate(28 88 70)" fill="none" ${st()}/><circle cx="25" cy="33" r="11" fill="${c}" ${st()}/><circle cx="75" cy="33" r="11" fill="${c}" ${st()}/><circle cx="25" cy="33" r="5.5" fill="#3a3550"/><circle cx="75" cy="33" r="5.5" fill="#3a3550"/>`;
    front=`<path d="M30 49q20-4 40 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><path d="M17 60c3-9 13-11 21-6 4 3 8 3 12 0 4 3 8 3 12 0 8-5 18-3 21 6-3 7-11 11-19 9-6-1-10-3-14-6-4 3-8 5-14 6-8 2-16-2-19-9z" fill="#3a3550"/><ellipse cx="38" cy="60" rx="7" ry="6.5" fill="#f4f1ff"/><ellipse cx="62" cy="60" rx="7" ry="6.5" fill="#f4f1ff"/><ellipse cx="50" cy="76" rx="14" ry="9" fill="#fff8ef" ${st(2)}/><ellipse cx="50" cy="71" rx="4" ry="2.8" fill="${K}"/>`}
  if(B===5)front=`<path d="M40 72h20l-10 10z" fill="#ffb21f" ${st(2.5)}/><path d="M14 74c-6 2-8 10-5 15 6-1 10-6 11-11z" fill="${d}" ${st(2.5)}/><path d="M86 74c6 2 8 10 5 15-6-1-10-6-11-11z" fill="${d}" ${st(2.5)}/><path d="M34 31c5-5 10-7 16-7s11 2 16 7c-5 2-10 3-16 3s-11-1-16-3z" fill="${d}"/>`;
  /* desen: gövdeye kırpılır */
  const D=o.d;let pat='';
  if(D===1)pat=`<ellipse cx="50" cy="86" rx="24" ry="17" fill="${hi}"/>`;
  if(D===2)pat=[[28,46,5],[70,42,4],[78,80,6],[22,84,4.5],[60,92,3.5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${d}"/>`).join('');
  if(D===3)pat=`<path d="M36 22c-2 6-2 10 0 14M50 20v14M64 22c2 6 2 10 0 14" stroke="${d}" stroke-width="5" stroke-linecap="round" fill="none"/>`;
  if(D===4)pat=[[24,48],[76,46],[80,86],[20,86]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.55)" d="M0 6c-7-5-9-8.5-7-11.4 1.7-2.6 5.4-2.4 7 .4 1.6-2.8 5.3-3 7-.4 2 2.9 0 6.4-7 11.4z" fill="#ff5d7d" opacity=".75"/>`).join('');
  if(D===5)pat=[[25,46],[76,44],[79,86],[22,86],[62,94]].map(([x,y])=>`<path transform="translate(${x} ${y}) scale(.5)" d="M0-8l2.4 5 5.6.6-4.2 3.8 1.2 5.6L0 4.2-5 7l1.2-5.6L-8-2.4l5.6-.6z" fill="#fff" opacity=".8"/>`).join('');
  if(D===6)pat=[[28,44,1],[72,48,.8],[80,80,1.1],[20,82,.9],[56,92,.7],[40,34,.6]].map(([x,y,s])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-5Q.8-.8 5 0Q.8.8 0 5Q-.8.8-5 0Q-.8-.8 0-5Z" fill="#fff"/>`).join('');
  if(D===7)pat=`<path d="M12 60c10-2 18 4 20 14s-4 20-20 20z" fill="${d}"/><path d="M70 26c8 0 14 6 14 12-6 2-14 0-18-6z" fill="${hi}"/>`;
  const E=o.e;let eyes='';const ex=[38,62],ey=60;
  const dot=(x,r=4.8)=>`<circle cx="${x}" cy="${ey}" r="${r}" fill="${ink}"/><circle cx="${x+1.6}" cy="${ey-1.8}" r="${r*.36}" fill="#fff"/>`;
  const arc=x=>`<path d="M${x-5} ${ey+2}q5-6 10 0" stroke="${ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;
  if(E===0)eyes=ex.map(x=>dot(x)).join('');
  if(E===1)eyes=ex.map(arc).join('');
  if(E===2)eyes=ex.map(x=>`<circle cx="${x}" cy="${ey}" r="7" fill="${ink}"/><circle cx="${x+2.4}" cy="${ey-2.6}" r="2.6" fill="#fff"/><circle cx="${x-2.2}" cy="${ey+2.4}" r="1.2" fill="#fff"/>`).join('');
  if(E===3)eyes=ex.map(x=>`<path d="M${x-5} ${ey}q5 4 10 0" stroke="${ink}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join('');
  if(E===4)eyes=dot(38)+arc(62);
  if(E===5)eyes=ex.map(x=>`<path d="M${x} ${ey-7}l2.1 4.6 5 .5-3.8 3.3 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.3 5-.5z" fill="#ffc533" ${st(1.4)}/>`).join('');
  if(E===6)eyes=ex.map(x=>`<path d="M${x} ${ey+5}c-6-4-7.5-7-6-9.4 1.4-2.2 4.6-2 6 .4 1.4-2.4 4.6-2.6 6-.4 1.5 2.4 0 5.4-6 9.4z" fill="#ff5d7d" ${st(1.4)}/>`).join('');
  if(E===7)eyes=ex.map(x=>`<ellipse cx="${x}" cy="${ey}" rx="7.5" ry="9" fill="${ink}"/><ellipse cx="${x}" cy="${ey+3}" rx="5" ry="4" fill="#5d7bf0" opacity=".8"/><circle cx="${x+2.6}" cy="${ey-3.4}" r="3" fill="#fff"/><circle cx="${x-2.6}" cy="${ey+3}" r="1.3" fill="#fff"/>`).join('');
  if(E===8)eyes=ex.map((x,i)=>`<circle cx="${x}" cy="${ey+1}" r="4.4" fill="${ink}"/><path d="M${x-7} ${ey-7+(i?-3:3)}L${x+7} ${ey-7+(i?3:-3)}" stroke="${ink}" stroke-width="3.4" stroke-linecap="round"/>`).join('');
  if(E===9)eyes=ex.map(x=>`<circle cx="${x}" cy="${ey}" r="8" fill="#fff" ${st(2.4)}/><circle cx="${x}" cy="${ey}" r="3" fill="${K}"/>`).join('');
  if(E===10)eyes=ex.map(x=>`<path d="M${x} ${ey}m-1 0a1 1 0 0 1 2 0a3 3 0 0 1-5 0a5 5 0 0 1 9 0a7 7 0 0 1-13 0" stroke="${ink}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`).join('');
  const M=o.m,my=B===5?88:B===6||B===10?78:73;let mouth='';
  if(M===0)mouth=`<path d="M45 ${my}q5 4.5 10 0" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if(M===1)mouth=`<path d="M43 ${my-1}h14q0 9-7 9t-7-9z" fill="${K}"/><path d="M46 ${my+5}q4-3 8 0q-1 2.6-4 2.6t-4-2.6z" fill="#ff8aa0"/>`;
  if(M===2)mouth=`<ellipse cx="50" cy="${my+1}" rx="3.6" ry="4.4" fill="${K}"/>`;
  if(M===3)mouth=`<path d="M45 ${my}q5 4 10 0" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M48.5 ${my+2.4}h5v3a2.5 2.5 0 0 1-5 0z" fill="#ff7c97" ${st(1.4)}/>`;
  if(M===4)mouth=`<path d="M44 ${my}q3 3.5 6 0q3 3.5 6 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(M===5)mouth=`<path d="M46 ${my+1}h8" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`;
  if(M===6)mouth=`<path d="M40 ${my-1}q10 10 20 0z" fill="#fff" ${st(2.4)}/><path d="M45 ${my}v3.5M50 ${my}v4.2M55 ${my}v3.5" stroke="${K}" stroke-width="1.4"/>`;
  if(M===7)mouth=`<path d="M44 ${my}q6 4 12 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="47" y="${my+1.4}" width="6" height="5.5" rx="1.2" fill="#fff" ${st(1.6)}/>`;
  if(M===8)mouth=`<path d="M43 ${my}q7 5 14 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M45 ${my+1.4}l1.6 4.6 1.6-4M51.8 ${my+1.6}l1.6 4.4 1.6-4.6" fill="#fff" ${st(1.2)}/>`;
  if(M===9)mouth=`<circle cx="52" cy="${my+1}" r="3" fill="none" stroke="${ink}" stroke-width="2.8"/><path d="M58 ${my-4}q3-2 5 0M60 ${my-8}q3-2 5 0" stroke="${ink}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const cy=B===6?66:70;
  const blush=o.k===1?`<ellipse cx="27" cy="${cy}" rx="6.5" ry="3.8" fill="#ff7d9c" opacity=".45"/><ellipse cx="73" cy="${cy}" rx="6.5" ry="3.8" fill="#ff7d9c" opacity=".45"/>`
    :o.k===2?[[24,cy-1],[28,cy+2],[31,cy-1.5],[76,cy-1],[72,cy+2],[69,cy-1.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2" fill="#b8623e" opacity=".8"/>`).join(''):'';
  const H=o.h;let hat='';
  if(H===1)hat=`<path d="M50 14 84 26 50 38 16 26Z" fill="#2c2540" ${st(2.4)}/><path d="M30 31v7c0 3 9 6 20 6s20-3 20-6v-7l-20 7z" fill="#3b3354" ${st(2.4)}/><path d="M50 26 72 33v12" stroke="#ffc533" stroke-width="2.4" fill="none"/><circle cx="72" cy="46" r="3" fill="#ffc533" ${st(1.4)}/>`;
  if(H===2)hat=`<path d="M30 33 27 12l12 10 11-14 11 14 12-10-3 21z" fill="#ffc533" ${st(2.4)}/><circle cx="50" cy="20" r="2.6" fill="#ff5d7d"/><circle cx="34" cy="23" r="2" fill="#5ea8ee"/><circle cx="66" cy="23" r="2" fill="#5ea8ee"/>`;
  if(H===3)hat=`<path d="M19 40C19 22 33 13 50 13s31 9 31 27c-9-4-20-6-31-6s-22 2-31 6z" fill="#5d7bf0" ${st(2.4)}/><path d="M18 40c10-5 21-7 32-7s22 2 32 7v5c-10-5-21-7-32-7s-22 2-32 7z" fill="#3f5bd0" ${st(2.4)}/><circle cx="50" cy="12" r="6" fill="#fff" ${st(2.4)}/>`;
  if(H===4)hat=`<path d="M38 32 52 2 64 30z" fill="#ff7f7a" ${st(2.4)}/><path d="M43 21l14 4M47 12l11 4" stroke="#fff" stroke-width="3"/><circle cx="52" cy="3" r="4" fill="#ffd86b" ${st(2)}/>`;
  if(H===5)hat=`<g transform="translate(72 32)">${[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="7.5" cy="-7" fill="#fff" transform="rotate(${a})" ${st(1.8)}/>`).join('')}<circle r="4.4" fill="#ffc533" ${st(1.8)}/></g>`;
  if(H===6)hat=`<g transform="translate(70 30) rotate(18)"><path d="M0 0-13-8v16zM0 0l13-8v16z" fill="#ff5d7d" ${st(2)}/><circle r="3.8" fill="#e8436a" ${st(2)}/></g>`;
  if(H===7)hat=`<path d="M50 26v-9" stroke="#3e8a43" stroke-width="3" stroke-linecap="round"/><path d="M50 18c-2-8-9-10-15-8 1 7 8 10 15 8zM50 16c2-8 10-10 16-7-2 7-9 9-16 7z" fill="#73c377" ${st(1.8)}/>`;
  if(H===8)hat=`<path d="M15 60V48a35 31 0 0 1 70 0v12" stroke="${K}" stroke-width="5" fill="none"/><rect x="7" y="52" width="13" height="20" rx="6" fill="#ff7f7a" ${st(2.4)}/><rect x="80" y="52" width="13" height="20" rx="6" fill="#ff7f7a" ${st(2.4)}/>`;
  if(H===9)hat=`<ellipse cx="50" cy="13" rx="20" ry="5.5" fill="none" stroke="#ffc533" stroke-width="4.5"/><ellipse cx="50" cy="13" rx="20" ry="5.5" fill="none" stroke="#fff6c4" stroke-width="1.4"/>`;
  if(H===10)hat=`<path d="M28 34 54 -4 72 34Z" fill="#6d4fd8" ${st(2.4)}/><ellipse cx="50" cy="34" rx="30" ry="6" fill="#5a3cc4" ${st(2.4)}/><path transform="translate(52 16) scale(.6)" d="M0-8l2.4 5 5.6.6-4.2 3.8 1.2 5.6L0 4.2-5 7l1.2-5.6L-8-2.4l5.6-.6z" fill="#ffd86b"/><circle cx="44" cy="26" r="1.6" fill="#ffd86b"/>`;
  if(H===11)hat=`<ellipse cx="50" cy="31" rx="40" ry="7" fill="#b06a2c" ${st(2.4)}/><path d="M32 31c0-14 6-20 18-20s18 6 18 20c-6 2-12 3-18 3s-12-1-18-3z" fill="#c98040" ${st(2.4)}/><path d="M33 26c6 2 11 3 17 3s11-1 17-3" stroke="#6b3a12" stroke-width="3.5" fill="none"/>`;
  if(H===12)hat=`<rect x="32" y="22" width="36" height="12" rx="2" fill="#fff" ${st(2.4)}/><path d="M32 24c-8 0-10-10-3-13 2-8 12-9 15-3 3-6 13-5 14 1 7-2 11 8 4 15" fill="#fff" ${st(2.4)}/>`;
  if(H===13)hat=`<path d="M22 22c-10-2-14-10-12-18 6 6 12 8 16 8z" fill="#fff6e0" ${st(2.4)}/><path d="M78 22c10-2 14-10 12-18-6 6-12 8-16 8z" fill="#fff6e0" ${st(2.4)}/><path d="M20 36C20 20 33 12 50 12s30 8 30 24z" fill="#9aa3b8" ${st(2.4)}/><path d="M20 36h60" ${st(4)}/><path d="M50 12v24" stroke="#6f7890" stroke-width="3"/>`;
  if(H===14)hat=`<path d="M12 36Q50 -4 88 36Q50 26 12 36Z" fill="#2c2540" ${st(2.4)}/><circle cx="50" cy="22" r="4" fill="#fff"/><path d="M47 27l6 3M53 27l-6 3" stroke="#fff" stroke-width="1.6"/>`;
  if(H===15)hat=`<path d="M19 40C19 22 33 14 50 14s31 8 31 26z" fill="#ff7f7a" ${st(2.4)}/><path d="M18 38h64v7H18z" fill="#fff" ${st(2.4)}/><path d="M26 28h48M30 21h40" stroke="#fff" stroke-width="3" stroke-dasharray="4 4"/><circle cx="50" cy="11" r="7" fill="#fff" ${st(2.4)}/>`;
  const A=o.a;let acc='';
  if(A===1)acc=`<g stroke="${ink}" stroke-width="2.6" fill="rgba(255,255,255,.25)"><circle cx="38" cy="60" r="8.5"/><circle cx="62" cy="60" r="8.5"/><path d="M46.5 60h7" fill="none"/></g>`;
  if(A===2)acc=`<path d="M28 55h20l-2 9a5 5 0 0 1-5 4h-6a5 5 0 0 1-5-4zM52 55h20l-2 9a5 5 0 0 1-5 4h-6a5 5 0 0 1-5-4z" fill="#1d1b33"/><path d="M48 57h4" stroke="#1d1b33" stroke-width="2.6"/><path d="M32 58l4-1M56 58l4-1" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
  if(A===3)acc=`<path d="M50 90 38 84v12zM50 90l12-6v12z" fill="#e8436a" ${st(2)}/><circle cx="50" cy="90" r="3.4" fill="#c22d55" ${st(2)}/>`;
  if(A===4)acc=`<path d="M16 82c10 6 22 8 34 8s24-2 34-8l2 7c-11 6-24 8-36 8s-25-2-36-8z" fill="#ff7f7a" ${st(2.2)}/><path d="M64 88l5 14 8-3-5-12z" fill="#e45e5a" ${st(2.2)}/>`;
  if(A===5)acc=`<g transform="translate(82 88)"><circle r="10" fill="none" stroke="${K}" stroke-width="10"/><circle r="10" fill="none" stroke="#c97a2b" stroke-width="7"/><circle r="10" fill="none" stroke="#f3d7a2" stroke-width="2.4" stroke-dasharray="1.4 3.4"/></g>`;
  if(A===6)acc=`<g transform="translate(6 82) rotate(-12)"><rect width="22" height="16" rx="2" fill="#5ea8ee" ${st(2)}/><rect x="2.5" y="2.5" width="17" height="11" rx="1" fill="#fff"/><path d="M11 2v12" stroke="#5ea8ee" stroke-width="1.6"/></g>`;
  if(A===7)acc=`<path d="M40 76l10 14 10-14" fill="none" stroke="#3d7bf5" stroke-width="5"/><circle cx="50" cy="92" r="7" fill="#ffc533" ${st(2.2)}/><path d="M50 88.5l1 2.2 2.4.2-1.8 1.6.6 2.4-2.2-1.3-2.2 1.3.6-2.4-1.8-1.6 2.4-.2z" fill="#fff"/>`;
  if(A===8)acc=`<g transform="translate(78 80)"><path d="M0 0h14l-2 16H2z" fill="#fff" ${st(2.2)}/><path d="M14 4c5 0 5 7 0 7" fill="none" ${st(2.2)}/><path d="M1 5h12" stroke="#a8744f" stroke-width="3"/><path d="M5-4q2-3 0-6M9-4q2-3 0-6" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/></g>`;
  if(A===9)acc=`<path d="M86 92Q80 70 90 50" stroke="${K}" stroke-width="1.4" fill="none"/><ellipse cx="90" cy="40" rx="9" ry="11" fill="#ff5d7d" ${st(2.2)}/><ellipse cx="87" cy="36" rx="2.4" ry="3.4" fill="#fff" opacity=".6"/>`;
  if(A===10)acc=`<g transform="translate(78 98) rotate(-40)"><rect width="26" height="6" rx="1" fill="#ffc533" ${st(2)}/><path d="M26 0l7 3-7 3z" fill="#f3d7a2" ${st(2)}/><rect x="-4" width="5" height="6" rx="1.5" fill="#ff7f7a" ${st(2)}/></g>`;
  const crown=opt.crown&&H!==2?`<path d="M34 22 31 2l10 9 9-12 9 12 10-9-3 20z" fill="#ffc533" ${st(2.4)}/>`:'';
  const sh=opt.noShadow?'':'<ellipse cx="50" cy="105" rx="30" ry="4.5" fill="#000" opacity=".16"/>';
  return `<svg ${size?`width="${size}" height="${Math.round(size*1.08)}"`:''} viewBox="-4 -8 108 118" aria-hidden="true"><defs><radialGradient id="ag${uid}" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient><clipPath id="ac${uid}"><path d="${body}"/></clipPath></defs>${sh}${ears}<path d="${body}" fill="url(#ag${uid})"/><g clip-path="url(#ac${uid})">${pat}</g><path d="${body}" fill="none" ${st(3.2)}/><ellipse cx="35" cy="40" rx="10" ry="5.5" fill="#fff" opacity=".42" transform="rotate(-24 35 40)"/>${front}${blush}${eyes}${mouth}${acc}${hat}${crown}</svg>`;
}
root.Avatar={svg,parse,enc,random,P,KEYS,BODY,COL,EYES,MOUTH,HAT,ACC,CHEEK,PAT};
})(window);
