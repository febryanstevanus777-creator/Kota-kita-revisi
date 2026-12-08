/* TV rumah Kota Kita — saluran 1: Berita (studio 3D + pembawa acara) */
(function(){
'use strict';
window.TVON=false;
const T=THREE;
const TAU=Math.PI*2;
const clampv=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ================= BERITA DALAM GAME (dirakit per hari) ================= */
const KOM=['beras','minyak goreng','telur','cabai','bawang merah','kopi','gula','tahu dan tempe','ikan segar','sayur bayam','buah mangga','susu segar'];
const TMP=['Pasar Pagi','Warung Bu Tini','pelabuhan kota','taman hiburan','kawasan pantai','Mal Fashion','Terminal Kota','alun-alun','Stasiun Utara','Warkop Pojok','Kantor Kota','Klinik Sehat'];
const PASAR=['Pasar Pagi','Warung Bu Tini','Warkop Pojok','pelabuhan kota','pasar dekat Terminal Kota','toko di alun-alun'];
const UPDN=['naik','turun'];
const PCT=['2','3','5','7','8','10','12','15','20'];
const REA=['ramai berburu bahan masak','tetap tenang','mengaku lega','mulai berhemat','berbondong-bondong datang','membeli lebih banyak dari biasanya','menunda belanja','tampak senang'];
const SARAN=['Warga disarankan membandingkan harga sebelum membeli.','Pedagang berjanji stok aman sampai akhir pekan.','Pemerintah kota akan memantau harga setiap pagi.','Koki warung bilang menu hari ini tetap murah.','Pembeli diminta tidak panik dan membeli secukupnya.','Pasar Pagi buka lebih awal besok.','Pedagang menambah diskon untuk pelanggan tetap.','Kabar baik buat yang suka masak di rumah.'];
const LOK=['pantai','pusat kota','dekat pelabuhan','dekat gedung tinggi','jalan raya utara','taman hiburan','kawasan Mal Fashion','tepi sungai','dekat Stasiun Utara','lapangan kota','area wahana','kawasan Casino'];
const AKSIG=['terlihat berjalan','mengaum keras','menghentak air laut','muncul tiba-tiba','mondar-mandir','menyemburkan api biru','berdiri diam menatap kota','membuat tanah bergetar'];
const AKSIU=['mendarat dengan sinar terang','berpatroli di udara','menghadang Godzilla','menyelamatkan warga','terbang melintasi kota','berlatih jurus sinar','berjaga di atas atap gedung','memberi hormat kepada warga'];
const IMB=['Warga diminta menjauh dengan tenang.','Petugas menutup beberapa jalan sementara.','Penduduk dianjurkan menonton dari jauh.','Warga di dekat lokasi masuk ke dalam gedung.','Anak-anak diminta tetap di rumah.','Pengendara disarankan mencari jalan lain.','Relawan kota membantu mengatur warga.','Tim kota siaga di titik aman.'];
const AKSIKOTA=['ikut turun tangan membantu','memantau dari menara pengawas','menyiapkan bantuan','memberi pengumuman lewat pengeras suara','menyiagakan ambulans','membuka posko informasi'];
const WAKTU=['pagi ini','siang ini','sore ini','malam ini','dini hari tadi','menjelang malam','akhir pekan ini','besok pagi'];
const CW=['cerah berawan|Waktu yang pas untuk jalan-jalan di taman.','cerah dan hangat|Pakai pakaian tipis dan minum yang cukup.','berawan tebal|Bawa payung kalau bepergian jauh.','gerimis ringan|Hati-hati di jalan licin.','hujan sedang|Pengendara diminta berhati-hati dan menyalakan lampu.','berangin kencang|Jemuran dan barang ringan sebaiknya diamankan.','berkabut tipis|Kabut tipis bisa mengganggu pandangan di jalan.','sejuk dan nyaman|Pantai ramai pengunjung.','panas terik|Warga diminta banyak minum dan berteduh.','mendung tapi tak hujan|Jaket tipis bisa membantu.','cerah penuh bintang|Langit malam bagus untuk dilihat dari atap.','hangat dengan angin pelan|Waktu yang pas untuk jemur pakaian.'];
const ACARA=['Konser di taman hiburan','Pertunjukan lampu di Mal Fashion','Pasar malam di alun-alun','Lomba balap motor di jalan raya utara','Festival kuliner di Pasar Pagi','Kontes catur di Warkop Pojok','Pesta kembang api di pantai','Pameran kostum di Mal Fashion','Malam karaoke di Mal Fashion','Pertandingan sepak bola di lapangan kota'];
const HASIL=['dipadati ribuan penonton','berjalan meriah','menarik banyak anak muda','dibuka dengan tepuk tangan','memecahkan rekor pengunjung','sempat tertunda lalu berlanjut','mendapat pujian warga','menghadirkan kejutan di akhir acara'];
const TIDAK=['harga tiket tetap murah','penonton boleh membawa bekal','parkir motor disediakan gratis','lampu warna-warni menambah suasana','pengunjung diminta menjaga kebersihan','panitia menyiapkan tempat duduk tambahan'];
const FAS=['Jalan raya utara','Stasiun Utara','Taman hiburan','Klinik Sehat','Menara pengawas','Mal Fashion','Pelabuhan kota','Jembatan sungai','Kincir bianglala','Lapangan kota'];
const STAT=['selesai diperbaiki','dibuka kembali','ditutup sementara','diperiksa rutin','dibersihkan petugas','kini lebih terang di malam hari','mendapat lampu baru','diperluas'];
const CATAT=['Petugas bekerja sejak subuh.','Warga mengaku lebih nyaman.','Biaya ditanggung kas kota.','Pekerjaan memakan waktu dua hari.','Pengendara diminta berhati-hati.','Anak sekolah kini bisa lewat dengan aman.','Pekerjaan berikutnya menyusul bulan depan.','Warga berterima kasih kepada petugas.'];
const OLAH=['Tim sepak bola Kota Kita','Tim balap motor kota','Klub catur Warkop Pojok','Tim voli pantai','Klub lari pagi','Tim bulu tangkis kota'];
const SKOR=['menang tipis','menang telak','bermain imbang','kalah dramatis','menang di menit akhir','tampil memukau'];
const LAWAN=['tim tamu dari kota seberang','juara bertahan','tim pendatang baru','rival lama dari pelabuhan','tim gabungan pelajar','tim sepuh yang tangguh'];
const KOMEN=['Pelatih bilang pemain sudah berlatih keras.','Penonton memenuhi tribun sampai ke tepi lapangan.','Pertandingan ulang digelar minggu depan.','Pemain terbaik hari ini dapat hadiah uang.','Penonton bersorak sampai suara habis.','Pertandingan berlangsung sportif.'];
const CAS=['Casino ramai pengunjung malam ini','Meja roulette Casino jadi favorit','Lampu Casino bersinar sampai pagi','Hadiah chip besar dibagikan di Casino','Pelayan bunny girl Casino diminta tampil di acara','Dealer Casino mencetak rekor tebakan'];
const CASD=['Pengelola mengingatkan pengunjung untuk bermain secukupnya.','Chip bisa ditukar mulai pagi hari.','Makanan nasi goreng di Casino ikut laris.','Antrean masuk mengular sampai ke jalan.','Pengunjung dari luar kota berdatangan.','Warga diminta membawa uang secukupnya.','Lantai merah Casino dipenuhi tawa.','Keamanan Casino diperketat.'];

const TPL=[
 {c:'Ekonomi',a:[KOM,UPDN,PCT,PASAR,REA,SARAN],f:(k,u,p,t,r,s)=>({h:'Harga '+k+' '+u+' '+p+' persen di '+t,d:'Pembeli '+r+'. '+s})},
 {c:'Godzilla',a:[AKSIG,LOK,AKSIU,IMB,AKSIKOTA],f:(g,l,u,i,a)=>({h:'Godzilla '+g+' di '+l,d:'Tim kota '+a+'. Ultraman terlihat '+u+'. '+i})},
 {c:'Ultraman',a:[AKSIU,LOK,IMB,AKSIKOTA],f:(u,l,i,a)=>({h:'Ultraman '+u+' di '+l,d:'Tim kota '+a+'. '+i})},
 {c:'Cuaca',a:[WAKTU,CW],f:(w,c)=>{const p=c.split('|');return{h:'Cuaca '+w+' di Kota Kita '+p[0],d:p[1]}}},
 {c:'Hiburan',a:[ACARA,HASIL,TIDAK],f:(a,h,x)=>({h:a+' '+h,d:'Panitia bilang '+x+'.'})},
 {c:'Kota',a:[FAS,STAT,CATAT],f:(f,s,c)=>({h:f+' '+s,d:c})},
 {c:'Olahraga',a:[OLAH,SKOR,LAWAN,KOMEN],f:(o,s,l,k)=>({h:o+' '+s+' melawan '+l,d:k})},
 {c:'Casino',a:[CAS,CASD],f:(h,d)=>({h:h,d:d})}
];
const COMBOS=TPL.reduce((s,t)=>s+t.a.reduce((p,a)=>p*a.length,1),0);
window.TV_NEWS_COMBOS=COMBOS;

function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dayKey(){const d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function localStories(n){
  let gd=0;try{gd=(typeof S!=='undefined'&&S&&S.day)||0}catch(e){}
  const r=rng(dayKey()*131+gd*7919+17),out=[],seen=new Set();let guard=0;
  while(out.length<n&&guard++<200){
    const t=TPL[Math.floor(r()*TPL.length)];
    const args=t.a.map(a=>a[Math.floor(r()*a.length)]);
    const s=t.f.apply(null,args);
    if(seen.has(s.h))continue;
    if(out.filter(o=>o.c===t.c).length>=2&&guard<150)continue;
    seen.add(s.h);
    out.push({c:t.c,h:s.h,d:s.d,src:'Berita Kota Kita',real:false});
  }
  return out;
}

/* ================= BERITA ASLI (kalau online) ================= */
const FEEDS=[['Antara','https://www.antaranews.com/rss/terkini.xml']];
const CK='kk-berita-v1';
const clean=s=>String(s==null?'':s).replace(/<[^>]*>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/\s+/g,' ').trim().slice(0,150);
function fetchT(url,ms){
  return new Promise((res,rej)=>{
    const c=typeof AbortController!=='undefined'?new AbortController():null;
    const tm=setTimeout(()=>{if(c)c.abort();rej(new Error('timeout'))},ms);
    fetch(url,c?{signal:c.signal,cache:'no-store'}:{cache:'no-store'}).then(r=>{clearTimeout(tm);if(!r.ok)throw new Error('http '+r.status);res(r)}).catch(e=>{clearTimeout(tm);rej(e)});
  });
}
function readCache(){try{const j=JSON.parse(localStorage.getItem(CK)||'null');if(j&&Array.isArray(j.items))return j}catch(e){}return null}
function writeCache(items){try{localStorage.setItem(CK,JSON.stringify({t:Date.now(),items}))}catch(e){}}
async function loadReal(){
  const items=[];
  try{
    const r=await fetchT('berita.json?'+Date.now(),5000),j=await r.json(),arr=Array.isArray(j)?j:(j.items||[]);
    for(const x of arr){const h=clean(x.t||x.title);if(h)items.push({h,src:clean(x.s||x.source||'Berita'),dt:clean(x.d||x.date||'')})}
  }catch(e){}
  for(const f of FEEDS){
    try{
      const r=await fetchT('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(f[1]),7000),j=await r.json();
      if(j&&Array.isArray(j.items))for(const x of j.items.slice(0,12)){const h=clean(x.title);if(h)items.push({h,src:f[0],dt:clean(x.pubDate||'').slice(0,10)})}
    }catch(e){}
  }
  const seen=new Set(),out=[];
  for(const x of items){const k=x.h.toLowerCase();if(seen.has(k))continue;seen.add(k);out.push(x)}
  if(out.length)writeCache(out);
  return out;
}
function realStories(items,t){
  const when=t?new Date(t):null;
  const tag=when?String(when.getDate()).padStart(2,'0')+'/'+String(when.getMonth()+1).padStart(2,'0'):'';
  return items.slice(0,10).map(x=>({c:'Berita asli',h:x.h,d:'Sumber: '+x.src+(x.dt?' · '+x.dt:'')+(tag?' · diambil '+tag:''),src:x.src,real:true}));
}
function buildList(realItems,cacheT){
  const loc=localStories(12),re=realItems&&realItems.length?realStories(realItems,cacheT):[],out=[];
  let i=0,j=0;
  while(out.length<12&&(i<re.length||j<loc.length)){
    if(i<re.length)out.push(re[i++]);
    if(out.length<12&&j<loc.length)out.push(loc[j++]);
  }
  return out;
}

/* ================= TEKSTUR (dibuat sendiri, tanpa file gambar) ================= */
let MATS=[],TEXS=[];
function mkCanvas(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
function mkTex(c,rep){const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}TEXS.push(t);return t}
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath()}
function mat(o){const m=new T.MeshStandardMaterial(o);MATS.push(m);return m}
function basic(o){const m=new T.MeshBasicMaterial(o);MATS.push(m);return m}
function wrapText(g,txt,x,y,maxW,lh,maxLines){
  const w=txt.split(' ');let line='',n=0;
  for(let i=0;i<w.length;i++){
    const t=line?line+' '+w[i]:w[i];
    if(g.measureText(t).width>maxW&&line){g.fillText(line,x,y);y+=lh;line=w[i];n++;if(n>=maxLines-1){const rest=w.slice(i).join(' ');let s=rest;while(g.measureText(s+'…').width>maxW&&s.length>1)s=s.slice(0,-1);g.fillText(s+(s.length<rest.length?'…':''),x,y);return y+lh}}
    else line=t;
  }
  if(line){g.fillText(line,x,y);y+=lh}
  return y;
}

function floorTex(){
  const c=mkCanvas(512,512),g=c.getContext('2d');
  g.fillStyle='#0a1322';g.fillRect(0,0,512,512);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){const x=i*256,y=j*256,gr=g.createLinearGradient(x,y,x+256,y+256);gr.addColorStop(0,'#13243f');gr.addColorStop(1,'#0b1730');g.fillStyle=gr;g.fillRect(x+3,y+3,250,250)}
  g.strokeStyle='#2c5d9c';g.lineWidth=2;g.strokeRect(1,1,510,510);g.beginPath();g.moveTo(256,0);g.lineTo(256,512);g.moveTo(0,256);g.lineTo(512,256);g.stroke();
  for(let i=0;i<500;i++){g.fillStyle='rgba(120,170,255,'+(Math.random()*0.08)+')';g.fillRect(Math.random()*512,Math.random()*512,2,2)}
  return mkTex(c,[7,7]);
}
function wallTex(){
  const c=mkCanvas(2048,512),g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,512);gr.addColorStop(0,'#071a44');gr.addColorStop(0.6,'#0f3a86');gr.addColorStop(1,'#1a5db8');
  g.fillStyle=gr;g.fillRect(0,0,2048,512);
  g.strokeStyle='rgba(120,190,255,0.12)';g.lineWidth=1;
  for(let x=0;x<2048;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,512);g.stroke()}
  for(let y=0;y<512;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(2048,y);g.stroke()}
  let x=0;
  while(x<2048){
    const w=34+Math.random()*60,h=90+Math.random()*190;
    g.fillStyle='rgba(6,18,50,0.92)';g.fillRect(x,512-h,w,h);
    g.fillStyle='rgba(60,120,210,0.25)';g.fillRect(x,512-h,3,h);
    for(let wy=512-h+10;wy<500;wy+=14)for(let wx=x+6;wx<x+w-8;wx+=11){if(Math.random()<0.45){g.fillStyle=Math.random()<0.8?'rgba(255,214,122,0.85)':'rgba(140,220,255,0.85)';g.fillRect(wx,wy,5,7)}}
    if(Math.random()<0.25){g.fillStyle='rgba(6,18,50,0.92)';g.fillRect(x+w/2-2,512-h-30,4,30)}
    x+=w+4+Math.random()*10;
  }
  g.fillStyle='rgba(120,200,255,0.5)';g.fillRect(0,498,2048,3);
  const t=mkTex(c);t.wrapS=T.RepeatWrapping;t.repeat.x=-1;return t;
}
function deskTopTex(){
  const c=mkCanvas(512,256),g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,512,256);gr.addColorStop(0,'#0e1220');gr.addColorStop(0.5,'#252c44');gr.addColorStop(1,'#0e1220');
  g.fillStyle=gr;g.fillRect(0,0,512,256);
  g.fillStyle='rgba(255,255,255,0.06)';g.beginPath();g.moveTo(40,0);g.lineTo(140,0);g.lineTo(60,256);g.lineTo(-40,256);g.fill();
  g.strokeStyle='rgba(120,190,255,0.35)';g.lineWidth=3;g.strokeRect(6,6,500,244);
  return mkTex(c);
}
function deskFrontTex(){
  const c=mkCanvas(1024,256),g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,1024,0);gr.addColorStop(0,'#0b1630');gr.addColorStop(0.5,'#17306a');gr.addColorStop(1,'#0b1630');
  g.fillStyle=gr;g.fillRect(0,0,1024,256);
  g.strokeStyle='rgba(120,190,255,0.14)';g.lineWidth=2;
  for(let i=-256;i<1024;i+=36){g.beginPath();g.moveTo(i,256);g.lineTo(i+256,0);g.stroke()}
  g.fillStyle='#f5c542';g.fillRect(0,18,1024,6);g.fillRect(0,232,1024,6);
  g.fillStyle='#c0392b';rrect(g,60,78,150,100,14);g.fill();
  g.fillStyle='#ffffff';g.font='bold 56px sans-serif';g.textBaseline='middle';g.fillText('LIVE',82,130);
  g.font='bold 78px sans-serif';g.fillStyle='#ffffff';g.fillText('KOTA KITA',250,112);
  g.font='bold 44px sans-serif';g.fillStyle='#f5c542';g.fillText('NEWS · SIARAN BERITA',252,176);
  return mkTex(c);
}
function blazerTex(){
  const c=mkCanvas(256,256),g=c.getContext('2d');
  g.fillStyle='#7a1f33';g.fillRect(0,0,256,256);
  g.strokeStyle='rgba(255,255,255,0.07)';g.lineWidth=1;
  for(let i=-256;i<512;i+=4){g.beginPath();g.moveTo(i,0);g.lineTo(i+256,256);g.stroke()}
  g.strokeStyle='rgba(0,0,0,0.12)';
  for(let i=-256;i<512;i+=8){g.beginPath();g.moveTo(i+2,0);g.lineTo(i+258,256);g.stroke()}
  for(let i=0;i<1400;i++){g.fillStyle='rgba('+(Math.random()<0.5?'255,255,255':'0,0,0')+','+(Math.random()*0.06)+')';g.fillRect(Math.random()*256,Math.random()*256,1,1)}
  return mkTex(c,[2,2]);
}
function hairTex(){
  const c=mkCanvas(256,256),g=c.getContext('2d');
  g.fillStyle='#24150f';g.fillRect(0,0,256,256);
  for(let i=0;i<260;i++){
    const x=Math.random()*256,a=Math.random()*0.35;
    g.strokeStyle=Math.random()<0.5?'rgba(110,72,48,'+a+')':'rgba(0,0,0,'+a+')';g.lineWidth=0.6+Math.random()*1.2;
    g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+(Math.random()*30-15),80,x+(Math.random()*30-15),170,x+(Math.random()*20-10),256);g.stroke();
  }
  const hl=g.createLinearGradient(0,90,0,140);hl.addColorStop(0,'rgba(255,230,200,0)');hl.addColorStop(0.5,'rgba(255,230,200,0.22)');hl.addColorStop(1,'rgba(255,230,200,0)');
  g.fillStyle=hl;g.fillRect(0,90,256,50);
  return mkTex(c);
}
function paperTex(){
  const c=mkCanvas(256,192),g=c.getContext('2d');
  g.fillStyle='#fbfbf5';g.fillRect(0,0,256,192);
  g.fillStyle='#c0392b';g.fillRect(14,12,70,10);
  g.fillStyle='#8a8f99';
  for(let y=34;y<180;y+=11)g.fillRect(14,y,(y%33===1?150:218)-(y*7%40),4);
  return mkTex(c);
}

