(()=>{if(!globalThis.crypto?.getRandomValues||!globalThis.fetch)return;
const project=(location.origin==='https://qexus.github.io'&&['portfolio','manac','fisheries','fisheries-ca'].includes(document.currentScript?.dataset.project))?document.currentScript.dataset.project:null, endpoint='https://qexus.org/qexus-online-github/'+project;
if(!project||!endpoint)return;
const nonce=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
try{localStorage.removeItem('qexus:public-analytics:v1:'+project)}catch{}
const privacy=()=>navigator.globalPrivacyControl===true||/^(1|yes)$/i.test(navigator.doNotTrack||window.doNotTrack||'');
// First-visit marker stays in this browser. Only a count category is sent.
const firstKey='qexus:seen-in-week:v2:'+project, week=7*86400000;
function hitKind(){
 if(navigator.webdriver===true)return ':bot';
 if(privacy())return '';
 try{
  const now=Date.now(), until=Number(localStorage.getItem(firstKey)||0);
  if(until>now&&until<=now+week)return ':hit';
  localStorage.setItem(firstKey,String(now+week));
  return ':new';
 }catch{return ':hit'}
}
let first=true,last=-Infinity;
function tick(){
 if(document.visibilityState!=='visible'||performance.now()-last<5000)return;
 last=performance.now();
 const body=nonce+(first?(privacy()?'':hitKind()):'');
 first=false;
 void fetch(endpoint,{method:'POST',body,headers:{'Content-Type':'text/plain'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true}).catch(()=>{});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick,{once:true});else tick();
document.addEventListener('visibilitychange',tick);setInterval(tick,30000);})();
