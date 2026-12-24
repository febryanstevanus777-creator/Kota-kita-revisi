/* v371: monster & mount gaya anime, badan menyatu */
window.kkAnimeProto=(name)=>{const T=THREE,V=a=>new T.Vector3(...a),K=h=>new T.Color(h),R=new T.Group(),P=[];
const toon=(vc,col,glow)=>new T.ShaderMaterial({vertexColors:vc,side:T.DoubleSide,uniforms:{u:{value:K(col||'#fff')},gl:{value:glow||0}},
vertexShader:'varying vec3 n,c,v;void main(){n=normalize(normalMatrix*normal);\n#ifdef USE_COLOR\nc=color;\n#else\nc=vec3(1.);\n#endif\nvec4 m=modelViewMatrix*vec4(position,1.);v=-m.xyz;gl_Position=projectionMatrix*m;}',
fragmentShader:'uniform vec3 u;uniform float gl;varying vec3 n,c,v;void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 L=normalize(vec3(.35,.7,.6)),E=normalize(v),b=c*u;float d=dot(N,L);vec3 s=b*vec3(.62,.5,.82);vec3 o=mix(s,b,smoothstep(.02,.08,d));o=mix(o,b*1.14+.05,smoothstep(.72,.76,d));float r=smoothstep(.62,.68,1.-max(dot(N,E),0.))*step(-.1,N.x+N.y);o+=r*vec3(.28,.34,.45);float sp=step(.965,dot(N,normalize(L+E)));o+=sp*.35;o=mix(o,b*1.15+.1,gl);gl_FragColor=vec4(o,1.);}'});
const ink=new T.ShaderMaterial({side:T.BackSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*.018,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(.09,.05,.17,1.);}'});
const add=(geo,col,pos,sc,rot,o)=>{o=o||{};const m=new T.Mesh(geo,toon(false,col,o.gl));m.position.set(...pos);if(sc)m.scale.set(...sc);if(rot)m.rotation.set(...rot);if(!o.no){const g=geo.clone();g.applyMatrix4(new T.Matrix4().makeScale(...(sc||[1,1,1])));const l=new T.Mesh(g,ink);m.updateMatrix();l.position.copy(m.position);l.rotation.copy(m.rotation);R.add(l)}R.add(m);return m};
const c=(a,b,ra,rb,col,k)=>P.push({a:V(a),b:V(b),ra,rb,col:K(col),k:k||.14});
const both=f=>{f(1);f(-1)};
const tube=(a,b,d,r,col,o)=>{const cu=new T.QuadraticBezierCurve3(V(a),V(b),V(d)),N=20,M=10,g=new T.BufferGeometry(),p=[],ix=[],fr=cu.computeFrenetFrames(N,false);for(let i=0;i<=N;i++){const q=cu.getPoint(i/N),w=r*Math.pow(1-i/N,.8)+.003;for(let j=0;j<M;j++){const th=j/M*6.2832,v=q.clone().addScaledVector(fr.normals[i],Math.cos(th)*w).addScaledVector(fr.binormals[i],Math.sin(th)*w);p.push(v.x,v.y,v.z)}}for(let i=0;i<N;i++)for(let j=0;j<M;j++){const A=i*M+j,B=i*M+(j+1)%M;ix.push(A,B,A+M,B,B+M,A+M)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();add(g,col,[0,0,0],null,null,o)};
const ball=(col,pos,sc,o,rot)=>add(new T.SphereGeometry(1,24,16),col,pos,sc,rot,o);
const oct=(col,pos,sc,rot,o)=>add(new T.OctahedronGeometry(1),col,pos,sc,rot,o);
const tor=(col,pos,r,t,rot,sc,o)=>add(new T.TorusGeometry(r,t,10,36),col,pos,sc,rot,o);
let paint=()=>{},eyes=[],after=[];
const G='#ffc928';
if(name==='wolf'||name==='fenrir'){const f=name==='fenrir',C=f?'#4b3fd6':'#6f8fd8',B=f?'#bff4ff':'#fff3e0',D=f?'#21146b':'#35468f',A=f?'#17e0ee':'#ff8a2b';
 c([0,1.18,.38],[0,1.1,-.52],.44,.33,C,.2);c([0,1.0,.45],[0,.96,-.1],.32,.24,B);c([0,1.3,.48],[0,1.78,.9],.36,.27,C,.2);c([0,1.2,.68],[0,1.6,1.05],.27,.18,B);
 c([0,1.88,.98],[0,1.86,1.12],.37,.34,C);c([0,1.76,1.3],[0,1.68,1.56],.17,.09,B,.1);both(s=>c([s*.2,1.73,1.12],[s*.3,1.66,1.02],.18,.07,B,.08));
 both(s=>{c([s*.25,1.15,.44],[s*.31,.66,.42],.23,.13,C,.16);c([s*.31,.66,.42],[s*.32,.2,.47],.12,.095,C,.08);c([s*.32,.13,.5],[s*.32,.12,.65],.15,.12,B,.08);
  c([s*.24,1.1,-.48],[s*.33,.72,-.32],.28,.15,C,.16);c([s*.33,.72,-.32],[s*.33,.4,-.7],.14,.095,C,.08);c([s*.33,.4,-.7],[s*.33,.16,-.58],.095,.085,C,.07);c([s*.33,.12,-.55],[s*.33,.11,-.42],.14,.11,B,.08);
  tube([s*.2,2.1,.98],[s*.33,2.4,.96],[s*.38,2.65,.82],.17,C);tube([s*.21,2.14,1.07],[s*.3,2.36,1.04],[s*.35,2.52,.93],.09,f?'#ff5fd2':'#ff8f9e',{no:1});
  tube([s*.28,1.78,1.02],[s*.46,1.7,.92],[s*.54,1.74,.74],.11,B);
  eyes.push([s*.17,1.93,.135,f?'#00d8ff':'#ffa400',s])});
 ball('#171030',[0,1.71,1.68],[.085,.065,.06]);
 tube([0,1.2,-.7],[0,1.45,-1.35],[0,1.95,-1.5],.3,C);tube([0,1.32,-.95],[0,1.6,-1.42],[0,2.05,-1.52],.19,D);tube([0,1.62,-1.3],[0,1.9,-1.55],[0,2.22,-1.42],.13,B);
 for(let i=0;i<5;i++){const z=.82-i*.2;tube([0,1.62-(i>1?.12:0)+(i<2?.25-i*.14:0),z],[0,2.05-i*.1,z-.14],[0,2.12-i*.13,z-.5],.14,f?(i%2?'#17e0ee':'#c04bff'):D,{gl:f?.5:0})}
 for(const x of[-.16,0,.16])tube([x,1.42,1.0],[x*1.2,1.28,1.1],[x*1.35,1.14,1.05],.1,B);
 tor(f?G:'#e0313f',[0,1.56,.82],.34,.06,[1.05,0,0]);oct(f?'#ff4fd8':'#ffd21f',[0,1.3,1.1],[.09,.13,.07],null,{gl:.4});
 paint=(p,col)=>{const ax=Math.abs(p.x);if(p.y>1.38&&p.z<.62&&ax<.2+.1*Math.sin(p.z*9))col.set(D);
  if(p.y<.46&&p.y>.3+.07*Math.sin(Math.atan2(p.z,p.x)*9))col.set(A);
  for(const[z,y]of[[.45,1.12],[-.46,1.1]]){const dz=p.z-z,dy=p.y-y,r=Math.hypot(dz,dy),an=Math.atan2(dy,dz);if(ax>.3&&((r>.11&&r<.16&&an<2.2)||r<.045))col.set(A)}
  if(p.z>1.1&&p.y>1.98&&ax<.05+(p.y-1.98)*.3&&p.y<2.2)col.set(A)};
 if(f){add(new T.SphereGeometry(1,24,12,0,6.2832,0,1.5),'#d8243f',[0,1.42,-.1],[.47,.24,.46]);tor(G,[0,1.45,-.1],.46,.035,[1.5708,0,0],[1,1,1]);tube([0,1.6,.18],[0,1.85,.24],[0,1.82,.34],.09,G);for(const z of[.14,-.32])tor(G,[0,1.14,z],.43,.028,[0,0,0],[1,1.02,1])}}
if(name==='golem'){const C='#c9825a',D='#6b4a8c',M='#54cf4a';
 c([0,1.5,0],[0,1.95,.05],.44,.68,C,.2);c([0,1.05,0],[0,1.45,0],.34,.36,D,.16);c([0,2.3,.22],[0,2.5,.28],.34,.29,C,.1);
 both(s=>{c([s*.45,2.08,0],[s*.8,2.05,0],.38,.36,C,.18);c([s*.82,1.95,0],[s*.98,1.4,.08],.25,.2,D,.14);c([s*.98,1.4,.08],[s*1.02,.88,.26],.23,.34,C,.14);c([s*1.02,.82,.28],[s*1.02,.64,.34],.34,.28,D,.1);
  c([s*.25,1.05,0],[s*.38,.6,.05],.3,.2,D,.14);c([s*.38,.6,.05],[s*.42,.2,0],.23,.3,C,.12);c([s*.42,.14,0],[s*.44,.13,.2],.26,.21,D,.1);
  eyes.push([s*.14,2.46,.1,'#00e5ff',s]);tor(G,[s*.99,1.18,.15],.29,.055,[1.75,s*.18,0])});
 [['#2fe6ff',-.72,2.5,-.05,.62],['#d45cff',.74,2.48,-.08,.55],['#ff5fae',.45,2.45,-.35,.4],['#2fe6ff',-.42,2.52,-.4,.45],['#d45cff',-.98,2.3,.02,.34],['#2fe6ff',1.0,2.28,0,.38]].forEach(([k,x,y,z,h])=>oct(k,[x,y,z],[h*.24,h*.75,h*.24],[-.15,0,-x*.45],{gl:.35}));
 oct(G,[0,1.82,.66],[.25,.3,.08]);oct('#2ff0ff',[0,1.82,.73],[.16,.2,.09],null,{gl:.7});
 tube([0,2.75,.2],[0,2.95,.18],[.08,3.08,.2],.03,'#2f9e44');both(s=>ball(M,[.08+s*.11,3.1,.2],[.12,.04,.07],{},[0,0,s*.5]));
 for(const[x,y,z]of[[-.62,2.46,.18],[-.45,2.52,.02],[.2,2.8,.22]]){for(let i=0;i<5;i++){const a=i*1.2566;ball('#ff6fb5',[x+Math.cos(a)*.07,y,z+Math.sin(a)*.07],[.055,.025,.055],{no:1})}ball('#ffe23d',[x,y+.02,z],[.04,.035,.04],{no:1})}
 paint=(p,col)=>{const w=Math.sin(p.x*11)*.05+Math.sin(p.z*13)*.04;if((p.y>2.22+w&&Math.abs(p.x)>.34)||(p.y>2.66+w))col.set(M);
  const q=Math.abs(Math.sin(p.x*4.2+Math.sin(p.y*5)*1.3)+Math.sin(p.y*4.6+p.z*3));if(q<.085&&p.y<2.15&&p.y>.35)col.set('#3df3ff')}}
if(name==='yeti'){const C='#f4f9ff',S='#3fa0ee',F='#8ed3ff';
 c([0,1.25,0],[0,1.85,.05],.55,.68,C,.2);c([0,2.35,.18],[0,2.55,.2],.45,.37,C,.16);c([0,2.32,.5],[0,2.36,.53],.29,.28,F,.04);c([0,1.35,.42],[0,1.75,.45],.27,.32,F,.05);
 both(s=>{c([s*.5,2.05,0],[s*.85,1.6,.05],.34,.22,C,.2);c([s*.85,1.6,.05],[s*.95,1.02,.2],.22,.28,C,.12);c([s*.95,.93,.22],[s*.95,.8,.3],.27,.2,S,.07);
  c([s*.3,1.0,0],[s*.4,.55,.05],.35,.23,C,.16);c([s*.4,.55,.05],[s*.42,.22,0],.24,.22,C,.12);c([s*.42,.14,0],[s*.44,.13,.26],.23,.18,S,.09);
  eyes.push([s*.14,2.45,.11,'#1f6bff',s]);
  tube([s*.27,2.75,.18],[s*.78,2.95,.1],[s*.6,3.38,.32],.15,'#ffb93a');
  for(const[x,y,z,l]of[[.45,2.35,.2,.4],[.5,2.18,.28,.42],[.72,2.32,-.05,.45]])tube([s*x,y,z],[s*(x+l*.7),y,z],[s*(x+l),y+.18,z-.05],.14,C);
  for(let i=0;i<5;i++){const a=i*1.2566;tube([s*(.95+Math.cos(a)*.21),1.1,.18+Math.sin(a)*.21],[s*(.95+Math.cos(a)*.32),.98,.18+Math.sin(a)*.32],[s*(.95+Math.cos(a)*.3),.82,.18+Math.sin(a)*.3],.085,C)}
  tube([s*.11,2.23,.77],[s*.115,2.14,.81],[s*.12,2.07,.77],.04,'#ffffff')});
 ball('#2a1450',[0,2.21,.75],[.17,.085,.07]);ball('#ff6b81',[0,2.17,.79],[.09,.04,.05],{no:1});ball('#2556c9',[0,2.34,.8],[.08,.05,.04]);
 for(let i=-2;i<=2;i++)tube([i*.14,2.82,.35],[i*.2,3.08,.38],[i*.24+.08,3.12-Math.abs(i)*.08,.22],.12,i%2?F:C);
 tor('#ff3d5a',[0,2.03,.2],.47,.1,[1.72,0,0]);tube([.22,1.98,.66],[.42,1.75,.82],[.4,1.4,.75],.14,'#ff3d5a');
 paint=(p,col)=>{if(p.y<.62+.09*Math.sin(Math.atan2(p.z,p.x)*13)&&p.y>.3)col.set(F);if(p.z<-.2&&p.y>1.1&&Math.abs(p.x)<.45&&Math.sin(p.y*13+Math.abs(p.x)*9)>.55)col.set(F)}}
if(name==='prajuritbesi'){const C='#2f62e6',D='#282a5c',W='#e9efff';
 c([0,1.6,0],[0,1.95,.03],.26,.44,C,.1);c([0,1.2,0],[0,1.52,0],.29,.24,D,.08);c([0,2.2,0],[0,2.3,.02],.15,.17,D,.08);c([0,2.5,.02],[0,2.66,0],.34,.29,W,.06);
 both(s=>{c([s*.38,2.05,0],[s*.55,2.02,0],.24,.2,D,.08);c([s*.58,1.96,0],[s*.72,1.55,0],.16,.13,D,.08);c([s*.72,1.55,0],[s*.8,1.14,.14],.15,.2,W,.05);c([s*.8,1.06,.16],[s*.81,.96,.2],.15,.13,D,.05);
  c([s*.18,1.18,0],[s*.26,.7,.04],.21,.14,D,.08);c([s*.26,.66,.04],[s*.29,.22,0],.15,.2,W,.05);c([s*.29,.13,0],[s*.3,.12,.25],.18,.14,C,.06);
  add(new T.SphereGeometry(1,24,12,0,6.2832,0,1.75),C,[s*.55,2.13,0],[.36,.3,.34],[0,0,-s*.5]);tor(G,[s*.57,2.09,0],.35,.04,[1.5708,s*.5,0]);tube([s*.7,2.3,0],[s*.95,2.45,0],[s*1.02,2.72,0],.1,G);
  tor(G,[s*.77,1.34,.07],.16,.035,[1.25,s*.3,0]);oct(G,[s*.27,.7,.2],[.14,.17,.08]);oct(W,[s*.21,1.17,.23],[.14,.3,.05],[-.12,0,s*.25]);
  tube([s*.28,2.66,.08],[s*.62,2.76,.02],[s*.62,3.18,.1],.1,G);eyes.push([s*.12,2.53,.095,'#ff2d55',s])});
 tube([0,2.86,.14],[0,3.42,.02],[0,2.9,-.72],.2,'#ff2d55');tube([0,2.84,0],[0,3.18,-.25],[0,2.5,-.66],.14,'#ff7a3d');
 oct(G,[0,2.79,.3],[.09,.16,.07]);oct(G,[0,1.9,.48],[.2,.24,.07]);oct('#ff2d55',[0,1.9,.54],[.11,.15,.07],null,{gl:.5});tor(G,[0,1.35,0],.31,.065,[1.5708,0,0],[1,.95,1]);oct('#2ff0ff',[0,1.34,.36],[.09,.11,.05],null,{gl:.7});
 const sh=new T.PlaneGeometry(1,1,16,20),q=sh.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i),v=.5-q.getY(i);q.setXYZ(i,u*(.75+v*.85),-v*1.75-(v>.98?Math.abs(Math.sin(u*19))*.16:0),-v*v*.55-Math.sin(u*17)*.07*v)}sh.computeVertexNormals();add(sh,'#e0214a',[0,2.15,-.4],null,null,{no:1});
 const bl=new T.Shape();[[-.13,0],[.13,0],[.17,1.15],[0,1.5],[-.17,1.15]].forEach((v,i)=>i?bl.lineTo(...v):bl.moveTo(...v));add(new T.ExtrudeGeometry(bl,{depth:.05,bevelEnabled:false}),'#dff6ff',[.83,1.12,.27]);
 add(new T.BoxGeometry(.06,1.05,.02),'#2ff0ff',[.83,1.72,.335],null,null,{gl:.8,no:1});tube([.83,1.12,.3],[.55,1.04,.3],[.48,1.3,.3],.08,G);tube([.83,1.12,.3],[1.11,1.04,.3],[1.18,1.3,.3],.08,G);oct('#ff2d55',[.83,1.12,.37],[.08,.1,.05]);
 paint=(p,col)=>{if(p.y>2.42&&p.y<2.6&&p.z>.2&&Math.abs(p.x)<.25)col.set('#141238');if(p.y>2.3&&Math.abs(p.x)<.05)col.set(G)}}

const MT=['unicorn','pecom','mado','naga','nagaes','griffon','nagamesin','peco'];
if(MT.includes(name)){
const saddle=(y,z,cl)=>{add(new T.SphereGeometry(1,24,12,0,6.2832,0,1.5),cl,[0,y,z],[.46,.24,.46]);tor(G,[0,y+.03,z],.45,.035,[1.5708,0,0]);tube([0,y+.16,z+.28],[0,y+.42,z+.34],[0,y+.4,z+.45],.09,G);for(const dz of[.22,-.24])tor(G,[0,y-.3,z+dz],.47,.028,[0,0,0])};
const fan=(s,root,tips,col,bone)=>{const g=new T.BufferGeometry(),p=[],pts=[];tips.forEach((t,i)=>{pts.push(V([s*t[0],t[1],t[2]]));const n=tips[i+1];if(n)pts.push(V([s*(t[0]+n[0])*.42,(t[1]+n[1])*.5,(t[2]+n[2])*.5]))});const r=V([s*root[0],root[1],root[2]]);for(let i=0;i<pts.length-1;i++)for(const q of[r,pts[i],pts[i+1]])p.push(q.x,q.y,q.z);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();add(g,col,[0,0,0],null,null,{no:1});for(const t of tips)tube([s*root[0],root[1],root[2]],[s*(root[0]+t[0])/2,(root[1]+t[1])/2+.2,(root[2]+t[2])/2],[s*t[0],t[1],t[2]],.085,bone)};
const feathers=(s,x,y,z,cols)=>{cols.forEach((cl,r)=>{for(let i=0;i<6-r;i++){const L=1.55-i*.15-r*.28,zz=z-i*.14;tube([s*(x+r*.04),y+r*.06,zz+r*.05],[s*(x+L*.55),y+.45-i*.06+r*.07,zz-.1],[s*(x+L),y+.62-i*.2+r*.1,zz-.35-i*.06],.17,cl)}})};
const legs4=(C,B,F,w,claw)=>both(s=>{c([s*.27,1.15,.46],[s*.33,.66,.44],.24*w,.14*w,C,.14);c([s*.33,.66,.44],[s*.34,.2,.49],.13*w,.1*w,C,.08);c([s*.34,.13,.52],[s*.34,.12,.66],.15*w,.12*w,F,.07);c([s*.26,1.1,-.5],[s*.35,.7,-.34],.29*w,.16*w,C,.14);c([s*.35,.7,-.34],[s*.35,.38,-.68],.15*w,.1*w,C,.08);c([s*.35,.38,-.68],[s*.35,.16,-.54],.1*w,.09*w,C,.07);c([s*.35,.12,-.52],[s*.35,.11,-.4],.15*w,.11*w,F,.07);
 if(claw)for(const k of[-1,0,1])for(const[z,d]of[[.7,.16],[-.36,.16]])tube([s*.34+k*.08,.1,z],[s*.34+k*.09,.08,z+d*.6],[s*.34+k*.1,.02,z+d],.045,claw)});
const body=(C,B,w)=>{c([0,1.2,.4],[0,1.14,-.55],.48*w,.4*w,C,.2);c([0,1.0,.45],[0,.96,-.2],.34*w,.28*w,B);c([0,1.35,.55],[0,2.02,1.02],.34*w,.23*w,C,.18);c([0,1.2,.75],[0,1.85,1.16],.24*w,.14*w,B)};
if(name==='unicorn'){const C='#f6f0ff',B='#ffffff',F='#b08cff',P=['#ff6fc8','#c07bff','#5fd4ff','#ffd84a'];body(C,B,1);legs4(C,B,F,.9);
 c([0,2.12,1.08],[0,2.1,1.2],.31,.28,C);c([0,1.98,1.36],[0,1.82,1.68],.2,.13,C,.1);c([0,1.82,1.66],[0,1.8,1.72],.14,.13,'#ffc6e4',.05);
 both(s=>{tube([s*.18,2.32,1.08],[s*.28,2.55,1.04],[s*.3,2.74,.98],.12,C);eyes.push([s*.15,2.16,.125,'#7a4dff',s]);ball('#7b3f8a',[s*.07,1.84,1.85],[.025,.035,.02],{no:1})});
 tube([0,2.36,1.28],[0,2.7,1.45],[0,3.05,1.55],.11,G,{gl:.25});for(let i=0;i<4;i++)tor('#fff2a8',[0,2.48+i*.13,1.35+i*.05],.085-i*.017,.014,[1.2,0,0],null,{no:1});
 for(let i=0;i<8;i++){const t=i/7,y=2.42-t*.95,z=1.1-t*.85,sd=i%2?1:-1;tube([0,y,z],[sd*.3,y+.12,z-.32],[sd*.36,y-.42,z-.45],.19,P[i%4])}
 tube([-.06,2.38,1.22],[-.34,2.4,1.45],[-.38,2.02,1.36],.12,P[0]);P.forEach((k,i)=>tube([0,1.3,-.82],[(i-1.5)*.24,1.75-i*.1,-1.5],[(i-1.5)*.36,.55+i*.08,-1.7],.22,k));
 saddle(1.48,-.08,'#7a5cff');oct('#ff4fb0',[0,1.34,.98],[.09,.14,.07],null,{gl:.4});
 paint=(p,col)=>{if(p.y<.36&&p.y>.3)col.set(G);for(const sx of[-1,1]){const r=Math.hypot(p.z+.5,p.y-1.12);if(p.x*sx>.3&&r<.11)col.set('#ff8fd0')}}}
if(name==='pecom'||name==='peco'){const war=name==='peco',C=war?'#e8263f':'#ff6a2b',B=war?'#ffb03a':'#ffe08a',D=war?'#7a1030':'#d81f5a',Y='#ffc21f',A=war?'#ff7a18':'#22c8e0';
 c([0,1.45,.25],[0,1.4,-.45],.54,.4,C,.2);c([0,1.25,.35],[0,1.2,-.15],.38,.3,B);c([0,1.65,.5],[0,2.35,.82],.29,.19,C,.14);c([0,2.5,.86],[0,2.55,1.0],.32,.3,C,.1);
 both(s=>{c([s*.3,1.2,0],[s*.34,.75,.05],.22,.11,C,.1);c([s*.34,.75,.05],[s*.34,.4,-.1],.085,.075,Y,.05);c([s*.34,.4,-.1],[s*.34,.12,.06],.075,.08,Y,.05);
  for(const k of[-1,0,1])tube([s*.34,.13,.08],[s*.34+k*.14,.1,.28],[s*.34+k*.2,.03,.46],.09,Y);tube([s*.34,.13,.02],[s*.34,.08,-.14],[s*.34,.03,-.26],.07,Y);
  eyes.push([s*.15,2.6,.12,war?'#ffd400':'#1fb8ff',s]);feathers(s,.42,1.5,.1,war?[C,D,'#ffb03a']:[C,A,B])});
 tube([0,2.47,1.2],[0,2.46,1.62],[0,2.24,1.82],.17,Y);tube([0,2.35,1.18],[0,2.26,1.45],[0,2.2,1.58],.1,'#e08a10');
 for(let i=0;i<5;i++)tube([0,2.75,.95-i*.06],[(i-2)*.09,3.2-i*.04,.75-i*.12],[(i-2)*.16,3.25-i*.12,.35-i*.12],.11,i%2?B:D,{gl:war?.4:0});
 for(let i=-3;i<=3;i++)tube([0,1.45,-.7],[i*.22,2.1-Math.abs(i)*.1,-1.45],[i*.42,2.0-Math.abs(i)*.18,-2.0],.2,i%2?(war?'#ffb03a':A):D,{gl:war&&i%2?.6:0});
 saddle(1.83,-.12,war?'#3a2f8f':'#2b6cf0');tor(G,[0,1.9,.62],.31,.055,[1.2,0,0]);oct(war?'#2ff0ff':'#3dff9a',[0,1.68,.93],[.09,.13,.07],null,{gl:.5});
 if(war){both(s=>{add(new T.SphereGeometry(1,20,10,0,6.2832,0,1.6),'#dfe6ff',[s*.46,1.62,.42],[.24,.2,.3],[0,0,-s*.8]);tube([s*.58,1.76,.42],[s*.82,1.9,.4],[s*.86,2.1,.34],.08,G)});oct('#dfe6ff',[0,2.82,1.14],[.13,.18,.08])}}
if(name==='griffon'){const C='#ffb938',B='#fff3d6',W='#fffaf0',Y='#ff8a1f';c([0,1.2,.4],[0,1.14,-.55],.48,.38,C,.2);c([0,1.0,.4],[0,.96,-.2],.32,.28,B);legs4(C,B,'#ffd98a',1,'#5a3a20');
 c([0,1.3,.55],[0,1.85,.95],.46,.27,W,.16);c([0,2.1,1.0],[0,2.14,1.15],.34,.31,W);
 both(s=>{eyes.push([s*.16,2.2,.125,'#18b56a',s]);tube([s*.2,2.35,1.02],[s*.45,2.62,.82],[s*.5,2.92,.55],.11,W);feathers(s,.4,1.55,.15,[Y,'#ffd84a',W]);for(const x of[.2,.34])tube([s*x,1.72,.82],[s*(x+.14),1.45,1.0],[s*(x+.12),1.2,.9],.12,W)});
 tube([0,2.12,1.38],[0,2.14,1.75],[0,1.88,1.86],.18,Y);tube([0,2.0,1.36],[0,1.9,1.58],[0,1.86,1.68],.1,'#d96a10');for(const x of[-.14,0,.14])tube([x,1.75,1.0],[x*1.4,1.45,1.16],[x*1.6,1.18,1.02],.12,W);
 tube([0,1.2,-.85],[0,1.0,-1.5],[0,1.55,-1.85],.13,C);for(let i=-1;i<=1;i++)tube([0,1.5,-1.82],[i*.22,1.9,-1.95],[i*.34,2.1,-1.75],.16,i?Y:'#e8462a');
 saddle(1.48,-.12,'#1f8f86');oct('#ff3d5a',[0,1.62,1.22],[.09,.13,.07],null,{gl:.4});
 paint=(p,col)=>{if(p.y<.34&&p.y>.27)col.set('#1fb0a0')}}
if(name==='mado'){const C='#3d7bd9',D='#2a2f55',W='#e6ecfb',L='#2ff0ff';c([0,1.3,.35],[0,1.28,-.5],.52,.48,C,.05);c([0,1.02,.3],[0,1.0,-.45],.32,.3,D,.04);c([0,1.5,.55],[0,2.0,.95],.2,.18,D,.04);c([0,2.15,.98],[0,2.15,1.22],.34,.3,W,.04);c([0,2.05,1.35],[0,2.02,1.62],.19,.15,C,.04);
 both(s=>{for(const[z,dz]of[[.42,.06],[-.48,-.1]]){ball(G,[s*.42,1.12,z],[.19,.19,.19]);c([s*.45,1.1,z],[s*.47,.66,z+dz],.13,.11,D,.03);ball(G,[s*.47,.66,z+dz],[.14,.14,.14]);c([s*.47,.6,z+dz],[s*.47,.22,z],.15,.2,W,.03);c([s*.47,.13,z],[s*.47,.12,z+.16],.19,.15,C,.03)}
  eyes.push([s*.14,2.22,.11,L,s]);tube([s*.26,2.35,1.0],[s*.42,2.65,.9],[s*.5,2.95,.66],.11,G);
  add(new T.CylinderGeometry(1,1.15,1,16),W,[s*.32,1.95,-.68],[.14,.62,.14],[-.45,0,-s*.2]);add(new T.ConeGeometry(1,1,12),'#ff7a1f',[s*.43,2.45,-.93],[.11,.45,.11],[-.45,0,-s*.2],{gl:.9,no:1});
  tor(G,[s*.53,1.3,-.08],.24,.07,[0,1.5708,0]);ball(L,[s*.55,1.3,-.08],[.07,.13,.13],{gl:.9})});
 oct(L,[0,1.36,.86],[.14,.18,.09],null,{gl:.8});tor(G,[0,1.36,.85],.2,.035,[0,0,0]);oct('#ff2d55',[0,2.46,1.3],[.09,.17,.06],null,{gl:.4});tube([0,2.02,1.62],[0,1.95,1.7],[0,1.86,1.62],.08,D);
 saddle(1.76,-.1,'#e0214a');paint=(p,col)=>{if(p.y>1.28&&p.y<1.36&&p.z<.5)col.set(L);if(Math.abs(p.x)<.07&&p.y>1.55&&p.z>.95)col.set('#ff2d55')}}
if(name==='naga'||name==='nagaes'||name==='nagamesin'){const k=name==='naga'?0:name==='nagaes'?1:2,[C,B,H,W,E]=[['#8a3fe8','#ffc3f0','#ffd23f','#ff4fc4','#ffe600'],['#2f9df5','#e4fbff','#dffcff','#7fe9ff','#0057ff'],['#9aa8c8','#ffd05a','#ff8a1f','#3fe8ff','#ff2d40']][k];
 body(C,B,1.08);legs4(C,B,C,1.12,k===2?'#ffc928':'#fff6e0');c([0,2.16,1.1],[0,2.14,1.25],.3,.27,C);c([0,2.06,1.45],[0,1.98,1.82],.2,.13,C,.1);c([0,1.9,1.42],[0,1.87,1.75],.13,.08,B,.08);
 c([0,1.2,-.7],[0,1.05,-1.35],.3,.18,C,.14);c([0,1.05,-1.35],[0,1.15,-1.95],.18,.09,C,.1);c([0,1.15,-1.95],[0,1.55,-2.3],.09,.05,C,.08);oct(k===2?'#3fe8ff':H,[0,1.7,-2.4],[.14,.3,.07],[-.6,0,0],{gl:k?.5:.1});
 both(s=>{eyes.push([s*.15,2.22,.12,E,s]);tube([s*.18,2.34,1.05],[s*.36,2.72,.85],[s*.4,2.98,.45],.12,H,{gl:k===1?.3:0});tube([s*.27,2.12,1.08],[s*.55,2.2,.9],[s*.66,2.42,.66],.1,W);tube([s*.07,2.0,1.84],[s*.3,1.95,1.95],[s*.42,1.7,1.8],.025,H);tube([s*.11,1.93,1.78],[s*.11,1.87,1.8],[s*.11,1.8,1.76],.035,'#ffffff',{no:1});
  fan(s,[.4,1.62,.15],[[1.25,2.85,.35],[1.9,2.55,-.25],[1.95,1.95,-.75],[1.35,1.55,-1.05],[.45,1.35,-.75]],W,k===2?'#ffc928':C)});
 for(let i=0;i<9;i++){const pts=[[2.42,1.0],[2.2,.86],[1.93,.68],[1.68,.45],[1.62,-.62],[1.5,-.85],[1.32,-1.15],[1.2,-1.5],[1.22,-1.85]][i];tube([0,pts[0],pts[1]],[0,pts[0]+.32,pts[1]-.08],[0,pts[0]+.36,pts[1]-.3],.1,H,{gl:k===1?.35:0})}
 saddle(1.54,-.08,k===2?'#3a3f66':k?'#2345b8':'#e0214a');oct(k===2?'#3fe8ff':'#ff3d6e',[0,1.45,1.12],[.1,.14,.07],null,{gl:.6});
 if(k===2){both(s=>{add(new T.TorusGeometry(.27,.075,8,24),'#ffc928',[s*.55,1.2,-.5],null,[0,1.5708,0]);for(let i=0;i<8;i++){const t=i*.785;add(new T.BoxGeometry(.11,.11,.11),'#ffc928',[s*.55,1.2+Math.cos(t)*.34,-.5+Math.sin(t)*.34],null,[t,0,0])}ball('#3fe8ff',[s*.57,1.2,-.5],[.06,.13,.13],{gl:.9})});oct('#3fe8ff',[0,2.4,1.36],[.08,.14,.06],null,{gl:.9})}
 paint=(p,col)=>{if(p.y<1.12&&p.y>.6&&Math.abs(p.x)<.2&&p.z>-.4&&Math.sin(p.z*26)>.7)col.set(H);if(k===2){if(Math.abs(Math.sin(p.z*5.5))<.09&&p.y>.45)col.set('#4a5578')}else if(p.y>1.22&&p.z<.6&&Math.sin(p.z*13+Math.abs(p.x)*4)*Math.sin(p.y*15)>.55)col.set(k?'#9fe6ff':'#c87bff')}}
}

const E1=['slime','rabbit','beetle','goblin','spider','chief','katak','jamur','buaya','rajakatak','hyena','kalajengking','serigalaes','rohes'];
if(E1.includes(name)){
const eye=(x,y,r,col)=>both(s=>eyes.push([s*x,y,r,col,s]));
const mouth=(y,z,w,h)=>{ball('#3a0f30',[0,y,z],[w,h,.07]);ball('#ff6b81',[0,y-h*.4,z+.04],[w*.55,h*.45,.05],{no:1})};
const blush=(x,y,z)=>both(s=>ball('#ff7fa8',[s*x,y,z],[.12,.06,.04],{no:1}));
const spots=(list,col)=>{paint=(p,c2)=>{for(const[x,y,z,r]of list)if(Math.hypot(Math.abs(p.x)-x,p.y-y,p.z-z)<r)c2.set(col)}};
const leg=(s,a,b,d,col,w)=>{tube([s*a[0],a[1],a[2]],[s*b[0],b[1],b[2]],[s*d[0],d[1],d[2]],w,col)};
const crown=(y,z)=>{tor(G,[0,y,z],.3,.07,[1.5708,0,0]);for(let i=0;i<6;i++){const t=i*1.047;tube([Math.cos(t)*.3,y,z+Math.sin(t)*.3],[Math.cos(t)*.34,y+.2,z+Math.sin(t)*.34],[Math.cos(t)*.38,y+.42,z+Math.sin(t)*.38],.1,G)}oct('#ff2d55',[0,y+.08,z+.33],[.09,.12,.06],null,{gl:.5})};
const sprout=(x,y,z)=>{tube([x,y,z],[x,y+.25,z],[x+.1,y+.4,z],.04,'#2f9e44');both(s=>ball('#54e04a',[x+.1+s*.13,y+.42,z],[.14,.05,.09],{},[0,0,s*.5]))};
if(name==='slime'){c([0,.55,0],[0,.75,0],.85,.72,'#35d6ff',.4);c([0,1.2,0],[0,1.55,-.05],.5,.16,'#35d6ff',.4);eye(.26,.95,.19,'#1b4bff');mouth(.6,.82,.2,.11);blush(.52,.72,.66);sprout(0,1.68,-.05);ball('#ffffff',[-.38,1.3,.38],[.14,.2,.06],{gl:.8,no:1});
 paint=(p,c2)=>{if(p.y<.45+.1*Math.sin(Math.atan2(p.z,p.x)*8))c2.set('#6a6cff')}}
if(name==='rabbit'){const C='#fff4fa',P='#ff8fc4';c([0,.6,-.15],[0,.65,-.35],.55,.5,C,.2);c([0,1.2,.2],[0,1.3,.25],.55,.5,C,.15);
 both(s=>{c([s*.22,1.65,.15],[s*.45,2.45,-.05],.17,.14,C,.08);tube([s*.22,1.75,.3],[s*.34,2.15,.22],[s*.44,2.45,.08],.09,P,{no:1});c([s*.25,.14,.1],[s*.3,.14,.52],.17,.15,C,.1);c([s*.3,.75,.3],[s*.3,.45,.55],.13,.13,C,.1)});
 ball('#ffd0e6',[0,.72,-.95],[.26,.26,.26]);eye(.23,1.35,.17,'#ff2d77');ball(P,[0,1.16,.76],[.07,.05,.04]);blush(.4,1.13,.62);tor('#22c8e0',[0,.9,.18],.45,.08,[1.45,0,0]);oct('#ffd21f',[0,.82,.68],[.13,.15,.08],null,{gl:.4})}
if(name==='beetle'){const C='#12b886',D='#1b2a5c';c([0,.75,-.25],[0,.75,-.5],.72,.62,C,.2);c([0,.68,.55],[0,.72,.65],.42,.4,D,.08);
 both(s=>{for(const z of[.45,0,-.5]){leg(s,[.45,.55,z],[1.0,.72,z+.05],[1.05,.06,z+.2],D,.14)}tube([s*.2,1.0,.8],[s*.35,1.45,.95],[s*.6,1.5,1.0],.05,D);ball('#ffd21f',[s*.6,1.5,1.0],[.09,.09,.09],{gl:.5})});
 tube([0,.95,.85],[0,1.25,1.35],[0,1.85,1.2],.18,'#ffc21f');eye(.21,.85,.16,'#ff7a00');
 paint=(p,c2)=>{if(p.z<.3){if(Math.abs(p.x)<.04&&p.y>.9)c2.set(D);for(const[x,y,z]of[[.35,1.35,-.15],[.5,1.15,-.6],[.25,1.3,-.85]])if(Math.hypot(Math.abs(p.x)-x,p.y-y,p.z-z)<.19)c2.set('#c8ff3d')}}}
if(name==='goblin'||name==='chief'){const b=name==='chief',C='#6fdc3c',V1=b?'#b5213f':'#c2702f',D='#5a3420';
 c([0,.95,0],[0,1.3,.03],.34,.38,V1,.1);c([0,1.95,.08],[0,2.0,.1],.52,.46,C,.1);
 both(s=>{c([s*.4,1.45,0],[s*.66,1.1,.08],.14,.11,C,.08);c([s*.66,1.1,.08],[s*.7,.82,.24],.11,.14,C,.08);c([s*.2,.82,0],[s*.26,.3,.03],.17,.12,D,.08);c([s*.27,.13,0],[s*.28,.12,.24],.17,.14,D,.06);
  tube([s*.42,2.0,.08],[s*.82,2.2,-.02],[s*1.15,2.28,-.14],.18,C);tube([s*.45,2.01,.2],[s*.7,2.12,.12],[s*.9,2.17,.02],.08,'#ff9fb0',{no:1});tube([s*.11,1.73,.5],[s*.13,1.82,.57],[s*.13,1.92,.53],.05,'#fffbe8')});
 eye(.19,2.08,.155,'#ffb400');ball('#4fbf2a',[0,1.9,.59],[.11,.13,.13]);mouth(1.7,.5,.2,.075);
 tor(D,[0,1.05,0],.35,.07,[1.5708,0,0]);oct(G,[0,1.05,.4],[.1,.11,.06]);
 add(new T.CylinderGeometry(.19,.07,.8,10),'#a0602c',[.82,1.05,.4],null,[.7,0,-.35]);for(const q of[[.95,1.32,.65],[.82,1.42,.58],[1.05,1.25,.55]])oct('#dfe6ff',q,[.06,.12,.06],[.7,q[0],-.3]);
 if(b){crown(2.42,.08);const sh=new T.PlaneGeometry(1,1,10,12),q=sh.attributes.position;for(let i=0;i<q.count;i++){const u=q.getX(i),v=.5-q.getY(i);q.setXYZ(i,u*(.8+v*.7),-v*1.3,-v*v*.35)}sh.computeVertexNormals();add(sh,'#7a2fe0',[0,1.6,-.4],null,null,{no:1});both(s=>oct(G,[s*.45,1.55,.12],[.18,.14,.18]))}
 else{tube([0,2.4,.05],[.05,2.75,0],[.3,2.85,-.15],.14,'#ff5a1f')}}
if(name==='spider'){const C='#7b2ff7',D='#2a1260';c([0,1.0,-.55],[0,1.1,-.75],.7,.66,C,.15);c([0,.82,.3],[0,.85,.42],.46,.45,D,.12);
 both(s=>{[[.5,.75],[.3,.3],[.05,-.2],[-.2,-.7]].forEach(([z,z2])=>{leg(s,[.3,.85,z],[1.05,1.85,z2],[1.5,.03,z2+(z2>0?.3:-.25)],D,.17);ball('#ff4fd8',[s*.82,1.47,z*.45+z2*.55],[.09,.09,.09])});tube([s*.14,.6,.82],[s*.2,.4,.95],[s*.08,.22,.9],.08,'#fffbe8')});
 eye(.19,.98,.18,'#ff1f5a');eye(.34,1.19,.07,'#ffd400');blush(.3,.74,.77);mouth(.68,.83,.12,.06);
 paint=(p,c2)=>{if(p.z<-.3){const r=Math.hypot(p.x,p.z+.75);if(p.y>1.3&&(Math.abs(r-.36)<.07||r<.12))c2.set('#ffd23f')}}}
if(name==='katak'||name==='rajakatak'){const k=name==='rajakatak',C=k?'#19a86a':'#57d63a',B=k?'#ffd36b':'#eaff9a';c([0,.72,-.3],[0,.95,.2],.72,.68,C,.25);c([0,.62,.3],[0,.8,.42],.5,.48,B,.1);
 both(s=>{c([s*.34,1.55,.35],[s*.36,1.6,.38],.29,.28,C,.1);c([s*.55,.6,-.45],[s*.95,.72,.05],.3,.22,C,.12);c([s*.95,.72,.05],[s*.8,.14,-.3],.2,.11,C,.1);c([s*.5,.55,.5],[s*.62,.14,.75],.17,.11,C,.1);
  for(const d of[-.17,0,.17]){tube([s*.62,.12,.75],[s*.62+d*.6,.08,.95],[s*.62+d,.05,1.1],.07,B);ball('#ff9a3d',[s*.62+d,.06,1.08],[.07,.055,.07])}});
 eye(.36,1.63,.19,k?'#ff3d5a':'#ff9d00');mouth(1.12,.88,.3,.07);blush(.6,1.12,.66);spots([[.4,1.25,-.5,.2],[.62,.95,-.15,.15],[.15,1.45,-.4,.13]],k?'#0d6e50':'#2fa32a');
 if(k){crown(1.92,.05);tor(G,[0,.98,.2],.72,.055,[1.45,0,0]);oct('#2ff0ff',[0,.72,.94],[.13,.18,.08],null,{gl:.6})}else{sprout(0,1.55,-.15)}}
if(name==='jamur'){const C='#ff3d7f',S='#fff0d6';c([0,.3,0],[0,1.15,0],.45,.36,S,.15);add(new T.SphereGeometry(1,36,18,0,6.2832,0,1.6),C,[0,1.3,0],[1.15,.85,1.15]);add(new T.CircleGeometry(1,36),'#ffd9e6',[0,1.28,0],[1.14,1.14,1],[1.5708,0,0],{no:1});for(let i=0;i<10;i++){const t=i*2.4,el=i?.55+(i%3)*.33:0,n=[Math.sin(el)*Math.cos(t),Math.cos(el),Math.sin(el)*Math.sin(t)];const d=ball('#fffbe0',[n[0]*1.14,1.3+n[1]*.845,n[2]*1.14],[.19,.04,.19],{no:1});d.quaternion.setFromUnitVectors(V([0,1,0]),V([n[0]/1.15,n[1]/.85,n[2]/1.15]).normalize())}
 both(s=>{c([s*.38,.85,0],[s*.66,.55,.12],.11,.11,S,.08);c([s*.22,.14,0],[s*.25,.13,.22],.18,.15,'#c9804a',.06)});
 eye(.18,.92,.15,'#8a2bff');mouth(.62,.42,.12,.07);blush(.3,.72,.36);tor('#3fb0ff',[0,.5,0],.44,.07,[1.5708,0,0]);
 }
if(name==='buaya'){const C='#2fae5a',B='#f4ef9a',D='#146b4a';c([0,.62,.3],[0,.6,-.6],.48,.4,C,.2);c([0,.45,.35],[0,.45,-.5],.36,.3,B);c([0,.82,.75],[0,.86,.95],.4,.36,C,.15);c([0,.74,1.2],[0,.64,2.05],.27,.15,C,.1);c([0,.45,1.1],[0,.42,1.9],.18,.11,B,.06);c([0,.6,-.8],[0,.42,-1.55],.34,.17,C,.15);c([0,.42,-1.55],[.25,.4,-2.25],.17,.04,C,.1);
 both(s=>{c([s*.28,1.14,.9],[s*.29,1.16,.92],.17,.17,C,.07);for(const z of[.45,-.6]){c([s*.35,.55,z],[s*.7,.32,z+.05],.21,.14,C,.1);c([s*.7,.32,z+.05],[s*.72,.1,z+.25],.13,.13,C,.08);for(const d of[-.1,0,.1])tube([s*.72+d,.08,z+.33],[s*.72+d,.06,z+.42],[s*.72+d,.02,z+.48],.04,'#fffbe8')}
  for(let i=0;i<5;i++)tube([s*(.18-i*.01),.6,1.3+i*.16],[s*(.2-i*.01),.5,1.33+i*.16],[s*(.19-i*.01),.42,1.32+i*.16],.04,'#ffffff',{no:1});ball('#0d3f30',[s*.08,.78,2.14],[.045,.035,.045],{no:1})});
 eye(.29,1.2,.14,'#ffce00');for(let i=0;i<10;i++){const z=.6-i*.24,y=i<6?1.05-i*.02:.92-(i-5)*.11;tube([0,y-.1,z],[0,y+.2,z-.08],[0,y+.22,z-.26],.12,i%2?'#ff8a2b':'#ffd23f')}
 paint=(p,c2)=>{if(p.y>.7&&p.z<.6&&Math.sin(p.z*10)>.6)c2.set(D)}}
if(name==='hyena'){const C='#f2b447',B='#fff0c8',D='#6b3a26';c([0,1.25,.3],[0,1.0,-.55],.46,.3,C,.18);c([0,1.0,.3],[0,.9,-.2],.3,.22,B);c([0,1.45,.55],[0,1.75,.85],.34,.26,C,.15);c([0,1.82,.98],[0,1.8,1.1],.37,.34,C);c([0,1.68,1.28],[0,1.62,1.55],.19,.13,D,.09);
 both(s=>{c([s*.26,1.15,.42],[s*.33,.65,.44],.21,.12,C,.14);c([s*.33,.65,.44],[s*.33,.16,.48],.11,.09,D,.07);c([s*.33,.12,.5],[s*.33,.11,.64],.14,.11,D,.06);c([s*.23,.95,-.48],[s*.32,.6,-.35],.22,.13,C,.14);c([s*.32,.6,-.35],[s*.32,.14,-.55],.1,.085,D,.07);c([s*.32,.1,-.52],[s*.32,.1,-.4],.13,.1,D,.06);
  c([s*.26,2.08,.98],[s*.4,2.36,.92],.17,.14,D,.08);ball('#ff8f9e',[s*.39,2.33,1.05],[.08,.1,.04],{no:1});tube([s*.09,1.55,1.5],[s*.1,1.47,1.52],[s*.1,1.4,1.48],.035,'#ffffff')});
 eye(.17,1.9,.13,'#ff3d2e');ball('#241030',[0,1.72,1.69],[.1,.075,.06]);mouth(1.52,1.45,.15,.055);
 for(let i=0;i<8;i++){const y=2.12-i*.11,z=1.0-i*.21;tube([0,y-.12,z],[0,y+.22,z-.12],[0,y+.2,z-.42],.14,i%2?'#e8462a':'#ff8a2b')}
 tube([0,1.05,-.75],[0,1.1,-1.2],[0,.75,-1.4],.18,D);tor('#7a2fe0',[0,1.55,.72],.34,.07,[1.0,0,0]);
 spots([[.4,1.25,.2,.15],[.38,1.05,-.25,.13],[.35,1.15,-.65,.12],[.2,1.5,-.1,.13]],D)}
if(name==='kalajengking'){const C='#e8462a',D='#8a1f4a',Y='#ffc23d';c([0,.6,.35],[0,.6,-.45],.46,.4,C,.14);c([0,.68,.75],[0,.7,.85],.34,.32,C,.1);
 [[-.8,.62,.3],[-1.12,.98,.26],[-1.2,1.45,.23],[-1.0,1.88,.2],[-.62,2.12,.18]].forEach(([z,y,r],i)=>{ball(i%2?C:D,[0,y,z],[r,r,r]);tor(Y,[0,y,z],r*.9,.03,[1.5708-i*.7,0,0],null,{no:1})});tube([0,2.14,-.45],[0,2.28,.05],[0,1.78,.2],.19,'#b33dff',{gl:.4});
 both(s=>{leg(s,[.35,.6,.6],[.8,1.0,.9],[.95,.7,1.25],C,.19);ball(C,[s*.98,.72,1.35],[.3,.25,.33]);tube([s*1.12,.78,1.5],[s*1.2,.92,1.9],[s*.9,.85,2.05],.16,Y);tube([s*.86,.62,1.55],[s*.78,.55,1.85],[s*.98,.66,2.0],.11,Y);
  for(const z of[.3,-.05,-.4])leg(s,[.35,.55,z],[.95,.82,z],[1.12,.03,z-.1],D,.12)});
 eye(.17,.82,.13,'#ffe600');mouth(.55,1.13,.11,.05);paint=(p,c2)=>{if(p.y>.82&&p.z<.45&&Math.sin(p.z*13)>.55)c2.set(Y)}}
if(name==='serigalaes'){const C='#e8f7ff',B='#8fdcff',D='#2f7fe0';c([0,1.18,.38],[0,1.1,-.52],.46,.34,C,.2);c([0,1.0,.45],[0,.96,-.1],.32,.24,B);c([0,1.3,.48],[0,1.78,.9],.37,.28,C,.2);c([0,1.88,.98],[0,1.86,1.12],.37,.34,C);c([0,1.76,1.3],[0,1.68,1.56],.17,.09,C,.1);
 both(s=>{c([s*.25,1.15,.44],[s*.31,.66,.42],.23,.13,C,.16);c([s*.31,.66,.42],[s*.32,.2,.47],.12,.095,B,.08);c([s*.32,.13,.5],[s*.32,.12,.65],.15,.12,D,.08);c([s*.24,1.1,-.48],[s*.33,.72,-.32],.28,.15,C,.16);c([s*.33,.72,-.32],[s*.33,.4,-.7],.14,.095,B,.08);c([s*.33,.4,-.7],[s*.33,.16,-.58],.095,.085,B,.07);c([s*.33,.12,-.55],[s*.33,.11,-.42],.14,.11,D,.08);
  tube([s*.2,2.1,.98],[s*.34,2.45,.92],[s*.42,2.75,.72],.17,C);tube([s*.21,2.14,1.07],[s*.3,2.38,1.02],[s*.38,2.58,.88],.09,D,{no:1});tube([s*.28,1.8,1.05],[s*.55,1.68,.9],[s*.68,1.75,.62],.12,B)});
 eye(.17,1.93,.13,'#0057ff');ball('#14306e',[0,1.71,1.68],[.085,.065,.06]);tube([0,1.2,-.7],[0,1.4,-1.35],[0,1.95,-1.55],.3,C);tube([0,1.62,-1.3],[0,1.9,-1.55],[0,2.25,-1.45],.16,B);
 for(let i=0;i<6;i++){const z=.8-i*.22,y=i<2?1.85-i*.15:1.55;oct(i%2?'#5fe8ff':'#b9a4ff',[0,y+.12,z],[.09,.34-i*.025,.09],[-.55,0,0],{gl:.45})}tor('#2a4fd0',[0,1.56,.82],.35,.06,[1.05,0,0]);oct('#5fe8ff',[0,1.28,1.12],[.11,.17,.08],null,{gl:.7});
 paint=(p,c2)=>{if(p.y<.45&&p.y>.3+.07*Math.sin(Math.atan2(p.z,p.x)*9))c2.set(D);if(p.y>1.4&&p.z<.55&&Math.abs(p.x)<.18+.1*Math.sin(p.z*9))c2.set(B)}}
if(name==='rohes'){const C='#7fe4ff',D='#4a7bff';c([0,1.35,0],[0,2.05,0],.55,.1,C,.05);c([0,1.35,0],[0,.55,0],.55,.06,D,.05);
 eye(.19,1.45,.16,'#7a2bff');mouth(1.14,.52,.13,.065);blush(.34,1.22,.46);
 oct('#dffcff',[0,2.3,0],[.14,.42,.14],null,{gl:.5});both(s=>{[[.85,1.9,.12,.4],[1.05,1.25,.16,.5],[.75,.65,.1,.3]].forEach(([x,y,w,h],i)=>oct(i===1?'#b9a4ff':'#bff4ff',[s*x,y,-.1],[w,h,w],[0,0,-s*.35],{gl:.4}))});
 tor(G,[0,1.82,0],.3,.045,[1.5708,0,0]);tor('#bff4ff',[0,.95,0],.75,.03,[1.75,0,0],null,{gl:.8,no:1});oct('#ff4fd8',[0,.82,.4],[.1,.15,.07],null,{gl:.6});
 paint=(p,c2)=>{if(Math.sin(p.x*5+p.y*4)>.75&&p.y>.8)c2.set('#e4fbff')}}
}
/* v374: hitungan bentuk tanpa membuat objek sementara (hasil sama, jauh lebih cepat) */
const Q=P.map(q=>({x:q.a.x,y:q.a.y,z:q.a.z,dx:q.b.x-q.a.x,dy:q.b.y-q.a.y,dz:q.b.z-q.a.z,L:Math.max(1e-9,q.a.distanceToSquared(q.b)),ra:q.ra,dr:q.rb-q.ra,k:q.k,c:q.col}));
const FD=(px,py,pz,col)=>{let d=9;for(let n=0;n<Q.length;n++){const q=Q[n],x=px-q.x,y=py-q.y,z=pz-q.z;let h=(x*q.dx+y*q.dy+z*q.dz)/q.L;h=h<0?0:h>1?1:h;const ex=x-q.dx*h,ey=y-q.dy*h,ez=z-q.dz*h,e=Math.sqrt(ex*ex+ey*ey+ez*ez)-(q.ra+q.dr*h);let t=.5+.5*(d-e)/q.k;t=t<0?0:t>1?1:t;d=d+(e-d)*t-q.k*t*(1-t)*.5;if(col){if(!n)col.copy(q.c);else{const f=.5+(t-.5)*7;col.lerp(q.c,f<0?0:f>1?1:f)}}}return d};
const min=V([9,9,9]),max=V([-9,-9,-9]);for(const q of P)for(const v of[q.a,q.b]){const r=Math.max(q.ra,q.rb)+.15;min.min(v.clone().addScalar(-r));max.max(v.clone().addScalar(r))}
const s=.027,nx=Math.ceil((max.x-min.x)/s)+1,ny=Math.ceil((max.y-min.y)/s)+1,nz=Math.ceil((max.z-min.z)/s)+1,Gd=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k),p=new T.Vector3();
for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){Gd[I(i,j,k)]=FD(min.x+i*s,min.y+j*s,min.z+k*s)}
const vid=new Map(),pos=[],cl=[],idx=[];
for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c0=i+nx*(j+ny*k),g0=Gd[c0]<0;if((Gd[c0+1]<0)===g0&&(Gd[c0+nx]<0)===g0&&(Gd[c0+nx+1]<0)===g0&&(Gd[c0+nx*ny]<0)===g0&&(Gd[c0+nx*ny+1]<0)===g0&&(Gd[c0+nx*ny+nx]<0)===g0&&(Gd[c0+nx*ny+nx+1]<0)===g0)continue;let n=0,sx=0,sy=0,sz=0;for(let a=0;a<8;a++)for(const bit of[1,2,4]){if(a&bit)continue;const b=a|bit,va=Gd[I(i+(a&1),j+(a>>1&1),k+(a>>2))],vb=Gd[I(i+(b&1),j+(b>>1&1),k+(b>>2))];if((va<0)!==(vb<0)){const t=va/(va-vb);sx+=(a&1)+((b&1)-(a&1))*t;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;sz+=(a>>2)+((b>>2)-(a>>2))*t;n++}}
 if(!n)continue;p.set(min.x+(i+sx/n)*s,min.y+(j+sy/n)*s,min.z+(k+sz/n)*s);const col=new T.Color();FD(p.x,p.y,p.z,col);paint(p,col);vid.set(I(i,j,k),pos.length/3);pos.push(p.x,p.y,p.z);cl.push(col.r,col.g,col.b)}
