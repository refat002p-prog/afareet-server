'use strict';
/* الشخصيات: الشباب، الختيارة، الرجال، الحيوانات + الحركات */
const CM={};
function cm(c,r=.8,o={}){const k=c+r+JSON.stringify(o);return CM[k]||(CM[k]=new THREE.MeshStandardMaterial({color:c,roughness:r,...o}))}
function clothTex(key,fn,w=256,h=256){return CM[key]||(CM[key]=new THREE.MeshStandardMaterial({roughness:.9,map:T(cv(w,h,fn),1),side:THREE.DoubleSide}))}
const KIDS=[
 {id:'mohammad',name:'محمد',nick:'الصاروخ',age:12,about:'أسمراني ورفيع، أسرع واحد بالحارة وإيده بترمي لبعيد',sp:1.16,quiet:.9,bag:4,arm:1.6,stones:8,skin:'#a56d42',hair:'curly',hc:'#120c0a',top:'stripe',c1:'#1f7a4a',c2:'#f4f1e6',pants:'#2c3a5a',shoe:'#e8e4da',wide:.8,thin:.78,scale:.98},
 {id:'rayan',name:'ريان',nick:'النطّاط',age:14,about:'أطول واحد بالشلّة، بنط عن أي سور',sp:1.07,quiet:1,jump:1.25,bag:4,arm:1.1,skin:'#eec3a3',hair:'short',hc:'#4a2c18',top:'hoodie',c1:'#2a5c9a',c2:'#f0d060',pants:'#3a3a42',shoe:'#d8402c',wide:.88,thin:.85,legs:.47,scale:1.02},
 {id:'abed',name:'عبد الرحمن',nick:'الزعيم',age:13,about:'جدّي وما بمزح، بخطّط وبحمل قد ما بدك',sp:.98,quiet:1,bag:7,strong:1,arm:1.1,skin:'#f0c6a4',hair:'capf',hc:'#2a1a12',top:'plain',c1:'#5a2030',c2:'#efe6d2',cap:'#23262e',pants:'#50483c',shoe:'#2b2b2b',serious:1,brow:.2,wide:1.08,scale:1},
 {id:'tasneem',robeG:1,name:'تسنيم',nick:'القطة',age:12,about:'شقراء وبثوبها المطرّز، ما حدا بسمع مشيتها',sp:1.04,quiet:1.6,bag:4,arm:1,skin:'#efc6a8',hair:'braids',hc:'#dcb050',top:'thobe',c1:'#a51c2c',c2:'#f5ecd8',pants:'#f5ecd8',shoe:'#8a2a2a',band:1,scale:.96},
 {id:'rania',robeG:1,name:'رانيا',nick:'الفصعونة',age:5,about:'عمرها 5 سنين، سمراء وزغيرة وبتتخبّى بأي زاوية',sp:1,quiet:1.3,hide:.5,bag:2,arm:.8,skin:'#aa7347',hair:'puffs',hc:'#140d0a',top:'dots',c1:'#f0b020',c2:'#fff6e0',pants:'#e0607e',shoe:'#e0607e',head:1.32,wide:1.08,legs:.31,scale:.74},
 {id:'adam',name:'آدم',nick:'البدوي',age:4,about:'أزغر واحد بالشلّة، بفروته ما حدا بلاحظه، وإذا انمسك بعيّط',sp:.99,quiet:1.35,hide:.42,bag:2,arm:.75,skin:'#f8dcc6',hair:'none',hc:'#0b0a0d',top:'solid',c1:'#3d6f9a',c2:'#f6edda',pants:'#2f3442',shoe:'#5a3a24',farwa:1,head:1.4,wide:1.1,legs:.3,scale:.7,slv:'#4a2f22'},
 {id:'sobha',robeG:1,name:'صبحة',nick:'الباردة',age:13,about:'ما بتضحك وما بتخاف. هادية كثير، وإذا انمسكت عادي عندها',sp:1.02,quiet:1.5,hide:.8,bag:4,arm:1.15,skin:'#ecc9ae',hair:'none',hc:'#1a1416',cap:'#4a2338',top:'sobha',c1:'#7c2f4a',c2:'#8d93a3',pants:'#20242e',shoe:'#17151a',serious:1,brow:.03,cold:1,legs:.38,head:1.12,wide:.98,scale:1,slv:'#33262b'},
 {id:'refat',name:'رفعت',nick:'الأستاذ',about:'أنيق ببدلته الرسمية، إيده قوية بالرمي وبحمل كثير، بس طوله بخليه يبيّن',sp:1.03,quiet:.85,hide:1.12,bag:6,strong:1,arm:1.45,stones:7,skin:'#c8925f',hc:'#c8925f',hair:'none',c1:'#1c2740',c2:'#8a1c2c',pants:'#1c2740',shoe:'#0f0d0d',legs:.44,scale:1.03,build:1}];
const KH=i=>{const k=KIDS[i]||KIDS[0];return((k.legs||.36)*2+.86)*k.scale+.32};
const G1=(a,b)=>{const k='cap'+a+','+b;return GEO[k]||(GEO[k]=new THREE.CapsuleGeometry(a,b,6,12))};
const S1=(a=18,b=14)=>{const k='sp'+a+b;return GEO[k]||(GEO[k]=new THREE.SphereGeometry(1,a,b))};
function ms(geo,mat,x=0,y=0,z=0,sx=1,sy=sx,sz=sx){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.castShadow=true;return m}
function grp(x=0,y=0,z=0){const g=new THREE.Group();g.position.set(x,y,z);return g}
function lathe(key,pts,seg=20,gap=0){if(GEO['l'+key])return GEO['l'+key];const q=pts.map(p=>new THREE.Vector2(p[0],p[1]));if(q[q.length-1].y<q[0].y)q.reverse();return GEO['l'+key]=new THREE.LatheGeometry(q,seg,gap,TAU-2*gap)}

