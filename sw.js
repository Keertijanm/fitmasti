// FitMasti service worker: lets the app open from the home screen and start even when offline.
const CACHE='fitmasti-v34', TRACKER='fitmasti-tracker-1', VOICE='fitmasti-voice-1', MUSIC='fitmasti-music-1';   // VOICE: the coach's recordings, each file name carries its version. MUSIC: the same for Grown-up mode's music. TRACKER: the body tracker (30 MB) saved by v32, kept so nobody downloads it again
const SHELL=['./','./index.html','./modes.js','./coach.js','./trainer.js','./music.js','./kidart.js','./playart.js','./logo.svg','./hinglish.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./og-image.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())) });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==VOICE&&k!==MUSIC&&k!==TRACKER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())) });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin===location.origin&&url.pathname.endsWith('.mp4')) return;   // videos are big: stream them, do not keep a copy
  if(url.origin===location.origin&&/\/(coach|music)\//.test(url.pathname)){ e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{ if(r.ok){ const copy=r.clone(); caches.open(url.pathname.includes('/music/')?MUSIC:VOICE).then(c=>c.put(req,copy)) } return r }))); return }
  if(url.origin===location.origin){
    // our own pages: try the network first so updates show up, fall back to the saved copy
    e.respondWith(fetch(req).then(r=>{ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy)); return r }).catch(()=>caches.match(req).then(r=>r||caches.match('./index.html'))));
  } else if(/cdn\.jsdelivr\.net|storage\.googleapis\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host)){
    // the body tracker and fonts: keep a copy after the first download
    e.respondWith(caches.match(req,{ignoreVary:true}).then(hit=>hit||fetch(req).then(r=>{ if(r.ok||r.type==='opaque'){ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy)) } return r })));
  }
});