for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const c0=i+nx*(j+ny*k),v0=Gd[c0]<0;if((Gd[c0+1]<0)===v0&&(Gd[c0+nx]<0)===v0&&(Gd[c0+nx*ny]<0)===v0)continue;[[1,0,0],[0,1,0],[0,0,1]].forEach((d,ax)=>{const v1=Gd[I(i+d[0],j+d[1],k+d[2])]<0;if(v0===v1)return;const u=[[0,1,0],[0,0,1],[1,0,0]][ax],w=[[0,0,1],[1,0,0],[0,1,0]][ax];const q=[[1,1],[0,1],[0,0],[1,0]].map(([a,b])=>vid.get(I(i-u[0]*a-w[0]*b,j-u[1]*a-w[1]*b,k-u[2]*a-w[2]*b)));if(q.some(x=>x===undefined))return;if(!v0)q.reverse();idx.push(q[0],q[1],q[2],q[0],q[2],q[3])})}
const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.setIndex(idx);g.computeVertexNormals();R.add(new T.Mesh(g,ink),new T.Mesh(g,toon(true)));
for(const[x,y,r,col,sd]of eyes){let z=2.5;const q=V([x,y,z]);while(z>-.5){q.z=z;if(FD(q.x,q.y,q.z)<0)break;z-=.008}const e=new T.Group();e.position.set(x,y,z+.012);e.rotation.y=sd*.35;e.rotation.z=sd*.16;R.add(e);
 const d=(c2,rx,ry,dx,dy,dz)=>{const m=new T.Mesh(new T.CircleGeometry(1,28),new T.MeshBasicMaterial({color:c2,side:2}));m.scale.set(rx,ry,1);m.position.set(dx,dy,dz);e.add(m)};
 d('#160c30',r*.92,r*.8,0,0,0);d('#ffffff',r*.8,r*.67,0,-r*.05,.004);d(col,r*.52,r*.64,-sd*r*.08,-r*.06,.008);d('#160c30',r*.24,r*.36,-sd*r*.08,-r*.04,.012);d('#ffffff',r*.17,r*.19,r*.14,r*.19,.016);d('#ffffff',r*.08,r*.08,-r*.25,-r*.28,.016);
 const br=new T.Mesh(new T.BoxGeometry(r*2,r*.3,.03),new T.MeshBasicMaterial({color:'#160c30'}));br.visible=!['slime','rabbit','jamur','katak','rohes'].includes(name);br.position.set(0,r*.8,.02);br.rotation.z=sd*.14;e.add(br)}
