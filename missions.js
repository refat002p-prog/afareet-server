'use strict';
/* المهمات: كل وحدة إلها خريطتها وبيوتها وناسها */
function pat(w,key,scale,tint,al){const g=w.g,p=g.createPattern(MAT[key].map.image,'repeat');p.setTransform(new DOMMatrix().scale(scale/512));return p}
function road(w,pts,wd,st){const g=w.g;g.lineCap=g.lineJoin='round';g.lineWidth=wd;g.strokeStyle=st;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()}
function patches(w,x0,z0,x1,z1,n,cols,r,al=.3){const g=w.g,R=w.R;for(let i=0;i<n;i++){g.globalAlpha=al*(.4+R()*.6);g.fillStyle=cols[R()*cols.length|0];g.beginPath();g.ellipse(lerp(x0,x1,R()),lerp(z0,z1,R()),r*(.3+R()),r*(.2+R()*.6),R()*3,0,TAU);g.fill()}g.globalAlpha=1}
const DOORC=['#2f6b50','#2b5d86','#7a3524','#3f6f7d','#6b4a2a','#86702e'];
const L_ALL=["تعال يا ولد!", "يلعن أبوكم!", "يا ولاد يا عفاريت!", "ألعن اللي طركك!", "واحد مصرمج!", "عزا بوهدك!", "سنحك!"];
const L_UM=[...L_ALL,...L_ALL,...["ولك يا مقصوف الرقبة!", "يا قليل التربية!", "استنى عليّ بالشبشب!", "برتقالاتي يا حرامي!", "يا وجه النحس!", "يا مصخّم يا ملطّم!", "والله لأقول لإمك!", "يا هامل يا ابن الهامل!", "يكسر إيديك يا أزعر!", "تعال ولك يا جحش!"]],
 L_UM2=[...L_ALL,...L_ALL,...["ما إلك أهل يربّوك؟!", "يا قليل الحيا!", "خذ هالشبشب بوجهك!", "يا وجه القرد!", "فزّعت الولد يا حيوان!", "والله لأقول لستّك!", "يا هامل! يا داشر!", "ولك يا مقصوف الرقبة!"]],
 L_MAN=[...L_ALL,...L_ALL,...["ولك يا أزعر!", "يا ابن الهامل!", "وقّف ولك يا حمار!", "يا قليل الأصل!", "بكسّر راسك!", "يا داشر يا صايع!", "والله لأعلّقك من ذانك!", "عرفتك ابن مين يا تيس!", "يا وجه البومة!", "كل يوم هالقصة يا بهايم؟!"]],
 L_NAT=[...L_ALL,...L_ALL,...["يا حرامي البطيخ!", "وقّف ولك يا ثور!", "بطّيخي يا واوي!", "والله لأشلخك كف!", "يا أزعر يا صايع!", "يا جحش الليل!", "بفلّت عليك عنتر!"]],
 L_MUK=[...L_ALL,...L_ALL,...["أنا المختار ولك يا تيس!", "يا أزعر الحارة!", "امسكوا هالجحش!", "داري مش سيرك يا قرد!", "بحبسك مع الوز!", "والله لأفضحك بالجامع!", "يا قليل التربية!", "يا وجه النحس!"]],
 L_GOT=["مسكتك يا عفريت!", "وقعت يا جحش!", "تعال ع أبوك يا أزعر!", "وين بدك تهرب يا قرد؟!"],
 L_LOST=["وين راح هالجحش؟", "بمسكك يا أزعر بمسكك!", "هالولد جنّي!"];