function makePerson(o){
 const g=grp(),k=o.scale||1,sk=cm(o.skin,.7),hair=cm(o.hc||'#222',.9),A=o.adult;
 const body=grp();body.scale.setScalar(k);g.add(body);
 const L=o.legs||(A?.43:.36),hipY=L*2+.05,hips=grp(0,hipY,0);body.add(hips);
 const top=o.topMat||cm(o.c1),pants=o.pantsMat||cm(o.pants||'#333'),w=o.wide||1;
 const spine=grp();hips.add(spine);
 // الجذع
 const tl=A?.52:.43;
 const torso=new THREE.Mesh(lathe('t'+tl,[[0,-.07],[.136,-.065],[.142,0],[.128,tl*.35],[.15,tl*.72],[.142,tl*.88],[.085,tl*.98],[.05,tl]]),top);torso.scale.set(1.18*w,1,.82*w);torso.castShadow=true;spine.add(torso);
 hips.add(ms(S1(),pants,0,-.07,0,.15*w,.115,.122*w));
 const neck=ms(G1(.045,.08),sk,0,tl+.02,0);spine.add(neck);
 const head=grp(0,tl+.06,0);spine.add(head);const hs=o.head||(A?.95:1.08);head.scale.setScalar(hs);
 head.add(ms(S1(24,18),sk,0,.135,0,.128,.15,.135),ms(S1(),sk,0,.075,.035,.085,.07,.085));
 for(const s of[-1,1]){head.add(ms(S1(10,8),sk,s*.128,.125,-.005,.022,.036,.026));
  head.add(ms(S1(12,10),cm('#fbf8f2',.3),s*.047,.145,.112,.027,.022,.018),ms(S1(10,8),cm('#2b1a10',.25),s*.046,.144,.125,.0135,.0145,.009),ms(S1(6,5),cm('#fff',.2),s*.046+.005,.149,.133,.0035));
  const b=ms(boxGeo(.052,.011,.014),hair,s*.048,.175,.122);b.rotation.z=s*(o.brow??-.12);head.add(b)}
 head.add(ms(S1(10,8),sk,0,.112,.138,.019,.02,.022));
 const mo=o.serious?ms(boxGeo(.052,.009,.01),cm('#8c3b34'),0,.074,.126):ms(GEO.mouth||(GEO.mouth=new THREE.TorusGeometry(.034,.0065,6,12,Math.PI)),cm('#8c3b34'),0,A?.077:.083,.122);if(!o.serious){mo.rotation.z=o.frown?0:Math.PI;mo.rotation.x=o.frown?0:.15}head.add(mo);
 if(o.belly){spine.add(ms(S1(24,18),top,0,tl*.26,.085,.2,.185,.185),ms(S1(8,6),cm('#b5c2cb'),0,tl*.2,.272,.012),ms(boxGeo(.3,.03,.02),cm('#3a2a1c'),0,-.035,.2));for(const s of[-1,1]){const q=ms(boxGeo(.028,.34,.012),cm('#8f1d2c'),s*.095,tl*.62,.135);q.rotation.x=-.12;spine.add(q)}}
 if(o.glasses){const gm=cm('#17171a',.4);for(const s of[-1,1]){const r=new THREE.Mesh(GEO.gls||(GEO.gls=new THREE.TorusGeometry(.032,.005,6,16)),gm);r.position.set(s*.047,.146,.136);head.add(r,ms(boxGeo(.004,.006,.14),gm,s*.1,.146,.07))}head.add(ms(boxGeo(.03,.006,.006),gm,0,.146,.14))}
 if(o.tie){spine.add(ms(boxGeo(.055,.3,.012),cm(o.tie,.6),0,tl*.28,.122*w),ms(boxGeo(.05,.045,.02),cm(o.tie,.6),0,tl*.86,.105*w))}
 if(o.mus){for(const s of[-1,1]){const m=ms(S1(10,6),hair,s*.025,.09,.137,.034,.012,.014);m.rotation.z=s*-.25;head.add(m)}}
 if(o.beard)head.add(ms(S1(),hair,0,.05,.055,.08,.055,.07));
 // شعر / غطا راس
 const capH=(m,y=.16,s=1)=>{const c=new THREE.Mesh(GEO.hh||(GEO.hh=new THREE.SphereGeometry(1,22,12,0,TAU,0,1.75)),m);c.scale.set(.137*s,.142*s,.146*s);c.position.set(0,y,-.012);c.rotation.x=-.42;c.castShadow=true;return c};
 const H=o.hair;
 if(H==='curly'){head.add(capH(hair));const R=rng(4);for(let i=0;i<34;i++){const a=R()*TAU,v=R()*.95,q=Math.sqrt(1-v*v);const z=Math.sin(a)*q;if(z>.55&&v<.5)continue;head.add(ms(S1(8,6),hair,Math.cos(a)*q*.135,.17+v*.13,z*.135-.015,.036))}}
 if(H==='short'){head.add(capH(hair));for(let i=-3;i<4;i++)head.add(ms(S1(8,6),hair,i*.028,.262-Math.abs(i)*.007,.075,.024,.03,.035))}
 if(H==='braids'||H==='pony'){head.add(capH(hair,.158,1.05));const f=ms(S1(),hair,.03,.245,.07,.1,.04,.06);f.rotation.z=-.2;head.add(f);const ps=H==='braids'?[-1,1]:[0];for(const s of ps){const b=grp(s*.1,H==='pony'?.2:.1,H==='pony'?-.14:-.07);for(let i=0;i<6;i++)b.add(ms(S1(10,8),hair,s*.01*i,-.045*i,-.01*i-(H==='pony'?.02:0),.033-(i*.003),.034,.033));b.add(ms(S1(8,6),cm(o.c2),s*.055,H==='pony'?0:-.25,-.05,.03,.02,.03));head.add(b);(g.sway||(g.sway=[])).push(b)}}
 if(H==='cap'){head.add(capH(hair,.145,.99));const c=ms(GEO.hh2||(GEO.hh2=new THREE.SphereGeometry(1,20,10,0,TAU,0,Math.PI/2)),cm(o.c2),0,.17,-.01,.146,.13,.152);head.add(c);const b=ms(cylGeo(.1,.1,.012,18),cm(o.c2),0,.172,-.13,1,1,1);head.add(b);head.add(ms(S1(8,6),cm('#eee'),0,.3,-.01,.014))}
 if(H==='capf'){head.add(capH(hair,.145,.99));const m=cm(o.cap||o.c2);const c=ms(GEO.hh2||(GEO.hh2=new THREE.SphereGeometry(1,20,10,0,TAU,0,Math.PI/2)),m,0,.185,-.01,.147,.125,.153);head.add(c);const b=ms(cylGeo(.1,.1,.012,18),m,0,.193,.135,1.08,1,1.05);b.rotation.x=.16;head.add(b,ms(S1(8,6),cm('#eee'),0,.31,-.01,.014),ms(boxGeo(.07,.045,.01),cm('#c4242f'),0,.215,.139))}
 if(H==='puffs'){head.add(capH(hair,.158,1.03));for(const s of[-1,1]){const b=grp(s*.125,.235,-.03);const R=rng(6);for(let i=0;i<12;i++){const a=R()*TAU,v=R()*2-1,q=Math.sqrt(1-v*v);b.add(ms(S1(8,6),hair,Math.cos(a)*q*.04,v*.04,Math.sin(a)*q*.04,.036))}b.add(ms(S1(8,6),cm('#e0607e'),s*-.035,-.025,.02,.028,.028,.028));head.add(b)}}
 if(o.band){const b=new THREE.Mesh(GEO.bd||(GEO.bd=new THREE.TorusGeometry(.143,.012,8,28)),cm('#a51c2c'));b.rotation.x=Math.PI/2-.32;b.position.set(0,.195,-.008);head.add(b);for(let i=-3;i<4;i++)head.add(ms(S1(8,6),cm('#e8c15a',.3,{metalness:.6}),Math.sin(i*.24)*.15,.228-Math.abs(i)*.004,Math.cos(i*.24)*.15-.012,.0115))}
 if(H==='kufiya'){head.add(capH(hair));const n=new THREE.Mesh(GEO.kn||(GEO.kn=new THREE.TorusGeometry(.115,.048,10,20)),MAT.kuf);n.rotation.x=Math.PI/2+.15;n.position.set(0,tl+.0,.01);n.castShadow=true;spine.add(n);const t=ms(lathe('tri',[[.0,-.2],[.09,0]],4),MAT.kuf,0,tl+.02,.09,1,1,.5);spine.add(t)}
 if(H==='scarf'){const m=o.scarfMat||cm('#f4f1ea',.95);head.add(capH(hair,.15,1));const s=new THREE.Mesh(GEO.sc||(GEO.sc=new THREE.SphereGeometry(1,24,16,Math.PI*.5+.78,TAU-1.56,0,Math.PI*.8)),m);s.scale.set(.155,.172,.165);s.position.set(0,.14,-.012);s.rotation.x=-.12;s.castShadow=true;head.add(s);const d=ms(lathe('drape',[[.1,.12],[.15,.04],[.215,-.1],[.235,-.26],[.2,-.3]],22,.5),m,0,0,-.01,1.1,1,.95);head.add(d)}
 if(H==='agal'){const m=o.kufMat||MAT.kuf;const s=new THREE.Mesh(GEO.sc,m);s.scale.set(.162,.168,.172);s.position.set(0,.145,-.012);s.rotation.x=-.3;s.castShadow=true;head.add(s);for(const y of[.215,.236]){const a=new THREE.Mesh(GEO.ag||(GEO.ag=new THREE.TorusGeometry(.137,.0125,8,22)),cm('#111'));a.rotation.x=Math.PI/2-.12;a.position.set(0,y,-.012);head.add(a)}const d=ms(lathe('kd',[[.11,.14],[.16,.02],[.2,-.16],[.21,-.27]],22,.85),m,0,0,-.045,1.05,1,.8);head.add(d);head.add(ms(S1(),sk,0,.04,.03,.07,.05,.07))}
 if(H==='bald'){const r=new THREE.Mesh(GEO.bt||(GEO.bt=new THREE.SphereGeometry(1,20,8,0,TAU,1.25,.75)),hair);r.scale.set(.135,.15,.14);r.position.set(0,.135,-.012);r.rotation.x=-.25;head.add(r)}
 if(H==='taq'){head.add(capH(hair,.145,.98));head.add(ms(cylGeo(.115,.13,.075,20),cm('#f3efe4'),0,.205,-.01))}
 // ذراع
 const arm=s=>{const a=grp(s*(.152*w+.012),tl*.83,0),u=A?.27:.225;const sl=o.sleeve||top;a.add(ms(S1(),sl,0,-.005,0,.056*w,.055,.056),ms(G1(.047,u*.75),sl,0,-u*.5,0));const e=grp(0,-u,0);a.add(e);const bare=o.bare;e.add(ms(G1(.038,u*.72),bare?sk:sl,0,-u*.45,0),ms(S1(12,10),sk,0,-u*1.02,.006,.04,.05,.03),ms(S1(8,6),sk,-s*.025,-u*.98,.025,.013,.026,.014));const h=grp(0,-u*1.04,.02);e.add(h);spine.add(a);if(o.thin)for(const m of[...a.children,...e.children])if(m.isMesh){m.scale.x*=o.thin;m.scale.z*=o.thin}return{a,e,h}};
 const aL=arm(1),aR=arm(-1);
 const leg=s=>{const a=grp(s*.078*w,-.03,0);a.add(ms(G1(.079*w,L*.78),pants,0,-L*.47,0));const n=grp(0,-L,0);a.add(n);n.add(ms(G1(o.short?.05:.066,L*.74),o.short?sk:pants,0,-L*.42,0));if(!o.short)n.add(ms(cylGeo(.067,.073,.1,14),pants,0,-L*.93,0));if(o.short)a.add(ms(cylGeo(.088,.1,.18,14),pants,0,-L*.98,0));const f=grp(0,-L*.94,0);n.add(f);const sh=cm(o.shoe||'#222',.6);f.add(ms(G1(.052,.09),sh,0,-.016,.04),ms(boxGeo(.096,.024,.215),cm('#f1ede2'),0,-.065,.035));f.children[0].rotation.x=Math.PI/2;f.children[0].scale.set(1,1,.95);hips.add(a);if(o.thin)for(const m of[...a.children,...n.children])if(m.isMesh){m.scale.x*=o.thin;m.scale.z*=o.thin}return{a,n,f}};
 const lL=leg(1),lR=leg(-1);
 if(o.robe){const r=ms(lathe('robe'+L,[[.15,.1],[.175,-.1],[.215,-L],[.255,-L*1.75],[.262,-L*1.9]],24),o.robe,0,0,0,1.05*w,1,.92*w);hips.add(r);g.robe=r}
 if(o.skirt){hips.add(ms(lathe('sk',[[.14,.06],[.17,-.06],[.225,-.26],[.232,-.3]],22),o.skirt,0,0,0,1.02,1,.92))}
 if(o.hood){const n=ms(S1(),top,0,tl*.93,-.07,.115,.075,.08);spine.add(n)}
 if(o.pack){const b=ms(G1(.095,.12),cm('#9b7a4a'),0,tl*.5,-.16,1.15,1,.75);spine.add(b)}
 // كيس الغنيمة
 const sack=grp(0,tl*.4,-.2);sack.add(ms(S1(14,10),cm('#b9965f',1),0,0,-.05,.17,.19,.15),ms(cylGeo(.05,.035,.08),cm('#9b7a4a',1),0,.17,-.03));sack.visible=false;spine.add(sack);
 Object.assign(g,{P:{body,hips,spine,head,aL,aR,lL,lR,hipY,L,sack},ph:0,crA:0,air:0,adult:A,o});g.traverse(m=>{if(m.isMesh)m.receiveShadow=false});return g}