return R};
;(()=>{const T=THREE,V3=T.Vector3,H1={},MC={},GEO={};
const GR=(()=>{const d=new Uint8Array([150,128,205, 150,128,205, 255,255,255, 255,255,255, 255,255,255]),t=new T.DataTexture(d,5,1,T.RGBFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t})();
const vivid=c=>{const h={};c.getHSL(h);if(h.s>.04)h.s=Math.min(1,h.s*1.3+.08);h.l=Math.min(.93,h.l*1.04+.02);return c.setHSL(h.h,h.s,h.l)};
const mat=(col,sk,o)=>{const vc=col==null,k=(vc?'v':col)+'|'+(sk?1:0)+'|'+(o||0);if(MC[k])return MC[k];const m=new T.MeshToonMaterial({gradientMap:GR,vertexColors:vc,skinning:!!sk,side:T.DoubleSide});if(!vc)m.color.set(col);m.emissive.set(vc?'#15102a':col);m.emissiveIntensity=vc?1:(o?.6:.12);m.userData.outlineParameters={thickness:.0034,color:[.09,.05,.17]};return MC[k]=m};
const HIDE=new T.MeshBasicMaterial({visible:false});
const addEyes=(par,pos,r,col,sd)=>{const e=new T.Group();e.position.copy(pos);e.rotation.y=sd*.3;e.rotation.z=sd*.14;par.add(e);
 const d=(c,rx,ry,x,y,z)=>{const k='e'+c;const m=new T.Mesh(H1.c||(H1.c=new T.CircleGeometry(1,20)),MC[k]||(MC[k]=Object.assign(new T.MeshBasicMaterial({color:c,side:2}),{userData:{outlineParameters:{visible:false}}})));m.userData.blob=true;m.scale.set(rx,ry,1);m.position.set(x,y,z);e.add(m)};
 d('#160c30',r,r*.92,0,0,0);d('#ffffff',r*.85,r*.77,0,-r*.04,.004);d(col,r*.56,r*.68,-sd*r*.08,-r*.05,.008);d('#160c30',r*.26,r*.38,-sd*r*.08,-r*.03,.012);d('#ffffff',r*.18,r*.2,r*.16,r*.2,.016)};
/* gabungkan bagian badan model jadi satu kulit bertulang */
function meld(g,key){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),bones=[],ms=[];
 g.traverse(o=>{if(o.isMesh){if(!o.userData.blob)ms.push(o)}else bones.push(o)});
 const bb=new T.Box3().setFromObject(g),H=Math.max(.3,bb.max.y-bb.min.y),dim=Math.max(H,bb.max.x-bb.min.x,bb.max.z-bb.min.z),P=[],eyes=[];
 for(const o of ms){const geo=o.geometry,m=o.material;if(!geo||!m||Array.isArray(m))continue;geo.boundingBox||geo.computeBoundingBox();
  const M=inv.clone().multiply(o.matrixWorld),p=new V3(),q=new T.Quaternion(),sc=new V3();M.decompose(p,q,sc);const sz=geo.boundingBox.getSize(new V3()).multiply(sc),a=[Math.abs(sz.x),Math.abs(sz.y),Math.abs(sz.z)],mx=Math.max(...a),mn=Math.min(...a),bone=Math.max(0,bones.indexOf(o.parent));
  let lf=o.userData.loft;if(lf&&Math.max(...lf.pts.map(v=>Math.max(v[3],v[4])))*Math.abs(sc.x)<dim*.04)lf=null;const basic=m.isMeshBasicMaterial,hex=m.color?m.color.getHex():0;
  if(mx<dim*.13&&p.y>bb.min.y+H*.5&&p.z>0&&Math.abs(p.x)>.03&&Math.abs(p.x)<H*.16&&(basic||new T.Color(hex).getHSL({}).l<.16))eyes.push({o,p,r:Math.min(dim*.04,Math.max(mx*.7,dim*.028)),c:basic&&hex!==0x1b1a22?m.color.clone():new T.Color('#1f8bff')});
  const soft=lf||(/Box|Sphere|Cylinder/.test(geo.type)&&!basic&&!m.transparent&&mn>dim*.07&&mn>mx*.2);
  if(!soft){if(!basic&&!m.transparent&&!m.vertexColors&&m.color&&!m.map)o.material=mat('#'+vivid(m.color.clone()).getHexString());continue}
  if(lf){const pts=lf.pts.map(v=>({v:new V3(v[0],v[1],v[2]).applyMatrix4(M),r:(v[3]+v[4])/2*Math.abs(sc.x)}));for(let i=0;i<pts.length-1;i++){const A=pts[i],B=pts[i+1];if(Math.max(A.r,B.r)<dim*.02)continue;const mid=A.v.clone().lerp(B.v,.5);
     P.push({bone,cap:[A,B],c:mid,R:A.v.distanceTo(B.v)/2+Math.max(A.r,B.r),col:lf.col(i/(pts.length-1),mid)})}}
  else{const c=geo.boundingBox.getCenter(new V3()).applyMatrix4(M),h=new V3(a[0]/2,a[1]/2,a[2]/2),box=/Box/.test(geo.type);P.push({bone,c,R:h.length(),h,iq:q.clone().invert(),rd:Math.min(h.x,h.y,h.z)*(box?.75:1),col:vivid((m.color||new T.Color('#fff')).clone())})}
  if(o.children.length)o.material=HIDE;else o.visible=false}
 if(P.length){const k=dim*.028,v=dim/46,t=new V3();
  const dist=(s,p)=>{if(s.cap){const[A,B]=s.cap;t.copy(B.v).sub(A.v);const L=t.lengthSq()||1,h=Math.max(0,Math.min(1,((p.x-A.v.x)*t.x+(p.y-A.v.y)*t.y+(p.z-A.v.z)*t.z)/L));return Math.hypot(p.x-A.v.x-t.x*h,p.y-A.v.y-t.y*h,p.z-A.v.z-t.z*h)-(A.r+(B.r-A.r)*h)}
   t.copy(p).sub(s.c).applyQuaternion(s.iq);const h=s.h,r=s.rd,x=Math.abs(t.x)-h.x+r,y=Math.abs(t.y)-h.y+r,z=Math.abs(t.z)-h.z+r;return Math.hypot(Math.max(x,0),Math.max(y,0),Math.max(z,0))+Math.min(Math.max(x,y,z),0)-r};
  const F=p=>{let d=1e3;for(const s of P){if(p.distanceTo(s.c)-s.R>Math.min(d,v*3)+k)continue;const e=dist(s,p),h=Math.max(0,Math.min(1,.5+.5*(d-e)/k));d=d+(e-d)*h-k*h*(1-h)}return d===1e3?v*3:d};
  let G=GEO[key];if(!G){const mn=new V3(1e9,1e9,1e9),mxv=mn.clone().negate();for(const s of P){mn.min(t.copy(s.c).addScalar(-s.R-v*2));mxv.max(t.copy(s.c).addScalar(s.R+v*2))}
   const nx=Math.ceil((mxv.x-mn.x)/v)+1,ny=Math.ceil((mxv.y-mn.y)/v)+1,nz=Math.ceil((mxv.z-mn.z)/v)+1,D=new Float32Array(nx*ny*nz),I=(i,j,k2)=>i+nx*(j+ny*k2),p=new V3();
   for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)D[I(x,y,z)]=F(p.set(mn.x+x*v,mn.y+y*v,mn.z+z*v));
   const id=new Int32Array(nx*ny*nz).fill(-1),pos=[],cl=[],si=[],sw=[],idx=[],belly=new T.Color('#fff2dc'),shade=new T.Color('#4a2a9a');
   for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const c0=x+nx*(y+ny*z),g0=D[c0]<0;if((D[c0+1]<0)===g0&&(D[c0+nx]<0)===g0&&(D[c0+nx+1]<0)===g0&&(D[c0+nx*ny]<0)===g0&&(D[c0+nx*ny+1]<0)===g0&&(D[c0+nx*ny+nx]<0)===g0&&(D[c0+nx*ny+nx+1]<0)===g0)continue;let n=0,sx=0,sy=0,sz=0;for(let a=0;a<8;a++)for(const bit of[1,2,4]){if(a&bit)continue;const b=a|bit,va=D[I(x+(a&1),y+(a>>1&1),z+(a>>2))],vb=D[I(x+(b&1),y+(b>>1&1),z+(b>>2))];if((va<0)!==(vb<0)){const u=va/(va-vb);sx+=(a&1)+((b&1)-(a&1))*u;sy+=(a>>1&1)+((b>>1&1)-(a>>1&1))*u;sz+=(a>>2)+((b>>2)-(a>>2))*u;n++}}
    if(!n)continue;p.set(mn.x+(x+sx/n)*v,mn.y+(y+sy/n)*v,mn.z+(z+sz/n)*v);
    let best=1e9,col=null,sum=0,cr=0,cg=0,cb=0;const W={};
    for(const s of P){if(p.distanceTo(s.c)-s.R>k*3)continue;const e=dist(s,p),w=Math.exp(-Math.max(e,-k)/(k*.45));W[s.bone]=Math.max(W[s.bone]||0,w);if(e<best){best=e;col=s.col}}
    col=(col||P[0].col).clone();const yy=(p.y-bb.min.y)/H;
    if(yy<.17+.025*Math.sin(Math.atan2(p.z,p.x)*9))col.lerp(belly,.36);else if(yy<.5&&Math.abs(p.x)<dim*.1&&p.z>0)col.lerp(belly,.25);else if(yy>.72)col.lerp(shade,(yy-.72)*.9);
    const top=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,2),tw=top.reduce((s,e)=>s+e[1],0)||1;
    id[I(x,y,z)]=pos.length/3;pos.push(p.x,p.y,p.z);cl.push(col.r,col.g,col.b);si.push(+((top[0]||[0])[0]),+((top[1]||[0])[0]),0,0);sw.push(top[0]?top[0][1]/tw:1,top[1]?top[1][1]/tw:0,0,0)}
   for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const c0=x+nx*(y+ny*z),v0=D[c0]<0;if((D[c0+1]<0)===v0&&(D[c0+nx]<0)===v0&&(D[c0+nx*ny]<0)===v0)continue;[[1,0,0],[0,1,0],[0,0,1]].forEach((d,ax)=>{if(v0===(D[I(x+d[0],y+d[1],z+d[2])]<0))return;const u=[[0,1,0],[0,0,1],[1,0,0]][ax],w=[[0,0,1],[1,0,0],[0,1,0]][ax],q=[[1,1],[0,1],[0,0],[1,0]].map(([a,b])=>id[I(x-u[0]*a-w[0]*b,y-u[1]*a-w[1]*b,z-u[2]*a-w[2]*b)]);if(q.some(i=>i<0))return;if(!v0)q.reverse();idx.push(q[0],q[1],q[2],q[0],q[2],q[3])})}
   G=GEO[key]=new T.BufferGeometry();const at=(n,a,s)=>G.setAttribute(n,new T.Float32BufferAttribute(a,s));at('position',pos,3);at('color',cl,3);G.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));at('skinWeight',sw,4);G.setIndex(idx);G.computeVertexNormals()}
  skin(g,G,bones,mat(null,true))}
 eyes.sort((a,b)=>b.p.y-a.p.y);for(const e of eyes){const pair=eyes.find(f=>f!==e&&Math.abs(f.p.x+e.p.x)<dim*.03&&Math.abs(f.p.y-e.p.y)<dim*.03);if(!pair)continue;
  for(const q of[e,pair]){const p=q.p.clone();if(P.length){for(let i=0;i<30;i++){t0.copy(p);if(dimF(t0)>0)break;p.z+=dim*.008}}p.z+=dim*.012;const par=q.o.parent;q.o.visible=false;const w=g.localToWorld(p.clone());addEyes(par,par.worldToLocal(w),q.r,'#'+q.c.getHexString(),Math.sign(q.p.x))}break;
  function dimF(a){return 1}}
 return g}
