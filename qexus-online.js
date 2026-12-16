(()=>{if(!globalThis.crypto?.getRandomValues||!globalThis.fetch)return;
const project=(location.origin==='https://qexus.github.io'&&['portfolio','manac','fisheries','fisheries-ca'].includes(document.currentScript?.dataset.project))?document.currentScript.dataset.project:null, endpoint='https://qexus.org/qexus-online-github/'+project;
if(!project||!endpoint)return;
const gen=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
const nonce=gen(), sk='qexus:public-analytics:v1:'+project, seven=604800000, valid=/^[a-f0-9]{32}$/;
const respect=()=>navigator.globalPrivacyControl===true||/^(1|yes)$/i.test(navigator.doNotTrack||window.doNotTrack||'')||navigator.webdriver===true;
let last=-30000;
function find(){try{let v=JSON.parse(localStorage.getItem(sk)||'null');return v&&valid.test(v.id)&&Number.isFinite(v.expires)?v:null}catch{return null}}
function save(v){try{localStorage.setItem(sk,JSON.stringify(v));return true}catch{return false}}
function send(body){return fetch(endpoint,{method:'POST',body,headers:{'Content-Type':'text/plain'},credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',keepalive:true}).catch(()=>{});}
function tick(){if(document.visibilityState!=='visible'||performance.now()-last<5000)return;last=performance.now();let p=respect()?null:find();if(p&&p.expires<=Date.now()){p={id:gen(),expires:Date.now()+seven};if(!save(p))p=null}void send(nonce+(p?':'+p.id:''));}
function lang(){const l=(document.documentElement.lang||'').toLowerCase();return l.startsWith('fr')?'fr':l.startsWith('uk')?'uk':l.startsWith('en')?'en':'ru'}
const words={
ru:['Статистика: выключена','Статистика: включена','Если включено, сайт считает уникальные браузеры по случайному коду на 7 дней. Без имени и IP в счётчике.'],
fr:['Statistiques : désactivées','Statistiques : activées','Si vous activez cette option, un code aléatoire de 7 jours permet de compter les navigateurs uniques. Le compteur ne conserve ni nom ni adresse IP.'],
uk:['Статистика: вимкнена','Статистика: увімкнена','За згодою випадковий код на 7 днів допомагає порахувати унікальні браузери. Без імені та IP-адреси в лічильнику.'],
en:['Analytics: off','Analytics: on','If enabled, a random seven-day code counts unique browsers. This counter stores no names or IP addresses.']};
function ready(){tick();if(respect())return;
const w=words[lang()], ns='http://www.w3.org/1999/xhtml', box=document.createElementNS(ns,'details'), summary=document.createElementNS(ns,'summary'), button=document.createElementNS(ns,'button'), label=document.createElementNS(ns,'small');
summary.textContent={ru:'Конфиденциальность',fr:'Confidentialité',uk:'Конфіденційність',en:'Privacy'}[lang()];box.setAttribute('aria-label',w[2]);button.setAttribute('type','button');button.setAttribute('aria-label',w[0]+' / '+w[1]);
function redraw(){const on=Boolean(find());button.textContent=on?w[1]:w[0];button.setAttribute('aria-pressed',String(on))}
button.addEventListener('click',e=>{if(!e.isTrusted||respect())return;const current=find();if(current){try{localStorage.removeItem(sk)}catch{}void send(nonce+'!'+current.id)}else if(save({id:gen(),expires:Date.now()+seven})){last=-30000;tick()}redraw()});
label.textContent=' '+w[2];box.append(summary,button,label);document.body.append(box);redraw()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();
document.addEventListener('visibilitychange',tick);setInterval(tick,30000);})();
