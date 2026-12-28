// Her sürüm kendi kutusunda durur. Yeni sürümde yalnızca içeriği değişen dosyalar iner.
const SURUM='5',DOSYA={"ikon-192.png": "71390f75076eb959", "ikon-512.png": "9d1fd2699b824fa2", "index.audio.position.worklet.js": "be33985bc7160d6b", "index.audio.worklet.js": "5b476a9c9ce642c0", "index.html": "cff56a66ca6912c7", "index.js": "ffc3898b59fba6f5", "index.pck": "de2941c1a2b96a75", "manifest.json": "8525723ba779bd64", "motor.bin": "e8d69ef9d82bf429"},KUTU='aqua-genesis-'+SURUM;
const ad=u=>{const y=new URL(u,registration.scope);y.search='';y.hash='';const p=y.href.slice(registration.scope.length);return p===''?'index.html':p};
const anahtar=p=>registration.scope+p+'?h='+DOSYA[p];
addEventListener('install',e=>e.waitUntil((async()=>{const k=await caches.open(KUTU);
  await Promise.all(Object.keys(DOSYA).map(async p=>{const a=anahtar(p);if(await k.match(a))return;const eski=await caches.match(a);if(eski)return k.put(a,eski);
    const r=await fetch(a,{cache:'no-store'});if(!r.ok)throw new Error(p+' '+r.status);
    // yarım veya eski dosya gelirse bu sürümü kurma, eldeki kalsın
    const v=await r.clone().arrayBuffer(),h=[...new Uint8Array(await crypto.subtle.digest('SHA-256',v))].map(x=>x.toString(16).padStart(2,'0')).join('').slice(0,16);if(h!==DOSYA[p])throw new Error(p+' eksik geldi');await k.put(a,r)}))})()));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('aqua-genesis-')&&k!==KUTU)await caches.delete(k);await clients.claim()})()));
addEventListener('message',e=>{if(e.data==='gec')skipWaiting()});
addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;const p=ad(e.request.url);if(!(p in DOSYA))return;
  e.respondWith((async()=>await(await caches.open(KUTU)).match(anahtar(p))||fetch(e.request))())});