const t0=new V3();
function skin(g,G,bones,m){const sm=new T.SkinnedMesh(G,m);sm.userData.blob=false;sm.userData.an=1;sm.castShadow=false;G.boundingSphere||(G.computeBoundingSphere(),G.boundingSphere.radius*=1.25);g.add(sm);g.updateMatrixWorld(true);sm.bind(new T.Skeleton(bones),sm.matrixWorld)}
/* model rancangan khusus (persis pratinjau) dipasang ke tulang model lama */
function ride(g,name,seat){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),bones=[],old=[];g.traverse(o=>{if(o.isMesh){if(!o.userData.blob)old.push(o)}else bones.push(o)});
 const at=b=>new V3().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv),ups=bones.filter(b=>b.userData.leg===1),los=bones.filter(b=>b.userData.leg===2),wg=bones.filter(b=>b.userData.wing);
 const body=(ups[0]||wg[0]||g).parent||g,ri=Math.max(0,bones.indexOf(body));
 let src=GEO['p_'+name];if(!src){src=GEO['p_'+name]=window.kkAnimeProto(name,.06);src.updateMatrixWorld(true)}
 const TOP={unicorn:1.72,fenrir:1.7,pecom:2.07,peco:2.07,mado:1.98,naga:1.76,nagaes:1.76,nagamesin:1.76,griffon:1.72},bx=new T.Box3().setFromObject(src),sc=seat/TOP[name],dy=-bx.min.y*sc,cl=v=>Math.max(0,Math.min(1,v));
 for(const o of old){if(o.children.length)o.material=HIDE;else o.visible=false}
 for(const c of src.children){if(!c.isMesh){const q=c.clone(true);q.scale.multiplyScalar(sc);q.position.multiplyScalar(sc);q.position.y+=dy;q.traverse(o=>{if(o.isMesh){o.userData.blob=true;o.material.userData.outlineParameters={visible:false}}});g.add(q);g.updateMatrixWorld(true);body.attach(q);continue}
  const u=c.material.uniforms;if(u&&!u.u)continue;
  const G=c.geometry.clone();G.applyMatrix4(new T.Matrix4().makeScale(sc,sc,sc).multiply(c.matrixWorld));G.translate(0,dy,0);
  const P=G.attributes.position,n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4),side=c.userData.wing;
  for(let i=0;i<n;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);let bi=ri,w=0;
   if(side){const b=wg.find(b=>b.userData.wing===side);if(b){bi=bones.indexOf(b);w=cl((Math.abs(x)-.3*sc)/(.45*sc))}}
   else if(ups.length&&y<1.12*sc+dy&&Math.abs(x)>.09*sc){let best=null,bd=1e9;for(const b of ups){const p=at(b);if(p.x*x<0)continue;const d=Math.abs(p.z-z);if(d<bd){bd=d;best=b}}
     if(best){w=cl((1.12*sc+dy-y)/(.3*sc));let use=best;for(const l of los){let q=l;while(q&&q!==best)q=q.parent;if(q&&y<at(l).y){use=l;w=1;break}}bi=bones.indexOf(use)}}
   si[i*4]=bi;si[i*4+1]=ri;sw[i*4]=w;sw[i*4+1]=1-w}
  G.setAttribute('skinIndex',new T.BufferAttribute(si,4));G.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
  const vc=!!c.material.vertexColors;if(vc||u)skin(g,G,bones,vc?mat(null,true):mat('#'+u.u.value.getHexString(),true,u.gl.value>0?1:0));
  else{const b=new T.Mesh(G,c.material);b.userData.blob=true;c.material.userData.outlineParameters={visible:false};g.add(b);g.updateMatrixWorld(true);body.attach(b)}}
 return g}