const L_UP=["انزل عن السطح ولك!", "طالعلك طالعلك!", "لو بتطلع ع القمر بلحقك!"],L_STK=["خذلك هالعصاي!", "العصاي لمين عصى!"];
const L_SMR=[...L_ALL,"سيارتي يا ولاد!", "مين نفّس العجال؟!", "لسا عليها أقساط!", "بدفّعكم حقها!", "ابعدوا عن السيارة!", "والله لأنفّس راسك!","سيارتي يا ولاد!", "مين نفّس العجال؟!", "لسا عليها أقساط!", "بدفّعكم حقها!", "ابعدوا عن السيارة!", "والله لأنفّس راسك!",'ولك يا أزعر!','وقّف ولك يا حمار!'];
const L_TCH=[...L_ALL,"مين رمى الطبشورة؟!", "شفتك يا أزعر!", "سكوت يا أولاد!", "اطلع برّا الصف!", "بدي ولي أمرك بكرة!", "اللي رمى يوقف لحاله!","ارجعوا ع صفوفكم!"],L_MDR=[...L_ALL,"مين دق الباب؟!", "ع الإدارة قدّامي!", "ارجعوا ع صفوفكم!", "بدي ولي أمرك بكرة!", "شفتك يا أزعر!", "يا قليل التربية!", "يا وجه النحس!"];
const L_HEN=[...L_ALL,"جاجاتي يا حرامية!", "رجّع الجاجة ولك!", "يا واوي يا حرامي الجاج!", "والله لأنتف ريشك!", "هاي الجاجة بتبيض!", "حط الجاجة من إيدك!", "جاجاتي يا حرامية!", "رجّع الجاجة ولك!", "يا واوي يا حرامي الجاج!", "والله لأنتف ريشك!",'ولك يا مقصوف الرقبة!','يا وجه النحس!'];
const L_FTH=[...L_ALL,"وين رايح بالشيبس ولك؟!", "رجّع البوظة يا حرامي!", "هاي بقالة مش سبيل!", "وقّف ولك ما حاسبت!", "بدي أوزنك ع الميزان!", "حسابك صار بالدفتر!", "وين رايح بالشيبس ولك؟!", "رجّع البوظة يا حرامي!", "هاي بقالة مش سبيل!", "وقّف ولك ما حاسبت!", "بدي أوزنك ع الميزان!", "حسابك صار بالدفتر!",'ولك يا أزعر!'],L_ADM=["أبوك عاطف!", "أبوك عاطف!", "بدي ماما!", "والله لأقول لأمي!"];
const L_MIQ=[...L_ALL,"المعمول لسا سخن يا حرامية!", "تعال ذوق المقلاية!", "بقليك زي البيضة!", "رجّع المعمول!", "مين بالمطبخ؟!", "المعمول لسا سخن يا حرامية!", "تعال ذوق المقلاية!", "بقليك زي البيضة!", "رجّع المعمول!",'يا مصخّم يا ملطّم!'],L_PAN=["تعال ذوق المقلاية!", "بقليك زي البيضة!"],L_TAT=["مين ورايي؟!", "شفتك بتتحرك!", "خذ هالشبشب!", "مين نكزني؟!", "حدا ماشي وراي؟", "روحوا ع داركم!"],L_SOB=["عادي، عادي.","كنت متوقعة هالإشي."];
const L_TAB=[...L_ALL,"ريته سم الهاري!","ريته سم الهاري ع قلبك!","خبزي يا حرامية، خبزي!","الله يقطع هالإيد!","تعال ذوق المقحار!","من الفجر وأنا بعجن ولك!","يا مشحّر يا مسخّم!","بخبزك مع الرغيف!","روح خلّي أمك تخبزلك!","يا قليلين الأصل والتربية!","ريته سم الهاري!","ريته سم الهاري ع قلبك!","خبزي يا حرامية، خبزي!","الله يقطع هالإيد!","تعال ذوق المقحار!","من الفجر وأنا بعجن ولك!","يا مشحّر يا مسخّم!","بخبزك مع الرغيف!","روح خلّي أمك تخبزلك!","يا قليلين الأصل والتربية!",'ريته سم الهاري!'];
const L_CALL=["هيهم هون! الحقوهم!","لفّوا عليهم من ورا!"],L_ABU=[...L_ALL,"يا أم العبد! هاتي العصاي!","وينك يا عبد؟ الحقهم!","والله لأكسّر العصاي عليكم!","ولك يا أزعر!"],L_ABD=[...L_ALL,"يابا هيهم هون!","سكّرت عليكم الطريق!","وين بدك تهرب مني ولك؟!","ولك يا أزعر!"],L_KAN=[...L_ALL,"يا عمتي! الولاد بالحوش!","الغسيل لسا مبلول ولك!","يا عبد! امسكهم!","يا قليل التربية!"];
const L_BAB=[...L_ALL,"قرو أهل يعبد وإجعلهم ما قرو!","قرو أهل يعبد وإجعلهم ما قرو!","سقطت يا حمار؟!","خمسين بالرياضيات ولك؟!","وين الشهادة؟ فرجيني إياها!","والله لأكسّر راسك!","تعال هون يا فاشل!","ابن الجيران جاب تسعين وإنت؟!","من اليوم ما في طلعة من الدار!","يا قليل التربية!"],L_MAM=[...L_ALL,"قرو أهل يعبد وإجعلهم ما قرو!","سقطت يا حمار؟!","وين الشهادة؟ فرجيني إياها!","تعال هون يا فاشل!","جبتلي العار يا مقصوف!","وجهي وين بدي أحطه من الناس؟!","استنى عليّ بالشبشب!","من اليوم ما في طلعة من الدار!"];
const HILLS=(x,z)=>{const m=Math.max(Math.abs(x),Math.abs(z)),f=clamp((44-m)/8,0,1);return f*(1.7*Math.sin(x*.075+.4)*Math.cos(z*.06)+.8*Math.sin(z*.11+1)-.5)};
const L_SAM=[...L_ALL,"تَع تي لَهدةِ!","تَع تي لَهدةِ!","ولك يا حرامي الغنم!","هات السخل ولك!","عليه يا جعيري! عليه!","والله لأفلت عليك الكلاب!","هاي غنم حلال ولك!","يا قليل الأصل يا سرّاق!"],L_AKH=[...L_ALL,"يا سمحان! في حرامية!","رجّع السخل يا مقصوف!","عليه يا جعيري!","لفّ عليه يا سمحان!","ولك يا حرامي الغنم!","تَع تي لَهدةِ!"];
const L_HIT=["آخ يا راسي!", "آي! مين رمى؟!", "فقستلي راسي يا أزعر!", "حجر ولك؟! استنى عليّ!", "يا ويلك مني!"];
const MISSIONS=[
{id:'hosh',title:'حوش أم العبد',when:'العصر',need:12,limit:480,verb:'اقطف',unit:'حبّة',goal:'عبّوا السلة برتقال وتين',base:'سلة الشباب',
 story:'أم العبد بتسقي شجراتها وبتغفى ع الكرسي كل شوي. نطّوا عن السور، اقطفوا، وارجعوا ع السلة قبل ما يوصلكم الشبشب.',
 tips:['الجاج بفضحك إذا ركضت جنبه','السطح والسور ما بحموك، بطلعوا وراك'],
 env:{ground:'#b59a6c',top:'#4a86c5',hor:'#f7d9a6',sunC:'#ffd9a0',sun:[-.62,.48,.5],sunI:4.4,hemi:['#cfe2f5','#c0935a',1.5],fog:['#f6d7a0',.0055],seed:3,cloud:.36},
 build(w){const g=w.g;
  patches(w,-50,-50,50,50,160,['#9aa05a','#a88c5c','#c7ad7c'],5,.35);
  road(w,[[-60,27],[60,27]],7.6,'#8f8676');road(w,[[-60,27],[60,27]],6.8,'#6f6b66');patches(w,-50,24,50,30,90,['#5c5955','#837d74','#9b8f7c'],1.6,.3);
  road(w,[[-19,27],[-19,-40]],3,'#c2a67a');road(w,[[19.5,27],[19.5,-40]],3.2,'#c2a67a');road(w,[[-40,-22],[40,-22]],3.4,'#c2a67a');
  g.fillStyle='#8d6b45';g.fillRect(-16.5,-4,33,21.5);patches(w,-16,-4,16,17,120,['#7a5836','#a17c52','#8a8f4a'],2,.35);
  g.fillStyle=pat(w,'cobble',2.4);g.fillRect(-9,-9,18,6.5);g.fillRect(-1.6,-4,3.2,22);
  // السور والبوابة
  const W=(a,b,c,d,h=2)=>w.wall(a,b,c,d,h);
  W(-17,18,-1.7,18);W(1.7,18,17,18);W(-17,18,-17,-18);W(17,18,17,-18);W(-17,-18,17,-18);
  for(const s of[-1,1]){w.box('stone',.6,2.7,.6,s*1.75,0,18,{col:1});w.sph('trim',.26,s*1.75,2.9,18)}
  for(const s of[-1,1]){w.push(s*1.42,0,18,s>0?Math.PI+.9:-.9);w.add('metal',boxGeo(1.35,2,.05),.68,.1,0,{tint:'#2f6b50'});for(let i=0;i<5;i++)w.box('metal',.04,.35,.04,.15+i*.27,2.1,0,{tint:'#2f6b50'});w.collide(.68,0,1.35,.08,.1,2.1,0,{noclimb:1});w.pop()}
  w.gate={x:0,z:18};
  // دار أم العبد
  const H=w.house({x:0,z:-13,w:15,d:7.4,fl:1,door:'#2f6b50',roof:'dome',shut:'#2b5d86',name:'أم العبد'});w.house({x:-12.45,z:-12,w:7,d:6,fl:1,door:'#6b4a2a',mat:'old',stair:1,shut:'#2b5d86',lamp:false,bare:1});
  w.pergola(0,-6.6,8,3.6,2.6);w.box('rug',2.6,.02,1.6,2,.0,-6.4,{});w.box('wood',.5,.05,.5,-2,.42,-6.4);for(const a of[-.2,.2])for(const b of[-.2,.2])w.box('wood',.05,.42,.05,-2+a,0,-6.4+b);w.box('wood',.5,.55,.05,-2,.45,-6.65);
  w.box('wood',.7,.5,.7,-.8,0,-6.2,{see:1,col:1});w.cyl('metal',.07,.1,.2,-.8,.5,-6.2,{tint:'#c9b06a'});w.cyl('trim',.04,.03,.08,-.6,.5,-6.05);
  for(const x of[-6.5,-5.6,5.4,6.4,-3.4])w.pot(x,-8.9);w.bush(8.6,-8.6,.9,'L_flower',false);w.bush(-7.4,-8.2,.7,'L_flower',false);
  w.tabun(12.5,-9);w.well(-12,-3);w.laundry(8.5,-4.6,15,-4.6);
  // قن الجاج
  w.push(12.5,0,14.5,0);w.box('wood',3,1.5,2,0,0,0,{col:1});w.box('metal',3.5,.06,2.6,0,1.6,0,{rx:.14,tint:'#9a9c9c'});w.add('paint',archGeo(.5,.7,.02),-.6,.05,1.01,{tint:'#1a120c'});w.pop();
  for(let i=0;i<6;i++)w.animals.push({k:i%3?'hen':'hen2',x:9+i%3*1.6,z:10+(i/3|0)*1.8,r:3});
  // الشجر
  const it=(x,y,z,k)=>w.items.push({k,x,y,z});
  for(const[x,z]of[[-12,4],[-7,4.5],[-12,10],[-7,10.5],[5.5,3.6],[6,9]]){w.tree('orange',x,z,1.05);const a=w.R()*6;for(let i=0;i<2;i++){const b=a+i*2.8;it(x+Math.cos(b)*1.35,1.55,z+Math.sin(b)*1.35,'orange')}}
  for(const[x,z]of[[11.5,4.5],[-13,15],[4,14.2]]){w.tree('fig',x,z,1.1);const a=w.R()*6;for(let i=0;i<2;i++){const b=a+i*3;it(x+Math.cos(b)*1.5,1.5,z+Math.sin(b)*1.5,'fig')}}
  w.bush(-15.2,0,1);w.bush(-9.6,7.2,.95);w.bush(-3.8,15.8,1);w.bush(15.2,0,1);w.bush(8.6,6.4,.95);w.bush(-4.2,6.6,.9);w.bush(15,9.2,.9);
  w.crate(3.4,-4.6,0,'#fff','#f58a12');w.crate(4.1,-4.4,0,'#fff','#5b2a5e');w.barrel(-15.6,-7.5);w.barrel(-15,-8.2,'#a4452c');
  // الشارع والجيران
  w.house({x:-28,z:15,w:8,d:8,fl:1,door:false,mat:'plaster',tint:'#f4e6c6',shut:'#7a3524',ry:0});
  w.push(-28,0,19.05,0);w.box('metal',3.4,2.4,.08,-1,0,.02,{tint:'#4d7fa3'});for(let i=0;i<11;i++)w.box('metal',3.4,.03,.04,-1,.2+i*.2,.08,{tint:'#3c6584'});w.box('wood',5.6,.06,1.7,0,2.75,.8,{rx:.18,tint:'#d94f2b'});w.box('paint',4.4,.75,.08,0,3.0,.04,{tint:'#8f1d2c'});w.pop();w.signs.push(['دكان أبو صالح',-28,3.37,19.16,0,4.2,.7]);
  w.crate(-25.4,19.6,0,'#fff','#c8201f');w.crate(-25.4,19.6,.33,'#fff','#e0b23c');w.crate(-26.1,19.7,0,'#fff','#5c8a3a');w.barrel(-30.6,19.7,'#c9c4b5');
  const ho=(x,z,wd,d,fl,ry,o={})=>w.house({x,z,w:wd,d,fl,ry,door:DOORC[(x*7+z*3&255)%6],shut:['#2b5d86','#2f6b50','#7a3524'][(x+z&255)%3],...o});
  ho(-28,1,9,9,2,Math.PI/2,{balc:3.4});ho(-28.5,-13,9,10,1,Math.PI/2,{stair:1,mat:'old'});ho(28.5,13,10,9,2,-Math.PI/2,{balc:3.6,mat:'plaster',tint:'#f6ead2'});ho(28.5,0,10,9,1,-Math.PI/2,{roof:'dome',bare:1});ho(28.5,-14,10,10,2,-Math.PI/2);
  ho(-30,-30,11,9,2,0,{mat:'old'});ho(-13,-30,11,9,1,0,{roof:'dome',bare:1});ho(3,-31,12,9,2,0,{balc:4});ho(19,-31,10,9,1,0,{stair:1});ho(33,-30,9,9,2,0,{mat:'plaster',tint:'#ffe9c9'});
  ho(-36,37,11,8,2,Math.PI,{balc:3.6});ho(-20,37,12,8,1,Math.PI,{roof:'dome',bare:1});ho(-3,37,11,8,2,Math.PI,{mat:'old'});ho(13,37,11,8,1,Math.PI,{stair:-1});ho(29,37,12,8,2,Math.PI,{balc:4,mat:'plaster',tint:'#f2dfc0'});
  for(let i=0;i<6;i++)w.pole(-40+i*16,23);w.car(9,29.2,Math.PI/2,'#e7e2d5');w.tractor(-9,29,-Math.PI/2);w.car(38,24.6,Math.PI/2,'#a53125');
  w.bench(-22.5,20.5);w.cactus(21.4,20.5,1.1);w.cactus(-21,-6,1.1);w.cactus(21.5,-7,1);w.bush(-20.6,8,1);w.bush(21.2,6.5,1);w.bush(-6,20.2,.9);w.bush(10,20,.9);w.tree('olive',-38,20.5,1.2);w.tree('olive',22.2,-20,1);w.tree('almond',-22,-19,1);w.tree('cypress',-39,-22,1.1);w.tree('cypress',40,-20,1.2);w.tree('almond',22.6,21,.9);
  for(const x of[-31,-24.6,-8.4,1.6,23.5])w.pot(x,32.4);
  w.grass(4200,-44,-44,44,44,(x,z)=>!(z>23&&z<31)&&!(Math.abs(x)<9&&z>-9.5&&z<-2.4)&&Math.abs(x)>1.8&&w.R()<(Math.abs(x)<17&&Math.abs(z)<18?.35:.9));
  w.spawn=[-23.5,24.5,Math.PI*.75];w.baseP={x:-23.9,z:21.6};w.lobby={x:-13.5,z:20.8,ry:.25,cam:[-11.6,1.7,27.2],look:[-13.5,1.1,20.6]};
  w.guards=[{kind:'um',name:'أم العبد',x:-2,z:-5,sp:1.25,ch:3.75,range:14,fov:1.15,hear:1,lines:L_UM,slipper:1,
   route:[[-2,-5.2,9,'nap'],[2,0,2],[-9.5,2,4,'look'],[-9.5,13,4,'look'],[0,13,3],[9,12,4,'look'],[9,1,3],[11.5,-6.8,6,'look']]},{kind:'abu',name:'أبو العبد',x:0,z:0,sp:1.1,ch:3.5,range:12,fov:1.1,hear:.8,lines:L_ABU,auto:[6,3,10],route:[]},{kind:'abd',name:'عبد',x:0,z:0,sp:1.45,ch:4.2,range:12,fov:1.1,hear:.8,lines:L_ABD,auto:[12,-10,11],route:[]},{kind:'kan',name:'الكنّة سناء',x:0,z:0,sp:1.35,ch:3.85,range:12,fov:1.1,hear:.8,lines:L_KAN,slipper:1,auto:[-10,-8,10],route:[]}]}
},
{id:'jaras',title:'رن الجرس واهرب',when:'المغرب',need:6,limit:420,verb:'رن',unit:'أجراس',goal:'رنّوا 6 أجراس وتجمّعوا عند القنطرة',base:'القنطرة',escape:1,bells:1,
 story:'الحارة القديمة والناس ع العشا. رن الجرس واهرب من الزواريب قبل ما صاحب الدار يفتح ويشوف وجهك.',
 tips:['صاحب الدار بطلع بعد ثانيتين، جهّز طريق هروبك','اقعد ورا العرباي والشجيرات وبتصير مخفي'],
 env:{ground:'#8d7e66',top:'#2b3a6e',hor:'#f08a55',sunC:'#ffb184',sun:[-.75,.3,-.45],sunI:1.9,hemi:['#8d8fca','#7a5a48',1.35],fog:['#b9788a',.0105],lit:.55,seed:8,cloud:.62},
 build(w){const g=w.g;g.fillStyle=pat(w,'cobble',2.2);g.fillRect(-50,-50,100,100);patches(w,-45,-45,45,45,240,['#6e604c','#c0ad8a','#57493a'],2.4,.22);
  const D=[],X=[[-38,-26],[-22,-8],[-3.2,10.5],[14.5,27],[31,41]],Z=[[-41,-29],[-24.5,-11],[-6.5,6],[10.5,22],[26.5,39]];
  const M=['stone','old','plaster'],names=['أبو إبراهيم','أم خليل','أبو سمير','الحاج عثمان','أبو فادي','أم نضال','أبو رامي'],kinds=['man1','um2','man2','man3','man1','um2','man2'];
  const bell={ '1,1':[0,0],'2,3':[2,1],'3,1':[3,2],'1,3':[1,3],'3,3':[2,4],'0,2':[1,5],'4,2':[3,6]};let n=0;
  for(let i=0;i<5;i++)for(let j=0;j<5;j++){if(i===2&&j===2)continue;const[x0,x1]=X[i],[z0,z1]=Z[j],cx=(x0+x1)/2,cz=(z0+z1)/2,b=bell[i+','+j],dir=b?b[0]:[0,1,2,3][(i*3+j)%4],ry=[0,Math.PI/2,Math.PI,-Math.PI/2][dir],sw=dir%2,wd=sw?z1-z0:x1-x0,dp=sw?x1-x0:z1-z0,fl=1+((i*5+j*3)%3?1:0);
   const h=w.house({x:cx,z:cz,w:wd,d:dp,fl,ry,mat:M[(i+j*2)%5>3?2:(i+j)%2],tint:['#fff','#f5e2c6','#ffeccf'][(i+j)%3],door:DOORC[(i*2+j)%6],shut:DOORC[(i+j*3)%6],roof:(i+j*2)%4===1?'dome':0,bare:(i+j*2)%4===1,balc:fl>1&&(i+j)%2?3.2:0,name:b?names[n%7]:null});
   if(b){const d=h.door;d.kind=kinds[n%7];D.push(d);w.items.push({k:'bell',x:d.bell.x,y:d.bell.y,z:d.bell.z,door:D.length-1,label:'جرس دار '+names[n%7]});n++}
   if(w.R()<.7){const p=new V3(wd*.32,0,dp/2+.45).applyAxisAngle(new V3(0,1,0),ry);w.pot(cx+p.x,cz+p.z)}}
  // قناطر فوق الزواريب
  const arch=(x,z,ry,W,ow)=>{w.push(x,0,z,ry);w.add('old',portalGeo(W,5.2,ow,3.6,2.4),0,0,0);const s=(W-ow)/2;for(const a of[-1,1])w.collide(a*(W/2-s/2),0,s,2.4,0,5.2);w.collide(0,0,W,2.4,3.4,5.2);w.box('trim',W,.14,2.6,0,5.2,0);w.window(0,3.75,1.21,0,{w:.8,h:1.1});w.window(0,3.75,-1.21,Math.PI,{w:.8,h:1.1});w.pop()};
  arch(-5.6,-22.7,0,4.9,3.4);arch(-5.6,20.4,0,4.9,3.4);arch(12.5,-23,0,4.1,2.8);arch(-24,17,0,4.1,2.7);arch(19,-8.8,Math.PI/2,4.6,3.2);arch(-15,8.2,Math.PI/2,4.6,3.2);arch(29,20.6,0,4.1,2.8);
  // الساحة
  w.push(3.6,0,-.2,0);w.cyl('stone',1.7,1.8,.55,0,0,0,{seg:22});w.cyl('water',1.5,1.5,.02,0,.5,0,{seg:22});w.cyl('trim',.22,.3,1.2,0,.4,0);w.cyl('trim',.7,.3,.18,0,1.5,0,{seg:16});w.cyl('water',.6,.6,.02,0,1.68,0,{seg:16});w.collide(0,0,3,3,0,.6,0,{see:1});w.collide(0,0,.7,.7,0,1.7);w.pop();
  const stall=(x,z,ry,c,f)=>{w.push(x,0,z,ry);w.box('wood',2.2,.8,1,0,.25,0,{col:1});for(const a of[-1,1])for(const b of[-1,1])w.box('wood',.06,2.3,.06,a*1,.0,b*.5);for(let i=0;i<6;i++)w.box('cloth',.4,.03,1.5,-1+i*.4,2.3,0,{rx:.2,tint:i%2?'#f5efe0':c});for(let i=0;i<24;i++)w.sph('paint',.085,-.9+(i%8)*.26,1.12,-.28+(i/8|0)*.27,{a:8,b:6,tint:f[(i/8|0)%f.length]});for(const a of[-1,1])w.cyl('wood',.35,.35,.07,a*.9+.03,.35,.56,{rx:Math.PI/2,seg:14});w.hides.push({x:w.pt(0,0,-.95).x,z:w.pt(0,0,-.95).z,r:1.15});w.pop()};
  stall(-1.2,-4.6,0,'#c0392b',['#e0372b','#f0a020','#6b9b3a']);stall(8.6,4.2,Math.PI,'#2f6b8a',['#d9a441','#8a5a2a','#b8372b']);stall(8.8,-4.5,-.5,'#3f7a4a',['#f0a020','#f4d35e','#5b2a5e']);
  for(const[x,z]of[[-6.8,-27],[11.6,8],[-23,-3],[12.8,-27],[28.4,-9],[-23.2,24.2],[29.6,23.5],[-6.6,24.4],[-1.8,24.1],[29.8,4]]){w.bush(x,z,.85,w.R()<.5?'L_flower':'L_bush');w.cyl('paint',.4,.3,.5,x,0,z,{tint:'#b5583a',seg:12})}
  for(const[x,z,c]of[[-7.2,-9.6,'#2c6fa0'],[-6.6,-10.2,'#a4452c'],[13.6,12,'#3f7a4a'],[-25.3,-13,'#2c6fa0'],[28,-25,'#a4452c']])w.barrel(x,z,c);
  for(const[x,z]of[[-6.9,3],[12.6,-2],[-6.9,-26],[12.6,24],[-24.8,8.3],[29,8.4],[-5.6,9],[0,8.3]])w.lampPost(x,z);
  w.laundry(-7.6,5,-3.6,5,3.4);w.laundry(11,-13,14,-13,3.4);w.laundry(-25.7,-20,-22.3,-20,3.2);w.laundry(27.3,20,30.8,20,3.3);
  for(let i=0;i<22;i++){const x=-6+(i%11)*1.6,z=i<11?-5.6:5.2;w.sph('lit',.05,x,3.3-Math.sin((i%11)/10*Math.PI)*.4,z,{a:6,b:5})}
  w.box('cloth',.9,1.5,.02,10.45,2.4,0,{ry:Math.PI/2,tint:'#8f1d2c'});w.bench(6.4,-3.4,-.8);w.crate(9.9,-2,0,'#fff','#e0372b');w.car(-32,24.2,Math.PI/2,'#c9b04a');
  w.animals.push({k:'cat',x:5,z:3,r:3},{k:'cat',x:-15,z:-27,r:4},{k:'cat',x:20,z:24,r:3});
  w.doorsB=D;w.spawn=[-5.6,38,Math.PI];w.baseP={x:-5.6,z:29.5,r:4.5};w.lobby={x:.6,z:1.6,ry:.45,cam:[3.6,1.7,7.4],look:[.6,1.1,1.4]};
  w.guards=[...D.map((d,i)=>({kind:d.kind,name:d.name,doorI:i,x:d.x,z:d.z,sp:1.7,ch:4.15+(i%3)*.15,range:15,fov:1.25,hear:.9,lines:d.kind==='um2'?L_UM2:L_MAN,slipper:d.kind==='um2',route:[]})),
   {kind:'hajj',name:'الحج أبو صبحي',x:-6,z:-4,sp:1.2,ch:3.5,range:12,fov:1,hear:.7,lines:L_MAN,route:[[-6,-9,3,'look'],[-6,8,2],[11.8,8,4,'look'],[12.5,-9,3],[0,-8.8,7,'look']]}]}
},
{id:'batikh',title:'مقثاة أبو محمود',when:'نص الليل',need:8,limit:540,verb:'اقطع',unit:'بطيخات',goal:'وصّلوا 8 بطيخات ع عرباية الحمار',base:'عرباية الحمار',heavy:1,
 story:'القمر طالع والناطور معه كشّاف وكلبه نايم جنب العريشة. البطيخة ثقيلة وبتبطّئك، فاختار دربك بين الذرة.',
 tips:['ابعد عن ضو الكشّاف','الكلب بصحى ع الركض، اقعد وامشي شوي شوي','عبد الرحمن بحمل بطيختين'],
 env:{ground:'#7d6a45',top:'#0b1533',hor:'#33507f',sunC:'#b9d0ff',sun:[.45,.62,.42],sunI:1.55,hemi:['#7f9ce0','#3c3a44',1.15],fog:['#22345a',.0115],lit:.5,night:1,dark:.62,seed:13,cloud:.35},
 build(w){const g=w.g;patches(w,-50,-50,50,50,200,['#8f8a52','#6a5636','#94794c'],4,.35);road(w,[[-60,36],[60,36]],6,'#a08a62');road(w,[[-60,35],[60,35]],.7,'#7f6b48');road(w,[[-60,37.2],[60,37.2]],.7,'#7f6b48');
  // المدرّجات
  const ter=(z0,z1,h)=>{w.box('soil',92,h,z1-z0,0,0,(z0+z1)/2,{col:1,walk:1,map:h>1.5?'#8c6a44':'#7c5f3e'});w.box('rubble',92,h+.14,.45,0,0,z1+.1,{col:1,walk:1,map:'#b5a88c'})};
  ter(-46,-20,2.4);ter(-20,2,1.2);
  const st=(x,z,y)=>{for(let i=0;i<4;i++)w.box('old',2.4,y+.3*(i+1)-.02,.72,x,0,z+2.45-i*.7,{col:1,walk:1})};
  for(const x of[-30,-4,24]){st(x,2.3,0)}for(const x of[-18,10,34]){st(x,-19.7,1.2)}
  const lvl=z=>z<-20?2.4:z<2?1.2:0;
  // بطيخ
  const mel=[[-34,14],[-22,20],[-10,12],[6,18],[20,12],[33,20],[-34,-8],[-24,-12],[-8,-6],[18,-7],[33,-10],[-26,-30],[-6,-34],[14,-30],[28,-34]];
  for(const[x,z]of mel){const y=lvl(z);for(let i=0;i<34;i++){const a=w.R()*TAU,r=Math.sqrt(w.R())*2.3,l=.7+w.R()*.5;w.leaf('L_melon',x+Math.cos(a)*r,y+.16+w.R()*.12,z+Math.sin(a)*r,.6+w.R()*.3,0,1,0,new THREE.Color(l,l,l))}
   for(let i=0;i<3;i++){const a=w.R()*TAU;w.sph('paint',.13+w.R()*.05,x+Math.cos(a)*1.5,y+.12,z+Math.sin(a)*1.5,{tint:'#4f8a3c',s:[1.2,1,1]})}
   w.items.push({k:'melon',x,y:y+.24,z})}
  // صفوف ذرة (تخباي)
  for(const[x0,x1,z]of[[-30,-18,9],[-4,8,24],[14,28,24],[10,22,5.2],[-40,-28,26],[-18,-10,-15],[22,32,-14.5],[-2,6,-25],[-38,-30,-25],[20,30,-25]]){const y=lvl(z);for(let x=x0;x<=x1;x+=.55)for(const o of[-.55,.05,.6]){const l=.7+w.R()*.4;w.leaf('L_corn',x+w.R()*.3,y+1,z+o+w.R()*.2,1.1,0,1,0,new THREE.Color(l,l,l),true,1.85)}for(let x=x0+.6;x<=x1-.4;x+=1.1)w.hides.push({x,z,r:1.05})}
  // زيتون وسناسل
  for(const[x,z]of[[-40,6],[-14,6.5],[2,8],[38,8],[-40,-15],[0,-16],[40,-4],[-40,-34],[-14,-38],[4,-40],[22,-40],[40,-28],[-27,30],[10,30.5],[34,30]])w.tree('olive',x,z,1.15+w.R()*.25,lvl(z));
  // العريشة
  w.push(2,1.2,-9,0);for(const a of[-1.5,1.5])for(const b of[-1.3,1.3])w.box('wood',.16,4,.16,a,0,b,{col:1,noclimb:1,see:1});w.box('wood',3.4,.14,3,0,1.7,0,{col:1,walk:0,see:1});w.box('rug',2.2,.05,1.4,-.3,1.84,-.3);w.box('cloth',.8,.18,.35,-1,1.88,-.8,{tint:'#d9d2c0'});for(let i=0;i<120;i++){const l=.6+w.R()*.4;w.leaf('L_grass',(w.R()-.5)*3.8,4.05+w.R()*.3,(w.R()-.5)*3.4,.9,0,1,0,new THREE.Color(l*1.1,l,l*.7))}w.box('wood',3.8,.08,3.4,0,3.95,0);for(let i=0;i<6;i++)w.box('wood',.6,.05,.08,1.5,.25+i*.28,1.45);for(const s of[-.3,.3])w.box('wood',.06,1.9,.06,1.5+s,0,1.45);w.sph('lit',.12,0,3.5,1.2);w.box('metal',.18,.05,.18,0,3.62,1.2,{tint:'#333'});w.lamps.push(w.pt(0,3.4,1.2));w.pop();
  // بركة ومضخة
  w.box('conc',7,1,5,31,0,-1.5+8,{col:1});w.box('water',6.4,.04,4.4,31,.99,6.5);w.box('conc',1.6,1.5,1.6,26,0,7,{col:1});w.cyl('metal',.09,.09,3,27,1.2,7,{rz:-Math.PI/2,tint:'#5a7a9a'});
  // خيال المآتة
  for(const[x,z]of[[-16,15],[12,-12],[-12,-29]]){const y=lvl(z);w.push(x,y,z,w.R()*6);w.box('wood',.08,1.9,.08,0,0,0);w.box('wood',1.5,.07,.07,0,1.35,0);w.box('cloth',.6,.75,.2,0,.75,0,{tint:'#7a3524'});for(const s of[-1,1])w.box('cloth',.5,.18,.16,s*.5,1.28,0,{tint:'#7a3524'});w.sph('plaster',.17,0,1.75,0,{tint:'#d8b982'});w.cyl('wood',.05,.3,.22,0,1.86,0,{tint:'#b89a5a'});w.pop()}
  // العرباية
  w.push(-24,0,34.5,Math.PI/2);w.box('wood',1.7,.12,2.6,0,.75,0,{see:1,col:1});for(const s of[-1,1]){w.box('wood',.07,.4,2.6,s*.85,.85,0);w.add('wood',new THREE.TorusGeometry(.5,.06,8,20).toNonIndexed(),s*.98,.55,0,{ry:Math.PI/2});for(let i=0;i<4;i++)w.box('wood',.05,.96,.06,s*.98,.07,0,{rx:0});w.box('wood',.07,.07,2.2,s*.45,.85,2.2)}w.box('wood',1.7,.4,.07,0,.85,-1.3);w.pop();w.animals.push({k:'donkey',x:-21.1,z:34.5,ry:Math.PI/2});
  // بيت الناطور وسور الشارع
  w.house({x:34,z:-40+.5,y:2.4,w:8,d:6,fl:1,door:'#6b4a2a',mat:'old',roof:'dome',bare:1});w.wall(-44,31.6,-20,31.6,.9,{});w.wall(-14,31.6,20,31.6,.9);w.wall(26,31.6,44,31.6,.9);
  for(let i=0;i<5;i++)w.pole(-38+i*19,40.4);for(const x of[-42,-36,40,43])w.cactus(x,29.5+w.R(),1.2);w.cactus(16,33,1);
  const gr=(n,z0,z1,y)=>{for(let i=0;i<n;i++){const x=lerp(-44,44,w.R()),z=lerp(z0,z1,w.R()),l=.6+w.R()*.4,s=.24+w.R()*.3;w.leaf('L_grass',x,y+s*.5,z,s,0,1,0,new THREE.Color(l,l,l),true)}};gr(1200,3.2,31,0);gr(700,-19,1,1.2);gr(700,-44,-21,2.4);gr(300,39,44,0);
  w.spawn=[-28,37,Math.PI];w.baseP={x:-25.6,z:33.1};w.lobby={x:-19,z:33.2,ry:.35,cam:[-16.6,1.7,39.2],look:[-19,1.1,33]};w.fire=1;
  w.guards=[{kind:'natoor',name:'أبو محمود',x:2,z:-5,sp:1.5,ch:4.2,range:17,fov:.62,hear:1.1,lines:L_NAT,route:[[-4,0,2],[-4,14,3,'look'],[-28,16,4,'look'],[-30,0,1],[-28,-8,3,'look'],[0,-5,6,'look'],[24,0,1],[24,15,4,'look'],[24,-5,2],[10,-17,1],[12,-28,3,'look'],[-18,-28,4,'look'],[-18,-16,1]]},
   {kind:'dog',name:'عنتر',x:5.5,z:-5.5,sp:1.6,ch:4.65,range:8,fov:1.5,hear:1.5,dog:1,lines:['هو هو هو!'],route:[[5.5,-5.5,999,'nap']]},{kind:'abd',name:'محمود ابنه',x:0,z:0,sp:1.4,ch:4.1,range:12,fov:1.1,hear:.8,lines:L_ABD,auto:[10,12,16],route:[]}]}
},
{id:'taba',title:'الطابة عند المختار',when:'الصبح',need:5,limit:480,verb:'رجّع',unit:'أغراض',goal:'رجّعوا أغراضكم المصادرة ع الملعب',base:'ملعب الحارة',
 story:'المختار صادر الطابات والطيّارة والبنانير. غرض ع السطح، وغرض ع البلكونة، وواحد تحت عينيه. والوز ما بينام.',
 tips:['اطلع ع الدرج البرّاني للسطح، ومنه نط ع البلكونة','دفتر العلامات بغرفة المدير جوّا المدرسة، بس الآذن بدور هناك'],
 env:{ground:'#8fa45a',top:'#3f93d8',hor:'#dcefff',sunC:'#fff0cf',sun:[.55,.75,.45],sunI:4,hemi:['#d5eaff','#9aa36a',1.35],fog:['#d7e9f5',.0055],seed:21,cloud:.42},
 build(w){const g=w.g;patches(w,-50,-50,50,50,260,['#7d9a48','#a5b56a','#b8ab72','#6f8a3e'],4,.35);
  g.fillStyle='#c2a878';g.beginPath();g.ellipse(-27,28.5,15.5,10,0,0,TAU);g.fill();patches(w,-41,20,-13,40,90,['#b29768','#d3bb8c','#a58a5c'],2,.35);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=.14;g.strokeRect(-39,22,24,12);g.beginPath();g.moveTo(-27,22);g.lineTo(-27,34);g.stroke();g.beginPath();g.arc(-27,28,2.6,0,TAU);g.stroke();
  road(w,[[-60,16.5],[60,16.5]],4.6,'#b39c74');road(w,[[4,16],[4,44]],4,'#b39c74');
  g.fillStyle=pat(w,'cobble',2.2);g.fillRect(1.6,-4,4.8,18);g.fillRect(-9,-5,24,5);
  // سور الدار
  w.wall(-20,13,1.4,13,1.9,{mat:'stone'});w.wall(6.6,13,26,13,1.9,{mat:'stone'});w.wall(-20,13,-20,-26,1.9,{mat:'stone'});w.wall(26,13,26,-26,1.9,{mat:'stone'});w.wall(-20,-26,26,-26,1.9,{mat:'stone'});
  for(const x of[1.4,6.6]){w.box('trim',.8,3,.8,x,0,13,{col:1});w.sph('lit',.2,x,3.2,13)}
  for(const s of[-1,1]){w.push(4+s*2.2,0,13,s>0?Math.PI+1.2:-1.2);for(let i=0;i<9;i++)w.box('metal',.035,2.2+Math.sin(i/8*Math.PI)*.3,.035,i*.25,.08,0,{tint:'#1c1c20'});for(const y of[.2,1.2,2.1])w.box('metal',2.05,.05,.05,1,y,0,{tint:'#1c1c20'});w.collide(1,0,2,.08,0,2.2,0,{see:1,noclimb:1});w.pop()}
  // الفيلا
  w.house({x:8,z:-12,w:12,d:10,fl:2,roof:'tile',door:'#5a2a1c',doorW:1.6,balc:11,shut:'#7a3524',mat:'stone',name:'المختار'});w.house({x:-3,z:-10.2,w:10,d:9,fl:1,stair:-1,door:false,shut:'#7a3524',bare:1,blind:[1]});
  w.pot(-6.8,-13,3.45);w.pot(1,-13.8,3.45);w.box('wood',1.2,.45,.6,-5,3.45,-13.2,{col:1});for(const x of[4.6,11.4])w.pot(x,-5.3);
  // عريشة المختار
  w.pergola(17.5,2.5,5.6,4.6,2.6);w.box('wood',1.3,.06,.9,17.5,.72,2.3);w.collide(17.5,2.3,1.2,.8,0,.78,0,{see:1});for(const a of[-.55,.55])for(const b of[-.35,.35])w.box('wood',.06,.72,.06,17.5+a,0,2.3+b);w.box('wood',.55,.06,.55,18.9,.43,2.4);w.box('wood',.06,.6,.55,19.15,.45,2.4);for(const a of[-.22,.22])for(const b of[-.22,.22])w.box('wood',.05,.43,.05,18.9+a,0,2.4+b);w.cyl('metal',.06,.09,.2,17.2,.78,2.5,{tint:'#c9a64a'});w.cyl('glass',.05,.1,.5,16.2,0,3.6);w.cyl('metal',.015,.03,.5,16.2,.5,3.6,{tint:'#c9a64a'});
  // نافورة
  w.cyl('stone',2,2.1,.5,-8,0,3,{seg:24});w.cyl('water',1.8,1.8,.02,-8,.46,3,{seg:24});w.cyl('trim',.2,.3,1.3,-8,.3,3);w.cyl('trim',.8,.25,.2,-8,1.5,3,{seg:18});w.collide(-8,3,3.4,3.4,0,.55,0,{see:1});
  // حوش الوز
  for(const[a,b,c,d]of[[15,-19,24,-19],[15,-19,15,-25.6]]){const L=Math.hypot(c-a,d-b),n=L/.35|0;for(let i=0;i<=n;i++)w.box('wood',.1,1,.06,lerp(a,c,i/n),0,lerp(b,d,i/n));const m=w.pt((a+c)/2,0,(b+d)/2);w.collide((a+c)/2,(b+d)/2,Math.abs(c-a)||.12,Math.abs(d-b)||.12,0,1,0,{see:1})}w.cyl('water',1.3,1.3,.03,20,0,-22.5,{seg:18});
  for(let i=0;i<3;i++)w.animals.push({k:'goose',x:18+i*1.6,z:-21.4-i*.8,r:2.2});for(let i=0;i<2;i++)w.animals.push({k:'goose',x:-13+i*2,z:-3,r:5});
  for(const x of[-18.4,-15.5,9.5,12.5,24.3])w.tree('cypress',x,11.3,.95);for(const[x,z]of[[-15,5],[-14,-12],[-15,-21],[21,-12],[-2,-21],[23,9]])w.tree('almond',x,z,1.1);w.tree('orange',-4,8,1);w.tree('orange',12,7,1);w.tree('fig',-10,-21,1.1);
  for(const[x,z,k]of[[-18,0,'L_bush'],[-12,9.6,'L_flower'],[-1.5,2.6,'L_bush'],[10,2,'L_flower'],[22,5.6,'L_bush'],[-17.8,-16,'L_bush'],[4,-22,'L_bush'],[14.5,-2.6,'L_flower'],[-11,-5.6,'L_bush'],[24,-5,'L_bush'],[8,10.6,'L_flower'],[-5.6,4.7,'L_flower']])w.bush(x,z,1,k);
  w.car(20.5,10,0,'#1f3a30');
  // الملعب والمدرسة
  for(const s of[-1,1]){const x=-27+s*12;for(const z of[26.5,29.5])w.cyl('trim',.06,.06,2,x,0,z,{seg:8});w.box('trim',.1,.1,3.1,x,2,28)}
  w.house({x:-28,z:39.4,w:22,d:8.4,fl:2,ry:Math.PI,door:'#2b5d86',shut:0,mat:'plaster',tint:'#f4e9cf',name:'المدرسة',inside:'school',paint:'#e6e2cf'});w.signs.push(['مدرسة الطرم الأساسية المختلطة',-28,3.42,35.08,Math.PI,7.6,.86]);w.wall(-42,19.6,-30,19.6,.8);w.wall(-24,19.6,-12,19.6,.8);w.bench(-35,21);w.bench(-20,21);w.tree('olive',-41,22,1.2);w.tree('olive',-12.5,38,1.3);
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z&255)%6],shut:DOORC[(x+z*5&255)%6],...o});
  ho(16,25,11,9,2,Math.PI,{balc:3.6});ho(30,26,10,9,1,Math.PI,{roof:'dome',bare:1});ho(16,38,10,9,1,0,{mat:'old',stair:1});ho(31,38,10,9,2,0,{roof:'tile',mat:'plaster',tint:'#fbe6c4'});ho(-31,4,9,10,1,Math.PI/2,{mat:'old',roof:'dome',bare:1});ho(-31,-10,9,10,2,Math.PI/2,{balc:3.4});ho(-31,-25,9,10,1,Math.PI/2,{stair:1});ho(36,0,9,11,2,-Math.PI/2,{roof:'tile'});ho(36,-16,9,10,1,-Math.PI/2,{mat:'plaster',tint:'#f7dfbf'});ho(-12,-36,12,8,1,0,{mat:'old'});ho(6,-37,12,8,2,0,{roof:'tile'});ho(23,-36,11,8,1,0,{roof:'dome',bare:1});
  for(let i=0;i<5;i++)w.pole(-36+i*17,19);w.cactus(-23,-18,1.2);w.cactus(29.5,-8,1.1);w.cactus(29,10,1.1);w.bush(-22.6,6,1);w.bush(28.6,3,1);w.bush(-22.5,-9,1);
  w.grass(6500,-44,-44,44,44,(x,z)=>!(Math.abs(z-16.5)<2.5)&&!((x+27)**2/240+(z-30)**2/120<1)&&!(x>1.4&&x<6.6&&z>-5)&&!(x>-9&&x<15&&z>-5&&z<0));
  const it=(k,x,y,z,label)=>w.items.push({k,x,y,z,label});it('ball',-1,3.7,-12,'الطابة اللي ع السطح');it('kite',11.5,3.5,-6.3,'الطيّارة الورق');it('marbles',-6.2,.75,1.6,'كيس البنانير');it('sling',17.2,.84,2,'النقّيفة');it('ball',20.5,.25,-23.6,'طابة حوش الوز');it('ball',-16,.25,-23,'الطابة القديمة');it('book',-27.7,1,41.8,'دفتر العلامات من عند المدير');
  w.spawn=[-22,27,Math.PI*.8];w.baseP={x:-27,z:28,r:2.6};w.lobby={x:-9,z:15.8,ry:.3,cam:[-7,1.7,22],look:[-9,1.1,15.6]};
  w.guards=[{kind:'mukhtar',name:'المختار',x:18.9,z:3.4,sp:1.35,ch:4,range:15,fov:1.1,hear:1,lines:L_MUK,route:[[17.6,4.2,12,'look'],[4,6,3,'look'],[-11.5,3,4,'look'],[-13,-8,3],[-12,-18,3,'look'],[6,-20,2],[18,-16,4,'look'],[20,-4,2]]},
   {kind:'man2',name:'ابن المختار',x:4,z:9,sp:1.55,ch:4.35,range:13,fov:1,hear:.8,lines:L_MAN,route:[[4,10.5,6,'look'],[-12,6.6,3,'look'],[4,0,3,'look'],[22,8,3]]},
   {kind:'man3',name:'آذن المدرسة',x:-22,z:36.6,sp:1.3,ch:3.9,range:11,fov:1.1,hear:.65,lines:L_MAN,route:[[-20,36.7,4,'look'],[-28,36.7,2],[-28,39.6,3,'look'],[-28,36.7,1],[-36,36.7,4,'look'],[-35.2,38.8,2,'look'],[-36,36.7,1],[-28,36.7,1]]},{kind:'kan',name:'مرة ابن المختار',x:0,z:0,sp:1.3,ch:3.8,range:12,fov:1.1,hear:.8,lines:L_KAN,slipper:1,auto:[14,-8,13],route:[]}]}
}
,{id:'samir',title:'سيارة سمير',when:'القيلولة',need:8,limit:480,verb:'اعمل',unit:'مقالب',goal:'نفّسوا العجال الأربعة وافتحوا السيارة وزمّروا',base:'موقف الباص',escape:1,acts:1,
 story:'سمير مشتري سيارة جديدة ومش مخلّي حدا يقرّب عليها. هلأ غافي جنبها. نفّسوا عجالها، افتحوها وزمّروا، واكتبوا ع القزاز، وبعدها ع موقف الباص.',
 tips:['الزمّور بصحّي الحارة كلها، خلّيه للآخر','نفّس العجال البعيدة عن سمير أول'],
 env:{ground:'#b8ab8c',top:'#2f86d6',hor:'#e6f1f5',sunC:'#fff6e0',sun:[.3,.9,.35],sunI:4.1,hemi:['#dcecff','#b5a584',1.4],fog:['#dfeaf0',.005],seed:34,cloud:.34},
 build(w){const g=w.g;patches(w,-50,-50,50,50,220,['#a39a6e','#c9bd9c','#8f9a58','#a8946c'],4,.35);
  const road2=(p,a)=>{road(w,p,a+1.6,'#cfc8b8');road(w,p,a,'#57565a')};road2([[-16,-60],[-16,18]],5.4);road2([[-60,18],[60,18]],7);g.strokeStyle='#f1ead6';g.lineWidth=.16;g.setLineDash([2,1.6]);g.beginPath();g.moveTo(-60,18);g.lineTo(60,18);g.moveTo(-16,-60);g.lineTo(-16,14);g.stroke();g.setLineDash([]);patches(w,-50,14.5,50,21.5,120,['#4a494d','#6b6a6c'],1.4,.25);
  for(let i=0;i<7;i++){g.fillStyle='#f1ead6';g.fillRect(-11+i*.01,14.9+i*.92,2.6,.5)}
  g.fillStyle='#bdb8ac';g.fillRect(.6,-7,6.8,22);g.fillStyle=pat(w,'cobble',2);g.fillRect(-9,-8.4,27,2.4);g.fillStyle='#7f9a4c';g.fillRect(-9.4,-6,9.6,15);g.fillRect(8,-6,10.4,15);patches(w,-9,-5.5,0,8.6,60,['#6c8a3e','#93ad5c'],1.6,.4);patches(w,8.4,-5.5,18,8.6,60,['#6c8a3e','#93ad5c'],1.6,.4);
  // سور سمير الواطي
  const W=(a,b,c,d)=>w.wall(a,b,c,d,1.15,{mat:'plaster',tint:'#f0d9a8',cap:'#c9653a'});W(-10,9.6,.2,9.6);W(7.8,9.6,19,9.6);W(-10,9.6,-10,-18);W(19,9.6,19,-18);W(-10,-18,19,-18);for(const x of[.2,7.8]){w.box('plaster',.7,1.9,.7,x,0,9.6,{col:1,tint:'#f0d9a8'});w.sph('lit',.2,x,2.1,9.6)}
  w.house({x:4,z:-12.4,w:14,d:8.8,fl:2,door:'#7a3524',balc:6,shut:'#c9653a',mat:'plaster',tint:'#f7e2a8',name:'سمير',roof:'tile',paint:'#e8dcc0'});const sd=w.doors[w.doors.length-1];
  // مظلة السيارة
  for(const x of[.9,7.1])for(const z of[-5.6,.6])w.box('metal',.14,2.7,.14,x,0,z,{col:1,noclimb:1,see:1,tint:'#8a949a'});for(let i=0;i<17;i++)w.box('metal',.4,.05,7.2,.8+i*.4,2.7+(i%2)*.03,-2.5,{tint:i%2?'#c5423a':'#e9e4da'});w.collide(4,-2.5,6.8,7.2,2.65,2.8,0,{see:1});
  w.makeCar(4,-2.6,0);const C=w.car_,it=(k,x,y,z,label,req)=>w.items.push({k,x:4+x,y,z:-2.6+z,label,req,act:1});
  it('tire',1,.36,1.36,'نفّس العجل القدّامي اليمين');it('tire',-1,.36,1.36,'نفّس العجل القدّامي الشمال');it('tire',1,.36,-1.36,'نفّس العجل الورّاني اليمين');it('tire',-1,.36,-1.36,'نفّس العجل الورّاني الشمال');
  it('cdoor',-1.05,.95,.1,'افتح باب السيارة');it('horn',-.95,1,.35,'زمّر!',4);it('dust',0,1.2,-2.35,'اكتب ع القزاز الورّاني');w.items.push({k:'bell',x:sd.bell.x,y:sd.bell.y,z:sd.bell.z,label:'جرس دار سمير',act:1});
  // قعدة سمير
  w.tree('fig',12.6,-5.4,1.15);w.box('wood',.55,.05,.55,10.9,.42,-3.4);w.box('wood',.55,.6,.05,10.9,.45,-3.65);for(const a of[-.22,.22])for(const b of[-.22,.22])w.box('wood',.05,.42,.05,10.9+a,0,-3.4+b);w.box('wood',.6,.45,.6,12,0,-3,{see:1,col:1});w.cyl('metal',.06,.09,.18,12,.45,-3,{tint:'#c9a64a'});w.cyl('paint',.16,.14,.3,9.2,0,-1,{tint:'#2c6fa0'});w.box('cloth',.3,.04,.2,9.3,.3,-1,{tint:'#f0d060'});
  for(const[x,z,k]of[[-8.2,7.6,'L_flower'],[-4.4,8,'L_bush'],[-2.2,1.6,'L_bush'],[-7.6,-3,'L_bush'],[9.8,7.8,'L_bush'],[14.6,7.6,'L_flower'],[17.2,2,'L_bush'],[9.6,2.6,'L_bush'],[-8,-15.5,'L_bush'],[16.6,-9,'L_flower']])w.bush(x,z,1,k);w.tree('orange',-6.4,3.2,1);w.tree('almond',15.4,3.6,1);w.laundry(-8.6,-8,-3.6,-8);for(const x of[-1.8,.6,7.4,9.8])w.pot(x,-7.2);
  // كراج التصليح
  w.house({x:-31,z:-2,w:13,d:10,fl:1,ry:Math.PI/2,door:false,mat:'conc',tint:'#d8dde0',bare:1});w.push(-26,0,-2,Math.PI/2);for(const x of[-3.2,3.2]){w.box('metal',4.6,2.7,.08,x,0,.04,{tint:'#3f6f8a'});for(let i=0;i<12;i++)w.box('metal',4.6,.03,.05,x,.2+i*.21,.09,{tint:'#325a70'})}w.sign('كراج أبو العبد للتصليح',0,3.05,.1,0,7,.7);w.pop();
  const tr=(x,z,n)=>{for(let i=0;i<n;i++)w.add('paint',new THREE.TorusGeometry(.3,.13,8,18).toNonIndexed(),x+(i%2)*.04,.13+i*.25,z,{rx:Math.PI/2,tint:'#1d1d20'});w.collide(x,z,.8,.8,0,n*.25,0,{see:n<4})};tr(-24.6,2.8,5);tr(-23.7,3.4,3);tr(-24.4,-7.6,4);tr(-25,-8.5,2);w.hides.push({x:-24.9,z:-7,r:1.2});w.car(-22.4,-1.6,.2,'#8a949a');w.barrel(-24.8,4.2,'#a4452c');w.barrel(-24.9,5,'#2c6fa0');
  // موقف الباص
  w.push(-29,0,24.6,Math.PI);w.box('conc',5,.14,2.2,0,0,0,{col:1,walk:1});w.box('metal',5,.08,2.3,0,2.5,0,{tint:'#2f6b8a'});w.box('glass',4.8,1.7,.05,0,.5,-.95);w.collide(0,-.95,4.8,.12,0,2.2);for(const x of[-2.4,2.4])w.box('metal',.1,2.5,.1,x,0,-.9,{tint:'#333'});w.sign('موقف الباص',0,2.28,1.1,0,2.4,.4);w.pop();w.bench(-29,25,Math.PI);
  // دكان وبيوت
  w.house({x:30,z:28,w:10,d:8,fl:1,ry:Math.PI,door:false,mat:'plaster',tint:'#cfe3e6',shut:0});w.push(30,0,23.95,Math.PI);w.box('metal',5,2.3,.08,0,0,0,{tint:'#b5482e'});for(let i=0;i<12;i++)w.box('cloth',.5,.03,1.6,-2.75+i*.5,2.6,.8,{rx:.2,tint:i%2?'#f5efe0':'#2f7a4a'});w.sign('بقالة الحارة',0,3.05,.06,0,4.4,.6);w.pop();w.crate(27.8,23,0,'#fff','#c8201f');w.crate(27.2,23.1,0,'#fff','#f0a020');
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z&255)%6],shut:DOORC[(x+z*5&255)%6],mat:'plaster',...o});
  ho(30,2,10,10,2,-Math.PI/2,{tint:'#f3d3c0',balc:3.6});ho(30,-12,10,10,1,-Math.PI/2,{tint:'#dfe8d2',stair:1});ho(30,-27,11,10,2,-Math.PI/2,{mat:'stone'});ho(-31,-19,12,10,2,Math.PI/2,{tint:'#f4e6c6',balc:3.6});ho(-31,-34,11,10,1,Math.PI/2,{mat:'stone',roof:'dome',bare:1});ho(-3,-30,12,9,2,0,{tint:'#d8e4ee',balc:4});ho(13,-31,12,9,1,0,{mat:'stone',stair:1});ho(-10,30,12,9,2,Math.PI,{tint:'#f7dfbf',balc:4});ho(5,31,11,9,1,Math.PI,{mat:'stone',roof:'dome',bare:1});ho(18,30,10,9,2,Math.PI,{tint:'#e4dcef'});ho(-24,36,11,8,2,Math.PI,{mat:'stone'});
  for(let i=0;i<6;i++)w.pole(-40+i*16,22.7);for(const[x,z]of[[-12,-6],[-12,6],[-20,10],[21.5,12],[-20,-27]])w.lampPost(x,z);w.car(12,16.2,Math.PI/2,'#e7e2d5');w.car(-19.6,-14,0,'#3f6f3a');w.tractor(22.4,-6,0);w.tree('olive',-12.6,-24,1.2);w.tree('olive',-22,12,1.1);w.tree('cypress',21.6,-19,1);w.tree('cypress',-12.5,-14,.9);w.tree('almond',23,9,1);w.cactus(22,-23,1.1);w.bush(-12.4,1,1);w.bush(-12.2,11.6,1);w.bush(22.4,4,1);w.bush(-20.4,24.4,.9);w.bush(9,23.6,1);
  w.animals.push({k:'cat',x:14,z:4,r:3},{k:'hen',x:-6,z:-11,r:2},{k:'hen2',x:-7,z:-13,r:2},{k:'cat',x:-22,z:6,r:3});
  w.grass(3600,-44,-44,44,44,(x,z)=>!(z>13.6&&z<22.4)&&!(Math.abs(x+16)<3.6)&&!(x>.4&&x<7.6&&z>-7&&z<14)&&w.R()<(x>-9&&x<18&&z>-6&&z<9?1:.6));
  w.spawn=[-26,21.6,Math.PI*.6];w.baseP={x:-29,z:22.8,r:4};w.lobby={x:1.4,z:4.2,ry:.35,cam:[3.6,1.8,10.4],look:[1.6,1.1,3.9]};
  w.guards=[{kind:'samir',name:'سمير',x:10.9,z:-3.2,ry:.2,sp:1.45,ch:4.15,range:13,fov:1.15,hear:.95,lines:L_SMR,route:[[10.9,-3.1,13,'nap'],[7.9,-.6,4,'look'],[4,3.4,3,'look'],[.2,-.6,2,'look'],[4,-10.5,5,'look'],[9,-6.8,1]]},
   {kind:'hajj',name:'أبو سمير',x:-12.6,z:9,sp:1.15,ch:3.55,range:12,fov:1.05,hear:.75,lines:L_MAN,route:[[-12.5,11,4,'look'],[4,12.4,4,'look'],[21.5,12.3,3,'look'],[4,12.4,2],[-12.5,-2,3,'look'],[-12.5,-19,3]]},{kind:'kan',name:'مرة سمير',x:0,z:0,sp:1.35,ch:3.8,range:12,fov:1.1,hear:.8,lines:L_KAN,slipper:1,auto:[6,6,13],route:[]}]}
}
,{id:'mudir',title:'دق واهرب ع المدير',when:'الفسحة',need:6,limit:450,verb:'دق',unit:'دقّات',goal:'دقّوا ع المدير والمعلمين وارجعوا ع المقصف',base:'المقصف',escape:1,acts:1,school:1,
 story:'الفسحة والممر معجوق طلاب. دقّوا باب المدير وغرفة المعلمين، وقبل ما يفتحوا امشوا بين الطلاب كأنه ما صار إشي.',
 tips:['امشِ مشي بين الطلاب وبتختفي، الركض بفضحك','في طالع للساحة من آخر الممر'],
 env:{ground:'#c3b189',top:'#3f93d8',hor:'#e8f1f5',sunC:'#fff0cf',sun:[.5,.8,.55],sunI:3.7,hemi:['#d9eaff','#bda98a',1.45],fog:['#dde9ee',.0052],seed:41,cloud:.42},
 build(w){bigSchool(w,0)}},
{id:'tabshoura',title:'طبشورة ع الأستاذ',when:'الحصة الثالثة',need:6,limit:420,verb:'ارمي',unit:'طباشير',goal:'خبّطوا الأستاذ بالطباشير وهو بكتب ع اللوح',base:'سارية العلم',escape:1,acts:1,school:1,chalk:1,
 story:'الأستاذ بكتب ع اللوح وظهره إلكم. وقّف وارمي طبشورة واقعد بسرعة ع درجك قبل ما يلف. بعد السادسة بضرب الجرس واهربوا ع الساحة.',
 tips:['لما يلف لازم تكون قاعد ع درجك','خلصوا الطباشير؟ في زيادة ع الأرض وجنب اللوح'],
 env:{ground:'#c3b189',top:'#3f93d8',hor:'#e8f1f5',sunC:'#fff0cf',sun:[.5,.8,.55],sunI:3.7,hemi:['#d9eaff','#bda98a',1.45],fog:['#dde9ee',.0052],seed:41,cloud:.42},
 build(w){bigSchool(w,1)}}