function kidTop(d){return clothTex('top'+d.id,(g,w,h)=>{const R=rng(3);g.fillStyle=d.c1;g.fillRect(0,0,w,h);
 if(d.top==='stripe'){g.fillStyle=d.c2;for(let y=20;y<h;y+=52)g.fillRect(0,y,w,24)}
 if(d.top==='plain'){g.fillStyle=d.c2;g.fillRect(0,h*.44,w,h*.1);g.font='bold 74px Arial';g.textAlign='center';for(const x of[0,.5,1])g.fillText(d.age,w*x,h*.82)}
 if(d.top==='tatreez'){tatreez(g,0,0,w,64,d.c2);tatreez(g,0,150,w,64,d.c2);for(const x of[-32,w/2-32,w-32])tatreez(g,x,60,64,100,d.c2)}
 if(d.top==='dots'){g.fillStyle=d.c2;for(let y=0;y<7;y++)for(let x=0;x<9;x++){g.beginPath();g.arc((x+(y%2)*.5)*w/8,y*h/6,8,0,TAU);g.fill()}}
 if(d.top==='hoodie'){g.fillStyle=d.c2;g.fillRect(0,h*.72,w,h*.05);g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.roundRect(-w*.12,h*.5,w*.24,h*.2,12);g.roundRect(w*.88,h*.5,w*.24,h*.2,12);g.fill()}
 blotch(g,w,h,20,['#000','#fff'],10,50,R,.06);grain(g,w,h,10,R)})}

/* فروة آدم وشعره */
function farwa(g){const P=g.P,hd=P.head,hm=cm('#0c0b10',.38),R=rng(3),F=['#f6edda','#eaddc2','#dccba9','#fff8ea'],out=clothTex('farwa',(g,w,h)=>{const R=rng(5);g.fillStyle='#4a2f22';g.fillRect(0,0,w,h);g.globalAlpha=.25;for(let y=0;y<h;y+=4){g.fillStyle=y%8?'#2e1b12':'#6b4632';g.fillRect(0,y,w,2)}g.globalAlpha=1;for(const x of[10,w-34]){g.fillStyle='#c99a3f';g.fillRect(x,0,24,h);for(let y=0;y<h;y+=20){g.fillStyle='#7a1f24';g.beginPath();g.moveTo(x+12,y+1);g.lineTo(x+22,y+10);g.lineTo(x+12,y+19);g.lineTo(x+2,y+10);g.fill()}}grain(g,w,h,22,R)});
 // دمج القطع الصغيرة بمجسّم واحد
 const bake=(L,geo,mat)=>{const n=geo.attributes.position.count,V=new Float32Array(L.length*n*3),N=new Float32Array(L.length*n*3),C=new Float32Array(L.length*n*3),v=new V3(),nm=new THREE.Matrix3();let o=0;for(const[m,c]of L){nm.getNormalMatrix(m);const k=new THREE.Color(c);for(let i=0;i<n;i++,o++){v.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(m);V.set([v.x,v.y,v.z],o*3);v.fromBufferAttribute(geo.attributes.normal,i).applyMatrix3(nm).normalize();N.set([v.x,v.y,v.z],o*3);C.set([k.r,k.g,k.b],o*3)}}const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.BufferAttribute(V,3));b.setAttribute('normal',new THREE.BufferAttribute(N,3));b.setAttribute('color',new THREE.BufferAttribute(C,3));const q=new THREE.Mesh(b,mat);q.castShadow=true;return q};
 const sp=GEO.fsp||(GEO.fsp=new THREE.SphereGeometry(1,7,5).toNonIndexed()),fm=CM.furm||(CM.furm=new THREE.MeshStandardMaterial({roughness:1,vertexColors:true})),sm=CM.hrm||(CM.hrm=new THREE.MeshStandardMaterial({roughness:.38,vertexColors:true}));
 const cap=new THREE.Mesh(GEO.acap||(GEO.acap=new THREE.SphereGeometry(1,26,16,0,TAU,0,1.72)),hm);cap.scale.set(.146,.152,.156);cap.position.set(0,.163,-.012);cap.rotation.x=-.2;cap.castShadow=true;hd.add(cap);
 const H=[],st=(a,y0,len,r,tilt,w)=>{const e=new THREE.Object3D();e.scale.set(w,len,.016);e.position.set(Math.sin(a)*r,y0-len*.8,Math.cos(a)*r-.01);e.rotation.set(0,a,0);e.rotateX(tilt);e.updateMatrix();H.push([e.matrix.clone(),'#0c0b10'])};for(let i=-6;i<=6;i++)st(i*.125,.262,.05+Math.abs(Math.sin(i*2.1))*.008,.137,-.16,.0165);for(let i=0;i<30;i++)st(.82+i*(TAU-1.64)/29,.24,.072,.1385,-.06,.02);hd.add(bake(H,sp,sm));
 for(const s of[-1,1]){hd.add(ms(S1(10,7),cm('#f2a596',.9),s*.078,.095,.103,.024,.017,.011))}
 g.tears=[];for(const s of[-1,1])for(let i=0;i<2;i++){const t=ms(S1(8,6),cm('#8fd0f5',.1),s*.052,.12,.136,.011,.016,.009);t.visible=false;t.s=s;t.i=i;hd.add(t);g.tears.push(t)}
 const la=(k,pt,gap,m)=>{const q=new THREE.Mesh(GEO[k]||(GEO[k]=new THREE.LatheGeometry(pt.map(q=>new THREE.Vector2(...q)),30,gap,TAU-2*gap)),m);q.scale.set(1.04,1,.9);q.castShadow=true;P.spine.add(q);return q};g.coat=[la('fw1',[[.295,-.5],[.285,-.3],[.262,-.08],[.235,.12],[.212,.28],[.175,.37],[.1,.415]],.42,out),la('fw2',[[.283,-.495],[.272,-.3],[.25,-.08],[.222,.12],[.2,.28],[.163,.365]],.4,CM.fwin||(CM.fwin=new THREE.MeshStandardMaterial({color:'#e9dcc2',roughness:1,side:THREE.DoubleSide})))];
 const L=[],fl=(x,y,z,s)=>{const k=s*(.85+R()*.35);L.push([new THREE.Matrix4().makeScale(k,k,k).setPosition(x+(R()-.5)*.012,y+(R()-.5)*.012,z+(R()-.5)*.012),F[R()*4|0]])},T=[[-.5,.295],[-.3,.285],[-.08,.262],[.12,.235],[.28,.212],[.37,.175]],rad=y=>{for(let i=1;i<T.length;i++)if(y<=T[i][0])return lerp(T[i-1][1],T[i][1],(y-T[i-1][0])/(T[i][0]-T[i-1][0]));return .175};
 for(const s of[-1,1])for(let y=-.5;y<.36;y+=.026){const r=rad(y)+.004,a=s*.42;fl(Math.sin(a)*r*1.04,y,Math.cos(a)*r*.9,.027)}for(let a=.42;a<TAU-.4;a+=.09)fl(Math.sin(a)*.312,-.5,Math.cos(a)*.27,.027);for(let k=0;k<3;k++)for(let a=.25;a<TAU-.24;a+=.18){const r=.155-k*.016;fl(Math.sin(a)*r*1.1,.365+k*.026,Math.cos(a)*r*.98,.034)}const fu=bake(L,sp,fm);P.spine.add(fu);g.coat.push(fu);
 for(const A of[P.aL,P.aR]){const C=[];for(let i=0;i<14;i++){const a=i*TAU/14;C.push([new THREE.Matrix4().makeScale(.022,.022,.022).setPosition(Math.sin(a)*.052,-.175,Math.cos(a)*.052),F[i%4]])}A.e.add(bake(C,sp,fm))}}

