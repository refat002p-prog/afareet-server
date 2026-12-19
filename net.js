'use strict';
/* اللعب الجماعي: كل لاعب بنشر حالته، والمضيف (أقدم واحد بالغرفة) بنشر حالة المهمة والحراس */
const Net={R:null,room:null,code:'',me:'me',t0:0,status:'wait',peers:[],lobby:[],err:'',onlobby(){},onroom(){},
 async init(){try{const c=window.claude;if(!c||!c.use){this.status='off';this.onlobby();return}const R=await c.use('room');if(!R){this.status='off';this.onlobby();return}this.R=R;R.onConnection(v=>{if(this.status!=='dead'){this.status=v?'on':'wait';this.onlobby()}},()=>{this.status='dead';this.room=null;this.onlobby();this.onroom()});R.onPeers(ch=>{this.lobby=ch.peers;const m=ch.peers.find(p=>p.sameTab);if(m)this.me=m.peer;this.onlobby()},()=>{})}catch(e){this.status='off';this.onlobby()}},
 get team(){return !!this.room},
 async join(code,mk){this.err='';code=String(code).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g,'').slice(0,6);if(code.length<4||!this.R){this.err='الرقم لازم 4 خانات';return false}try{await this.leave();const r=await this.R.join('shabab-'+code,{mk:mk?1:0,n:me.name||''});this.room=r;this.code=code;this.t0=Date.now();const m=this.R.peers().find(p=>p.sameTab);if(m)this.me=m.peer;r.onPeers(ch=>{if(this.room!==r)return;this.peers=ch.peers.filter(p=>p.kind==='viewer');this.onroom()},()=>{if(this.room===r){this.room=null;this.onroom()}});return true}catch(e){if(e.code==='busy'&&mk<4)return this.join(1000+Math.random()*9000|0,mk+1);this.err={limit_reached:'الغرفة مليانة أو في ضغط، جرّب وحدة ثانية',no:'صاحب الغرفة ما وافق',late:'صاحب الغرفة ما رد، جرّب كمان مرة',none:'ما في غرفة مفتوحة بهالرقم',cancel:''}[e.code]??'ما زبطت، جرّب كمان مرة';return false}},
 async leave(){const r=this.room;this.room=null;this.peers=[];this.code='';if(r){try{await r.leave()}catch(e){}}if(this.R)this.R.presence({rm:null}).catch(()=>{})},
 others(){return this.peers.filter(p=>!p.sameTab&&p.presence&&p.presence.t0)},
 host(){if(!this.room)return this.me;let b=[this.t0,this.me];for(const p of this.others()){const t=+p.presence.t0||1e15;if(t<b[0]||(t===b[0]&&p.peer<b[1]))b=[t,p.peer]}return b[1]},
 get isHost(){return this.host()===this.me},
 send(o){if(this.room)this.room.presence(o).catch(()=>{})},
 advertise(o){if(this.R)this.R.presence({rm:o}).catch(()=>{})},
 rooms(){const m={};for(const p of this.lobby){const r=p.presence&&p.presence.rm;if(!r||typeof r.c!=='string'||p.sameTab||!/^\d{4,6}$/.test(r.c))continue;m[r.c]={c:r.c,n:String(r.n||'').slice(0,14),ms:clamp(r.ms|0,0,MISSIONS.length-1),k:clamp(r.k|0,1,8),p:!!r.p}}return Object.values(m)}};
