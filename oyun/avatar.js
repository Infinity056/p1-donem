/* P1 Arena karakterleri: sade, tatlı, kontursuz. Kod: "gövde.renk.göz.ağız.başlık.aksesuar.yanak" */
(function(root){
const BODY=['Mochi','Kedi','Ayıcık','Tavşan','Hayalet','Martı'];
const COL=[['Şeftali','#ffb59a','#f0967a'],['Mercan','#ff7f7a','#e45e5a'],['Tereyağı','#ffd86b','#efbd3e'],['Nane','#8fe0bf','#62c49e'],['Gök','#8cc8ff','#5ea8ee'],['Lila','#c3a8ff','#a283ef'],
  ['Pembe','#ffaad0','#f082b3'],['Adaçayı','#b5d68d','#93b966'],['Kum','#e8cfa8','#cfb083'],['Bulut','#f4f6fb','#d6dce8'],['Kömür','#4a4f63','#353a4c'],['Vişne','#e05a7a','#c03e5e']];
const EYES=['Nokta','Mutlu','Parlak','Uykulu','Göz kırp','Yıldız','Kalp'];
const MOUTH=['Gülümse','Kahkaha','Şaşkın','Dil','Kedi','Sakin'];
const HAT=['Yok','Kep','Taç','Bere','Parti','Çiçek','Fiyonk','Filiz','Kulaklık','Hale'];
const ACC=['Yok','Gözlük','Güneş gözlüğü','Papyon','Atkı','Simit','Kitap'];
const INK='#2c2540';let UID=0;
const P={b:BODY.length,c:COL.length,e:EYES.length,m:MOUTH.length,h:HAT.length,a:ACC.length,k:2};
const KEYS=['b','c','e','m','h','a','k'];
function parse(code){const p=String(code||'').split('.').map(n=>parseInt(n,10));const o={};KEYS.forEach((k,i)=>{const v=p[i];o[k]=Number.isFinite(v)&&v>=0&&v<P[k]?v:0});if(!code)o.k=1;return o}
const enc=o=>KEYS.map(k=>o[k]|0).join('.');
function random(){const o={};KEYS.forEach(k=>o[k]=Math.floor(Math.random()*P[k]));if(Math.random()<.35)o.h=0;if(Math.random()<.4)o.a=0;o.k=Math.random()<.8?1:0;return enc(o)}

function svg(code,size,opt){
  const uid=++UID;const o=parse(code),[,c,d]=COL[o.c],dark=o.c===10;const ink=dark?'#fff':INK;opt=opt||{};
  const body=o.b===4?'M50 24C75 24 88 44 88 68V98l-9.5-6-9.5 6-9.5-6-9.5 6-9.5-6-9.5 6-9.5-6-9.5 6V68C12 44 25 24 50 24Z':'M50 25C76 25 88 45 88 69 88 90 73 100 50 100S12 90 12 69C12 45 24 25 50 25Z';
  let ears='';
  if(o.b===1)ears=`<path d="M20 44 17 14 43 31Z" fill="${c}"/><path d="M80 44 83 14 57 31Z" fill="${c}"/><path d="M23 36 22 22 34 30Z" fill="#ffb3c7" opacity=".8"/><path d="M77 36 78 22 66 30Z" fill="#ffb3c7" opacity=".8"/>`;
  if(o.b===2)ears=`<circle cx="24" cy="33" r="12" fill="${c}"/><circle cx="76" cy="33" r="12" fill="${c}"/><circle cx="24" cy="33" r="6" fill="${d}"/><circle cx="76" cy="33" r="6" fill="${d}"/>`;
  if(o.b===3)ears=`<ellipse cx="36" cy="16" rx="8" ry="20" fill="${c}" transform="rotate(-10 36 16)"/><ellipse cx="64" cy="16" rx="8" ry="20" fill="${c}" transform="rotate(10 64 16)"/><ellipse cx="36" cy="17" rx="3.6" ry="13" fill="#ffb3c7" opacity=".8" transform="rotate(-10 36 17)"/><ellipse cx="64" cy="17" rx="3.6" ry="13" fill="#ffb3c7" opacity=".8" transform="rotate(10 64 17)"/>`;
  let extra='';
  if(o.b===5)extra=`<path d="M41 73h18l-9 9z" fill="#ffb21f"/><circle cx="56" cy="75" r="1.7" fill="#e5484d"/><path d="M14 74c-6 2-8 10-5 15 6-1 10-6 11-11z" fill="${d}"/><path d="M86 74c6 2 8 10 5 15-6-1-10-6-11-11z" fill="${d}"/><path d="M34 31c5-5 10-7 16-7s11 2 16 7c-5 2-10 3-16 3s-11-1-16-3z" fill="${d}"/>`;
  const E=o.e;let eyes='';const ex=[38,62],ey=60;
  const dot=(x,r=4.6)=>`<circle cx="${x}" cy="${ey}" r="${r}" fill="${ink}"/><circle cx="${x+1.6}" cy="${ey-1.8}" r="${r*.34}" fill="#fff"/>`;
  const arc=x=>`<path d="M${x-5} ${ey+2}q5-6 10 0" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
  if(E===0)eyes=ex.map(x=>dot(x)).join('');
  if(E===1)eyes=ex.map(arc).join('');
  if(E===2)eyes=ex.map(x=>`<circle cx="${x}" cy="${ey}" r="7" fill="${ink}"/><circle cx="${x+2.4}" cy="${ey-2.6}" r="2.6" fill="#fff"/><circle cx="${x-2.2}" cy="${ey+2.4}" r="1.2" fill="#fff"/>`).join('');
  if(E===3)eyes=ex.map(x=>`<path d="M${x-5} ${ey}q5 4 10 0" stroke="${ink}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`).join('');
  if(E===4)eyes=dot(38)+arc(62);
  if(E===5)eyes=ex.map(x=>`<path d="M${x} ${ey-7}l2.1 4.6 5 .5-3.8 3.3 1.1 4.9-4.4-2.6-4.4 2.6 1.1-4.9-3.8-3.3 5-.5z" fill="#ffc533" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>`).join('');
  if(E===6)eyes=ex.map(x=>`<path d="M${x} ${ey+5}c-6-4-7.5-7-6-9.4 1.4-2.2 4.6-2 6 .4 1.4-2.4 4.6-2.6 6-.4 1.5 2.4 0 5.4-6 9.4z" fill="#ff5d7d"/>`).join('');
  const M=o.m,my=o.b===5?86:73;let mouth='';
  if(M===0)mouth=`<path d="M45 ${my}q5 4.5 10 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  if(M===1)mouth=`<path d="M43 ${my-1}h14q0 9-7 9t-7-9z" fill="${ink}"/><path d="M46 ${my+5}q4-3 8 0q-1 2.6-4 2.6t-4-2.6z" fill="#ff8aa0"/>`;
  if(M===2)mouth=`<ellipse cx="50" cy="${my+1}" rx="3.6" ry="4.4" fill="${ink}"/>`;
  if(M===3)mouth=`<path d="M45 ${my}q5 4 10 0" stroke="${ink}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M48.5 ${my+2.4}h5v3a2.5 2.5 0 0 1-5 0z" fill="#ff7c97"/>`;
  if(M===4)mouth=`<path d="M44 ${my}q3 3.5 6 0q3 3.5 6 0" stroke="${ink}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if(M===5)mouth=`<path d="M46 ${my+1}h8" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`;
  const blush=o.k?`<ellipse cx="28" cy="70" rx="6" ry="3.6" fill="#ff7d9c" opacity=".38"/><ellipse cx="72" cy="70" rx="6" ry="3.6" fill="#ff7d9c" opacity=".38"/>`:'';
  const H=o.h;let hat='';
  if(H===1)hat=`<path d="M50 14 84 26 50 38 16 26Z" fill="#2c2540"/><path d="M30 31v7c0 3 9 6 20 6s20-3 20-6v-7l-20 7z" fill="#3b3354"/><path d="M50 26 72 33v12" stroke="#ffc533" stroke-width="2.4" fill="none"/><circle cx="72" cy="46" r="3" fill="#ffc533"/>`;
  if(H===2)hat=`<path d="M30 33 27 12l12 10 11-14 11 14 12-10-3 21z" fill="#ffc533"/><circle cx="50" cy="20" r="2.6" fill="#ff5d7d"/><circle cx="34" cy="23" r="2" fill="#5ea8ee"/><circle cx="66" cy="23" r="2" fill="#5ea8ee"/>`;
  if(H===3)hat=`<path d="M19 40C19 22 33 13 50 13s31 9 31 27c-9-4-20-6-31-6s-22 2-31 6z" fill="#5d7bf0"/><path d="M18 40c10-5 21-7 32-7s22 2 32 7v5c-10-5-21-7-32-7s-22 2-32 7z" fill="#3f5bd0"/><circle cx="50" cy="12" r="6" fill="#fff"/>`;
  if(H===4)hat=`<path d="M38 32 52 2 64 30z" fill="#ff7f7a"/><path d="M43 21l14 4M47 12l11 4" stroke="#fff" stroke-width="3"/><circle cx="52" cy="3" r="4" fill="#ffd86b"/>`;
  if(H===5)hat=`<g transform="translate(72 32)">${[0,72,144,216,288].map(a=>`<ellipse rx="5" ry="7.5" cy="-7" fill="#fff" transform="rotate(${a})"/>`).join('')}<circle r="4.4" fill="#ffc533"/></g>`;
  if(H===6)hat=`<g transform="translate(70 30) rotate(18)"><path d="M0 0-13-8v16zM0 0l13-8v16z" fill="#ff5d7d"/><circle r="3.8" fill="#e8436a"/></g>`;
  if(H===7)hat=`<path d="M50 26v-9" stroke="#5aa85f" stroke-width="3" stroke-linecap="round"/><path d="M50 18c-2-8-9-10-15-8 1 7 8 10 15 8zM50 16c2-8 10-10 16-7-2 7-9 9-16 7z" fill="#73c377"/>`;
  if(H===8)hat=`<path d="M15 60V48a35 31 0 0 1 70 0v12" stroke="#2c2540" stroke-width="5" fill="none"/><rect x="7" y="52" width="13" height="20" rx="6" fill="#ff7f7a"/><rect x="80" y="52" width="13" height="20" rx="6" fill="#ff7f7a"/>`;
  if(H===9)hat=`<ellipse cx="50" cy="13" rx="20" ry="5.5" fill="none" stroke="#ffc533" stroke-width="4"/>`;
  const A=o.a;let acc='';
  if(A===1)acc=`<g stroke="${ink}" stroke-width="2.4" fill="rgba(255,255,255,.25)"><circle cx="38" cy="60" r="8.5"/><circle cx="62" cy="60" r="8.5"/><path d="M46.5 60h7" fill="none"/></g>`;
  if(A===2)acc=`<path d="M28 55h20l-2 9a5 5 0 0 1-5 4h-6a5 5 0 0 1-5-4zM52 55h20l-2 9a5 5 0 0 1-5 4h-6a5 5 0 0 1-5-4z" fill="#2c2540"/><path d="M48 57h4" stroke="#2c2540" stroke-width="2.6"/><path d="M32 58l4-1M56 58l4-1" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
  if(A===3)acc=`<path d="M50 90 38 84v12zM50 90l12-6v12z" fill="#e8436a"/><circle cx="50" cy="90" r="3.4" fill="#c22d55"/>`;
  if(A===4)acc=`<path d="M16 82c10 6 22 8 34 8s24-2 34-8l2 7c-11 6-24 8-36 8s-25-2-36-8z" fill="#ff7f7a"/><path d="M64 88l5 14 8-3-5-12z" fill="#e45e5a"/>`;
  if(A===5)acc=`<g transform="translate(82 88)"><circle r="10" fill="none" stroke="#c97a2b" stroke-width="7"/><circle r="10" fill="none" stroke="#f3d7a2" stroke-width="2.4" stroke-dasharray="1.4 3.4"/></g>`;
  if(A===6)acc=`<g transform="translate(6 82) rotate(-12)"><rect width="22" height="16" rx="2" fill="#5ea8ee"/><rect x="2" y="2" width="18" height="12" rx="1" fill="#fff"/><path d="M11 2v12" stroke="#5ea8ee" stroke-width="1.6"/></g>`;
  const crown=opt.crown&&H!==2?`<path d="M34 22 31 2l10 9 9-12 9 12 10-9-3 20z" fill="#ffc533" stroke="#e29a00" stroke-width="1.5"/>`:'';
  const sh=opt.noShadow?'':'<ellipse cx="50" cy="104" rx="30" ry="4.5" fill="#000" opacity=".12"/>';
  return `<svg ${size?`width="${size}" height="${Math.round(size*1.08)}"`:''} viewBox="0 0 100 108" aria-hidden="true">${sh}${ears}<path d="${body}" fill="${c}"/><clipPath id="ac${uid}"><path d="${body}"/></clipPath><rect x="0" y="86" width="100" height="22" fill="${d}" opacity=".5" clip-path="url(#ac${uid})"/><ellipse cx="36" cy="40" rx="11" ry="6" fill="#fff" opacity=".35" transform="rotate(-24 36 40)"/>${extra}${blush}${eyes}${mouth}${acc}${hat}${crown}</svg>`;
}
root.Avatar={svg,parse,enc,random,P,KEYS,BODY,COL,EYES,MOUTH,HAT,ACC};
})(window);