/* صبحة: فروة غامقة، حجاب، ووجه ما بضحك */
function sobha(g){const P=g.P,hd=P.head,n0=hd.children.length;farwa(g);while(hd.children.length>n0)hd.remove(hd.children[n0]);g.tears=null;g.cold=1;
 g.coat[0].material=clothTex('farwaS',(g,w,h)=>{const R=rng(5);g.fillStyle='#2b2126';g.fillRect(0,0,w,h);g.globalAlpha=.3;for(let y=0;y<h;y+=4){g.fillStyle=y%8?'#17100f':'#44343a';g.fillRect(0,y,w,2)}g.globalAlpha=1;for(const x of[10,w-34]){g.fillStyle='#7c2f4a';g.fillRect(x,0,24,h);for(let y=0;y<h;y+=20){g.fillStyle='#b9bfcb';g.beginPath();g.moveTo(x+12,y+2);g.lineTo(x+20,y+10);g.lineTo(x+12,y+18);g.lineTo(x+4,y+10);g.fill()}}grain(g,w,h,16,R)});
 const fm=CM.furS||(CM.furS=new THREE.MeshStandardMaterial({roughness:1,vertexColors:true,color:'#8b8890'}));g.coat[2].material=fm;g.coat[1].material=CM.fwinS||(CM.fwinS=new THREE.MeshStandardMaterial({color:'#77737a',roughness:1,side:THREE.DoubleSide}));for(const A of[P.aL,P.aR])A.e.traverse(m=>{if(m.isMesh&&m.material===CM.furm)m.material=fm});g.coat.forEach(c=>{c.by=1.12;c.scale.y=1.12;c.position.y=-.01});
 const H=CM.hj2||(CM.hj2=new THREE.MeshStandardMaterial({color:'#4a2338',roughness:.9,side:THREE.DoubleSide}));hijab(hd,H,cm('#17131a',.9));
 for(let k=0;k<3;k++){const t=ms(GEO['hn'+k]||(GEO['hn'+k]=new THREE.TorusGeometry(.098+k*.012,.03,8,28)),H,0,-.004-k*.03,.004);t.rotation.x=Math.PI/2+.12-k*.05;hd.add(t)}hd.add(ms(S1(10,8),cm('#c9ced8',.2,{metalness:.8}),.07,0,.112,.012));
 for(const s of[-1,1]){const l=ms(GEO.lid||(GEO.lid=new THREE.SphereGeometry(1,16,8,0,TAU,0,Math.PI/2)),cm('#dbb195',.8),s*.047,.147,.113,.031,.027,.026);l.rotation.x=.2;const e=ms(boxGeo(.05,.005,.006),cm('#17100f'),s*.047,.1435,.139);e.rotation.y=s*.28;hd.add(l,e)}}
function hijab(hd,m,trim){const a=ms(GEO.hjb||(GEO.hjb=new THREE.SphereGeometry(1,36,22,Math.PI*.5+.8,TAU-1.6,0,Math.PI*.85)),m,0,.14,-.014,.153,.173,.164);a.rotation.x=-.1;const b=ms(GEO.hjt||(GEO.hjt=new THREE.SphereGeometry(1,28,12,0,TAU,0,1.0)),m,0,.14,-.012,.155,.175,.167);b.rotation.x=.05;const c=ms(GEO.hje||(GEO.hje=new THREE.TorusGeometry(1,.05,8,36)),trim,0,.129,.071,.108,.134,.12);c.rotation.x=-.08;hd.add(a,b,c)}
function mkPan(){const g=grp(),ir=cm('#2b2c31',.38,{metalness:.55});g.add(ms(GEO.pan||(GEO.pan=new THREE.LatheGeometry([[0,0],[.135,0],[.15,.012],[.178,.05],[.186,.052],[.186,.044],[.157,-.004],[.14,-.014],[0,-.014]].map(q=>new THREE.Vector2(...q)).reverse(),34)),CM.panm||(CM.panm=new THREE.MeshStandardMaterial({color:'#2b2c31',roughness:.38,metalness:.55,side:THREE.DoubleSide}))),ms(boxGeo(.04,.02,.12),ir,0,.028,.225));const w=ms(G1(.021,.19),cm('#8a5228',.55),0,.045,.37);w.rotation.x=Math.PI/2-.07;g.add(w);return g}
function beads(h){const b=grp();for(let i=0;i<22;i++){const t=i*TAU/22;b.add(ms(S1(8,6),cm('#7a4a2a',.35),Math.sin(t)*.045,-.085+Math.cos(t)*.085,0,.0105))}b.add(ms(cylGeo(.004,.012,.05,6),cm('#b5382e'),0,-.225,0));h.add(b);return b}
/* الست مقلاية */
function makeMiq(){const pr=clothTex('salah',(g,w,h)=>{const R=rng(8);g.fillStyle='#2f7f6e';g.fillRect(0,0,w,h);for(let i=0;i<150;i++){const x=R()*w,y=R()*h,s=4+R()*4,c=['#2c5fa8','#5f9fdc','#1f4a86','#a8d4ee'][R()*4|0];for(const ox of[-w,0,w]){g.fillStyle='#8fd0a4';g.beginPath();g.ellipse(x+ox+s,y+s,s*.9,s*.35,.7,0,TAU);g.fill();g.fillStyle=c;for(let k=0;k<5;k++){g.beginPath();g.arc(x+ox+Math.cos(k*TAU/5)*s*.7,y+Math.sin(k*TAU/5)*s*.7,s*.5,0,TAU);g.fill()}g.fillStyle='#f4d675';g.beginPath();g.arc(x+ox,y,s*.35,0,TAU);g.fill()}}grain(g,w,h,6,R)},512,512);
 const g=makePerson({adult:1,scale:.74,wide:1.08,head:1.2,skin:'#e9bd98',hc:'#2a1a14',hair:'none',brow:-.1,topMat:pr,sleeve:cm('#2c5fa8'),robe:pr,pants:'#2f7f6e',shoe:'#1f3f6e'}),P=g.P,hd=P.head,tl=.52;hijab(hd,pr,cm('#1f4a86',.9));
 if(!GEO.cape){const c=GEO.cape=new THREE.LatheGeometry([[.118,.03],[.15,-.005],[.205,-.06],[.255,-.15],[.29,-.28],[.318,-.44],[.335,-.6],[.338,-.64]].map(q=>new THREE.Vector2(...q)).reverse(),44),a=c.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),z=a.getZ(i),y=a.getY(i),f=Math.max(0,-y-.12)*.055*Math.sin(Math.atan2(x,z)*11),r=Math.hypot(x,z)||1;a.setXYZ(i,x*(1+f/r),y,z*(1+f/r))}c.computeVertexNormals()}
 P.spine.add(ms(GEO.cape,pr,0,tl+.05,-.01,1.08,1,.9));const hm=ms(GEO.capeh||(GEO.capeh=new THREE.TorusGeometry(.34,.009,6,44)),cm('#2c5fa8'),0,tl-.59,-.01,1.08,.9,1);hm.rotation.x=Math.PI/2;P.spine.add(hm);for(const s of[-1,1]){hd.add(ms(S1(10,7),cm('#e79a86',.9),s*.07,.095,.108,.022,.016,.012));for(let i=0;i<3;i++){const l=ms(boxGeo(.003,.013,.003),cm('#17100c'),s*(.057+i*.007),.165-i*.003,.126-i*.004);l.rotation.z=-s*(.35+i*.3);hd.add(l)}}
 const pn=mkPan();pn.rotation.order='ZXY';pn.position.set(.05,.28,-.35);pn.rotation.set(-Math.PI/2-.12,0,-.62);P.spine.add(pn);const ph=mkPan();ph.position.set(0,-.4,.06);ph.rotation.set(Math.PI/2,0,0);ph.rotation.order='YXZ';ph.visible=false;P.aR.h.add(ph);g.panB=pn;g.panH=ph;g.sib=beads(P.aR.h);return g}