/* wajah: digambar di kanvas, ditempel di depan kepala 3D */
const HW=0.19,HH=0.26,HCY=-0.005;
const fx=x=>256+x*(512/HW),fy=y=>320-(y-HCY)*(640/HH);
function faceTex(){
  const c=mkCanvas(512,640),g=c.getContext('2d');
  g.clearRect(0,0,512,640);
  const blush=(x,y)=>{const r=g.createRadialGradient(fx(x),fy(y),2,fx(x),fy(y),42);r.addColorStop(0,'rgba(232,110,120,0.35)');r.addColorStop(1,'rgba(232,110,120,0)');g.fillStyle=r;g.fillRect(fx(x)-50,fy(y)-50,100,100)};
  blush(-0.052,-0.03);blush(0.052,-0.03);
  const shade=g.createLinearGradient(fx(0.012),0,fx(-0.012),0);
  g.fillStyle='rgba(150,90,60,0.22)';g.beginPath();g.moveTo(fx(0.004),fy(0.012));g.lineTo(fx(0.014),fy(-0.03));g.lineTo(fx(0),fy(-0.036));g.lineTo(fx(-0.014),fy(-0.03));g.lineTo(fx(-0.004),fy(0.012));g.closePath();g.fill();
  g.strokeStyle='rgba(120,70,50,0.55)';g.lineWidth=3;g.beginPath();g.moveTo(fx(-0.012),fy(-0.033));g.quadraticCurveTo(fx(0),fy(-0.04),fx(0.012),fy(-0.033));g.stroke();
  for(const s of [-1,1]){
    const ex=s*0.038,ey=0.012;
    g.fillStyle='rgba(120,70,60,0.3)';g.beginPath();g.ellipse(fx(ex),fy(ey+0.004),22,13,0,0,TAU);g.fill();
    g.fillStyle='#ffffff';g.beginPath();g.moveTo(fx(ex-0.018),fy(ey));g.quadraticCurveTo(fx(ex),fy(ey+0.016),fx(ex+0.018),fy(ey));g.quadraticCurveTo(fx(ex),fy(ey-0.011),fx(ex-0.018),fy(ey));g.fill();
    g.save();g.beginPath();g.moveTo(fx(ex-0.018),fy(ey));g.quadraticCurveTo(fx(ex),fy(ey+0.016),fx(ex+0.018),fy(ey));g.quadraticCurveTo(fx(ex),fy(ey-0.011),fx(ex-0.018),fy(ey));g.clip();
    const ir=g.createRadialGradient(fx(ex),fy(ey),2,fx(ex),fy(ey),15);ir.addColorStop(0,'#2a1608');ir.addColorStop(0.6,'#5a3319');ir.addColorStop(1,'#1e1008');
    g.fillStyle=ir;g.beginPath();g.arc(fx(ex),fy(ey+0.0005),14,0,TAU);g.fill();
    g.fillStyle='#000';g.beginPath();g.arc(fx(ex),fy(ey+0.0005),6.5,0,TAU);g.fill();
    g.fillStyle='rgba(255,255,255,0.95)';g.beginPath();g.arc(fx(ex)+5,fy(ey)-5,3,0,TAU);g.fill();
    g.restore();
    g.strokeStyle='#1a0d08';g.lineWidth=5;g.lineCap='round';
    g.beginPath();g.moveTo(fx(ex-0.019),fy(ey-0.001));g.quadraticCurveTo(fx(ex),fy(ey+0.019),fx(ex+0.019),fy(ey-0.001));g.stroke();
    g.lineWidth=2;
    for(let k=0;k<5;k++){const lx=ex+s*(0.004+k*0.0035);g.beginPath();g.moveTo(fx(lx),fy(ey+0.014-k*0.0012));g.lineTo(fx(lx+s*0.003),fy(ey+0.022-k*0.001));g.stroke()}
    g.strokeStyle='rgba(60,30,20,0.35)';g.lineWidth=2;g.beginPath();g.moveTo(fx(ex-0.015),fy(ey-0.008));g.quadraticCurveTo(fx(ex),fy(ey-0.014),fx(ex+0.015),fy(ey-0.008));g.stroke();
    g.strokeStyle='#2b170e';g.lineWidth=7;g.beginPath();g.moveTo(fx(ex-s*0.016),fy(0.041));g.quadraticCurveTo(fx(ex+s*0.004),fy(0.054),fx(ex+s*0.02),fy(0.043));g.stroke();
  }
  g.fillStyle='#b3394c';
  g.beginPath();g.moveTo(fx(-0.025),fy(-0.072));g.quadraticCurveTo(fx(-0.011),fy(-0.062),fx(0),fy(-0.066));g.quadraticCurveTo(fx(0.011),fy(-0.062),fx(0.025),fy(-0.072));g.quadraticCurveTo(fx(0),fy(-0.088),fx(-0.025),fy(-0.072));g.fill();
  g.strokeStyle='#7e2332';g.lineWidth=2.5;g.beginPath();g.moveTo(fx(-0.025),fy(-0.072));g.quadraticCurveTo(fx(0),fy(-0.075),fx(0.025),fy(-0.072));g.stroke();
  g.fillStyle='rgba(255,255,255,0.35)';g.beginPath();g.ellipse(fx(0),fy(-0.081),10,3,0,0,TAU);g.fill();
  return mkTex(c);
}
function mouthTex(){
  const c=mkCanvas(128,96),g=c.getContext('2d');
  g.fillStyle='#4a0f1c';g.beginPath();g.ellipse(64,48,52,38,0,0,TAU);g.fill();
  g.fillStyle='#f4f0e6';g.beginPath();g.moveTo(22,28);g.quadraticCurveTo(64,14,106,28);g.lineTo(100,44);g.quadraticCurveTo(64,36,28,44);g.closePath();g.fill();
  g.fillStyle='#c4586a';g.beginPath();g.ellipse(64,76,28,14,0,0,TAU);g.fill();
  g.strokeStyle='#b3394c';g.lineWidth=7;g.beginPath();g.ellipse(64,48,52,38,0,0,TAU);g.stroke();
  return mkTex(c);
}

