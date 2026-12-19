'use strict';
// سيرفر عفاريت الحارة: بقدّم ملفات اللعبة وبوصّل اللاعبين ببعض. ما بحفظ إشي.
const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto'),{WebSocketServer}=require('ws');
const PORT=process.env.PORT||3000,MAX_ROOM=8,MAX_CONN=300;
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.mp3':'audio/mpeg'};
const FILES=new Set(['index.html','three.min.js','online.js','world.js','chars.js','audio.js','missions.js','net.js','game.js','mic.js','extra.js','v-um.mp3','v-um2.mp3','v-um3.mp3','v-um4.mp3','v-um5.mp3','v-miss.mp3','v-hajj.mp3','v-mukhtar.mp3','v-natoor.mp3','v-man1.mp3','v-man2.mp3','v-man3.mp3','v-samir.mp3','v-mudir.mp3','v-ustaz.mp3','v-fathi.mp3','v-tata.mp3','v-mohammad.mp3','v-rayan.mp3','v-abed.mp3','v-tasneem.mp3','v-rania.mp3','v-adam.mp3','v-sobha.mp3','m1.jpg','m2.jpg','m3.jpg','m4.jpg','m5.jpg','m6.jpg','m7.jpg','m8.jpg','m9.jpg','m10.jpg','m11.jpg','m12.jpg']);
const server=http.createServer((q,r)=>{const f=(q.url.split('?')[0].slice(1))||'index.html';if(!FILES.has(f)){r.writeHead(404);return r.end('404')}
 r.writeHead(200,{'content-type':TYPES[path.extname(f)],'cache-control':f==='three.min.js'?'public, max-age=86400':'no-cache','x-content-type-options':'nosniff'});fs.createReadStream(path.join(__dirname,f)).pipe(r)});
const wss=new WebSocketServer({server,path:'/ws',maxPayload:8192}),rooms=new Map(),byId=new Map();
const send=(s,o)=>{if(s.readyState===1&&s.bufferedAmount<262144)s.send(typeof o==='string'?o:JSON.stringify(o))};
const cast=(m,o,but)=>{const t=JSON.stringify(o);for(const s of m.keys())if(s!==but)send(s,t)};
const leave=(s,r)=>{const m=rooms.get(r);if(!m||!m.delete(s))return;s.rooms.delete(r);if(!m.size)rooms.delete(r);else cast(m,{t:'bye',r,id:s.id})};
wss.on('connection',s=>{if(wss.clients.size>MAX_CONN)return s.close(1013);s.rooms=new Set();s.alive=true;s.tok=120;s.vt=40;s.vs=Date.now();s.ts=Date.now();
 s.on('pong',()=>s.alive=true);s.on('error',()=>{});s.on('close',()=>{for(const r of[...s.rooms])leave(s,r);if(byId.get(s.id)===s)byId.delete(s.id)});
 s.on('message',(d,bin)=>{const n=Date.now();if(bin){/* صوت: بنعاد بثّه لنفس الغرفة بس، بدون تسجيل */s.vt=Math.min(40,s.vt+(n-s.vs)*.022);s.vs=n;if(s.vt<1||!s.id||d.length>1200)return;s.vt--;const o=Buffer.concat([Buffer.from(s.id,'latin1'),d]);for(const r of s.rooms)if(r!=='lobby')for(const q of rooms.get(r)?.keys()||[])if(q!==s&&q.readyState===1&&q.bufferedAmount<65536)q.send(o);return}s.tok=Math.min(120,s.tok+(n-s.ts)*.06);s.ts=n;if(s.tok<1)return;s.tok--;let m;try{m=JSON.parse(d)}catch(e){return}if(!m||typeof m!=='object')return;
  if(m.t==='hi'&&!s.id){if(typeof m.k!=='string'||m.k.length<16||m.k.length>64)return s.close();s.id=crypto.createHash('sha256').update(m.k).digest('hex').slice(0,14);const o=byId.get(s.id);if(o){for(const r of[...o.rooms])leave(o,r);o.close()}byId.set(s.id,s);return send(s,{t:'hi',id:s.id})}
  if(!s.id||typeof m.r!=='string'||!/^(lobby|shabab-\d{4,6})$/.test(m.r))return;const p=m.p&&typeof m.p==='object'&&!Array.isArray(m.p)?m.p:{};
  if(m.t==='join'){if(s.rooms.has(m.r))return;let g=rooms.get(m.r);if(m.r!=='lobby'&&((g&&g.size>=MAX_ROOM)||s.rooms.size>=3))return send(s,{t:'full',r:m.r});if(!g)rooms.set(m.r,g=new Map());send(s,{t:'ok',r:m.r,ps:[...g].map(([q,v])=>[q.id,v])});g.set(s,p);s.rooms.add(m.r);cast(g,{t:'p',r:m.r,id:s.id,p},s)}
  else if(m.t==='p'&&s.rooms.has(m.r)){const g=rooms.get(m.r);g.set(s,p);cast(g,{t:'p',r:m.r,id:s.id,p},s)}
  else if(m.t==='leave')leave(s,m.r)})});
setInterval(()=>{for(const s of wss.clients){if(!s.alive){s.terminate();continue}s.alive=false;s.ping()}},25000);
server.listen(PORT,()=>console.log('اللعبة شغّالة: http://localhost:'+PORT));