/* طاطا */
function makeTata(){const jk=clothTex('tataJ',(g,w,h)=>{g.fillStyle='#1d2b4f';g.fillRect(0,0,w,h);g.fillStyle='#c8302c';g.fillRect(0,h*.52,w,h*.1);g.fillStyle='#f4f1e6';g.fillRect(0,h*.5,w,h*.02);g.fillRect(0,h*.62,w,h*.02);g.fillRect(w-4,0,4,h);g.fillRect(0,0,4,h);grain(g,w,h,8,rng(2))}),g=makePerson({adult:1,scale:1.1,wide:.98,legs:.5,skin:'#9c6238',hc:'#17110e',hair:'bald',mus:1,brow:.06,serious:1,topMat:jk,sleeve:cm('#1d2b4f'),pants:'#1d2b4f',shoe:'#e8e4da'}),P=g.P,hd=P.head,w=cm('#f4f1e6',.8);
 for(const[A,s]of[[P.aL,1],[P.aR,-1]]){for(const o of[-.012,.012]){A.a.add(ms(boxGeo(.004,.2,.009),w,s*.047,-.24,o));A.e.add(ms(boxGeo(.004,.19,.009),w,s*.039,-.22,o))}}for(const[A,s]of[[P.lL,1],[P.lR,-1]])for(const o of[-.015,.015]){A.a.add(ms(boxGeo(.005,.4,.011),w,s*.08,-.45,o));A.n.add(ms(boxGeo(.005,.4,.011),w,s*.067,-.42,o))}P.spine.add(ms(boxGeo(.008,.42,.01),w,0,.05,.128));
 // طاقية نوم مقلّمة وشرّابة
 const st=['#3f7fb5','#f4f1e6'],cap=grp(0,.2,-.012);cap.rotation.x=-.12;hd.add(cap);cap.add(ms(GEO.band||(GEO.band=new THREE.TorusGeometry(.142,.026,10,30)),cm('#f4f1e6',1)));cap.children[0].rotation.x=Math.PI/2;let x=0,y=.0,z=0,a=0;g.cap=[];let par=cap;for(let i=0;i<9;i++){const r=.143*(1-i/10.2),n=grp(0,i?.042:0,0);n.rotation.set(i>2?-.14:0,0,i>2?.2:.03);const m=ms(cylGeo(r*.9,r*1.02,.064,22),cm(st[i%2],.95));n.add(m);par.add(n);par=n;g.cap.push(n)}par.add(ms(S1(14,10),cm('#c8302c',1),0,.06,0,.042));
 g.sib=beads(P.aR.h);const s=grp();s.add(ms(boxGeo(.1,.025,.27),cm('#c0392b'),0,0,.05),ms(boxGeo(.11,.045,.055),cm('#222'),0,.022,.08));s.position.set(0,-.1,.05);s.rotation.x=.9;P.aL.h.add(s);P.spine.add(ms(cylGeo(.155,.17,.2,26),cm('#1d2b4f'),0,-.05,0,1,1,.86));g.slip=s;s.visible=false;return g}
/* رفعت: بدلة رسمية وسكسوكة */
function mkR(){const nv='#1c2740',jk=cm(nv,.72),jl=cm('#141c30',.5),wh=cm('#f7f5ef',.8),hr='#1d1512';
 const g=makePerson({adult:1,scale:1.03,wide:1.02,skin:'#c8925f',hc:hr,hair:'none',brow:-.02,topMat:jk,sleeve:jk,pants:nv,serious:1,shoe:'#0f0d0d',legs:.44}),P=g.P,hd=P.head,tl=.52;
 // قميص وكرافة وياقة البدلة، ملزوقين ع انحناء الصدر
 const W2=1.02,R=y=>{const p=[[-.07,.136],[0,.142],[tl*.35,.128],[tl*.72,.15],[tl*.88,.142],[tl*.98,.085],[tl,.05]];for(let i=1;i<p.length;i++)if(y<=p[i][0]){const a=p[i-1],b=p[i],t=(y-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t}return .05};
 const patch=(rows,off,m)=>{const v=[],ix=[];rows.forEach(([y,l,r],i)=>{const N=8;for(let k=0;k<=N;k++){const x=l+(r-l)*k/N,q=R(y),rx=q*1.18*W2,rz=q*.82*W2,c=Math.sqrt(Math.max(0,1-(x/rx)**2));v.push(x,y,rz*c+off+(y>.36?.011*Math.min(1,(y-.36)/.06):0))}if(i)for(let k=0;k<N;k++){const a=(i-1)*(N+1)+k,b=a+N+1;ix.push(a,a+1,b,b,a+1,b+1)}});const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(v,3));b.setIndex(ix);b.computeVertexNormals();const M=new THREE.Mesh(b,m);M.castShadow=false;return M};
 const ds=(c,r)=>new THREE.MeshStandardMaterial({color:c,roughness:r,side:THREE.DoubleSide});
 const ys=[.14,.19,.24,.29,.34,.39,.43,.47,.495],hw=y=>.004+(y-.14)*.21;
 P.spine.add(patch(ys.map(y=>[y,-hw(y),hw(y)]),.004,ds('#f7f5ef',.8)));
 const tw=y=>y<.2?.006+(y-.14)*.3:.025-(y-.2)*.04;P.spine.add(patch(ys.slice(0,8).map(y=>[y,-tw(y),tw(y)]),.0075,ds('#8a1c2c',.45)));
 const kn=ms(S1(12,8),cm('#7a1626',.45),0,.462,.125,.02,.017,.013);P.spine.add(kn);
 for(const s of[-1,1]){const lp=y=>{const k=(y-.14)/.35;return hw(y)+.012+.05*Math.sin(Math.PI*Math.min(1,k*.82+.1))};P.spine.add(patch(ys.map(y=>{const a=hw(y)*s,b=lp(y)*s;return s>0?[y,a,b]:[y,b,a]}),.0095,ds('#131b2e',.42)));
  const c=ms(boxGeo(.052,.03,.012),wh,s*.034,.507,.07);c.rotation.set(-.55,s*.45,s*-.42);P.spine.add(c)}
 for(const y of[.1,.03])P.spine.add(ms(S1(10,8),cm('#0c101c',.3),.006,y,R(y)*.82*W2+.004,.0095,.0095,.005));
 const pk=ms(boxGeo(.042,.02,.006),wh,.088,.335,.098);pk.rotation.set(-.1,.62,.08);P.spine.add(pk);
 P.spine.add(ms(cylGeo(.1405,.172,.24,30),jk,0,-.035,0,1.2,1,.86));
 for(const A of[P.aL,P.aR])A.h.add(ms(cylGeo(.037,.037,.03,16),wh,0,.012,0));
 // سكسوكة: شنب رفيع نازل ع الجوانب وموصول بذقن
 const H=cm(hr,.95);for(const s of[-1,1]){const m=ms(S1(12,8),H,s*.021,.0935,.1385,.026,.0085,.011);m.rotation.z=s*-.2;const d=ms(G1(.0075,.034),H,s*.046,.067,.117);d.rotation.z=s*.12;hd.add(m,d)}
 hd.add(ms(S1(18,12),H,0,.019,.094,.045,.03,.034),ms(S1(10,8),H,0,.05,.122,.009,.008,.007),ms(S1(14,10),H,0,.0,.098,.024,.024,.022));
 // صلعة لامعة، وحواجب أتخن
 hd.add(ms(S1(26,18),cm('#cd9966',.34),0,.151,-.004,.1285,.139,.135));
 for(const s of[-1,1]){const b=ms(boxGeo(.054,.009,.012),H,s*.048,.181,.121);b.rotation.z=s*-.06;hd.add(b)}
 return g}

function makeKid(i){if(KIDS[i].build)return mkR();const d=KIDS[i],th=d.top==='thobe',sb=d.top==='sobha',m=sb?clothTex('sobhaD',(g,w,h)=>{g.fillStyle='#20242e';g.fillRect(0,0,w,h);for(const x of[-32,w/2-32,w-32])tatreez(g,x,20,64,h-90,'#7c2f4a');tatreez(g,0,h-62,w,56,'#8d93a3');grain(g,w,h,8,rng(4))},512,512):th?thobe(3,d.c2,d.c1):kidTop(d),p=makePerson({...d,topMat:m,sleeve:th?cm(d.c2):d.slv?cm(d.slv,.95):d.top==='hoodie'?m:cm(d.c1),robe:sb?m:th?thobe(3):0,bare:d.top==='stripe'||d.top==='plain',hood:d.top==='hoodie',skirt:d.top==='dots'?m:0});p.kid=i;if(d.farwa)farwa(p);if(sb)sobha(p);return p}