,{id:'jaj',title:'جاجات أم عسير',when:'الفجر',need:6,limit:480,verb:'امسك',unit:'جاجات',goal:'امسكوا 6 جاجات وحطّوهن بالقفص',base:'القفص',heavy:1,hens:1,
 story:'الديك صاح وأم عسير بتخبز ع الطابون. الجاج داير بالمزرعة. قرّب ع الجاجة شوي شوي، لأنها إذا فزعت بتفضحك.',
 tips:['لا تركض ع الجاجة، امشِ أو اقعد','الجاجة بتقاقي وهي معك، وصّلها بسرعة'],
 env:{ground:'#a8925f',top:'#5d7fc0',hor:'#ffc99a',sunC:'#ffc58a',sun:[.8,.3,.25],sunI:3.1,hemi:['#c9cfee','#a88a62',1.5],fog:['#eec2a0',.0085],seed:52,cloud:.5},
 build(w){const g=w.g;patches(w,-50,-50,50,50,260,['#8f9a52','#b8a26c','#98804f','#7d8f48'],4,.38);road(w,[[-60,31],[60,31]],5.4,'#b59b6c');road(w,[[-60,30],[60,30]],.6,'#927a50');road(w,[[-60,32],[60,32]],.6,'#927a50');road(w,[[4,31],[4,-6]],3.2,'#b59b6c');
  g.fillStyle='#9a7c4e';g.fillRect(-19,-8,21,18);patches(w,-19,-8,2,10,150,['#86693f','#b39462','#c9b178'],1.4,.4);g.fillStyle=pat(w,'cobble',2.2);g.fillRect(-2,-13,18,5);
  // سياج خشب
  const F=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),n=Math.max(1,Math.round(L/2)),a=Math.atan2(-(z1-z0),x1-x0);for(let i=0;i<=n;i++)w.cyl('wood',.07,.08,1.25,lerp(x0,x1,i/n),0,lerp(z0,z1,i/n),{seg:7});for(const y of[.4,.8,1.12])w.box('wood',L,.09,.05,(x0+x1)/2,y,(z0+z1)/2,{ry:a});w.collide((x0+x1)/2,(z0+z1)/2,L,.16,0,1.22,a,{see:1,map:'#7a5c38'})};
  F(-24,22,1.6,22);F(6.4,22,28,22);F(-24,22,-24,-20);F(28,22,28,-20);F(-24,-20,28,-20);F(-19,10,-10,10);F(-7.6,10,2,10);F(-19,10,-19,-8);F(-19,-8,-5,-8);F(2,10,2,2);F(2,-1,2,-8);
  // دار أم عسير وعقد قديم
  w.house({x:8,z:-15.4,w:13,d:8,fl:1,door:'#2b5d86',mat:'old',roof:'dome',bare:1,shut:'#2b5d86',name:'أم عسير'});w.house({x:22,z:-12.5,w:8.4,d:9,fl:1,ry:-Math.PI/2,door:'#6b4a2a',mat:'rubble',stair:1,bare:1,name:'المخزن'});w.pergola(8,-9.4,7,3,2.6);for(const x of[2.6,4.2,12.4])w.pot(x,-10.6);w.bush(15.2,-10.4,.9,'L_flower',false);w.tabun(17.2,-4.6);w.well(12.5,4);w.laundry(17,9,24,9);w.box('wood',1.2,.5,.6,15,0,-4.4,{col:1,see:1});for(let i=0;i<3;i++)w.cyl('paint',.22,.22,.03,15,.5+i*.035,-4.4,{tint:'#dba45c',seg:14});
  // قن الجاج
  w.box('wood',4.6,1.7,2.4,-13,.35,-5.8,{});for(const a of[-2,2])for(const b of[-.9,.9])w.box('wood',.14,.4,.14,-13+a,0,-5.8+b);w.collide(-13,-5.8,4.6,2.4,0,2.05,0);w.box('metal',5.2,.06,3,-13,2.15,-5.8,{rx:.12,tint:'#a65a3a'});for(const x of[-14.2,-12.9,-11.6])w.add('paint',archGeo(.5,.6,.03),x,.5,-4.6,{tint:'#1a120c'});w.box('wood',.5,.05,1.5,-12.9,.28,-4,{rx:.33});for(let i=0;i<5;i++)w.sph('trim',.06,-14.4+i*.7,.06,-3.7+(i%2)*.4,{s:[1,1.2,1],a:8,b:6});
  // قش: بينط عليه وبنخبّى وراه
  const bale=(x,z,y=0,r=0)=>{w.cyl('soil',.62,.62,1.2,x+.6,y+.62,z,{rz:Math.PI/2,ry:0,seg:18,tint:'#ffe08a'});w.collide(x,z,1.2,1.15,y,y+1.18)};for(const[x,z,y]of[[-21,4,0],[-21,5.3,0],[-21,4.6,1.15],[-21.4,-14,0],[-20,-14,0],[24,15,0],[24,16.3,0],[10,17,0],[-6,18,0]])bale(x,z,y);w.hides.push({x:-19.9,z:15,r:1.3});
  for(const[x,z]of[[-17.6,8.4],[-8,-6.4],[.6,7.6],[-21,15],[-10,16],[9,9],[19.5,3],[25.6,-4],[-22,-6],[14,19.6],[-2,-17]])w.bush(x,z,1);for(let i=0;i<9;i++){const x=-18+i*.6;w.leaf('L_corn',x,.95,-12,1.1,0,1,0,new THREE.Color(.95,.95,.95),true,1.75);w.leaf('L_corn',x+.2,.95,-12.8,1.1,0,1,0,new THREE.Color(.85,.85,.85),true,1.75)}for(let i=0;i<5;i++)w.hides.push({x:-17.6+i*1.1,z:-12.4,r:1});
  for(const[k,x,z,s]of[['olive',-16,17,1.3],['olive',18,15,1.2],['fig',-4,-14,1.1],['fig',21,-2,1],['orange',-9,-16,1],['almond',26,20,1],['olive',-30,8,1.3],['olive',-31,-8,1.2],['olive',33,-2,1.3],['olive',34,14,1.2],['almond',-29,20,1.1],['cypress',31,-18,1.1],['cypress',-27,-18,1],['olive',-12,38,1.2],['olive',16,38,1.3]])w.tree(k,x,z,s);for(const[x,z]of[[-27,22.6],[-30,24],[30,23],[33,24.4],[-34,36],[36,36]])w.cactus(x,z,1.2);
  // حوض مي وتراكتور ومعلف
  w.box('conc',2.4,.5,1,-3,0,4.6,{col:1,see:1});w.box('water',2.2,.02,.8,-3,.46,4.6);w.tractor(14,12,.5);w.box('wood',2,.5,.7,22.4,.2,5.6,{col:1,see:1});w.animals.push({k:'donkey',x:24.6,z:5.2,ry:-1.3},{k:'donkey',x:20.6,z:7.2,ry:2,s:.58},{k:'donkey',x:22.6,z:2.2,ry:.6,s:.55},{k:'cat',x:9,z:-7,r:3});
  // القفص بالسيارة
  w.car(-9.5,33.2,Math.PI/2,'#5f7f9a');w.push(-5.2,0,28,0);w.box('wood',2.2,.08,1.5,0,0,0);for(let i=0;i<=9;i++)for(const s of[-1,1])w.box('wood',.05,.95,.05,-1.05+i*.233,.05,s*.72);for(let i=0;i<6;i++)for(const s of[-1,1])w.box('wood',.05,.95,.05,s*1.07,.05,-.6+i*.24);w.box('wood',2.2,.06,.08,0,1,.72);w.box('wood',2.2,.06,.08,0,1,-.72);w.collide(0,0,2.2,1.5,0,1,0,{see:1});w.pop();w.cageAt=[-5.2,28];
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z&255)%6],shut:DOORC[(x+z*5&255)%6],mat:'old',...o});ho(-36,0,9,10,1,Math.PI/2,{roof:'dome',bare:1});ho(-36,-16,9,10,2,Math.PI/2);ho(37,6,9,10,1,-Math.PI/2,{stair:1});ho(37,-10,9,9,2,-Math.PI/2,{mat:'stone',balc:3.4});ho(-14,-30,11,8,1,0,{roof:'dome',bare:1});ho(6,-31,11,8,2,0,{mat:'stone'});ho(26,-30,10,8,1,0);ho(-26,40,11,8,1,Math.PI,{roof:'dome',bare:1});ho(2,40,11,8,2,Math.PI,{mat:'stone',balc:3.6});ho(30,40,10,8,1,Math.PI,{stair:1});
  w.grass(5200,-44,-44,44,44,(x,z)=>Math.abs(z-31)>3&&!(Math.abs(x-4)<1.8&&z>-7)&&!(x>-19&&x<2&&z>-8&&z<10&&w.R()<.85));
  // الجاج: كل جاجة بتدور حوالين محلها
  [[-15,2],[-11,6],[-6,1],[-14,-2],[-2.5,-4],[-8.5,-3.2],[8,-5.4],[16,1],[-12,19],[10,12.6]].forEach(([x,z],i)=>w.items.push({k:'hen',x,y:.45,z,hx:x,hz:z,v:i%3,sd:i*2.4,label:'امسك الجاجة'}));
  w.rooster=[-13,2.25,-5.8];w.spawn=[-1,29,Math.PI];w.baseP={x:-5.2,z:26.6,r:2.4};w.lobby={x:-2.6,z:12.6,ry:.3,cam:[-.4,1.75,18.8],look:[-2.4,1.1,12.2]};
  w.guards=[{kind:'um3',name:'أم عسير',x:16,z:-3,sp:1.3,ch:3.85,range:14,fov:1.15,hear:1.05,lines:L_HEN,slipper:1,route:[[15.6,-3.2,7,'look'],[7.5,-4.6,3,'look'],[3.6,.6,2],[-3,.6,4,'look'],[-13,-2.4,5,'look'],[-12,7,3,'look'],[-3,.6,1],[4,8,3,'look'],[12.6,6,3]]},
   {kind:'hajj',name:'أبو عسير',x:20,z:11,sp:1.15,ch:3.55,range:12,fov:1.05,hear:.75,lines:L_MAN,route:[[20,11.6,5,'look'],[8,14.6,3,'look'],[4,19,3,'look'],[-9,12.4,4,'look'],[-21,11,2,'look'],[4,19,1]]},{kind:'abd',name:'عسير',x:0,z:0,sp:1.45,ch:4.15,range:12,fov:1.1,hear:.8,lines:L_ABD,auto:[10,-10,13],route:[]}]}
}
,{id:'baqala',title:'بقالة أبو فتحي',when:'بعد المدرسة',need:8,limit:480,verb:'خذ',unit:'أغراض',goal:'هرّبوا 8 أغراض من جوّا البقالة',base:'ورا التينة',
 story:'أبو فتحي قاعد ورا الكاونتر وكرشه قدّامه، وبغفى ع التلفزيون. تسلّلوا بين الرفوف، عبّوا جيوبكم، واطلعوا من الباب الوراني.',
 tips:['اقعد ورا الرفوف وما بشوفك','الباب القدّامي فيه جرس، الوراني ما فيه'],
 env:{ground:'#b3a68a',top:'#3c8ad4',hor:'#f3ead2',sunC:'#ffe9bd',sun:[-.5,.6,.6],sunI:3.9,hemi:['#d6e8ff','#b8a280',1.45],fog:['#eadfc8',.0055],seed:63,cloud:.4},
 build(w){const g=w.g;patches(w,-50,-50,50,50,220,['#9d9273','#c8bb98','#8f9a5c'],4,.35);road(w,[[-60,14],[60,14]],8.2,'#cfc8b8');road(w,[[-60,14],[60,14]],6.4,'#5b595c');road(w,[[17,14],[17,-60]],5,'#5b595c');g.strokeStyle='#f1ead6';g.lineWidth=.15;g.setLineDash([2,1.6]);g.beginPath();g.moveTo(-60,14);g.lineTo(60,14);g.stroke();g.setLineDash([]);g.fillStyle=pat(w,'cobble',2);g.fillRect(-12.5,4,25,5.6);g.fillStyle='#a3987c';g.fillRect(-12.5,-19,25,4.8);
  const X=11.5,Zn=-14,Zs=4,EX={t:.3,tint:'#e9dcc0',dado:'#b5482e'};w.box('tile',23,.1,18,0,0,-5,{col:1,walk:1});w.rooms.push({x:0,z:-5,hw:11.3,hd:8.8,c:1,s:0});
  w.iwall(-X,Zs,X,Zs,[{u:11.5,w:2.6,open:1}],EX);w.iwall(X,Zn,-X,Zn,[{u:18.5,color:'#4a5a66'}],EX);w.iwall(-X,Zn,-X,Zs,[],EX);w.iwall(X,Zs,X,Zn,[],EX);w.iwall(-3,-10.6,X,-10.6,[{u:2,name:'المخزن',color:'#6b4a2a'}],{tint:'#efe6d0',dado:'#c9a04a'});w.iwall(-3,Zn,-3,-10.6,[],{tint:'#efe6d0',dado:'#c9a04a'});
  w.box('plaster',23,.04,18,0,3.27,-5,{tint:'#fff'});w.box('conc',23.6,.5,18.6,0,3.3,-5,{tint:'#e6ddc8'});w.collide(0,-5,23.6,18.6,3.3,3.8,0,{map:'#cdb78e'});for(const[a,b,c,d]of[[0,-14.2,23.6,.2],[0,4.2,23.6,.2],[-11.7,-5,.2,18],[11.7,-5,.2,18]])w.box('plaster',c,.5,d,a,3.8,b,{tint:'#e9dcc0'});
  for(const x of[-7.4,-.2,7])for(const z of[-8,-1]){w.lamps.push(new V3(x,2.9,z));w.box('lit',1.6,.05,.25,x,3.2,z)}w.lamps.push(new V3(4,2.9,-12.3));
  // الواجهة
  w.sign('بقالة أبو فتحي',0,3.62,4.4,0,7.6,.95);for(let i=0;i<20;i++)w.box('cloth',.6,.03,1.7,-5.7+i*.6,2.95,5,{rx:.2,tint:i%2?'#f7f0de':'#2f7a4a'});for(const x of[-7.6,7.6]){w.window(x,.95,4.16,0,{w:2.4,h:1.9,grille:false});w.push(x,.95,3.82,Math.PI);w.add('pane',archGeo(2.4,1.9,.02),0,0,0);w.pop()}
  for(const[x,f]of[[-4.2,'#c8301f'],[-5,'#f0a020'],[-5.8,'#5c8a3a'],[3.6,'#f4d35e'],[4.4,'#8f3a5a']]){w.crate(x,5.2,0,'#fff',f);w.crate(x,5.2+.02,-.0,'#fff')}w.box('paint',1,1.7,.8,9.6,0,5,{col:1,tint:'#d5302a'});w.box('glass',.8,1.2,.03,9.6,.35,5.41);for(let i=0;i<4;i++)w.cyl('paint',.2,.2,.55,-9.4+i*.5,0,5,{tint:'#8fa3ad',col:1});
  // رفوف ملانة
  const col=['#d8362c','#f0b429','#2d7fb0','#3f8a4a','#e8e2d0','#8a3f7a','#e8742a'],R=w.R,shelf=(x,z,L,ry=0,two=1)=>{w.push(x,.1,z,ry);w.box('metal',.08,1.7,L,0,0,0,{tint:'#dfe3e0'});w.box('metal',two?.9:.5,.14,L,two?0:.21,0,0,{tint:'#c9ced0'});for(const y of[.5,.92,1.34])w.box('metal',two?.86:.46,.03,L,two?0:.21,y,0,{tint:'#dfe3e0'});for(const s of two?[-1,1]:[1])for(const y of[.14,.53,.95,1.37]){let z=-L/2+.12;while(z<L/2-.15){const c=col[R()*7|0],k=2+(R()*3|0),t=R();for(let i=0;i<k&&z<L/2-.12;i++){t<.35?w.cyl('paint',.055,.06,.22,s*.27,y,z,{seg:8,tint:c}):t<.7?w.box('paint',.2,.24+(y>1?0:.04),.13,s*.27,y,z,{tint:c}):w.box('paint',.22,.12,.15,s*.27,y,z,{tint:c});z+=.165}z+=.04}}w.collide(0,0,two?.9:.55,L,0,1.75,0,{noclimb:1});w.pop()};
  for(const x of[-7.6,-4.4,-1.2,2])shelf(x,-5.6,6.4);shelf(-11.05,-8,9,0,0);shelf(7.4,-10.2,6.6,-Math.PI/2,0);shelf(-9,-13.5,3.6,-Math.PI/2,0);
  for(let i=0;i<3;i++){w.box('metal',.75,2,1.15,-10.9,.1,-1.6+i*1.2,{col:1,noclimb:1,tint:'#e9edee'});w.box('glass',.02,1.7,1,-10.51,.28,-1.6+i*1.2);for(let k=0;k<12;k++)w.cyl('paint',.045,.05,.24,-10.46,.4+(k/4|0)*.55,-1.95+i*1.2+(k%4)*.22,{seg:7,tint:col[(k+i)%7]})}
  w.box('paint',1.9,.85,.9,-5.6,.1,2.6,{col:1,see:1,tint:'#f2f4f4'});w.box('glass',1.8,.04,.8,-5.6,.95,2.6);w.sign('بوظة',-5.6,.6,2.14,Math.PI,1.1,.3);
  // الكاونتر
  w.box('wood',4.6,1,.7,7.4,.1,.2,{col:1,see:1});w.box('wood',.7,1,2.3,5.4,.1,1.6,{col:1,see:1});w.box('trim',4.7,.05,.8,7.4,1.1,.2);w.box('metal',.5,.32,.4,6.7,1.15,.2,{tint:'#394248'});w.box('metal',.55,.06,.4,8.3,1.15,.2,{tint:'#c9ced0'});w.cyl('metal',.02,.02,.4,8.3,1.2,.2);w.box('paint',.3,.3,.06,8.3,1.5,.2,{tint:'#f4f4f0'});for(let i=0;i<5;i++)w.cyl('glass',.09,.09,.24,5.9+i*.0,1.15,-.0+i*.0,{seg:10});w.box('paint',.9,.6,.12,11.2,1.9,1.4,{ry:-Math.PI/2+.0,tint:'#17181c'});w.box('pane',.02,.48,.75,11.1,1.96,1.4);w.box('wood',.5,.05,.5,8.2,.55,1.9);w.cyl('wood',.04,.06,.45,8.2,.1,1.9);shelf(8.2,3.5,5.6,Math.PI/2,0);w.sign('الدين ممنوع والعتب مرفوع',7.6,2.5,3.83,Math.PI,3.4,.5);w.sign('يا رزّاق يا كريم',-7.6,2.75,3.83,Math.PI,2.4,.45);
  // المخزن
  for(const[x,z,y]of[[10.4,-13.2,0],[10.4,-13.2,.34],[9.6,-13.3,0],[10.5,-12.2,0],[2.2,-13.3,0],[2.9,-13.3,0],[2.5,-13.3,.34],[6,-13.3,0],[6.7,-13.2,0]])w.crate(x,z,y+.1);for(let i=0;i<4;i++)w.box('cloth',.9,.28,.55,7.8,.1+i*.28,-13.2,{tint:i%2?'#e9dcc0':'#d8c49a'});w.hideIn(10.2,-11.6,1);w.hideIn(0,-13,1.1);w.hideIn(-9.2,-11.4,1);for(const x of[-9.2,-6,-2.8,.4,3.6])for(const z of[-7.6,-5.6,-3.6])w.hideIn(x,z,.8);
  // برّا: التينة والبيوت
  w.tree('fig',-19,-3,1.6);w.tree('olive',-27,-8,1.2);w.tree('olive',24,-2,1.1);w.tree('orange',-22,-13,1);w.tree('almond',26,-14,1);w.tree('cypress',12.9,-21,1);w.tree('cypress',-28,20,1);for(const[x,z]of[[-15.4,-.6],[-16,-7],[-14,-16.5],[13.6,-8],[13.4,-17],[-22,2],[21.4,8.6],[-13.8,6.6],[22,-8]])w.bush(x,z,1);w.barrel(-13.2,-12,'#3f7a4a');w.barrel(-13.2,-11.2,'#2c6fa0');w.bench(-8.6,7.6);w.bench(6.4,7.6);w.car(8.6,12.2,Math.PI/2,'#d9b23a');w.car(-21,15.8,-Math.PI/2,'#3f6f9a');w.tractor(17.4,-9,.1);for(const x of[-12,12.4])w.lampPost(x,8.8);for(let i=0;i<6;i++)w.pole(-40+i*16,18.8);w.laundry(-25,-2,-25,5);w.cactus(-31,9,1.1);
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z&255)%6],shut:DOORC[(x+z*5&255)%6],...o});ho(-35,0,10,10,2,Math.PI/2,{balc:3.6});ho(-35,-15,10,10,1,Math.PI/2,{roof:'dome',bare:1,mat:'old'});ho(-24,-26,11,9,2,0,{mat:'old'});ho(-9,-27,11,9,1,0,{stair:1});ho(6,-28,11,9,2,0,{balc:3.6,mat:'plaster',tint:'#f3d9c0'});ho(27,-26,11,9,1,0,{roof:'dome',bare:1});ho(32,-6,10,10,2,-Math.PI/2,{mat:'plaster',tint:'#dfe8d2'});ho(-32,26,11,9,1,Math.PI,{mat:'old'});ho(-17,27,11,9,2,Math.PI,{balc:3.6});ho(-2,27,11,9,1,Math.PI,{roof:'dome',bare:1});ho(13,27,11,9,2,Math.PI,{mat:'plaster',tint:'#f4e6c6'});ho(29,27,11,9,1,Math.PI,{stair:1,mat:'old'});
  w.animals.push({k:'cat',x:-10,z:7,r:2.5},{k:'cat',x:-14,z:-14,r:3});w.grass(2600,-44,-44,44,44,(x,z)=>Math.abs(z-14)>4.6&&Math.abs(x-17)>3&&!(Math.abs(x)<12.8&&z>-19.4&&z<9.8));
  const C=w.crowd=new Crowd(w);C.walk([[-.8,7],[-.8,1],[-2.8,-.2],[-2.8,-9.6],[-6,-9.6],[-6,-.4],[.9,1],[.9,7],[8,10.2],[-8,10.2]],4,0,.15,.95);C.walk([[-.8,7],[-.8,1],[-2.8,-.2],[-2.8,-9.6],[-6,-9.6],[-6,-.4],[.9,1],[.9,7],[8,10.2],[-8,10.2]],4,1,.62,.95);C.stand(-9,9.2,3,0,2);C.stand(10.6,9.4,3,1,4);
  const it=(k,x,y,z,label)=>w.items.push({k,x,y,z,label});it('chips',-7.08,.75,-4,'خذ شيبس');it('cola',-8.1,.75,-7,'خذ كازوز');it('choc',-3.88,.75,-7.4,'خذ شوكولاتة');it('chips',-4.9,.75,-3.4,'خذ شيبس');it('gum',-.68,.75,-3.2,'خذ علكة');it('choc',-1.7,.75,-6.6,'خذ شوكولاتة');it('cola',2.5,.75,-5,'خذ كازوز');it('gum',1.5,.75,-8,'خذ علكة');it('ice',-5.2,1.1,2.4,'خذ بوظة');it('ice',-6.1,1.1,2.4,'خذ بوظة');it('gum',6.4,1.25,.0,'خذ علكة من قدّامه');it('chips',9.3,.6,-11.9,'خذ كرتونة شيبس');
  w.bellAt=[0,4.1,1.5];w.spawn=[-15,10,Math.PI*.9];w.baseP={x:-18.4,z:-.4,r:2.6};w.lobby={x:-3.4,z:7.2,ry:.3,cam:[-1.6,1.75,13.4],look:[-3.2,1.1,6.8]};
  w.guards=[{kind:'fathi',name:'أبو فتحي',x:8.2,z:1.9,ry:Math.PI,sp:1.15,ch:3.65,range:13,fov:1.15,hear:.95,lines:L_FTH,route:[[8.2,2.2,11,'nap'],[8.6,1.2,4,'look'],[4,1.6,2,'look'],[3.9,-5,3,'look'],[3.9,-9.6,2,'look'],[-2.8,-9.7,3,'look'],[-9.4,-9.6,3,'look'],[-9.3,-.4,3,'look'],[0,1.4,2]]},
   {kind:'man2',name:'فتحي ابنه',x:3,z:-12,sp:1.35,ch:4.1,range:11,fov:1.05,hear:.7,lines:L_FTH,route:[[4.6,-12.2,7,'look'],[-1,-9.6,2],[-1,-1,3,'look'],[0,6.6,5,'look'],[-11,8,4,'look'],[0,6.6,1],[-6,-.6,3,'look'],[-6,-9.6,2]]},{kind:'kan',name:'مرة فتحي',x:0,z:0,sp:1.3,ch:3.8,range:12,fov:1.1,hear:.8,lines:L_KAN,slipper:1,auto:[-6,4,13],route:[]}]}
}
,{id:'maamoul',title:'معمول الست مقلاية',when:'ليلة العيد',need:10,limit:480,verb:'خذ',unit:'حبّات معمول',goal:'اسرقوا 10 معمولات من دار الست مقلاية',base:'تحت الزيتونة',
 story:'الست مقلاية خبزت معمول العيد وقعدت ترتاح. ريحته واصلة للحارة. تسلّلوا ع المطبخ، بس إذا سحبت المقلاية عن ظهرها اهربوا.',
 tips:['لما تكون قاعدة ما بتنتبه كثير','في باب وراني للمطبخ من جهة الطابون'],
 env:{ground:'#8f8160',top:'#1c2a5c',hor:'#c9748a',sunC:'#ffb48f',sun:[-.7,.28,.55],sunI:1.5,hemi:['#8f9ade','#8a6a52',1.5],fog:['#8f6a8a',.0095],lit:.75,dark:.9,seed:71,cloud:.5},
 build(w){const g=w.g;patches(w,-50,-50,50,50,220,['#7d8a4c','#a3926a','#6f7d44'],4,.38);road(w,[[-60,20],[60,20]],6,'#9a8766');road(w,[[0,20],[0,3]],3,'#a8977a');g.fillStyle=pat(w,'cobble',2.2);g.fillRect(-13,2,26,5);g.fillRect(-13,-19,12,5);
  const W=(a,b,c,d)=>w.wall(a,b,c,d,1.7,{mat:'old'});W(-20,14,-2,14);W(2,14,20,14);W(-20,14,-20,-22);W(20,14,20,-22);W(-20,-22,20,-22);for(const x of[-2,2]){w.box('stone',.6,2.3,.6,x,0,14,{col:1});w.sph('lit',.2,x,2.5,14)}
  // الدار
  const X=11.5,N=-14,S2=2,EX={t:.3,tint:'#ecdcb8',dado:'#3f7f8a'},IN={tint:'#f3ead4',dado:'#7a9a6a'};w.box('tile',23,.1,16,0,0,-6,{col:1,walk:1});w.rooms.push({x:0,z:-6,hw:11.3,hd:7.8,c:1,s:0});
  w.iwall(-X,S2,X,S2,[{u:11.5,color:'#2b5d86'}],EX);w.iwall(X,N,-X,N,[{u:18.5,color:'#2f6b50'}],EX);w.iwall(-X,N,-X,S2,[],EX);w.iwall(X,S2,X,N,[],EX);w.iwall(-X,-6,X,-6,[{u:5,w:1.8,open:1},{u:17,color:'#7a5230'}],IN);w.iwall(1.5,N,1.5,-6,[],IN);
  w.box('plaster',23,.04,16,0,3.27,-6,{tint:'#fff'});w.box('conc',23.6,.5,16.6,0,3.3,-6,{tint:'#e6ddc8'});w.collide(0,-6,23.6,16.6,3.3,3.8,0,{map:'#cdb78e'});for(const[a,b,c,d]of[[0,-14.2,23.6,.2],[0,2.2,23.6,.2],[-11.7,-6,.2,16],[11.7,-6,.2,16]])w.box('plaster',c,.5,d,a,3.8,b,{tint:'#ecdcb8'});
  for(const x of[-8,-4,4,8]){w.window(x,1.05,S2+.16,0,{shut:'#2b5d86'});w.window(x===-8?-3.4:x,1.05,N-.16,Math.PI,{shut:'#2b5d86'})}for(const z of[-10,-2])for(const s of[-1,1])w.window(s*(X+.16),1.05,z,s*Math.PI/2,{});
  for(const[x,z]of[[-5,-10],[6.5,-10],[-6,-2],[0,-2],[6,-2]]){w.lamps.push(new V3(x,2.8,z));w.cyl('metal',.015,.015,.5,x,2.8,z,{tint:'#222'});w.sph('lit',.15,x,2.75,z,{a:10,b:8})}
  // المطبخ
  w.box('wood',3.4,.07,1.5,-4.6,.82,-9.8);w.collide(-4.6,-9.8,3.3,1.4,.1,.9,0,{see:1});for(const a of[-1.5,1.5])for(const b of[-.6,.6])w.box('wood',.09,.72,.09,-4.6+a,.1,-9.8+b);w.box('cloth',3.3,.015,1.4,-4.6,.89,-9.8,{tint:'#e9e2d0'});
  w.box('trim',7,.9,.65,-4.9+.6,.1,-13.5+0,{col:1});w.box('plaster',.9,.95,.75,0,.1,-13.4,{col:1,tint:'#e8e8e4'});w.box('paint',.7,.45,.03,0,.35,-13.01,{tint:'#1a1a1c'});for(const a of[-.2,.2])w.cyl('metal',.1,.1,.03,a,1.05,-13.4,{tint:'#333'});w.cyl('metal',.17,.15,.22,-.2,1.08,-13.4,{tint:'#b8bcc0'});w.box('metal',.75,1.9,.75,-10.8,.1,-7,{col:1,noclimb:1,tint:'#e9edee'});w.box('wood',4,.06,.3,-4,1.95,-13.7);for(let i=0;i<11;i++)w.cyl('paint',.07,.06,.2,-5.7+i*.34,2.01,-13.7,{seg:9,tint:['#d9cfb4','#3c7fa3','#c25b33','#5c8a3a'][i%4]});for(let i=0;i<3;i++)w.box('cloth',.8,.5,.5,-10.6+i*.0,.1+i*.5,-10.2,{tint:i%2?'#e9dcc0':'#d8c49a'});w.collide(-10.6,-10.2,.9,.6,.1,1.6);
  // الصالون والنوم
  w.box('rug',5,.02,3,5.5,.1,-2,{});for(const[x,z,r]of[[10.6,-2,-Math.PI/2],[5.6,1.2,Math.PI]]){w.push(x,.1,z,r);w.box('cloth',3.2,.42,.9,0,0,0,{tint:'#2f7f6e'});w.box('cloth',3.2,.5,.25,0,.4,-.35,{tint:'#2f7f6e'});for(const s of[-1,1])w.box('cloth',.25,.6,.9,s*1.6,0,0,{tint:'#25665a'});w.collide(0,0,3.4,.9,0,.6,0,{see:1});w.pop()}w.cyl('wood',.6,.6,.05,5.4,.5,-2,{seg:20});w.cyl('wood',.08,.25,.42,5.4,.1,-2);w.collide(5.4,-2,1,1,.1,.55,0,{see:1});w.cyl('metal',.07,.1,.2,5.2,.55,-2.2,{tint:'#c9b06a'});
  w.box('wood',.5,.06,.5,-1.6,.48,-1.8);w.box('wood',.5,.6,.05,-1.6,.5,-2.05);for(const a of[-.2,.2])for(const b of[-.2,.2])w.box('wood',.05,.4,.05,-1.6+a,.1,-1.8+b);w.box('rug',1.1,.02,1.7,-1.5,.1,-.4);
  w.box('wood',2.2,.4,2.6,9.6,.1,-12.2,{col:1,see:1});w.box('cloth',2.1,.2,2.5,9.6,.5,-12.2,{tint:'#5f9fdc'});w.box('cloth',1.8,.14,.5,9.6,.68,-13.1,{tint:'#fff'});w.box('wood',2.4,2.2,.6,4,.1,-13.5,{col:1,noclimb:1});w.hideIn(6.6,-13,1);w.hideIn(-9.6,-8.4,1);w.hideIn(-10.4,.8,1.1);w.hideIn(2.6,1,1);w.box('wood',1.3,2,.5,-10.6,.1,-.6,{ry:Math.PI/2,col:1,noclimb:1});
  w.sign('كل عام وأنتم بخير',-5,2.75,-5.87,0,3,.5);
  // حوش وزينة العيد
  w.tabun(-9,-17);w.smoke=null;w.tree('olive',-27,8,1.5);w.tree('fig',15.5,-16,1.1);w.tree('orange',-15.8,-4,1);w.tree('orange',15.6,-4,1);w.tree('olive',28,8,1.3);w.tree('olive',28,-12,1.2);w.tree('cypress',-23.4,-18,1.1);w.tree('almond',24,18,0.01+1);for(const[x,z]of[[-17,10],[16.8,10],[-14.4,-11],[14.6,-10.4],[-5.6,9],[6,9.6],[-17.6,-19],[4,-18],[-23,14],[23,3]])w.bush(x,z,1,w.R()<.5?'L_flower':'L_bush');w.well(13,7);w.laundry(6,-18.6,13,-18.6);for(const x of[-3.4,3.4])w.pot(x,3);
  for(let k=0;k<3;k++)for(let i=0;i<17;i++)w.sph('lit',.055,-12+i*1.5,3-Math.sin((i%4)/4*Math.PI)*.35+.2,4.2+k*3.4,{a:6,b:5});for(const x of[-12,0,12])for(const z of[4.2,11])w.cyl('metal',.03,.03,3.3,x===0?-3:x,0,z,{seg:6,tint:'#333'});
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z&255)%6],shut:DOORC[(x+z*5&255)%6],...o});ho(-34,-2,10,10,2,Math.PI/2,{mat:'old',balc:3.6});ho(-34,-17,10,10,1,Math.PI/2,{roof:'dome',bare:1});ho(34,-2,10,10,1,-Math.PI/2,{stair:1});ho(34,-17,10,10,2,-Math.PI/2,{mat:'plaster',tint:'#f3d9c0'});ho(-18,-32,12,9,1,0,{mat:'old'});ho(-2,-33,12,9,2,0,{balc:3.8});ho(15,-32,12,9,1,0,{roof:'dome',bare:1});ho(-28,30,12,9,1,Math.PI,{roof:'dome',bare:1});ho(-12,31,12,9,2,Math.PI);ho(4,31,12,9,1,Math.PI,{mat:'old',stair:1});ho(20,31,12,9,2,Math.PI,{mat:'plaster',tint:'#dfe8d2',balc:3.6});ho(36,30,9,9,1,Math.PI);for(let i=0;i<6;i++)w.pole(-40+i*16,24.4);w.car(13,22,Math.PI/2,'#7a2f3a');for(const x of[-9,9])w.lampPost(x,16.6);w.grass(2600,-44,-44,44,44,(x,z)=>Math.abs(z-20)>3.2&&!(Math.abs(x)<13&&z>-19&&z<7.2));w.animals.push({k:'cat',x:4,z:6,r:3},{k:'cat',x:-12,z:-16,r:2});
  const it=(x,y,z)=>w.items.push({k:'maam',x,y,z,label:'خذ معمول'});for(const[x,z]of[[-5.9,-9.5],[-5,-10.1],[-4.1,-9.5],[-3.3,-10.1]])it(x,1,z);it(-6.6,1.1,-13.3);it(-3,1.1,-13.3);it(5.6,.66,-1.8);it(5.1,.66,-2.3);it(-10.5,1.75,-10.2);it(10,.85,-11.6);it(8.4,.85,-12.6);it(-7.6,.7,-16.8);
  w.spawn=[-25,16,Math.PI*.6];w.baseP={x:-25.6,z:10.6,r:2.6};w.lobby={x:-4.4,z:7.4,ry:.3,cam:[-2.4,1.75,13.6],look:[-4.2,1.1,7]};
  w.guards=[{kind:'um4',name:'الست مقلاية',x:-1.6,z:-1.4,sp:1.5,ch:4.2,range:13,fov:1.15,hear:1.1,lines:L_MIQ,route:[[-1.6,-1.5,12,'nap'],[-6.5,-4,2],[-6.5,-8,5,'look'],[-8.2,-12.2,4,'look'],[-6.5,-8,1],[5.4,-4,3,'look'],[5.5,-9,4,'look'],[5.4,-4,1],[0,4.4,3,'look']]},
   {kind:'man2',name:'أخوها رائد',x:8,z:10,sp:1.35,ch:4.1,range:11,fov:1.05,hear:.7,lines:L_MAN,route:[[0,10,5,'look'],[-14,7,3,'look'],[-14,-15,3,'look'],[-4,-16.6,4,'look'],[11,-16.4,3,'look'],[15.5,1,3,'look']]},{kind:'abu',name:'أبو رائد',x:0,z:0,sp:1.15,ch:3.55,range:12,fov:1.1,hear:.8,lines:L_ABU,auto:[-8,2,14],route:[]}]}
}
,{id:'tabun',title:'طابون الحجة خضرة',when:'الصبح بدري',need:12,limit:480,verb:'خذ',unit:'رغيف',goal:'اسرقوا 12 رغيف سخن من طابون الحجة خضرة',base:'تحت التوتة',
 story:'الحجة خضرة قاعدة ع الطابون من الفجر، وكل شوي بطلع رغيف سخن. ريحة الخبز جابتكم لحد السور. بس لسانها أسخن من الطابون، والمقحار بإيدها.',
 tips:['الخبز بطلع رغيف رغيف، ارجعوا كل شوي','وهي بتعجن بتنتبه أقل','كسّروا وخربوا، كله بعلامات'],
 env:{ground:'#b39a70',top:'#5f93c9',hor:'#f9d3a2',sunC:'#ffd6a0',sun:[.72,.34,.42],sunI:4,hemi:['#cfe0f5','#b88a5c',1.45],fog:['#f3d8b0',.0075],seed:97,cloud:.45},
 build(w){const g=w.g;patches(w,-50,-50,50,50,220,['#97a05a','#a88c5c','#c7ad7c','#7f8f4a'],4.5,.38);road(w,[[-60,22],[60,22]],6.4,'#c2a67a');road(w,[[0,22],[0,2]],3,'#c9b184');road(w,[[-24,22],[-24,-40]],2.8,'#c2a67a');g.fillStyle=pat(w,'cobble',2.3);g.fillRect(-13,-9,24,14);
  const W=(a,b,c,d,h=1.7)=>w.wall(a,b,c,d,h,{mat:'old'});W(-18,15,-1.8,15);W(1.8,15,18,15);W(-18,15,-18,-20);W(18,15,18,3);W(18,-1,18,-20);W(-18,-20,18,-20);for(const s of[-1,1]){w.box('stone',.6,2.4,.6,s*1.9,0,15,{col:1});w.sph('trim',.24,s*1.9,2.55,15)}
  // الدار
  w.house({x:5,z:-14.6,w:14,d:8,fl:1,ry:0,door:'#2f6b50',shut:'#2f6b50',mat:'old',name:'الحجة خضرة',stair:1});w.house({x:-11.6,z:-15,w:8,d:7,fl:1,ry:0,door:'#6b4a2a',shut:'#6b4a2a',mat:'old',roof:'dome',bare:1});
  // بيت الطابون: عريشة وحيط حجر
  w.pergola(-6.5,-5.6,8.6,5.2,2.7);w.box('old',8.8,1.5,.35,-6.5,0,-8.1,{col:1});w.box('old',.35,1.1,3,-10.7,0,-6.6,{col:1});w.tabun(-6.5,-6.3);
  w.add('lit',archGeo(.34,.26,.02),-6.5,.12,-5.5,{});w.lamps.push(new V3(-6.5,.6,-5));
  for(let i=0;i<22;i++)w.cyl('bark',.04,.05,1.1,-9.9+(i%6)*.12,.05+(i/6|0)*.1,-6.4,{rx:Math.PI/2,seg:6});
  w.box('rug',1.8,.03,1.3,-5.2,.0,-4.5);w.cyl('wood',.28,.3,.22,-5.2,.03,-4.5,{seg:12});
  // لجن العجين والدقيق والمنخل
  w.cyl('metal',.46,.34,.24,-4.2,.02,-5.2,{seg:18,tint:'#b9bec2'});w.sph('cloth',.36,-4.2,.2,-5.2,{half:1,s:[1,.5,1],tint:'#f4ead0'});for(let i=0;i<7;i++)w.sph('cloth',.1,-3.3+(i%3)*.24,.1,-5.5+(i/3|0)*.24,{tint:'#f6ecd4',s:[1,.75,1],a:10,b:8});w.cyl('wood',.62,.62,.04,-3.05,.03,-5.25,{seg:20});for(const[x,z]of[[-2.2,-7.3],[-1.6,-7.4],[-1.9,-6.8]]){w.cyl('cloth',.28,.34,.75,x,0,z,{seg:12,tint:'#ece2c6',col:1});w.sph('cloth',.26,x,.75,z,{half:1,s:[1,.5,1],tint:'#f7f0dc'})}w.cyl('wood',.3,.3,.07,-9.7,.0,-4.1,{seg:18,tint:'#c79a5a'});w.cyl('plaster',.27,.27,.02,-9.7,.05,-4.1,{seg:18,tint:'#f4ead0'});
  // طاولة الخبز ومصطبة
  w.box('wood',2.8,.07,1.1,-.6,.78,-4.6);w.collide(-.6,-4.6,2.7,1,.1,.85,0,{see:1});for(const a of[-1.2,1.2])for(const b of[-.4,.4])w.box('wood',.08,.78,.08,-.6+a,0,-4.6+b);w.box('cloth',2.7,.015,1,-.6,.85,-4.6,{tint:'#d9e4ea'});w.box('trim',2.4,.45,.8,4.6,0,-8.6,{col:1});w.box('cloth',2.3,.02,.7,4.6,.45,-8.6,{tint:'#f0e6d0'});for(const[x,z]of[[-.2,-7.6],[7.6,-9.2]]){w.cyl('wood',.5,.5,.04,x,.5,z,{seg:20});w.cyl('wood',.06,.2,.5,x,0,z,{seg:8});w.collide(x,z,.8,.8,0,.5,0,{see:1})}
  // تفاصيل الحوش
  w.well(9,6);w.cyl('metal',.16,.12,.26,10.2,0,6.4,{tint:'#9aa'});w.laundry(11.4,-6,16.6,-6);w.laundry(11.4,-3.6,16.6,-3.6);w.bench(13.6,10.6,Math.PI);for(let i=0;i<3;i++)w.barrel(16.6,-9-i*.9,['#2c6fa0','#b5382e','#5c8a3a'][i]);for(const[x,z,f]of[[-16.6,3,'#e0372b'],[-16.6,4,'#5c8a3a'],[-16.5,5,'#5b2f5c'],[12,-9.4,'#f0a020']])w.crate(x,z,0,'#fff',f);w.crate(-16.6,3.5,.33);for(let i=0;i<9;i++)w.box('cloth',1,.45,.5,-15.8+(i%3)*1.05,(i/3|0)*.45,9.8,{tint:['#d9b65a','#cfa848','#e2c26a'][i%3]});w.collide(-14.75,9.8,3.2,.6,0,1.35);w.hideIn(-14.7,11,1.2);w.hideIn(-14.7,8.6,1.1);w.box('wood',1.6,.8,1.1,15.6,0,8.6,{col:1});w.box('wood',1.8,.08,1.3,15.6,.8,8.6);w.cyl('wood',.5,.5,.1,3,.0,3.6,{seg:9,rx:.0});w.cyl('rubble',.42,.5,.4,13.6,0,1.6,{seg:14,col:1});w.cyl('stone',.4,.4,.16,13.6,.4,1.6,{seg:18});w.cyl('wood',.03,.03,.3,13.85,.52,1.6,{seg:6});
  w.tree('fig',-15,-5,1.2);w.tree('olive',13.5,-14.4,1.2);w.tree('olive',-29,9,1.6);w.tree('orange',-13.6,1.4,1);w.tree('orange',14.8,4.6,1);w.tree('almond',5.6,11,1);w.tree('olive',28,9,1.4);w.tree('olive',29,-10,1.3);w.tree('cypress',-21,-17,1.1);w.tree('cypress',22,-22,1.2);w.tree('fig',24,15,1.1);for(const[x,z,k]of[[-8.6,10.8],[-3.6,12.6,1],[3.6,13,1],[9.8,12.4],[-16.6,-11],[16.4,-12.8],[10.8,1.6],[-12.6,6],[-7,3.6,1],[6.8,2.6],[-2.6,-10.8,1],[-27,15],[24,2]])w.bush(x,z,.95,k?'L_flower':'L_bush');for(const x of[-1,11.4])w.cactus(x===-1?-21:21,x,1);for(let i=0;i<5;i++)w.cactus(20.6,-16+i*2.6,.9);
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z+900)%6|0],shut:DOORC[(x+z*5+900)%6|0],...o});ho(-35,-4,10,10,2,Math.PI/2,{mat:'old',balc:3.6});ho(-35,-19,10,10,1,Math.PI/2,{roof:'dome',bare:1});ho(34,-3,10,10,1,-Math.PI/2,{stair:1});ho(34,-18,10,10,2,-Math.PI/2,{mat:'old'});ho(-16,-32,12,9,1,0,{mat:'old',roof:'dome',bare:1});ho(1,-33,12,9,2,0,{balc:3.8});ho(17,-32,12,9,1,0,{stair:1});ho(-28,32,12,9,1,Math.PI,{roof:'dome',bare:1});ho(-12,32,12,9,2,Math.PI,{mat:'old'});ho(4,32,12,9,1,Math.PI,{stair:1});ho(20,32,12,9,2,Math.PI,{balc:3.6,mat:'plaster',tint:'#f3d9c0'});ho(36,31,9,9,1,Math.PI,{mat:'old'});for(let i=0;i<6;i++)w.pole(-40+i*16,26);w.tractor(14,20.4,Math.PI/2);
  w.grass(3000,-44,-44,44,44,(x,z)=>Math.abs(z-22)>3.4&&!(x>-13.4&&x<11.4&&z>-9.4&&z<5.4)&&Math.abs(x+24)>1.6);
  w.animals.push({k:'donkey',x:-15.4,z:13,ry:2.4},{k:'cat',x:-2,z:-2.6,r:2});for(const[x,z,k]of[[2,1],[3.4,-1,1],[-2.4,3,1],[7,-2],[-10,3],[8.4,1.4,1],[-8,7]])w.animals.push({k:k?'hen2':'hen',x,z,r:2.6});
  // الأرغفة: أول كم رغيف جاهزات، والباقي بطلع من الطابون مع الوقت
  const it=(x,y,z,at)=>w.items.push({k:'khobz',x,y,z,at,label:'خذ رغيف سخن'});[[-1.7,-4.5],[-1,-4.8],[-.3,-4.4],[.4,-4.8]].forEach(([x,z],i)=>it(x,.9,z,i?0:26));it(3.9,.52,-8.6);it(4.6,.52,-8.5,64);it(5.3,.52,-8.7);it(-.2,.58,-7.6);it(7.6,.58,-9.2);it(-7.9,.64,-6.3,14);it(-8,.64,-6.1,52);it(-5.2,.34,-4.5,88);it(-1.3,.9,-4.25,104);it(-.6,.9,-4.95,122);it(.1,.9,-4.25,140);
  w.spawn=[-28,17,Math.PI*.62];w.tree('fig',-29.6,19.2,1.25);w.baseP={x:-28,z:13.4,r:2.6};w.lobby={x:-1.6,z:-1.4,ry:.25,cam:[.4,1.75,5],look:[-1.6,1.1,-1.8]};
  w.guards=[{kind:'um5',name:'الحجة خضرة',x:-5.2,z:-4.2,sp:1.2,ch:3.75,range:13,fov:1.15,hear:.95,lines:L_TAB,route:[[-5.5,-3.9,11,'nap'],[-2.6,-3.2,3,'look'],[-.6,-3.2,3],[4.4,-6.8,3,'look'],[-2.4,-2.6,1],[-5.5,-3.9,9,'nap'],[-7.8,-1.6,2,'look'],[2.4,4,4,'look']]},
   {kind:'hajj',name:'الحج نمر',x:13,z:9.4,sp:1.2,ch:3.7,range:11,fov:1.05,hear:.7,lines:L_MAN,route:[[13.4,8.6,8],[4,8,3,'look'],[-11,8.6,4,'look'],[-14.6,-8.6,3,'look'],[-8,-10.6,2],[-11,8.6,1],[13,-1,4,'look']]},{kind:'abd',name:'نمر الصغير',x:0,z:0,sp:1.4,ch:4.1,range:12,fov:1.1,hear:.8,lines:L_ABD,auto:[8,-2,14],route:[]}]}
},
{id:'tata',title:'جمّد! طاطا لافّ',when:'الضحى',need:7,limit:420,verb:'انكز',unit:'نكزات',goal:'امشوا ورا طاطا وانكزوه 7 مرات',base:'ورا طاطا',tata:1,acts:1,
 story:'طاطا ماشي بالشارع بطاقية النوم وبسبّح بسبحته. امشوا وراه وانكزوه من ظهره. بس لما يلف وجهه جمّدوا، اللي بتحرّك بوكل شبشب.',
 tips:['لما يوقف ويهدّي، وقّف قبله','الركض بتأخر وقفته، امشِ لما تقرّب','بعد ما تنكزه بلف فورًا، وبعدها بسرّع، الحقوه'],
 env:{ground:'#b8ab8c',top:'#3588d6',hor:'#f0ead6',sunC:'#fff0cf',sun:[.45,.75,.5],sunI:3.9,hemi:['#d9eaff','#b8a582',1.45],fog:['#e6e2d2',.005],seed:83,cloud:.42},
 build(w){w.hf=HILLS;const g=w.g;patches(w,-50,-50,50,50,220,['#9d9a6a','#c8bb98','#8f9a5c'],4,.35);const L=[[-31,-15],[31,-15],[31,15],[-31,15],[-31,-15]];road(w,L,9.6,'#cfc8b8');road(w,L,7.4,'#615f62');g.strokeStyle='#f1ead6';g.lineWidth=.16;g.setLineDash([2,1.6]);g.beginPath();L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.setLineDash([]);for(const[x,z,v]of[[-14,-15,0],[14,15,0],[-31,0,1],[31,0,1]])for(let i=0;i<7;i++){g.fillStyle='#f1ead6';v?g.fillRect(x-3.4+i*1,z-1.3,.5,2.6):g.fillRect(x-1.3,z-3.4+i*1,2.6,.5)}
  w.tataPath=L.slice(0,4);
  const ho=(x,z,a,b,f,r,o={})=>w.house({x,z,w:a,d:b,fl:f,ry:r,door:DOORC[(x*3+z+900)%6|0],shut:DOORC[(x+z*5+900)%6|0],...o});
  // البيوت جوّا الدوّار
  ho(-18,-4.6,11,9,2,Math.PI,{balc:3.8});ho(-5,-4.8,12,8.4,1,Math.PI,{roof:'dome',bare:1,mat:'old'});ho(8,-4.6,11,9,2,Math.PI,{mat:'plaster',tint:'#f3d9c0'});ho(20,-4.8,10,8.4,1,Math.PI,{stair:1});ho(-19,5,10,8.6,1,0,{mat:'old',roof:'dome',bare:1});ho(-6,4.8,12,9,2,0,{mat:'plaster',tint:'#dfe8d2',balc:3.8});ho(7,5,11,8.6,1,0,{stair:1});ho(19.4,4.8,11,9,2,0,{balc:3.6});
  // برّا
  ho(-30,-27,12,9,2,0,{mat:'old'});ho(-15,-27,12,9,1,0,{roof:'dome',bare:1});ho(0,-27.4,12,9,2,0,{balc:3.8,mat:'plaster',tint:'#f4e6c6'});ho(15,-27,12,9,1,0,{stair:1});ho(30,-27,12,9,2,0);ho(-30,27,12,9,1,Math.PI,{stair:1});ho(-15,27.4,12,9,2,Math.PI,{balc:3.8});ho(0,27,12,9,1,Math.PI,{mat:'old',roof:'dome',bare:1});ho(15,27.4,12,9,2,Math.PI,{mat:'plaster',tint:'#e4dcef'});ho(30,27,12,9,1,Math.PI);ho(-42,-9,10,11,2,Math.PI/2);ho(-42,6,10,11,1,Math.PI/2,{mat:'old'});ho(42,-8,10,11,1,-Math.PI/2);ho(42,7,10,11,2,-Math.PI/2,{mat:'plaster',tint:'#f3d9c0'});
  for(const[x,z]of[[-24,-9.6],[-12,-9.8],[2,-9.8],[14,-9.8],[25,-9.6],[-24,9.8],[0.6,9.8],[13,9.8],[25.6,9.6],[-25.6,0],[25.8,0]])w.bush(x,z,.75,w.R()<.5?'L_flower':'L_bush');for(const[k,x,z]of[['olive',-37,-20.6],['almond',37,-20.6],['olive',37,20.6],['almond',-37,20.6],['cypress',-22.6,-21.6],['cypress',22.6,21.6],['orange',-7.6,21.6],['orange',7.6,-21.6]])w.tree(k,x,z,1);
  for(const[x,z]of[[-20,-20.2],[4,-20.2],[24,-20.2],[-22,20.2],[6,20.2],[24,20.2],[-36.2,-4],[36.2,4]])w.lampPost(x,z);w.bench(-10,-20.8);w.bench(12,20.8,Math.PI);w.car(-4,-18.3,Math.PI/2,'#3f6f9a');w.car(10,18.3,Math.PI/2,'#d9b23a');for(const[x,z,f]of[[1.4,20.6,'#f0a020'],[2.2,20.7,'#c8301f'],[3,20.6,'#5c8a3a']])w.crate(x,z,0,'#fff',f);for(let i=0;i<5;i++)w.pole(-36+i*18,-21.4);w.laundry(-1,0,0.001-1,0.6);
  for(const[k,x,z]of[['cat',-12,10.4],['hen',26,-9],['hen2',-26,9],['cat',6,-10.4]])w.animals.push({k,x,z,r:2});w.grass(1700,-44,-44,44,44,(x,z)=>{const a=Math.abs(x),b=Math.abs(z);return !(a<36.4&&b<20.4&&(a>25.6||b>9.6))});
  w.spawn=[-29,-13.6,Math.PI/2];w.baseP={x:-31,z:-15};w.lobby={x:-22,z:-15.4,ry:.2,cam:[-20.4,1.75,-9.4],look:[-22,1.1,-15.8]};
  w.guards=[{kind:'tata',tata:1,name:'طاطا',x:-19,z:-15,sp:1.3,ch:0,range:30,fov:1.5,hear:0,lines:L_TAT,route:[[0,0,1]]}]}
},
{id:'shahada',title:'يوم الشهادات',when:'آخر يوم بالفصل',need:6,limit:480,verb:'خذ',unit:'شهادات',goal:'خذوا 6 شهادات من الصفوف وهرّبوها برّا السور',base:'ورا سور المدرسة',school:1,
 story:'اليوم توزيع الشهادات، والعلامات واطية والسقوط بالكوم. الأهالي مستنيين بالساحة وع البوابة. خذوا شهاداتكم من الصفوف واهربوا قبل ما يمسكوكم.',
 tips:['امشِ بين الطلاب وبتختفي عن الأهالي','أبو عبد الرحمن واقف ع البوابة، استنّوه يبعد أو اطلعوا ع السور'],
 place:{m:'cert',name:'الشهادة',at:[[-28.75,-23.2],[-26.2,-18.4],[-17.25,-23.2],[-19.8,-18.4],[17.25,-23.2],[28.75,-23.2],[31.2,-18.4],[5.75,-20.2]]},
 env:{ground:'#c3b189',top:'#4a8fd0',hor:'#f2e6d0',sunC:'#ffe2b0',sun:[.62,.5,.5],sunI:3.5,hemi:['#d9eaff','#bda98a',1.4],fog:['#e6e2d6',.0055],seed:43,cloud:.5},
 build(w){bigSchool(w,2)}
},
{id:'ghanam',title:'غنم سمحان',when:'الصبح بدري',need:6,limit:480,verb:'خذ',unit:'سخول',goal:'اسرقوا 6 سخول من قطيع سمحان وخبّوهم بالحاكورة',base:'الحاكورة',herd:1,
 story:'سمحان الراعي راكب ع حماره، وأخوه حمدان ماشي ورا القطيع، والكلبين الجعيريات بلفّوا حوالين الغنم. القطيع طالع نازل بالشارع بين البيوت، والسخول الصغار بالنص. اسحبوا السخول بدون ما يحسّوا.',
 tips:['لما القطيع يوقف يرعى، الرعيان بهدوا شوي','السخل بماعي وهو معك، اهرب بسرعة','لا تركض جنب الغنم، بفزعوا وبفضحوك'],
 env:{ground:'#a89c78',top:'#4f8fd2',hor:'#f6e2c4',sunC:'#ffdcae',sun:[-.62,.42,.55],sunI:3.6,hemi:['#d6e6ff','#b0a07c',1.45],fog:['#efe0c8',.0062],seed:131,cloud:.4},
 build(w){MISSIONS.find(m=>m.id==='tata').build(w);const L=w.herdPath=w.tataPath;w.tataPath=null;road(w,[...L,L[0]],7.6,'#a8916a');
  for(const[x,z]of[[-25.4,21],[-24.2,21.9],[-25.9,22.7]])w.box('cloth',1,.5,.6,x,0,z,{tint:'#d9b65a',col:1});w.box('stone',2.2,.45,.6,-19.6,0,21,{tint:'#9a9488',col:1});w.box('paint',2,.05,.45,-19.6,.38,21,{tint:'#4f7f9a'});
  w.items=[];for(let i=0;i<8;i++)w.items.push({k:'lamb',v:i%3===1?1:0,x:0,y:0,z:0,label:'خذ السخل'});
  w.spawn=[-22.5,22.4,Math.PI];w.baseP={x:-22.5,z:24.6,r:2.6};const lb=w.lobby;lb.cam[1]+=w.hf(lb.cam[0],lb.cam[2]);lb.look[1]+=w.hf(lb.look[0],lb.look[2]);
  const G=(kind,name,herd,o)=>({kind,name,x:0,z:-15,herd,route:[[0,-15,1]],...o});
  w.guards=[G('samhan','سمحان','front',{sp:1.1,ch:4.35,range:15,fov:1.25,hear:.9,ride:1,lines:L_SAM}),G('akh','حمدان أخو سمحان','back',{sp:1.15,ch:4.15,range:13,fov:1.15,hear:.9,lines:L_AKH}),
   G('dog','الجعيري','left',{sp:1.3,ch:4.75,range:9,fov:1.6,hear:1.6,dog:1,lines:['هو هو هو!']}),G('dog2','الجعيرية','right',{sp:1.3,ch:4.7,range:9,fov:1.6,hear:1.6,dog:1,lines:['هو هو هو!']})]}
}];
/* مدرسة الطرم من جوّا: ممر، 11 غرفة، وساحة */
function bigSchool(w,cls){const g=w.g;patches(w,-50,-50,50,50,220,['#b39c70','#d2c19a','#a8a066'],4,.35);g.fillStyle='#b9b2a2';g.fillRect(-34.5,-2.5,69,36);patches(w,-34,-2,34,33,260,['#a39c8c','#cfc8b8','#938c7c'],2,.3);g.fillStyle='#86a9c4';g.fillRect(-26,9,16,20);g.fillStyle='#b98278';for(const[z,a]of[[9,0],[29,Math.PI]]){g.beginPath();g.arc(-18,z,3.4,a,a+Math.PI);g.fill()}g.beginPath();g.arc(-18,19,2.2,0,TAU);g.fill();{const RR=rng(17);for(let i=0;i<220;i++){g.fillStyle=['#c0392b','#2f8f4a','#e0b030','#3a6fb0'][i%4];g.fillRect(-32+RR()*64,-1+RR()*33,.38,.09)}}g.strokeStyle='#f5f0e0';g.lineWidth=.13;for(const[z,a]of[[9,0],[29,Math.PI]]){g.beginPath();g.arc(-18,z,3.4,a,a+Math.PI);g.stroke()}g.strokeRect(-26,9,16,20);g.beginPath();g.moveTo(-26,19);g.lineTo(-10,19);g.stroke();g.beginPath();g.arc(-18,19,2.2,0,TAU);g.stroke();for(let i=0;i<6;i++){g.beginPath();g.moveTo(-6+i*2.4,3.5);g.lineTo(-6+i*2.4,8);g.stroke()}g.fillStyle='#9a9384';g.fillRect(-3,-2.6,6,8);
 const D='#4f8f8a',X0=-34.5,X1=34.5,zN=-25.5,zA=-16.5,zB=-11.5,zS=-2.5,EX={t:.3,tint:'#ecd2a8',dado:'#a8703c'};
 w.box('tile',69,.1,23,0,0,-14,{col:1,walk:1});w.rooms.push({x:0,z:-14,hw:34.4,hd:11.4,c:1,s:0});
 // حيطان برّانية
 w.iwall(X0,zN,X1,zN,[],EX);w.iwall(X0,zS,X1,zS,[{u:34.5,w:4.2,open:1}],EX);w.iwall(X0,zN,X0,zS,[],EX);w.iwall(X1,zS,X1,zN,[{u:11.5,w:2.4,open:1}],EX);
 // غرف الشمال والجنوب
 const N=['الصف الخامس','الصف السادس','غرفة المعلمين','غرفة المدير','المختبر','الصف السابع'],nd=w.iwall(X0,zA,X1,zA,N.map((n,i)=>({u:5.75+i*11.5+(i===2||i===3?0:3.6),name:n,color:i===3?'#5a2a1c':i===2?'#2f6b50':'#7a5230'})));
 for(let i=1;i<6;i++)w.iwall(X0+i*11.5,zN,X0+i*11.5,zA);
 const Sd=[[-34.5,-23,'الصف الثامن'],[-23,-11.5,'المكتبة'],[-11.5,-3,'المخزن'],[3,11.5,'غرفة الآذن'],[11.5,23,'الصف التاسع'],[23,34.5,'غرفة الرسم']];w.iwall(X1,zB,X0,zB,[...Sd.map(([a,b,n])=>({u:X1-(a+b)/2,name:n})),{u:34.5,w:4.6,open:1}].sort((a,b)=>a.u-b.u));for(const x of[-23,-11.5,-3,3,11.5,23])w.iwall(x,zB,x,zS);
 // سقف
 w.box('plaster',69,.04,23,0,3.27,-14,{tint:'#fff'});w.box('conc',69.5,.5,23.5,0,3.3,-14,{tint:'#e6ddc8'});w.collide(0,-14,69.5,23.5,3.3,3.8,0,{map:'#cdb78e'});for(const[a,b,c,d]of[[0,-25.6,69.5,.25],[0,-2.4,69.5,.25],[-34.6,-14,.25,23],[34.6,-14,.25,23]])w.box('plaster',c,.6,d,a,3.8,b,{tint:'#e6c99c'});for(let i=0;i<4;i++){w.cyl('paint',.5,.5,1.1,-24+i*16,3.8,-20,{tint:i%2?'#222':'#eee'})}
 for(let i=0;i<6;i++){const c=X0+5.75+i*11.5;for(const q of[-3,0,3]){w.window(c+q,1.15,zN-.16,Math.PI,{w:1.3,h:1.6});if(i>1&&i<5){w.push(c+q,1.15,zN+.16,0);w.add('pane',archGeo(1.3,1.6,.02),0,0,0);w.add('trim',archRing(1.3,1.6,.1,.04),0,0,0);w.pop()}if(i!==2&&i!==3||q!==0){if(Math.abs(c+q)>3.6){w.window(c+q,1.15,zS+.16,0,{w:1.3,h:1.6});if(i!==0&&i!==4){w.push(c+q,1.15,zS-.16,Math.PI);w.add('pane',archGeo(1.3,1.6,.02),0,0,0);w.add('trim',archRing(1.3,1.6,.1,.04),0,0,0);w.pop()}}}}}
 for(let x=-30;x<=30;x+=10){w.lamps.push(new V3(x,2.9,-14));w.box('lit',1.2,.05,.25,x,3.2,-14)}for(let i=0;i<6;i++){const c=X0+5.75+i*11.5;w.lamps.push(new V3(c,2.9,-21.5),new V3(c,2.9,-7));w.box('lit',1.2,.05,.25,c,3.2,-21);w.box('lit',1.2,.05,.25,c,3.2,-7)}
 // عفش
 const cc=i=>X0+5.75+i*11.5,s5=w.classroom(cc(0),zN+.12,0,{board:cls===1});const all=[[cc(1),0,'٧ × ٨ = ٥٦'],[cc(5),0,'عاصمتنا القدس'],[cc(0),1,'الفعل الماضي: شاغبَ'],[cc(4),1,'الماء: H2O']];for(const[c,f,t]of all)w.classroom(c,f?zS-.15:zN+.12,f,{text:t});
 // المعلمين
 {const c=cc(2);w.box('wood',4.6,.07,1.5,c,.82,-21.5);w.collide(c,-21.5,4.5,1.4,.1,.9,0,{see:1});for(const a of[-2.1,2.1])for(const b of[-.6,.6])w.box('wood',.08,.72,.08,c+a,.1,-21.5+b);for(let i=0;i<4;i++)for(const s of[-1,1]){w.box('wood',.45,.05,.45,c-1.7+i*1.13,.5,-21.5+s*1.2);w.box('wood',.45,.5,.05,c-1.7+i*1.13,.55,-21.5+s*1.42)}for(let i=0;i<7;i++)w.box('paint',.22,.05+i%3*.03,.3,c-1.9+i*.62,.89,-21.5+(i%2-.5)*.5,{tint:['#b5382e','#2d5f8f','#d9cfb4'][i%3],ry:i});w.cyl('metal',.09,.12,.24,c,.89,-21.4,{tint:'#c9b06a'});for(const x of[-4.6,-3.4,3.4,4.6])w.box('metal',1.05,1.9,.5,c+x,.1,-25.1,{col:1,noclimb:1,tint:'#7f8f96'})}
 // المدير
 {const c=cc(3);w.box('rug',5,.02,3.6,c,.1,-21.4);w.box('wood',2.6,.82,1,c,.1,-23.2,{col:1,see:1,tint:'#8f5a38'});w.box('paint',.75,.9,.1,c,.55,-24.6,{tint:'#1c1c20'});w.box('paint',.75,.12,.65,c,.5,-24.3,{tint:'#1c1c20'});for(const s of[-1,1]){w.box('cloth',.9,.4,.8,c+s*1.4,.1,-20.6,{tint:'#7a3524',col:1,see:1});w.box('cloth',.9,.5,.18,c+s*1.4,.45,-20.2,{tint:'#7a3524'})}w.box('wood',1.8,2.1,.45,c+4.4,.1,-25.1,{col:1,noclimb:1});w.box('metal',.03,1.9,.03,c-4.2,.1,-24.6);w.box('cloth',.7,.45,.02,c-3.85,1.5,-24.6,{tint:'#2f7a4a'});w.sign('المدير: الأستاذ عبد الحكيم',c,1.03,-22.68,0,1.5,.22);w.sign('النظام من الإيمان',c,2.5,-25.33,0,2.6,.42)}
 // مختبر ومكتبة ومخزن ورسم
 for(const z of[-22.5,-19.6])for(const s of[-1,1]){w.box('trim',3.6,.9,.9,cc(4)+s*2.5,.1,z,{col:1});for(let i=0;i<5;i++)w.cyl('glass',.03,.09,.24,cc(4)+s*2.5-1.4+i*.7,1,z,{seg:10})}
 for(const x of[-21.6,-18.6,-15.6,-12.9]){w.box('wood',.5,2.2,5,x,.1,-6.6,{col:1,noclimb:1});for(let i=0;i<5;i++)for(let k=0;k<12;k++)w.box('paint',.52,.3,.28,x,.25+i*.42,-8.8+k*.4,{tint:['#a3362c','#2f5f8a','#3f7a4a','#c9a04a','#6b4a7a'][(i*3+k)%5]})}
 for(const[x,z]of[[-10.4,-4],[-9.2,-3.8],[-5,-4.4],[-4.4,-9]]){w.crate(x,z,.1);w.crate(x,z,.42)}w.barrel(-8,-3.6);w.hideIn(-7,-4.4,1.2);w.box('wood',2,.4,.95,9.6,.1,-4,{col:1,see:1});w.box('cloth',1.95,.14,.9,9.6,.5,-4,{tint:'#8a9a6a'});w.hideIn(4.4,-4,1.1);
 for(let i=0;i<5;i++){const x=25+i*2,z=-7+(i%2)*1.6;w.box('wood',.06,1.6,.06,x-.3,.1,z);w.box('wood',.06,1.6,.06,x+.3,.1,z);w.box('paint',.8,.95,.04,x,.85,z+.05,{tint:['#e0b23c','#58a0c8','#c8503c','#6fa860','#b06ac0'][i]});w.collide(x,z,.8,.2,.1,1.8,0,{noclimb:1})}w.hideIn(33,-5,1.1);
 // الممر: مقاعد، نباتات، لوحات
 for(const x of[-29,-17,17,29]){w.box('wood',1.8,.06,.38,x,.52,-16.1);for(const q of[-.8,.8])w.box('metal',.05,.42,.3,x+q,.1,-16.1,{tint:'#333'})}for(const x of[-11.5,0,11.5])w.pot(x,-12,.1);w.sign('ممنوع الركض في الممر',-11.5,1.9,-16.37,0,2.4,.42);w.sign('النظافة من الإيمان',11.5,1.9,-16.37,0,2.2,.42);w.sign('لوحة الشرف',0,1.7,-16.37,0,2,1,'b');
 // جرس المدرسة
 w.cyl('metal',.22,.22,.08,-2.87,2,-6,{rz:-Math.PI/2,tint:'#b5231f',seg:18});
 // الواجهة والساحة
 w.sign('مدرسة الطرم الأساسية المختلطة',0,4.3,-2.47,0,8,.8);for(const x of[-2.9,2.9]){w.cyl('trim',.2,.24,3.3,x,0,1.2,{col:1,seg:14,noclimb:1});w.cyl('trim',.2,.24,3.3,x,0,-1.6,{seg:14})}w.box('conc',7.4,.22,4.4,0,3.25,.1,{tint:'#e6ddc8'});w.collide(0,.1,7.4,4.4,3.25,3.47);
 w.cyl('metal',.05,.07,7.5,0,0,14,{seg:10,col:1,noclimb:1,see:1,tint:'#d5d8da'});w.cyl('conc',.9,1.1,.35,0,0,14,{seg:20});for(const[c,y]of[['#17151a',.5],['#f7f3ea',.25],['#2f7a4a',0]])w.box('cloth',1.5,.25,.02,.8,6.4+y,14,{tint:c});w.add('cloth',new THREE.ConeGeometry(.375,.55,3).toNonIndexed().rotateZ(-Math.PI/2).scale(1,1,.05),.32,6.775,14.0,{tint:'#c8202c'});
 w.push(24,0,18,Math.PI);w.box('plaster',6,2.7,3,0,0,-1.5,{col:1,tint:'#f2dfc0',map:'#cdb78e'});w.box('paint',4.4,1.1,.06,0,1.1,.02,{tint:'#2a1f18'});w.box('wood',4.8,.1,.6,0,1.02,.2,{col:1});for(let i=0;i<11;i++)w.box('cloth',.5,.03,1.5,-2.5+i*.5,2.5,.75,{rx:.2,tint:i%2?'#f5efe0':'#c8302c'});for(let i=0;i<14;i++)w.box('paint',.12,.2,.1,-1.9+i*.29,1.12,.2,{tint:['#e0b23c','#c8302c','#2d7fb0','#3f8a4a'][i%4]});w.sign('المقصف',0,2.95,.1,0,2.6,.5);w.pop();
 for(const s of[-1,1]){const z=19+s*10;w.cyl('metal',.07,.07,3,-18,0,z+s*.6,{tint:'#555',col:1,noclimb:1});w.box('paint',1.6,1.05,.06,-18,2.6,z+s*.2,{tint:'#f4f4f0'});w.add('metal',new THREE.TorusGeometry(.24,.02,6,18).toNonIndexed(),-18,2.75,z-s*.1,{rx:Math.PI/2,tint:'#e0502c'})}
 w.wall(-42,34,-3,34,2,{mat:'plaster',tint:'#f4e9cf',cap:'#4f8f8a'});w.wall(3,34,42,34,2,{mat:'plaster',tint:'#f4e9cf',cap:'#4f8f8a'});w.wall(-42,-31,-42,34,2,{mat:'plaster',tint:'#f4e9cf',cap:'#4f8f8a'});w.wall(42,-31,42,34,2,{mat:'plaster',tint:'#f4e9cf',cap:'#4f8f8a'});w.wall(-42,-31,42,-31,2,{mat:'plaster',tint:'#f4e9cf',cap:'#4f8f8a'});
 for(const[k,x,z]of[['olive',-31,6],['olive',34,30],['almond',-32,28],['olive',32,5],['cypress',-38,-28],['cypress',38,-28],['almond',8,30],['cypress',-38,32],['olive',38,14]])w.tree(k,x,z,1.15);for(const[x,z]of[[-38,0],[-31,14],[14,30],[38,0],[38,-12],[-20,32],[-38,-14],[31,12],[12,-28.4],[-8,-28.4],[-26,-28.4]])w.bush(x,z,1,w.R()<.5?'L_flower':'L_bush');for(const x of[-10,-6,6,10,14])w.bench(x,-1.4,0);for(const x of[-32,-27,-22,16,21,30])w.pot(x,-1.7);w.barrel(30,15,'#3f7a4a');
 w.house({x:-20,z:39.8,w:12,d:8,fl:2,ry:Math.PI,door:false,mat:'stone',balc:3.4});w.house({x:14,z:40,w:13,d:8,fl:1,ry:Math.PI,door:false,mat:'old',roof:'dome',bare:1});w.house({x:30,z:40,w:11,d:8,fl:2,ry:Math.PI,door:false,mat:'plaster',tint:'#f3d3c0'});w.grass(1500,-44,-44,44,44,(x,z)=>!(Math.abs(x)<35&&z>-26&&z<33.5));
// شكل مدرسة الطرم الحقيقية: طوابق بيج بأعمدة بني، ممرات مفتوحة بدرابزين، حيط رسومات وملعب سلة
 {const BE='#ecd2a8',BR='#94653c',Y0=3.8,H=3.3,Y1=Y0+H+.45,cs=i=>X0+5.75+i*11.5;
  w.box('plaster',69,H,20.9,0,Y0,-15.05,{tint:BE,col:1,noclimb:1});w.box('conc',69.6,.45,23.5,0,Y0+H,-14,{tint:'#e2c597'});w.collide(0,-14,69.6,23.5,Y0+H,Y1);
  w.box('plaster',23,H,20.9,23,Y1,-15.05,{tint:BE,col:1,noclimb:1});w.box('conc',23.4,.4,23.5,23,Y1+H,-14,{tint:'#e2c597'});w.collide(23,-14,23.4,23.5,Y1+H,Y1+H+.4);
  for(const[y,x0,x1]of[[Y0,-34.5,34.5],[Y1,11.5,34.5]]){w.box('plaster',x1-x0,1,.2,(x0+x1)/2,y,-2.6,{tint:BE,col:1,noclimb:1});w.box('metal',x1-x0,.05,.05,(x0+x1)/2,y+1.08,-2.6,{tint:'#e8e8e4'});for(let x=x0+.3;x<x1;x+=.45)w.box('metal',.025,.08,.025,x,y+1,-2.6,{tint:'#e8e8e4'})}
  for(const x of[-34.2,-23,-11.5,-4.6,4.6,11.5,23,34.2]){w.box('paint',.8,Y1,.45,x,0,-2.33,{tint:BR,col:1,noclimb:1});if(x>=11.5){w.box('paint',.8,H+.4,.45,x,Y1,-2.33,{tint:BR});for(const o of[-.22,0,.22])w.cyl('metal',.014,.014,.75,x+o,Y1+H+.4,-2.35,{seg:5,tint:'#5a4030'})}}
  for(let i=0;i<6;i++){const x=cs(i);for(const y of i>=4?[Y0,Y1]:[Y0]){w.box('paint',1.1,2.2,.06,x-3,y,-4.56,{tint:'#6c93b8'});w.window(x+1.6,y+1.05,-4.52,0,{w:1.3,h:1.2})}}
  w.add('metal',new THREE.ConeGeometry(.17,.34,12,1,true),-11.5,Y0+2.3,-1.95,{rx:Math.PI/2,tint:'#e4e4e0'});
  // ملعب السلة
  for(const[z,s]of[[8.3,1],[29.7,-1]]){w.cyl('metal',.065,.075,3.3,-18,0,z-s*.55,{col:1,noclimb:1,see:1,tint:'#cfd3d6'});w.box('metal',.06,.06,.6,-18,3.05,z-s*.27,{tint:'#cfd3d6'});w.box('paint',1.7,1.1,.06,-18,2.6,z,{tint:'#f1efe8'});w.box('paint',.6,.45,.065,-18,2.75,z+s*.004,{tint:'#9a4a3a'});w.add('metal',new THREE.TorusGeometry(.23,.018,6,18),-18,2.95,z+s*.3,{rx:Math.PI/2,tint:'#c0502c'})}
  // المظلة الحديد
  w.box('metal',12.4,.05,4.2,15,3.15,2.5,{tint:'#d23a2c'});for(let i=0;i<=12;i++)w.box('metal',.05,.09,4.3,9+i,3.18,2.5,{tint:'#a82a20'});for(const x of[9.2,20.8])for(const z of[.7,4.3])w.cyl('metal',.05,.05,3.15,x,0,z,{col:1,noclimb:1,see:1,tint:'#6a6e72'});
  // حيط الرسومات ع السور: أعمدة طوب مقلّم ولوحات
  const M=['land','key','book','map'];let k=0;for(const[a,b]of[[4.2,40.6],[-40.6,-4.2]]){const n=Math.round((b-a)/5.2),st=(b-a)/n;for(let i=0;i<=n;i++){const x=a+i*st;for(let j=0;j<9;j++)w.box('paint',.7,.26,.5,x,j*.26,33.62,{tint:j%2?'#b8664a':'#e3c79a'});w.collide(x,33.62,.7,.5,0,2.34);if(i<n)w.sign(M[k++%4],x+st/2,1.05,33.74,Math.PI,st-.9,1.7,'m')}}for(const x of[-3.4,3.4]){w.box('metal',.12,2.3,.12,x,0,34,{col:1,noclimb:1,tint:'#1e1f22'});}for(let i=0;i<9;i++){w.tree('cypress',-40+i*4.4,36.4,1.05);w.tree('cypress',8+i*4,36.4,1)}for(const[x,c]of[[10,'#8f1f2a'],[13.4,'#9aa3aa'],[16.8,'#f0f0ec'],[20.2,'#eeeeea'],[23.6,'#8a8f96']])w.car(x,40.6,0,c)}
 const C=w.crowd=new Crowd(w),hall=[[-32,-15.1],[32,-15.1],[32,-12.9],[-32,-12.9]],yd=[[-1.1,-12.9],[-1.1,3],[-9,7],[-9,26],[16,26],[18,9],[1.2,3],[1.2,-12.9]];
 w.baseP=cls?{x:0,z:15.8,r:3.6}:{x:24,z:15.2,r:3.2};w.spawn=[18,12,Math.PI];w.lobby={x:-3.4,z:6.4,ry:.3,cam:[-1.2,1.8,12.8],look:[-3.2,1.15,6]};
 if(cls===2){const C2=C;w.baseP={x:0,z:39.4,r:3};w.spawn=[-30,-13.9,Math.PI/2];[0,.25,.5,.75].forEach((a,i)=>C2.walk(hall,4,i%2,a));[.05,.38,.7].forEach((a,i)=>C2.walk(yd,4,(i+1)%2,a+.01));C2.stand(-12,6,4,1,1);C2.stand(8,20,4,0,2);C2.stand(20,23,3,1,3);C2.stand(-18,14,4,0,4);C2.stand(-6.5,29,4,1,5);C2.stand(7,29.5,3,0,6);C2.stand(-24,-13.9,3,1,7);w.sign('توزيع الشهادات اليوم',9,2.5,-2.2,0,3.8,.5);
  const M=(kind,name,x,z,route,o={})=>({kind,name,x,z,sp:1.25,ch:4.05,range:13,fov:1.1,hear:.8,lines:kind.startsWith('mama')?L_MAM:L_BAB,route,...o});
  w.guards=[{kind:'mudir',name:'المدير',x:5.75,z:-21,sp:1.5,ch:3.9,range:13,fov:1.15,hear:.8,lines:L_MDR,route:[[5.75,-21,6,'look'],[5.75,-14,4,'look'],[-12,-14,3,'look'],[5.75,-14,2]]},
   M('baba','أبو ريان',-4,4,[[-4,4,4,'look'],[-14,12,4,'look'],[-6,22,3,'look'],[4,10,3]]),
   M('mama','أم تسنيم',10,8,[[10,8,5,'look'],[20,18,4,'look'],[8,24,3,'look']],{slipper:1}),
   M('baba2','أبو عبد الرحمن',0,30,[[0,30,7,'look'],[-11,29,3,'look'],[0,30,5,'look'],[11,29,3,'look']]),
   M('mama2','أم محمد',0,-1,[[0,-1,4,'look'],[0,-13.9,3,'look'],[16,-13.9,3,'look'],[0,-13.9,1],[-16,-13.9,3,'look']],{slipper:1}),
   M('baba','أبو رانيا',0,14,[],{auto:[0,15,14]})]}
 else if(!cls){[0,.17,.34,.5,.66,.84].forEach((a,i)=>C.walk(hall,4,i%2,a));[.05,.38,.7].forEach((a,i)=>C.walk(yd,4,(i+1)%2,a+.01));C.stand(-12,6,4,1,1);C.stand(8,20,4,0,2);C.stand(20,23,3,1,3);C.stand(-18,14,4,0,4);C.stand(-18,24,3,0,5);C.stand(-24,-13.9,3,1,6);C.stand(14,-14.4,3,0,7);
  const P=nd[3],M=nd[2];w.doorsB=[P,M];const it=(k,x,y,z,label,door,req)=>w.items.push({k,x,y,z,label,door,req,act:1});it('knock',P.x+.35,1.45,zA+.2,'دق باب المدير',0);it('knock',M.x+.35,1.45,zA+.2,'دق باب غرفة المعلمين',1);it('sbell',-2.8,1.6,-6,'رن جرس المدرسة');it('knock',P.x,1.4,zN-.35,'دق ع شباك المدير',0);it('knock',P.x-.35,1.45,zA+.2,'دق باب المدير كمان مرة',0,0);it('knock',M.x-.35,1.45,zA+.2,'دق باب المعلمين كمان مرة',1,1);
  w.guards=[{kind:'mudir',name:'المدير',doorI:0,x:P.x,z:P.z,sp:1.6,ch:4,range:15,fov:1.2,hear:.9,lines:L_MDR,route:[]},{kind:'ustaz',name:'الأستاذ رياض',doorI:1,x:M.x,z:M.z,sp:1.7,ch:4.25,range:14,fov:1.2,hear:.9,lines:L_TCH,route:[]},{kind:'miss',name:'المعلمة سهام',doorI:1,late:1.6,x:M.x,z:M.z,sp:1.55,ch:3.9,range:14,fov:1.2,hear:.9,lines:L_TCH,route:[]},
   {kind:'man3',name:'الآذن أبو العبد',x:-10,z:-13.9,sp:1.2,ch:3.75,range:11,fov:1.05,hear:.6,lines:L_MAN,route:[[-30,-13.9,4,'look'],[0,-13.9,2],[0,1.5,4,'look'],[14,7,4,'look'],[0,1.5,1],[30,-13.9,4,'look']]}]}
 else{w.seats=s5;w.tz=zN;w.teachAt=[cc(0)-1.9,cc(0)+1.9,zN+1.05];w.room5={x:cc(0),z:-21,hw:5.6,hd:4.4};w.boardAt=[cc(0),1.72,zN+.16];w.seatNpc=s5.map((s,i)=>C.one(s.girl?1:0,(i*5+3)%12,'sit',s.x,s.y+.02,s.z,s.ry,.92+(i%3)*.03));w.chalk=[[cc(0)+2.2,zN+1.5],[cc(0)-2.4,zN+1.5],[cc(0)+.2,zN+4],[cc(0)-.3,zN+6],[cc(0)+5,zN+5],[cc(0)-5,zN+4.4],[cc(0),zN+8],[cc(1)+2,zN+1.6],[cc(1)-2,zN+1.6],[cc(1),zN+6]];
  C.stand(-12,6,4,1,1);C.stand(8,20,4,0,2);[.1,.6].forEach((a,i)=>C.walk(hall,4,i,a));[.3,.8].forEach((a,i)=>C.walk(yd,4,i,a));
  w.guards=[{kind:'ustaz',teacher:1,name:'الأستاذ رياض',x:cc(0),z:zN+1.05,sp:1.6,ch:4,range:14,fov:1.2,hear:.5,lines:L_TCH,route:[[cc(0),zN+1.6,4,'look']]},{kind:'man3',name:'الآذن أبو العبد',x:10,z:-13.9,sp:1.2,ch:3.7,range:10,fov:1,hear:.5,lines:L_MAN,route:[[28,-13.9,4,'look'],[0,-13.9,3],[0,2,5,'look'],[0,-13.9,2],[-14,-13.9,3,'look']]}]}
}

