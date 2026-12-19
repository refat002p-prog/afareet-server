'use strict';
/* وصلة الغرف مع السيرفر: بتعطي اللعبة نفس أوامر الغرف (presence / onPeers / join) */
(()=>{let ws=null,up=false,id='',lobby=null,wait=800;const R=new Map(),conn=[],key=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const tx=o=>{if(ws&&ws.readyState===1&&up)ws.send(JSON.stringify(o))};const setUp=v=>{if(up===v)return;up=v;conn.forEach(f=>f(v))};
function room(name){const P=new Map(),L=[];let mine={},snap=[],t=null,q=false;
 const o={name,in:false,wantJoin:null,build(){snap=[{peer:id,sameTab:true,isMe:true,kind:'viewer',presence:mine},...[...P].map(([k,v])=>({peer:k,sameTab:false,isMe:false,kind:'viewer',presence:v}))]},
  fire(){o.build();if(q)return;q=true;setTimeout(()=>{q=false;L.forEach(f=>f({peers:snap,joined:[],left:[],updated:[]}))},0)},
  hello(){tx({t:'join',r:name,p:mine})},ok(ps){P.clear();for(const[k,v]of ps)P.set(k,v||{});o.in=true;o.fire();tx({t:'p',r:name,p:mine})},put(k,v){P.set(k,v||{});o.fire()},bye(k){P.delete(k);o.fire()},
  api:{name,presence(p){for(const k in p)if(p[k]===null)delete mine[k];else mine[k]=p[k];mine={...mine};o.build();if(!t)t=setTimeout(()=>{t=null;if(o.in)tx({t:'p',r:name,p:mine})},40);return Promise.resolve()},peers:()=>snap,
   onPeers(f){L.push(f);o.fire();return()=>L.splice(L.indexOf(f),1)},onConnection(f){conn.push(f);setTimeout(()=>f(up),0);return()=>conn.splice(conn.indexOf(f),1)},leave(){clearTimeout(t);R.delete(name);L.length=0;tx({t:'leave',r:name});return Promise.resolve()}}};o.build();R.set(name,o);return o}
function open(){ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/ws');ws.binaryType='arraybuffer';ws.onopen=()=>ws.send(JSON.stringify({t:'hi',k:key}));
 ws.onmessage=e=>{if(typeof e.data!=='string'){const u=new Uint8Array(e.data);Mic.recv(String.fromCharCode(...u.subarray(0,14)),u.subarray(14));return}const m=JSON.parse(e.data);if(m.t==='hi'){id=m.id;wait=800;setUp(true);R.forEach(o=>{o.build();o.hello()});return}const o=R.get(m.r);if(!o)return;if(m.t==='ok'){o.ok(m.ps);o.wantJoin?.(true)}else if(m.t==='p')o.put(m.id,m.p);else if(m.t==='bye')o.bye(m.id);else if(m.t==='full')o.wantJoin?.(false)};
 ws.onclose=()=>{R.forEach(o=>o.in=false);setUp(false);setTimeout(open,wait);wait=Math.min(8000,wait*1.6)}}
lobby=room('lobby');lobby.api.join=n=>{if(R.has(n))return Promise.resolve(R.get(n).api);const o=room(n);return new Promise((y,x)=>{const bad=()=>{R.delete(n);tx({t:'leave',r:n});x(Object.assign(new Error('full'),{code:'limit_reached'}))},t=setTimeout(bad,9000);o.wantJoin=k=>{clearTimeout(t);o.wantJoin=null;k?y(o.api):bad()};o.hello()})};
window.netVoice=u=>{if(ws&&ws.readyState===1&&up&&ws.bufferedAmount<32768)ws.send(u)};open();window.claude={use:n=>Promise.resolve(n==='room'?lobby.api:null)}})();
