/* 電波が悪くても開けるようにするファイル。index.html と同じ場所に置く */
const APP='golf-app-v2',TILES='golf-tiles-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','./index.html','./icon.png','./saira.woff2','./scope.jpg'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('golf-')&&k!==APP&&k!==TILES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  if(u.hostname==='cyberjapandata.gsi.go.jp'){e.respondWith(caches.open(TILES).then(c=>c.match(e.request.url).then(m=>m||fetch(e.request))));return}
  if(u.origin===location.origin&&u.href.startsWith(self.registration.scope)){
    /* 新しい版があればそれを使い、つながらない時だけ保存版を出す */
    e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(APP).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))}
});