/* ---------- كل مود فيه 3 مهمات ---------- */
const NM=MISSIONS.length;
(()=>{const T1=['استنّوا لحد ما يبعد الحارس','الأغراض بتلمع، دوّروا جوّا وبرّا'],TB=['ارمي ع الشبابيك والقواوير والجرار','كل كسرة إلها صوت، اكسر واهرب'],TH=['لازم تستنوا شوي بين كل خبطة وخبطة لنفس الواحد','ارموا من بعيد وتخبّوا'],TR=['كل العيلة عارفة إنكم هون','لا توقفوا بمكان واحد، وبدّلوا الاتجاه'];
 const col=(mt,m,name,need,r,c,unit,x={})=>({mt,goal:`هرّبوا ${need} ${unit} ع ${'BASE'}`,need,unit,verb:'خذ',limit:420,tips:T1,place:{m,name,n:need+3,r,c},...x}),
 brk=(mt,need,x={})=>({mt,goal:`كسّروا ${need} شبابيك وقواوير واهربوا`,need,unit:'كسرات',verb:'اكسر',limit:360,tips:TB,brkN:1,acts:1,escape:1,...x}),
 hit=(mt,who,need,x={})=>({mt,goal:`خبّطوا ${who} ${need} مرات بالحجار واهربوا`,need,unit:'خبطات',verb:'اخبط',limit:360,tips:TH,hitN:1,acts:1,escape:1,...x}),
 run=(mt,who,t,x={})=>({mt,goal:`اصمدوا ${t} ثانية و${who} وراكم`,need:1,unit:'هروب',verb:'اهرب',limit:t,tips:TR,runN:1,acts:1,gch:1.04,...x});
 const V={
 hosh:[col('غسيل أم العبد','shirt','قميص',6,15,[0,-4],'قطع غسيل'),run('العيلة كلها وراكم','دار أبو العبد',90)],
 jaras:[brk('شبابيك الحارة',8),hit('الجيران ع الباب','الجيران',5,{tips:['ارموا ع الباب أو الشباك، بطلعوا لحالهم','ارموا من بعيد وتخبّوا']})],
 batikh:[hit('فقّعوا أبو محمود','أبو محمود وابنه',6),col('كيزان الذرة','corn','كوز ذرة',7,22,[0,-4],'كيزان ذرة')],
 taba:[col('عصي المختار','cane','عصاي المختار',5,17,[14,2],'عصي'),run('المختار معصّب','المختار وابنه',80)],
 samir:[col('عدّة سمير','tool','مفتاح شق',6,17,[8,-4],'مفاتيح شق'),hit('يوم سمير الأسود','سمير وأهله',6)],
 mudir:[col('دفاتر العلامات','note','دفتر علامات',6,20,[0,-6],'دفاتر'),brk('قزاز المدرسة',7)],
 tabshoura:[{mt:'الأستاذ معصّب',goal:'خبّطوا الأستاذ 10 مرات، وصار يلف أسرع',need:10,limit:420,fast:.68},{mt:'قبل ما يرن الجرس',goal:'خبّطوا الأستاذ 6 مرات بأقل من دقيقتين ونص',need:6,limit:150}],
 jaj:[col('بيض أم عسير','egg','بيضة',9,18,[14,0],'بيضات'),brk('جرار أم عسير',8)],
 baqala:[col('الشوكولاتة المخبّاية','choco','شوكولاتة',7,16,[4,-3],'شوكولاتات'),hit('أبو فتحي والحجر','أبو فتحي وعيلته',6)],
 maamoul:[col('صواني العيد','tray','صينية',6,15,[-1,-6],'صواني'),run('ليلة المقلاية','الست مقلاية وأهلها',90)],
 tabun:[col('أكياس الزعتر','zaatar','كيس زعتر',7,17,[0,-5],'أكياس زعتر'),brk('خربنا البيت',9)],
 shahada:[run('الأهالي كلهم وراكم','الأهالي',90,{place:null}),hit('ارموا ع الأهالي','الأهالي',6,{place:null})],
 ghanam:[run('الجعيريات وراكم','الكلاب وسمحان',80,{place:null}),hit('ارموا ع سمحان وأخوه','سمحان وأخوه',6,{place:null})],
 tata:[{mt:'طاطا مستعجل',goal:'طاطا ماشي أسرع، انكزوه 9 مرات',need:9,limit:420,gsp:1.28},{mt:'خرز المسبحة',goal:'انقطعت مسبحة طاطا، لمّوا 8 خرزات من وراه',need:8,unit:'خرزات',verb:'لم',limit:360,noPoke:1,tips:['لا تمد إيدك ع الخرزة وهو لافّ','المسبحة مفروطة ع الشارع كله'],place:{m:'bead',name:'الخرزة',verb:'لم',act:1,at:[[-12,-14],[3,-16.2],[17,-14.2],[30,-13.6],[31.8,0],[29.6,14],[14,16],[-3,14],[-19,15.8],[-31.6,3]]}}]};
 const L1={hosh:'البرتقال والتين',jaras:'رن واهرب',batikh:'البطيخ',taba:'رجّع الطابة',samir:'نفّس العجال',mudir:'دق واهرب',tabshoura:'طبشورة ع الأستاذ',jaj:'حرامية الجاج',baqala:'الشيبس والبوظة',maamoul:'المعمول السخن',tabun:'الخبز السخن',tata:'انكز طاطا',shahada:'استلام الشهادات',ghanam:'سخول سمحان'};
 for(let i=0;i<NM;i++){MISSIONS[i].b=i;MISSIONS[i].lv=0;MISSIONS[i].mt=L1[MISSIONS[i].id]}
 for(const lv of[1,2])for(let i=0;i<NM;i++){const b=MISSIONS[i],v=V[b.id][lv-1],o={...b,lv};if(!v.fast&&b.id!=='tabshoura'&&!(b.tata&&!v.noPoke))for(const k of['bells','acts','escape','heavy','hens'])delete o[k];Object.assign(o,v);o.goal=o.goal.replace('BASE',b.base);MISSIONS.push(o)}})();