const thobe=(k,base,col)=>clothTex('thobe'+k,(g,w,h)=>{const R=rng(9);g.fillStyle=base;g.fillRect(0,0,w,h);tatreez(g,0,h-100,w,70,col);tatreez(g,0,h-40,w,34,col);for(let i=0;i<=4;i++)tatreez(g,i*w/4-32,0,64,h-110,i%2?'#d99a2b':col);grain(g,w,h,10,R)},512,512);
const GDEF={
 samhan:()=>makeRider(),
 akh:()=>makePerson({adult:1,scale:1.02,wide:1,skin:'#b07648',hc:'#1d150f',hair:'agal',beard:1,frown:1,brow:.25,c1:'#5a6b3a',robe:cm('#4a4a3e'),pants:'#3a3a30',shoe:'#2a1e14'}),
 baba:()=>makePerson({adult:1,scale:1,wide:1.14,skin:'#b98458',hc:'#2a1d16',hair:'short',mus:1,frown:1,brow:.3,c1:'#6f8fb0',pants:'#3a3a40',shoe:'#2a1a10',belly:1}),
 baba2:()=>makePerson({adult:1,scale:1.04,wide:1.02,skin:'#d2a27a',hc:'#5a5550',hair:'bald',mus:1,beard:1,glasses:1,frown:1,brow:.25,c1:'#c9b89a',pants:'#4a3a2a',shoe:'#1a1410'}),
 mama:()=>makePerson({adult:1,scale:.95,wide:1.12,skin:'#d9a882',hc:'#333',hair:'scarf',scarfMat:cm('#2f5a7a'),frown:1,brow:.25,c1:'#3a2a3a',robe:cm('#3a2a3a'),pants:'#3a2a3a',shoe:'#222'}),
 mama2:()=>makePerson({adult:1,scale:.97,wide:1.1,skin:'#c48d62',hc:'#333',hair:'scarf',scarfMat:cm('#ece6da'),frown:1,brow:.3,c1:'#6a3a2a',robe:cm('#6a3a2a'),pants:'#6a3a2a',shoe:'#3a2418'}),
 abu:()=>makePerson({adult:1,scale:.98,wide:1.16,skin:'#c08a5f',hc:'#efece4',hair:'agal',mus:1,beard:1,frown:1,brow:.3,c1:'#4f5b3a',robe:cm('#ddd2b8'),pants:'#ddd2b8',shoe:'#4a3018'}),
 abd:()=>makePerson({adult:1,scale:1.05,wide:1,skin:'#c08556',hc:'#17100d',hair:'short',beard:1,frown:1,brow:.26,c1:'#2f6b8f',pants:'#2b3a55',shoe:'#e8e4da'}),
 kan:()=>makePerson({adult:1,scale:.97,wide:1.06,skin:'#e0b08a',hc:'#333',hair:'scarf',scarfMat:cm('#d98a9a'),frown:1,brow:.2,c1:'#5a3f7a',robe:cm('#5a3f7a'),pants:'#5a3f7a',shoe:'#c0392b'}),
 um:()=>makePerson({adult:1,scale:.9,wide:1.25,skin:'#cf9d76',hc:'#ddd8cf',hair:'scarf',frown:1,brow:.25,topMat:thobe(1,'#1b1719','#c4242f'),sleeve:cm('#1b1719'),robe:thobe(1),pants:'#1b1719',shoe:'#6b3a2a'}),
 hajj:()=>makePerson({adult:1,scale:1,wide:1.12,skin:'#bf8558',hc:'#e4e0d8',hair:'agal',mus:1,frown:1,brow:.3,c1:'#4a4036',robe:cm('#b8ad96'),pants:'#b8ad96',shoe:'#3a2a1c'}),
 natoor:()=>makePerson({adult:1,scale:1.02,wide:1.05,skin:'#a8703f',hc:'#1c1512',hair:'agal',kufMat:MAT.kufRed,mus:1,frown:1,brow:.3,c1:'#4d5a3a',pants:'#3a3a32',shoe:'#2a1c12'}),
 mukhtar:()=>makePerson({adult:1,scale:1.04,wide:1.35,skin:'#c88f62',hc:'#cfc9bf',hair:'agal',mus:1,beard:1,frown:1,brow:.32,c1:'#23262e',robe:cm('#e9e4d6'),pants:'#e9e4d6',shoe:'#1c1410'}),
 man1:()=>makePerson({adult:1,scale:1.02,wide:1.3,skin:'#c98f63',hc:'#1c1512',hair:'bald',mus:1,bare:1,frown:1,brow:.3,c1:'#f2efe8',sleeve:cm('#f2efe8'),pants:'#4a6fa0',shoe:'#8a5a34'}),
 man2:()=>makePerson({adult:1,scale:1.05,wide:1.05,skin:'#b97c4e',hc:'#241813',hair:'short',beard:1,mus:1,frown:1,brow:.3,c1:'#6b2f2f',pants:'#2b2f3a',shoe:'#222'}),
 man3:()=>makePerson({adult:1,scale:.97,wide:1.15,skin:'#cc9468',hc:'#d8d3ca',hair:'taq',mus:1,beard:1,frown:1,brow:.3,c1:'#d9d2c0',robe:cm('#d9d2c0'),pants:'#d9d2c0',shoe:'#5a3a22'}),
 samir:()=>makePerson({adult:1,scale:1.03,wide:1.2,skin:'#c98d60',hc:'#17110e',hair:'short',mus:1,frown:1,brow:.32,c1:'#1f55a8',pants:'#1b2a44',shoe:'#e8e4da'}),
 mudir:()=>makePerson({adult:1,scale:1.04,wide:1.3,skin:'#cf9a6f',hc:'#3a332e',hair:'bald',mus:1,frown:1,brow:.34,glasses:1,tie:'#8f1d2c',c1:'#2b2f3a',pants:'#23262f',shoe:'#111'}),
 ustaz:()=>makePerson({adult:1,scale:1.05,wide:1.04,skin:'#c48f64',hc:'#2a201a',hair:'short',mus:1,frown:1,brow:.28,glasses:1,tie:'#2f5f3f',c1:'#e9e4d4',pants:'#5a4a38',shoe:'#3a2417'}),
 miss:()=>makePerson({adult:1,scale:.97,wide:1.08,skin:'#dcae86',hc:'#333',hair:'scarf',scarfMat:cm('#3f6f8f'),frown:1,brow:.22,glasses:1,c1:'#8a4a5c',robe:cm('#4a2f3c'),pants:'#4a2f3c',shoe:'#222'}),
 um3:()=>makePerson({adult:1,scale:.92,wide:1.32,skin:'#b98258',hc:'#ddd8cf',hair:'scarf',scarfMat:cm('#1f1c20',.95),frown:1,brow:.3,topMat:thobe(5,'#f0e6d0','#8f1d2c'),sleeve:cm('#f0e6d0'),robe:thobe(5),pants:'#f0e6d0',shoe:'#5a3524'}),
 fathi:()=>makePerson({adult:1,scale:1.0,wide:1.36,belly:1,skin:'#cf9a70',hc:'#4a423c',hair:'bald',mus:1,frown:1,brow:.3,c1:'#d9e3ea',sleeve:cm('#d9e3ea'),bare:1,pants:'#5a5548',shoe:'#6b4a2c'}),
 um5:()=>{const g=makePerson({adult:1,scale:.84,wide:1.22,skin:'#b57f57',hc:'#f0ece4',hair:'scarf',scarfMat:cm('#f3efe6',.95),frown:1,brow:.3,topMat:thobe(6,'#4a1526','#e0b040'),sleeve:cm('#4a1526'),robe:thobe(6),pants:'#4a1526',shoe:'#3a2a1c'}),P=g.P,ap=cm('#efe7d4',.95);P.spine.add(ms(boxGeo(.26,.3,.012),ap,0,.1,.135),ms(boxGeo(.36,.03,.2),ap,0,.0,.04));for(const s of[-1,1])for(let i=0;i<2;i++){const w=ms(boxGeo(.04,.004,.004),cm('#8f5f3e'),s*.058,.098-i*.016,.131);w.rotation.z=s*(.5-i*.2);P.head.add(w)}for(const h of[P.aL.h,P.aR.h])h.add(ms(S1(8,6),cm('#f7f1e0',1),0,-.03,.03,.03,.04,.016));g.baker=1;return g},
 um4:()=>makeMiq(), tata:()=>makeTata(),
 um2:()=>makePerson({adult:1,scale:.93,wide:1.3,skin:'#d8a47c',hc:'#333',hair:'scarf',scarfMat:cm('#7a4f8c'),frown:1,brow:.28,topMat:thobe(2,'#23406b','#e8c15a'),sleeve:cm('#23406b'),robe:thobe(2),pants:'#23406b',shoe:'#333'}),
 dog:()=>makeDog('#b98b56','#5a3d22'), dog2:()=>makeDog('#3a332e','#b5895a')};
