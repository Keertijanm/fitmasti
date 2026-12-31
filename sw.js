// FitMasti service worker: lets the app open from the home screen and start even when offline.
const CACHE='fitmasti-v32', TRACKER='fitmasti-tracker-1', VOICE='fitmasti-voice-1', MUSIC='fitmasti-music-1';   // VOICE: the coach's recordings, each file name carries its version. MUSIC: the same for Grown-up mode's music. TRACKER: the body tracker, about 30 MB, so it stays when the app is updated (play-on-tv.html can also fill it)
const SHELL=['./','./index.html','./play-on-tv.html','./pages.css','./pages.js','./modes.js','./coach.js','./trainer.js','./music.js','./kidart.js','./playart.js','./logo.svg','./hinglish.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./og-image.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())) });
const isTracker=u=>/cdn\.jsdelivr\.net|storage\.googleapis\.com/.test(new URL(u).host);
// older versions kept the body tracker with the pages: move it over before the old copy goes
async function moveTracker(from){ const old=await caches.open(from), to=await caches.open(TRACKER); for(const req of await old.keys()) if(isTracker(req.url)){ const r=await old.match(req,{ignoreVary:true}); if(r&&!(await to.match(req.url,{ignoreVary:true}))) await to.put(req.url,r) } }
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>![CACHE,VOICE,MUSIC,TRACKER].includes(k)).map(async k=>{ if(/^fitmasti-v/.test(k)) await moveTracker(k).catch(()=>{}); return caches.delete(k) }))).then(()=>self.clients.claim())) });
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url);
  if(url.origin===location.origin&&url.pathname.endsWith('.mp4')) return;   // videos are big: stream them, do not keep a copy
  if(url.origin===location.origin&&/\/(coach|music)\//.test(url.pathname)){ e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{ if(r.ok){ const copy=r.clone(); caches.open(url.pathname.includes('/music/')?MUSIC:VOICE).then(c=>c.put(req,copy)) } return r }))); return }
  if(url.origin===location.origin){
    // our own pages: try the network first so updates show up, fall back to the saved copy
    e.respondWith(fetch(req).then(r=>{ const copy=r.clone(); caches.open(CACHE).then(c=>c.put(req,copy)); return r }).catch(()=>caches.match(req,{ignoreSearch:req.mode==='navigate'}).then(r=>r||caches.match('./index.html'))));
  } else if(/cdn\.jsdelivr\.net|storage\.googleapis\.com|fonts\.(googleapis|gstatic)\.com/.test(url.host)){
    // the body tracker and fonts: keep a copy after the first download
    e.respondWith(caches.match(req,{ignoreVary:true}).then(hit=>hit||fetch(req).then(r=>{ if(r.ok||r.type==='opaque'){ const copy=r.clone(); caches.open(isTracker(req.url)?TRACKER:CACHE).then(c=>c.put(req,copy)) } return r })));
  }
});