/* ================= STUDIO 3D ================= */
function extrude(shape,depth,bt,bs){return new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:3,curveSegments:14})}
function limb(a,b,r1,r2,m){
  const d=new T.Vector3().subVectors(b,a),len=d.length();
  const geo=new T.CylinderGeometry(r2,r1,len,12);
  const mesh=new T.Mesh(geo,m);
  mesh.position.copy(a).addScaledVector(d,0.5);
  mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  mesh.castShadow=true;
  return mesh;
}
function buildPresenter(){
  const G=new T.Group();
  const skin=mat({color:0xe6b793,roughness:0.62,metalness:0});
  const blazer=mat({map:blazerTex(),roughness:0.82,metalness:0});
  const blazer2=mat({color:0x93283f,roughness:0.7});
  const white=mat({color:0xf7f7f2,roughness:0.7});
  const hairM=mat({map:hairTex(),roughness:0.38,metalness:0.1});
  const gold=mat({color:0xd9b24a,roughness:0.25,metalness:0.9});
  const dark=mat({color:0x16161c,roughness:0.6});
  const P={G,blink:[],mouth:null,head:null,rarm:null,torso:null,larm:null};
  /* kursi */
  const chair=new T.Mesh(new T.BoxGeometry(0.56,0.7,0.07),dark);chair.position.set(0,1.0,-0.22);G.add(chair);
  /* badan */
  const tg=new T.BoxGeometry(0.46,0.74,0.24),tp=tg.attributes.position;
  for(let i=0;i<tp.count;i++){const y=tp.getY(i);if(y<0)tp.setX(i,tp.getX(i)*0.78)}
  tg.computeVertexNormals();
  const torso=new T.Mesh(tg,blazer);torso.position.set(0,1.02,-0.03);torso.castShadow=true;G.add(torso);P.torso=torso;
  for(const s of [-1,1]){
    const sh=new T.Mesh(new T.BoxGeometry(0.11,0.085,0.21),blazer);sh.position.set(s*0.235,1.385,-0.03);sh.rotation.z=-s*0.25;sh.castShadow=true;G.add(sh);
    const lap=new T.Mesh(new T.BoxGeometry(0.06,0.3,0.012),blazer2);lap.position.set(s*0.075,1.255,0.1);lap.rotation.z=s*0.28;G.add(lap);
    const bt=new T.Mesh(new T.BoxGeometry(0.02,0.02,0.01),gold);bt.position.set(s*0.04,1.0,0.095);G.add(bt);
  }
  const blouse=new T.Mesh(new T.BoxGeometry(0.15,0.3,0.006),white);blouse.position.set(0,1.245,0.099);G.add(blouse);
  const vs=new T.Shape();vs.moveTo(-0.055,0.065);vs.lineTo(0.055,0.065);vs.lineTo(0,-0.07);vs.closePath();
  const vneck=new T.Mesh(new T.ShapeGeometry(vs),skin);vneck.position.set(0,1.37,0.103);G.add(vneck);
  const neck=new T.Mesh(new T.CylinderGeometry(0.043,0.05,0.13,12),skin);neck.position.set(0,1.47,0);neck.castShadow=true;G.add(neck);
  const neckl=new T.Mesh(new T.TorusGeometry(0.058,0.0045,8,24),gold);neckl.position.set(0,1.385,0.05);neckl.rotation.x=1.2;G.add(neckl);
  const pend=new T.Mesh(new T.OctahedronGeometry(0.014),gold);pend.position.set(0,1.325,0.108);G.add(pend);
  /* kepala */
  const hg=new T.Group();hg.position.set(0,1.64,0.02);G.add(hg);P.head=hg;
  const hs=new T.Shape();
  hs.moveTo(0,0.12);hs.bezierCurveTo(0.06,0.12,0.088,0.08,0.088,0.02);hs.bezierCurveTo(0.088,-0.03,0.075,-0.07,0.045,-0.1);hs.lineTo(0.02,-0.124);
  hs.quadraticCurveTo(0,-0.132,-0.02,-0.124);hs.lineTo(-0.045,-0.1);hs.bezierCurveTo(-0.075,-0.07,-0.088,-0.03,-0.088,0.02);hs.bezierCurveTo(-0.088,0.08,-0.06,0.12,0,0.12);
  const hgeo=extrude(hs,0.12,0.02,0.012);hgeo.translate(0,0,-0.06);
  const head=new T.Mesh(hgeo,skin);head.castShadow=true;hg.add(head);
  const FZ=0.081;
  const face=new T.Mesh(new T.PlaneGeometry(HW,HH),mat({map:faceTex(),transparent:true,roughness:0.6,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  face.position.set(0,HCY,FZ);hg.add(face);
  for(const s of [-1,1]){
    const lg=new T.PlaneGeometry(0.046,0.026);lg.translate(0,-0.013,0);
    const lid=new T.Mesh(lg,mat({color:0xe6b793,roughness:0.62,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
    lid.position.set(s*0.038,0.026,FZ+0.0012);lid.scale.y=0.001;lid.visible=false;hg.add(lid);P.blink.push(lid);
    const ear=new T.Mesh(new T.BoxGeometry(0.014,0.04,0.025),skin);ear.position.set(s*0.092,0.0,-0.005);hg.add(ear);
    const er=new T.Mesh(new T.OctahedronGeometry(0.011),gold);er.position.set(s*0.098,-0.03,0);hg.add(er);
  }
  const mouth=new T.Mesh(new T.PlaneGeometry(0.046,0.034),mat({map:mouthTex(),transparent:true,roughness:0.5,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));
  mouth.position.set(0,-0.073,FZ+0.0016);mouth.visible=false;hg.add(mouth);P.mouth=mouth;
  /* rambut */
  const bs=new T.Shape();
  bs.moveTo(-0.11,0.09);bs.bezierCurveTo(-0.11,0.17,0.11,0.17,0.11,0.09);bs.lineTo(0.14,-0.2);bs.lineTo(0.09,-0.26);bs.lineTo(-0.09,-0.26);bs.lineTo(-0.14,-0.2);bs.closePath();
  const bgeo=extrude(bs,0.06,0.02,0.015);bgeo.translate(0,0,-0.17);
  const bh=new T.Mesh(bgeo,hairM);bh.castShadow=true;hg.add(bh);
  const cs=new T.Shape();
  cs.moveTo(-0.096,0.03);cs.bezierCurveTo(-0.108,0.1,-0.06,0.15,0,0.15);cs.bezierCurveTo(0.06,0.15,0.108,0.1,0.096,0.03);
  cs.lineTo(0.088,0.0);cs.quadraticCurveTo(0.06,0.078,0.0,0.082);cs.quadraticCurveTo(-0.04,0.082,-0.088,0.0);cs.closePath();
  const cgeo=extrude(cs,0.12,0.012,0.01);cgeo.translate(0,0,-0.04);
  const cap=new T.Mesh(cgeo,hairM);cap.castShadow=true;hg.add(cap);
  for(const s of [-1,1]){
    const ls=new T.Shape();ls.moveTo(0,0.04);ls.lineTo(s*0.03,0.03);ls.lineTo(s*0.04,-0.2);ls.lineTo(s*0.006,-0.22);ls.lineTo(-s*0.006,-0.02);ls.closePath();
    const lgeo=extrude(ls,0.05,0.01,0.008);lgeo.translate(s*0.088,0,-0.045);
    const lock=new T.Mesh(lgeo,hairM);lock.castShadow=true;hg.add(lock);
  }
  /* lengan dan tangan */
  const sleeve=blazer;
  const shL=new T.Vector3(-0.245,1.335,-0.03),elL=new T.Vector3(-0.29,1.08,0.1),wrL=new T.Vector3(-0.14,0.845,0.5);
  const shR=new T.Vector3(0.245,1.335,-0.03),elR=new T.Vector3(0.29,1.08,0.1),wrR=new T.Vector3(0.14,0.845,0.5);
  G.add(limb(shL,elL,0.052,0.046,sleeve));G.add(limb(shR,elR,0.052,0.046,sleeve));
  const lf=limb(elL,wrL,0.046,0.04,sleeve);G.add(lf);
  const handL=new T.Group();handL.position.copy(wrL);
  const palm=new T.Mesh(new T.BoxGeometry(0.085,0.028,0.09),skin);palm.position.set(0,0,0.04);handL.add(palm);
  for(let i=0;i<4;i++){const f=new T.Mesh(new T.BoxGeometry(0.016,0.016,0.06),skin);f.position.set(-0.03+i*0.02,0,0.11);handL.add(f)}
  G.add(handL);
  const paper=new T.Mesh(new T.BoxGeometry(0.3,0.006,0.21),mat({map:paperTex(),roughness:0.9}));paper.position.set(-0.17,0.832,0.56);paper.rotation.y=0.25;paper.castShadow=true;G.add(paper);
  const ra=new T.Group();ra.position.copy(elR);
  const rf=limb(new T.Vector3(0,0,0),new T.Vector3().subVectors(wrR,elR),0.046,0.04,sleeve);ra.add(rf);
  const handR=new T.Group();handR.position.copy(new T.Vector3().subVectors(wrR,elR));
  const palm2=new T.Mesh(new T.BoxGeometry(0.085,0.028,0.09),skin);palm2.position.set(0,0,0.04);handR.add(palm2);
  for(let i=0;i<4;i++){const f=new T.Mesh(new T.BoxGeometry(0.016,0.016,0.06),skin);f.position.set(-0.03+i*0.02,0,0.11);handR.add(f)}
  const th=new T.Mesh(new T.BoxGeometry(0.018,0.018,0.05),skin);th.position.set(0.05,0,0.03);th.rotation.y=-0.5;handR.add(th);
  ra.add(handR);G.add(ra);P.rarm=ra;
  const pen=new T.Mesh(new T.CylinderGeometry(0.006,0.006,0.15,8),gold);pen.rotation.z=Math.PI/2;pen.rotation.y=0.4;pen.position.set(0.02,0.012,0.11);handR.add(pen);
  /* mic kerah */
  const mic=new T.Mesh(new T.BoxGeometry(0.014,0.03,0.012),dark);mic.position.set(0.085,1.30,0.108);G.add(mic);
  return P;
}

function buildStudio(S3){
  const scene=S3.scene;
  scene.background=new T.Color(0x050b1a);
  scene.fog=new T.Fog(0x050b1a,9,22);
  scene.add(new T.HemisphereLight(0x8fb4ff,0x1a1020,0.55));
  const key=new T.SpotLight(0xfff0dd,1.5,16,0.7,0.5,1);key.position.set(-2.6,3.6,4.2);key.target.position.set(0,1.4,0);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-0.0005;scene.add(key,key.target);
  const fill=new T.PointLight(0x9cc4ff,0.6,12);fill.position.set(3,2.4,3.5);scene.add(fill);
  const rim=new T.PointLight(0x35d6ff,1.1,9);rim.position.set(0.4,2.4,-1.6);scene.add(rim);
  const rim2=new T.PointLight(0xff8a3d,0.9,9);rim2.position.set(-2.2,2.0,-1.2);scene.add(rim2);
  const floor=new T.Mesh(new T.CircleGeometry(8,48),mat({map:floorTex(),roughness:0.22,metalness:0.35}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
  const wall=new T.Mesh(new T.CylinderGeometry(6.5,6.5,5,48,1,true,Math.PI-1.15,2.3),mat({map:wallTex(),side:T.BackSide,roughness:0.9,emissive:0x0a2a66,emissiveMap:null,emissiveIntensity:0.5}));
  wall.position.y=2.5;scene.add(wall);
  /* pita lampu langit-langit */
  for(let i=0;i<5;i++){const b=new T.Mesh(new T.BoxGeometry(3.4,0.05,0.14),basic({color:0xdff1ff}));b.position.set(0,4.3,-4+i*1.5);scene.add(b)}
  for(const s of [-1,1]){const tr=new T.Mesh(new T.BoxGeometry(0.08,4.2,0.08),mat({color:0x20242e,roughness:0.5,metalness:0.7}));tr.position.set(s*2.4,2.1,-3.2);scene.add(tr)}
  /* layar besar */
  S3.bigC=mkCanvas(1024,576);S3.bigT=mkTex(S3.bigC);
  const frame=new T.Mesh(new T.BoxGeometry(2.5,1.42,0.08),mat({color:0x0b0d14,roughness:0.4,metalness:0.8}));frame.position.set(1.15,2.0,-2.4);scene.add(frame);
  const big=new T.Mesh(new T.PlaneGeometry(2.4,1.35),basic({map:S3.bigT}));big.position.set(1.15,2.0,-2.355);scene.add(big);
  S3.sideC=mkCanvas(512,512);S3.sideT=mkTex(S3.sideC);
  const frame2=new T.Mesh(new T.BoxGeometry(1.3,1.3,0.08),mat({color:0x0b0d14,roughness:0.4,metalness:0.8}));frame2.position.set(-1.5,1.9,-2.4);scene.add(frame2);
  const side=new T.Mesh(new T.PlaneGeometry(1.2,1.2),basic({map:S3.sideT}));side.position.set(-1.5,1.9,-2.355);scene.add(side);
  /* lantai bercahaya dan cincin */
  const ring=new T.Mesh(new T.RingGeometry(2.2,2.28,64),basic({color:0x35d6ff,transparent:true,opacity:0.7}));ring.rotation.x=-Math.PI/2;ring.position.y=0.01;scene.add(ring);
  /* meja */
  const dt=new T.Mesh(new T.BoxGeometry(2.6,0.05,0.95),mat({map:deskTopTex(),roughness:0.15,metalness:0.6}));dt.position.set(0,0.775,0.78);dt.castShadow=true;dt.receiveShadow=true;scene.add(dt);
  const df=new T.Mesh(new T.BoxGeometry(2.6,0.78,0.06),mat({map:deskFrontTex(),roughness:0.3,metalness:0.4}));df.position.set(0,0.39,1.28);df.castShadow=true;scene.add(df);
  const dsl=new T.Mesh(new T.BoxGeometry(0.06,0.78,0.95),mat({color:0x0b1630,roughness:0.4,metalness:0.5}));
  for(const s of [-1,1]){const m=dsl.clone();m.position.set(s*1.3,0.39,0.8);scene.add(m)}
  const led=new T.Mesh(new T.BoxGeometry(2.64,0.02,0.02),basic({color:0x35d6ff}));led.position.set(0,0.805,1.265);scene.add(led);
  const led2=led.clone();led2.position.set(0,0.02,1.31);scene.add(led2);
  /* properti meja: mikrofon, gelas */
  const mk=new T.Mesh(new T.CylinderGeometry(0.012,0.012,0.26,8),mat({color:0x16161c,roughness:0.4,metalness:0.6}));mk.position.set(-0.55,0.93,0.95);scene.add(mk);
  const mh=new T.Mesh(new T.BoxGeometry(0.05,0.08,0.05),mat({color:0x222733,roughness:0.4,metalness:0.7}));mh.position.set(-0.55,1.08,0.95);scene.add(mh);
  const cup=new T.Mesh(new T.CylinderGeometry(0.035,0.028,0.09,12),mat({color:0xcfe7ff,roughness:0.1,metalness:0.1,transparent:true,opacity:0.65}));cup.position.set(0.75,0.84,0.95);scene.add(cup);
  const nm=new T.Mesh(new T.BoxGeometry(0.22,0.055,0.012),mat({color:0x12161f,roughness:0.5,metalness:0.6}));nm.position.set(0.3,0.815,1.1);nm.rotation.x=-0.5;scene.add(nm);
  S3.P=buildPresenter();scene.add(S3.P.G);
}

/* gambar isi layar */
function drawBig(S3,st,idx,total){
  const c=S3.bigC,g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,1024,576);gr.addColorStop(0,'#0a2a66');gr.addColorStop(1,'#1d5fc4');
  g.fillStyle=gr;g.fillRect(0,0,1024,576);
  g.strokeStyle='rgba(255,255,255,0.06)';g.lineWidth=2;for(let i=-576;i<1024;i+=48){g.beginPath();g.moveTo(i,576);g.lineTo(i+576,0);g.stroke()}
  g.fillStyle='#c0392b';g.fillRect(0,0,1024,78);
  g.fillStyle='#fff';g.font='bold 44px sans-serif';g.textBaseline='middle';g.fillText('KOTA KITA NEWS',32,40);
  g.textAlign='right';g.font='bold 34px sans-serif';g.fillText((idx+1)+' / '+total,992,40);g.textAlign='left';
  g.fillStyle=st.real?'#f5c542':'#2ec4b6';rrect(g,32,106,st.real?250:200,48,24);g.fill();
  g.fillStyle=st.real?'#412402':'#04342C';g.font='bold 28px sans-serif';g.fillText(st.c.toUpperCase(),52,131);
  g.fillStyle='#ffffff';g.font='bold 60px sans-serif';g.textBaseline='alphabetic';
  let y=wrapText(g,st.h,32,238,960,70,4);
  g.fillStyle='#bcd8ff';g.font='34px sans-serif';
  wrapText(g,st.d,32,Math.max(y+14,430),960,44,3);
  g.fillStyle='rgba(0,0,0,0.35)';g.fillRect(0,520,1024,56);
  g.fillStyle='#f5c542';g.font='bold 28px sans-serif';g.fillText(st.src,32,556);
  S3.bigT.needsUpdate=true;
}
function drawSide(S3,t){
  const c=S3.sideC,g=c.getContext('2d');
  g.fillStyle='#0d1b3d';g.fillRect(0,0,512,512);
  g.strokeStyle='rgba(120,190,255,0.3)';g.lineWidth=3;g.strokeRect(6,6,500,500);
  let hh='--',mm='--';try{const m=Math.floor(S.t);hh=String(Math.floor(m/60)%24).padStart(2,'0');mm=String(m%60).padStart(2,'0')}catch(e){}
  g.fillStyle='#35d6ff';g.font='bold 30px sans-serif';g.textBaseline='middle';g.fillText('JAM KOTA KITA',30,50);
  g.fillStyle='#ffffff';g.font='bold 110px sans-serif';g.fillText(hh+(Math.floor(t)%2?' ':':')+mm,30,140);
  g.fillStyle='#8fb4ff';g.font='bold 26px sans-serif';g.fillText('INDEKS KOTA',30,240);
  const r=rng(dayKey()+3);
  for(let i=0;i<8;i++){
    const h=40+r()*130,w=40,x=30+i*56,wob=Math.sin(t*1.5+i)*5;
    g.fillStyle=i%3===1?'#e24b4a':'#3ac28a';g.fillRect(x,470-h-wob,w,h+wob);
  }
  g.fillStyle='#ffffff';g.font='bold 24px sans-serif';g.fillText('HARGA BAHAN',30,490);
  S3.sideT.needsUpdate=true;
}

/* ================= OVERLAY & ALUR ================= */
let UI=null;
function openTV(){
  if(UI)return;
  window.TVON=true;
  const start=performance.now();
  const root=document.createElement('div');root.id='tvx';
  root.innerHTML='<canvas id="tvc"></canvas>'+
   '<div class="tvtop"><button id="tvExit">Keluar</button><span class="tvchip" id="tvNet"></span><span class="tvsp"></span><button id="tvSnd">Suara: ada</button><button id="tvUpd">Perbarui berita</button></div>'+
   '<div class="tvch"><button data-c="1" class="on">1 Berita</button><button data-c="2">2 Petualangan</button><button data-c="3">3 Mini game</button></div>'+
   '<div class="tvlow"><div class="tvcat" id="tvCat"></div><div class="tvh" id="tvH"></div><div class="tvs" id="tvSrc"></div></div>'+
   '<button id="tvNext">Berikutnya</button>'+
   '<div class="tvtick"><b>LIVE</b><div class="tvtk"><span id="tvTk"></span></div></div>';
  document.body.appendChild(root);
  const st=document.createElement('style');st.id='tvxcss';
  st.textContent='#tvx{position:fixed;inset:0;z-index:70;background:#050b1a;font-family:system-ui,sans-serif;color:#fff;touch-action:manipulation}'+
  '#tvx canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
  '#tvx button{font:inherit;font-weight:700;font-size:13px;color:#fff;background:rgba(10,20,45,.72);border:1px solid rgba(160,200,255,.45);border-radius:10px;padding:7px 12px;backdrop-filter:blur(4px)}'+
  '#tvx button.on{background:#1d5fc4;border-color:#9cc4ff}'+
  '.tvtop{position:absolute;left:10px;right:10px;top:max(10px,env(safe-area-inset-top));display:flex;gap:8px;align-items:center}'+
  '.tvsp{flex:1}.tvchip{font-size:12px;font-weight:700;padding:5px 10px;border-radius:99px;background:#97C459;color:#173404}.tvchip.off{background:#F5C4B3;color:#4A1B0C}'+
  '.tvch{position:absolute;left:10px;top:calc(max(10px,env(safe-area-inset-top)) + 44px);display:flex;gap:6px}'+
  '.tvlow{position:absolute;left:10px;right:130px;bottom:48px;background:linear-gradient(90deg,rgba(8,20,50,.88),rgba(8,20,50,.55));border-left:5px solid #f5c542;border-radius:6px;padding:8px 12px}'+
  '.tvcat{font-size:11px;font-weight:800;color:#f5c542;letter-spacing:.06em;text-transform:uppercase}'+
  '.tvh{font-size:clamp(15px,3.6vw,22px);font-weight:800;line-height:1.2;margin-top:2px}.tvs{font-size:11px;color:#bcd8ff;margin-top:3px}'+
  '#tvNext{position:absolute;right:10px;bottom:56px}'+
  '.tvtick{position:absolute;left:0;right:0;bottom:0;height:36px;background:#c0392b;display:flex;align-items:center;overflow:hidden}'+
  '.tvtick b{background:#fff;color:#c0392b;font-size:14px;padding:0 12px;height:100%;display:flex;align-items:center;z-index:1}'+
  '.tvtk{flex:1;overflow:hidden;white-space:nowrap}.tvtk span{display:inline-block;padding-left:100%;font-size:14px;font-weight:700;animation:tvtk 60s linear infinite}'+
  '@keyframes tvtk{to{transform:translateX(-100%)}}';
  document.head.appendChild(st);

  const U={root,st,raf:0,alive:true,t0:start,soundOn:true,speaking:false,talkUntil:0,advT:0,stories:[],idx:0,real:[],cacheT:0,shot:0,
    cam:{p:new T.Vector3(0,1.75,5.2),l:new T.Vector3(0.2,1.45,0)},tgt:{p:new T.Vector3(0,1.75,5.2),l:new T.Vector3(0.2,1.45,0),f:42},fov:42,
    blinkAt:1.5,blinkT:-1,gestAt:4,gestT:-1,mouth:0,lastDraw:0};
  UI=U;
  const cv=root.querySelector('#tvc');
  const ren=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
  ren.outputEncoding=T.sRGBEncoding;
  ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
  const S3={scene:new T.Scene(),ren};U.S3=S3;
  S3.cam=new T.PerspectiveCamera(42,1,0.1,60);
  function resize(){const w=innerWidth,h=innerHeight;ren.setPixelRatio(Math.min(devicePixelRatio||1,1.5));ren.setSize(w,h,false);S3.cam.aspect=w/h;S3.cam.updateProjectionMatrix()}
  resize();U.resize=resize;addEventListener('resize',resize);
  buildStudio(S3);

  const net=root.querySelector('#tvNet');
  const setNet=()=>{const on=navigator.onLine!==false;net.textContent=on?'Online':'Offline: berita dalam game';net.className='tvchip'+(on?'':' off')};
  setNet();U.setNet=setNet;addEventListener('online',setNet);addEventListener('offline',setNet);

  const ca=readCache();if(ca){U.real=ca.items;U.cacheT=ca.t}
  U.stories=buildList(U.real,U.cacheT);
  setTicker();showStory(0);

  root.querySelector('#tvExit').onclick=()=>closeTV(true);
  root.querySelector('#tvNext').onclick=()=>nextStory(true);
  root.querySelector('#tvSnd').onclick=e=>{U.soundOn=!U.soundOn;e.target.textContent='Suara: '+(U.soundOn?'ada':'mati');if(!U.soundOn)stopSpeech();else speakCurrent()};
  root.querySelector('#tvUpd').onclick=()=>doUpdate();
  root.querySelector('.tvch').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c!=='1')toast('Saluran ini menyusul di update berikutnya.')};

  if(navigator.onLine!==false&&(!ca||Date.now()-ca.t>6*3600*1000))doUpdate(true);

  let last=performance.now();
  const loop=now=>{
    if(!U.alive)return;
    U.raf=requestAnimationFrame(loop);
    const dt=Math.min(0.05,(now-last)/1000);last=now;
    animate(U,dt,now/1000);
    ren.render(S3.scene,S3.cam);
  };
  U.raf=requestAnimationFrame(loop);
}

function setTicker(){
  const U=UI;if(!U)return;
  U.root.querySelector('#tvTk').textContent=U.stories.map(s=>s.h).join('   •   ');
}
function showStory(i){
  const U=UI;if(!U||!U.stories.length)return;
  U.idx=(i+U.stories.length)%U.stories.length;
  const s=U.stories[U.idx];
  U.root.querySelector('#tvCat').textContent=s.c+(s.real?' · berita asli':'');
  U.root.querySelector('#tvH').textContent=s.h;
  U.root.querySelector('#tvSrc').textContent=s.src;
  drawBig(U.S3,s,U.idx,U.stories.length);
  const shots=[{p:[0,1.75,5.2],l:[0.2,1.45,0],f:42},{p:[-0.35,1.6,3.0],l:[0,1.5,0],f:38},{p:[0.25,1.63,1.95],l:[0,1.58,0],f:34},{p:[0.7,1.7,3.4],l:[0.8,1.7,-0.6],f:40}];
  const sh=shots[U.idx%shots.length];
  U.tgt.p.set(sh.p[0],sh.p[1],sh.p[2]);U.tgt.l.set(sh.l[0],sh.l[1],sh.l[2]);U.tgt.f=sh.f;
  speakCurrent();
}
function nextStory(manual){
  const U=UI;if(!U)return;
  clearTimeout(U.advT);stopSpeech();
  showStory(U.idx+1);
}
function stopSpeech(){const U=UI;try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}if(U){U.tok=(U.tok||0)+1;U.speaking=false;clearTimeout(U.advT)}}
function speakCurrent(){
  const U=UI;if(!U)return;
  const s=U.stories[U.idx];if(!s)return;
  stopSpeech();
  const txt=s.h+'. '+(s.real?'Sumber: '+s.src+'.':s.d);
  U.talkUntil=performance.now()/1000+Math.max(3,txt.length*0.07);
  let ok=false;
  if(U.soundOn&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'){
    try{
      const u=new SpeechSynthesisUtterance(txt);u.lang='id-ID';u.rate=1;u.pitch=1.12;
      const vs=speechSynthesis.getVoices?speechSynthesis.getVoices():[];const v=vs.find(x=>/^id/i.test(x.lang));if(v)u.voice=v;
      const mine=U.tok;
      u.onstart=()=>{if(UI===U&&U.tok===mine)U.speaking=true};
      const fin=()=>{if(UI!==U||U.tok!==mine)return;U.speaking=false;clearTimeout(U.advT);U.advT=setTimeout(()=>{if(UI===U)nextStory()},1400)};
      u.onend=fin;u.onerror=fin;
      speechSynthesis.speak(u);ok=true;
    }catch(e){ok=false}
  }
  clearTimeout(U.advT);
  U.advT=setTimeout(()=>{if(UI===U)nextStory()},ok?30000:Math.max(7000,txt.length*85));
}
async function doUpdate(silent){
  const U=UI;if(!U)return;
  const btn=U.root.querySelector('#tvUpd');btn.textContent='Memperbarui…';
  let items=[];
  try{items=await loadReal()}catch(e){}
  if(UI!==U)return;
  btn.textContent='Perbarui berita';
  if(items.length){
    U.real=items;U.cacheT=Date.now();U.stories=buildList(items,U.cacheT);setTicker();showStory(0);
    toast('Berita diperbarui: '+Math.min(10,items.length)+' berita asli ditambahkan.');
  }else if(!silent){
    toast('Tidak ada internet atau sumber berita tidak bisa dibuka. Memakai berita dalam game.','bad');
  }
}
function animate(U,dt,t){
  const S3=U.S3,P=S3.P,cam=S3.cam;
  const k=1-Math.exp(-dt*1.4);
  U.cam.p.lerp(U.tgt.p,k);U.cam.l.lerp(U.tgt.l,k);U.fov+=(U.tgt.f-U.fov)*k;
  cam.fov=U.fov;cam.updateProjectionMatrix();
  cam.position.set(U.cam.p.x+Math.sin(t*0.3)*0.08,U.cam.p.y+Math.sin(t*0.45)*0.03,U.cam.p.z);
  cam.lookAt(U.cam.l);
  const talk=(U.speaking||t<U.talkUntil)?1:0;
  const env=talk?clampv(0.15+Math.abs(Math.sin(t*9.3))*0.55+Math.abs(Math.sin(t*5.1+1))*0.3,0,1):0;
  U.mouth+=(env-U.mouth)*Math.min(1,dt*18);
  P.mouth.visible=U.mouth>0.08;P.mouth.scale.y=Math.max(0.05,U.mouth);P.mouth.scale.x=0.75+U.mouth*0.25;
  P.head.rotation.y=0.07*Math.sin(t*0.55)+0.03*Math.sin(t*1.3);
  P.head.rotation.x=0.025*Math.sin(t*0.8)+(talk?0.03*Math.sin(t*2.3):0);
  P.head.rotation.z=0.02*Math.sin(t*0.4);
  P.torso.scale.y=1+0.006*Math.sin(t*1.6);
  U.blinkAt-=dt;
  if(U.blinkAt<=0&&U.blinkT<0){U.blinkT=0;U.blinkAt=2+Math.random()*3.5}
  let bl=0;
  if(U.blinkT>=0){U.blinkT+=dt;const b=U.blinkT/0.16;bl=b<0.5?b*2:Math.max(0,2-b*2);if(U.blinkT>=0.16){U.blinkT=-1;bl=0}}
  for(const l of P.blink){l.visible=bl>0.04;l.scale.y=Math.max(0.001,bl)}
  U.gestAt-=dt;
  if(U.gestAt<=0&&U.gestT<0){U.gestT=0;U.gestAt=3+Math.random()*4}
  let gv=0;
  if(U.gestT>=0){U.gestT+=dt;const g=U.gestT/1.6;gv=Math.sin(Math.min(1,g)*Math.PI);if(g>=1)U.gestT=-1}
  P.rarm.rotation.x=-gv*0.55;P.rarm.rotation.z=gv*0.18;
  if(t-U.lastDraw>1){U.lastDraw=t;drawSide(S3,t)}
}

function closeTV(applyEffect){
  const U=UI;if(!U)return;
  const watched=(performance.now()-U.t0)/1000;
  U.alive=false;cancelAnimationFrame(U.raf);stopSpeech();
  removeEventListener('resize',U.resize);removeEventListener('online',U.setNet);removeEventListener('offline',U.setNet);
  try{
    U.S3.scene.traverse(o=>{if(o.geometry)o.geometry.dispose()});
    MATS.forEach(m=>m.dispose());TEXS.forEach(t=>t.dispose());
    U.S3.ren.dispose();if(U.S3.ren.forceContextLoss)U.S3.ren.forceContextLoss();
  }catch(e){}
  MATS=[];TEXS=[];
  U.root.remove();U.st.remove();
  UI=null;window.TVON=false;
  if(applyEffect&&watched>=8){
    fade('Selesai nonton TV…',()=>{passTime(60,false);addN('senang',12);addN('energi',4);try{ev('tv')}catch(e){}toast('Nonton TV · Senang +12, Energi +4');hud();save()});
  }else{
    toast('Kembali ke ruang tamu.');
  }
}

window.TV_LOCAL=localStories;
window.openTV=openTV;
window.closeTV=closeTV;
})();