/* غنم وماعز وسخول */
function makeSheep(goat,kid){const g=grp(),s=kid?.6:1,wool=goat?cm(kid?'#4a3a30':'#2a2420',.95):cm(kid?'#f7f3ea':'#e8e1cf',1),face=cm(goat?'#3a2e26':'#2a2220',.8),leg=cm(goat?'#3a2e26':'#3a3230',.8),b=grp(0,.42*s,0);g.add(b);
 b.add(ms(S1(14,10),wool,0,0,0,.24*s,.2*s,.36*s));if(!goat)for(let i=0;i<7;i++)b.add(ms(S1(8,6),wool,(i%2?.1:-.1)*s,.12*s,(-.25+i*.08)*s,.11*s));
 const h=grp(0,.12*s,.33*s);b.add(h);h.add(ms(S1(10,8),face,0,0,.08*s,.08*s,.09*s,.14*s));for(const e of[-1,1]){const ear=ms(S1(6,4),face,e*.09*s,.02*s,.02*s,.06*s,.02*s,.03*s);ear.rotation.z=e*.5;h.add(ear);if(goat&&!kid){const hr=ms(cylGeo(.004,.015,.14,5),cm('#8a7a60'),e*.04*s,.11*s,-.02*s);hr.rotation.x=-.6;h.add(hr)}h.add(ms(S1(6,5),cm('#111',.2),e*.05*s,.03*s,.15*s,.014*s))}
 const L=[];for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]]){const l=grp(x*.12*s,.3*s,z*.2*s);l.add(ms(cylGeo(.028*s,.022*s,.3*s,6),leg,0,-.15*s,0));g.add(l);L.push(l)}
 g.traverse(o=>{if(o.isMesh)o.castShadow=true});g.sheep={b,h,L,kid};return g}
