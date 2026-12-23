const V='bj27-v32';
const PRE=["./", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "img/f1.jpg", "img/f2.jpg", "img/f3.jpg", "img/f4.jpg", "img/f5.jpg", "img/f6.jpg", "img/f7.jpg", "img/f8.jpg", "img/f9.jpg", "img/m1.jpg", "img/m10.jpg", "img/m2.jpg", "img/m3.jpg", "img/m4.jpg", "img/m5.jpg", "img/m6.jpg", "img/m7.jpg", "img/m8.jpg", "img/m9.jpg", "img/u1.jpg", "img/u2.jpg", "img/u3.jpg", "img/u4.jpg", "img/u5.jpg", "img/u6.jpg", "index.html", "manifest.webmanifest", "trip.ics", "vendor/anuphan-latin.woff2", "vendor/anuphan-thai.woff2", "vendor/cmaps/Adobe-GB1-UCS2.bcmap", "vendor/cmaps/GB-EUC-H.bcmap", "vendor/cmaps/GBK-EUC-H.bcmap", "vendor/cmaps/GBK-EUC-V.bcmap", "vendor/cmaps/GBK2K-H.bcmap", "vendor/cmaps/GBKp-EUC-H.bcmap", "vendor/cmaps/UniGB-UCS2-H.bcmap", "vendor/cmaps/UniGB-UCS2-V.bcmap", "vendor/cmaps/UniGB-UTF16-H.bcmap", "vendor/images/layers-2x.png", "vendor/images/layers.png", "vendor/images/marker-icon-2x.png", "vendor/images/marker-icon.png", "vendor/images/marker-shadow.png", "vendor/leaflet.css", "vendor/leaflet.js", "vendor/pdf.min.js", "vendor/pdf.worker.min.js", "vendor/qrcode.js"];
const KEEP=[V,'bj27-tiles','bj27-photos2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>!KEEP.includes(k)).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(n,q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(n).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.hostname.includes('autonavi.com')){e.respondWith(caches.open('bj27-tiles').then(c=>c.match(q)).then(r=>r||fetch(q).then(n=>put('bj27-tiles',q,n))));return}
 if(u.hostname==='images.unsplash.com'){e.respondWith(caches.open('bj27-photos2').then(c=>c.match(q.url)).then(r=>r||fetch(q).then(n=>put('bj27-photos2',q.url,n))));return}
 if(u.origin!==location.origin)return;
 // หน้าแอพ: เอาของใหม่จากเน็ตก่อน ถ้าช้าเกิน 3 วินาทีหรือไม่มีเน็ต ใช้ของในเครื่อง
 if(q.mode==='navigate'&&!u.pathname.endsWith('.ics')){const old=()=>caches.match('index.html');e.respondWith(new Promise(ok=>{const t=setTimeout(()=>old().then(r=>r&&ok(r)),3000);fetch(q).then(r=>{clearTimeout(t);ok(r.ok?put(V,'index.html',r):old().then(o=>o||r))}).catch(()=>{clearTimeout(t);old().then(o=>ok(o||Response.error()))})}));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(n=>put(V,q,n))));
});