function swap(g,name){g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert(),bones=[],old=[];g.traverse(o=>{if(o.isMesh){if(!o.userData.blob)old.push(o)}else bones.push(o)});
 const box=new T.Box3();for(const o of old){o.geometry.boundingBox||o.geometry.computeBoundingBox();box.union(o.geometry.boundingBox.clone().applyMatrix4(inv.clone().multiply(o.matrixWorld)))}
 let src=GEO['p_'+name];if(!src){src=GEO['p_'+name]=window.kkAnimeProto(name,.065);src.updateMatrixWorld(true)}
 const bx=new T.Box3().setFromObject(src),os=box.getSize(new V3()),ns=bx.getSize(new V3()),sc=E1[name]?Math.sqrt(os.y/ns.y*Math.max(os.x,os.z)/Math.max(ns.x,ns.z)):os.y/ns.y,H=box.max.y-box.min.y;
 const at=b=>new V3().setFromMatrixPosition(b.matrixWorld).applyMatrix4(inv),limbs=bones.filter(b=>{const p=at(b);return b!==g&&p.y<box.min.y+H*.72&&Math.abs(p.x)>H*.07&&!b.parent.isMesh});
 const root=bones.find(b=>b.name==='b')||bones[1]||g,ri=bones.indexOf(root);
 for(const o of old){if(o.children.length)o.material=HIDE;else o.visible=false}
 let list=GEO['l_'+name+sc.toFixed(3)];if(!list){list=[];for(const c of src.children){if(!c.isMesh){list.push({group:c});continue}const u=c.material.uniforms;if(u&&!u.u)continue;
   const G=c.geometry.clone();G.applyMatrix4(new T.Matrix4().makeScale(sc,sc,sc).multiply(c.matrixWorld));G.translate(0,box.min.y-bx.min.y*sc,0);
   const P=G.attributes.position,n=P.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4),lp=limbs.map(at);
   for(let i=0;i<n;i++){let best=0,bi=ri;const x=P.getX(i),y=P.getY(i),z=P.getZ(i);limbs.forEach((b,j)=>{const p=lp[j],down=p.y-y+H*.08,d=Math.hypot(x-p.x,z-p.z);const w=Math.max(0,Math.min(1,down/(H*.16)))*Math.max(0,Math.min(1,(H*.36-d)/(H*.14)));if(w>best){best=w;bi=bones.indexOf(b)}});
    si[i*4]=bi;si[i*4+1]=ri;sw[i*4]=best;sw[i*4+1]=1-best}
   G.setAttribute('skinIndex',new T.BufferAttribute(si,4));G.setAttribute('skinWeight',new T.BufferAttribute(sw,4));
   const vc=!!c.material.vertexColors;list.push({G,m:vc?mat(null,true):u?mat('#'+u.u.value.getHexString(),true,u.gl.value>0?1:0):null,basic:c.material})}
  GEO['l_'+name+sc.toFixed(3)]=list}
 for(const e of list){if(e.group){const q=e.group.clone(true);q.scale.multiplyScalar(sc);q.position.multiplyScalar(sc);q.position.y+=box.min.y-bx.min.y*sc;q.traverse(o=>{if(o.isMesh){o.userData.blob=true;o.material.userData.outlineParameters={visible:false}}});
    g.add(q);root.updateMatrixWorld(true);root.attach(q)}
  else if(e.m)skin(g,e.G,bones,e.m);else{const b=new T.Mesh(e.G,e.basic);b.userData.blob=true;e.basic.userData.outlineParameters={visible:false};g.add(b)}}
 return g}
const E1={slime:1,rabbit:1,beetle:1,goblin:1,spider:1,chief:1,katak:1,jamur:1,buaya:1,rajakatak:1,hyena:1,kalajengking:1,serigalaes:1,rohes:1};const OWN={slime:"slime",rabbit:"rabbit",beetle:"beetle",goblin:"goblin",spider:"spider",chief:"chief",katak:"katak",jamur:"jamur",buaya:"buaya",rajakatak:"rajakatak",hyena:"hyena",kalajengking:"kalajengking",serigalaes:"serigalaes",rohes:"rohes",wolf:"wolf",golem:"golem",golemraksasa:"golem",yeti:"yeti",rajayeti:"yeti",prajuritbesi:"prajuritbesi"};
window.kkAnime={monsters(B){for(const k of Object.keys(B)){const mk=B[k];B[k]=()=>{const g=mk();try{return OWN[k]?swap(g,OWN[k]):meld(g,k)}catch(e){console.error('anime',k,e);return g}}}},
 mount(o,key){try{ride(o.root,key,o.seat||2.68)}catch(e){console.error('anime mount',key,e)}return o}};
})();