function makeRider(){const p=makePerson({adult:1,scale:1,wide:1.05,skin:'#a66d42',hc:'#e9e4da',hair:'agal',mus:1,beard:1,frown:1,brow:.3,c1:'#6b5a44',robe:cm('#d8cdb4'),pants:'#d8cdb4',shoe:'#3a2a1c'}),d=makeDonkey();p.add(d);p.P.hipY+=.32;p.ride=d;return p}
function makeGuard(kind){const g=GDEF[kind]();g.kind=kind;if(g.P){const h=g.P.aR.h;
  if(kind==='um'||kind==='hajj'||kind==='mukhtar'||kind==='mudir'||kind==='um5'||kind==='abu'||kind==='baba'||kind==='baba2'||kind==='samhan'||kind==='akh'){const s=ms(cylGeo(.016,.02,.95,8),cm('#6b4526'),0,-.78,0);h.add(s);g.stick=s;if(kind==='um5')s.add(ms(boxGeo(.17,.2,.014),cm('#55565a',.5,{metalness:.5}),0,-.5,0))}
  if(kind==='um2'||kind==='um'||kind==='um3'){const s=grp();s.add(ms(boxGeo(.09,.025,.24),cm('#c0392b'),0,0,.05),ms(boxGeo(.1,.04,.05),cm('#222'),0,.02,.08));g.P.aL.h.add(s);g.slip=s}
  if(kind==='natoor'){const t=ms(cylGeo(.028,.022,.17,10),cm('#222',.4),0,-.02,.02);t.rotation.x=1.5;h.add(t);const L=new THREE.SpotLight('#ffe7b0',260,24,.4,.5,1.3);L.position.set(0,0,.1);const tg=grp(0,-.9,6);h.add(L,tg);L.target=tg;g.torch=L;const cone=new THREE.Mesh(new THREE.ConeGeometry(2.6,7.5,24,1,true).translate(0,-3.75,0),new THREE.MeshBasicMaterial({color:'#ffe2a0',transparent:true,opacity:.1,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));cone.position.set(0,1.15,.35);cone.rotation.x=-Math.PI/2-.0+.1;g.add(cone);g.cone=cone}}
 return g}

/* ---- الحيوانات ---- */
function makeDog(c,c2){const g=grp(),m=cm(c,.95),d=cm(c2,.95),b=grp(0,.46,0);g.add(b);const t=ms(G1(.13,.42),m);t.rotation.x=Math.PI/2;b.add(t,ms(S1(),d,0,.05,-.05,.125,.1,.24));const hd=grp(0,.2,.36);b.add(hd);hd.add(ms(S1(),m,0,.04,0,.105,.1,.12),ms(G1(.045,.08),m,0,.0,.12),ms(S1(8,6),cm('#111',.3),0,.02,.205,.022));hd.children[1].rotation.x=Math.PI/2;for(const s of[-1,1]){const e=ms(S1(10,8),d,s*.085,.1,-.02,.022,.075,.04);e.rotation.z=s*-.5;hd.add(e,ms(S1(6,5),cm('#1a0f08',.2),s*.045,.07,.09,.015))}const tl=grp(0,.08,-.33);const tt=ms(G1(.026,.26),d,0,.12,-.07);tt.rotation.x=-.6;tl.add(tt);b.add(tl);const legs=[];for(const z of[.22,-.22])for(const s of[-1,1]){const l=grp(s*.085,-.04,z);l.add(ms(G1(.036,.32),m,0,-.2,0),ms(S1(8,6),d,0,-.39,.02,.045,.03,.06));b.add(l);legs.push(l)}Object.assign(g,{dog:{b,hd,tl,legs},ph:0});return g}
function animDog(g,sp,dt,sleep,t){const D=g.dog;g.ph+=sp*dt*5.2;const A=clamp(sp*.22,0,.95);D.legs.forEach((l,i)=>{l.rotation.x=sleep?-1.35:Math.sin(g.ph+[0,Math.PI,Math.PI*.8,-.2][i])*A});D.b.position.y+=((sleep?.16:.46+Math.abs(Math.sin(g.ph))*A*.06)-D.b.position.y)*Math.min(1,dt*8);D.tl.rotation.z=sleep?0:Math.sin(t*(sp>2?22:7))*.45;D.hd.rotation.x=sleep?.5:0}
function makeBird(kind){const g=grp(),ge=kind==='goose',c=cm(ge?'#f4f1ea':kind==='hen2'?'#3b3230':'#a8552c',.95),k=ge?1.55:1;const b=grp(0,.2*k,0);g.add(b);b.add(ms(S1(),c,0,0,0,.1*k,.1*k,.145*k));const tl=ms(S1(),c,0,.07*k,-.13*k,.05*k,.085*k,.05*k);tl.rotation.x=-.5;b.add(tl);const n=grp(0,.05*k,.1*k);b.add(n);const H=ge?.3:.11;n.add(ms(G1(.03*k,H),c,0,H*.5,.01),ms(S1(10,8),c,0,H+.04,.02,.045*k));const bk=ms(cylGeo(.002,.018*k,.06*k,6),cm('#e69a25'),0,H+.035,.05*k);bk.rotation.x=Math.PI/2;n.add(bk);for(const s of[-1,1])n.add(ms(S1(6,5),cm('#111',.2),s*.035*k,H+.055,.045*k,.008*k));if(!ge)n.add(ms(S1(8,6),cm('#c8201f'),0,H+.095,.015,.012,.032,.035));const w=[];for(const s of[-1,1]){const x=ms(S1(),cm(ge?'#dedad0':'#7c3c1e',.95),s*.095*k,.01,-.02,.02*k,.07*k,.11*k);b.add(x);w.push(x);const l=ms(cylGeo(.009,.009,.13*k,5),cm('#d98a22'),s*.045*k,0,0);g.add(l)}Object.assign(g,{bird:{b,n,w},ph:Math.random()*9});return g}
function makeDonkey(){const g=grp(),m=cm('#85796c',1),d=cm('#4e443b',1),l=cm('#d8d0c2',1),b=ms(G1(.25,.62),m,0,.9,0);b.rotation.x=Math.PI/2;g.add(b,ms(S1(),l,0,.78,0,.2,.16,.4));const n=ms(G1(.12,.36),m,0,1.18,.52);n.rotation.x=.65;g.add(n);const h=grp(0,1.42,.7);g.add(h);const f=ms(G1(.095,.2),m,0,-.02,.1);f.rotation.x=1.1;h.add(f,ms(S1(),l,0,-.1,.25,.08,.075,.08));for(const s of[-1,1]){const e=ms(S1(10,8),d,s*.08,.2,-.04,.033,.16,.03);e.rotation.z=s*-.25;h.add(e,ms(S1(6,5),cm('#111',.2),s*.085,.05,.09,.02));for(const z of[.36,-.36])g.add(ms(G1(.055,.6),m,s*.14,.36,z),ms(cylGeo(.06,.07,.07),d,s*.14,0,z))}const mn=ms(boxGeo(.05,.14,.5),d,0,1.28,.46);mn.rotation.x=-.9;g.add(mn);const sd=ms(S1(),MAT.rug,0,1.05,-.02,.3,.14,.34);g.add(sd);g.donkey=h;return g}

/* ---- الحركة ----  s:{sp,cr,air,climb,act,carry,nap,sit} */
function animPerson(g,s,dt,t){const p=g.P,k=Math.min(1,dt*12),sp=s.sp||0;g.ph+=sp*dt*(g.adult?3.5:4.3)/(s.cr?.75:1);const ph=g.ph,run=clamp((sp-2.2)/2.6,0,1),A=sp<.15?0:lerp(.5,.98,run)*(s.cr?.75:1)*(g.robe?.55:1);
 g.crA+=((s.cr?1:0)-g.crA)*k;const c=g.crA,S=Math.sin(ph),C=Math.cos(ph),q=(o,a,v)=>{o.rotation[a]+=(v-o.rotation[a])*k};
 const idle=sp<.15,br=Math.sin(t*1.9+(g.kid||0))*.02;let hy=p.hipY-c*.3*(g.adult?1.2:1)+(idle?0:Math.abs(C)*lerp(.02,.055,run)-.02);
 let lL=-S*A,lR=S*A,nL=Math.max(0,C)*A*1.45+.06,nR=Math.max(0,-C)*A*1.45+.06,aL=S*A*.95,aR=-S*A*.95,eL=-.25-run*1.15,eR=eL,sx=.04+run*.22+c*.55,hx=-run*.12-c*.45,zL=.1,zR=-.1;
 lL-=c*1.15;lR-=c*1.15;nL+=c*1.75;nR+=c*1.75;
 let wL=0,wR=0;if(g.o.wobble){const j=idle?Math.sin(t*2.3)*.05:1;if(idle){wL=j;wR=j;nL+=Math.max(0,Math.sin(t*2.3))*.28;nR+=Math.max(0,-Math.sin(t*2.3))*.28}else{wL=.1+Math.sin(ph*2)*.2;wR=-.1+Math.sin(ph*2+1.3)*.2;nL*=1.35;nR*=1.35;aL*=1.25;aR*=1.25;sx+=Math.sin(ph*2)*.05}}
 if(idle&&c<.3){aL=br;aR=-br;sx+=br}
 if(s.air){lL=-.9;nL=1.1;lR=.25;nR=.7;aL=-1.9;aR=-1.6;zL=.5;zR=-.5;eL=eR=-.5}
 if(s.climb){const w=Math.sin(t*13);aL=-2.6+w*.4;aR=-2.6-w*.4;eL=-.5-w*.4;eR=-.5+w*.4;lL=-.9-w*.5;lR=-.9+w*.5;nL=1.3;nR=1.3;sx=.1}
 if(s.act==='pick'){aL=-2.2+Math.sin(t*14)*.15;aR=-2.4-Math.sin(t*14)*.15;eL=eR=-.5;hx=-.35}
 if(s.act==='throw'){aR=-2.9+(s.actT||0)*3.2;eR=-.6;sx=-.15+(s.actT||0)*.5}
 if(s.act==='ring'){aR=-1.5;eR=-.1}
 if(s.act==='wave'){aR=-2.7;zR=-.35+Math.sin(t*11)*.35;eR=-.4}
 if(s.act==='caught'&&g.cold){hx=.04;sx=0;aL=aR=.04}else if(s.act==='caught'){hy=.14;lL=-1.35+Math.sin(t*9)*.12;lR=-1.35-Math.sin(t*9)*.12;nL=.55;nR=.55;aL=-1.75;aR=-1.75;eL=eR=-2.0;zL=-.22;zR=.22;sx=.22+Math.sin(t*11)*.04;hx=.42}
 if(s.act==='write'){aR=-2.35+Math.sin(t*5)*.12;zR=-.15+Math.sin(t*3.1)*.22;eR=-.45+Math.sin(t*6.3)*.12;aL=-.15;hx=-.12}
 if(s.act==='whack'){aR=-1.75+Math.sin(t*15)*1.25;eR=-.25;sx=.2;zR=-.15}
 if(s.act==='slap'){aL=-1.75+Math.sin(t*15)*1.25;eL=-.3;sx=.2;zL=.1}
 if(s.act==='hurt'){const w=Math.sin(t*9);aL=aR=-2.55;zL=-.35;zR=.35;eL=eR=-1.75;hx=.5;sx=.3+w*.06;lL=-.25+w*.12;lR=.2-w*.12;nL=.5;nR=.35;hy-=.07}
 if(s.act==='cheer'){const j=Math.abs(Math.sin(t*6+(g.kid||0)));hy+=j*.16;aL=aR=-2.7;zL=.3;zR=-.3;eL=eR=-.3*j;lL=lR=-j*.2;nL=nR=j*.5}
 if(s.act==='angry'){aR=-2.4+Math.sin(t*15)*.45;eR=-.5;aL=-.5;eL=-1.4;sx=.12}
 if(s.sit){hy=s.sit===2?.5/(g.o.scale||1)+.02:p.hipY-p.L*.95;lL=lR=-1.45;nL=nR=1.45;aL=aR=-.5;eL=eR=-.7;sx=.1;if(s.nap){hx=.5+Math.sin(t*1.4)*.08;sx=.2}}
 if(g.ride){hy=p.hipY;lL=lR=-.3;nL=nR=.5;zL=.3;zR=-.3;sx=.05}
 if(g.baker){g.stick.visible=!s.sit;if(s.sit){const k=Math.sin(t*4.2);aL=aR=-.95+k*.12;eL=eR=-.75-k*.25;sx=.28+k*.07;hx=.12}}
 if(g.sib&&s.act!=='whack'&&s.act!=='angry'&&s.act!=='throw'&&s.act!=='hurt'&&!s.climb){aR=-.75+Math.sin(t*2.2)*.05;eR=-1.15+Math.sin(t*4.4)*.06}if(g.cap)for(let i=3;i<g.cap.length;i++)g.cap[i].rotation.z=.2+Math.sin(t*3+i*.5)*.03*(1+sp)
 if(g.stick&&!s.sit&&s.act!=='angry'&&s.act!=='throw'&&s.act!=='whack'&&!s.climb&&s.act!=='hurt'){aR=-.35+S*A*.3;eR=-.45;g.stick.rotation.x=.75-.0}
 if(g.torch&&!s.sit){aR=-1.15;eR=-.4;}
 if(g.adult&&g.robe&&g.kind==='um')sx+=.16;
 p.hips.position.y+=(hy-p.hips.position.y)*k;p.hips.position.z+=((c*-.1)-p.hips.position.z)*k;
 q(p.lL.a,'x',lL);q(p.lR.a,'x',lR);q(p.lL.a,'z',wL);q(p.lR.a,'z',wR);q(p.lL.n,'z',-wL*1.5);q(p.lR.n,'z',-wR*1.5);q(p.lL.n,'x',nL);q(p.lR.n,'x',nR);q(p.lL.f,'x',-(lL+nL)*.6);q(p.lR.f,'x',-(lR+nR)*.6);
 q(p.aL.a,'x',aL);q(p.aR.a,'x',aR);q(p.aL.a,'z',zL);q(p.aR.a,'z',zR);q(p.aL.e,'x',eL);q(p.aR.e,'x',eR);q(p.spine,'x',sx);q(p.head,'x',hx);
 p.spine.rotation.y=idle?0:S*A*.16;p.head.rotation.y=-p.spine.rotation.y+(idle&&!s.act?Math.sin(t*.7+(g.kid||0)*2)*.25:0);p.hips.rotation.z=idle?0:C*A*.05;
 if(g.robe){g.robe.rotation.x=idle?0:S*.05;g.robe.scale.z=.92*(1+A*.35)*(g.o.wide||1);g.robe.scale.y=1-c*.35}
 if(g.tears)for(const q of g.tears){q.visible=s.act==='caught';if(q.visible){const k=(t*1.6+q.i*.5+(q.s>0?.2:0))%1;q.position.set(q.s*(.052+k*.03),.125-k*.1,.136-k*.02)}}if(g.coat)for(const c of g.coat){c.scale.y=(c.by||1)-g.crA*.32-(s.act==='caught'||s.sit?.45:0)}
 if(g.sway)for(const b of g.sway)b.rotation.x=-sp*.14+Math.sin(ph*2)*.12*Math.min(1,sp);
 p.sack.visible=!!s.carry;if(s.carry)p.sack.scale.setScalar(.75+Math.min(s.carry,6)*.09)}

/* ---- لافتات فوق الراس ---- */
function makeLabel(){const c=document.createElement('canvas');c.width=512;c.height=128;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthTest:false,fog:false,toneMapped:false}));s.renderOrder=20;s.last='';s.set=(txt,st='name')=>{const k=txt+st;if(s.last===k)return;s.last=k;s.visible=!!txt;if(!txt)return;const g=c.getContext('2d');g.clearRect(0,0,512,128);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${st==='name'?44:st==='mark'?110:46}px Cairo,Tahoma,sans-serif`;const w=Math.min(500,g.measureText(txt).width+56);if(st==='say'){g.fillStyle='#fffaf0';g.beginPath();g.roundRect(256-w/2,10,w,86,30);g.fill();g.beginPath();g.moveTo(240,94);g.lineTo(256,122);g.lineTo(274,94);g.fill();g.fillStyle='#2a1518';g.fillText(txt,256,54,470)}else{g.lineWidth=st==='mark'?18:9;g.strokeStyle='rgba(25,10,12,.85)';g.lineJoin='round';g.strokeText(txt,256,64,490);g.fillStyle=st==='mark'?(txt==='!'?'#ff4a2e':'#ffd23c'):st==='bell'?'#ffd23c':'#fff';g.fillText(txt,256,64,490)}t.needsUpdate=true};s.scale.set(1.7,.425,1);s.visible=false;return s}
