// オフラインでも動くように、アプリのファイルを全部iPadに保存しておく
const CACHE='xmas-bingo-v1';
const FILES=["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "voice/1.mp3", "voice/2.mp3", "voice/3.mp3", "voice/4.mp3", "voice/5.mp3", "voice/6.mp3", "voice/7.mp3", "voice/8.mp3", "voice/9.mp3", "voice/10.mp3", "voice/11.mp3", "voice/12.mp3", "voice/13.mp3", "voice/14.mp3", "voice/15.mp3", "voice/16.mp3", "voice/17.mp3", "voice/18.mp3", "voice/19.mp3", "voice/20.mp3", "voice/21.mp3", "voice/22.mp3", "voice/23.mp3", "voice/24.mp3", "voice/25.mp3", "voice/26.mp3", "voice/27.mp3", "voice/28.mp3", "voice/29.mp3", "voice/30.mp3", "voice/31.mp3", "voice/32.mp3", "voice/33.mp3", "voice/34.mp3", "voice/35.mp3", "voice/36.mp3", "voice/37.mp3", "voice/38.mp3", "voice/39.mp3", "voice/40.mp3", "voice/41.mp3", "voice/42.mp3", "voice/43.mp3", "voice/44.mp3", "voice/45.mp3", "voice/46.mp3", "voice/47.mp3", "voice/48.mp3", "voice/49.mp3", "voice/50.mp3", "voice/51.mp3", "voice/52.mp3", "voice/53.mp3", "voice/54.mp3", "voice/55.mp3", "voice/56.mp3", "voice/57.mp3", "voice/58.mp3", "voice/59.mp3", "voice/60.mp3", "voice/61.mp3", "voice/62.mp3", "voice/63.mp3", "voice/64.mp3", "voice/65.mp3", "voice/66.mp3", "voice/67.mp3", "voice/68.mp3", "voice/69.mp3", "voice/70.mp3", "voice/71.mp3", "voice/72.mp3", "voice/73.mp3", "voice/74.mp3", "voice/75.mp3", "voice/bingo.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // 文字（Googleフォント）も一度読み込んだら保存しておく
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{
    const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return r}).catch(()=>hit);
    return hit||net;
  }));
});
