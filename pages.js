/* Shared by the search landing pages. Needs hinglish.js; pages with pictures also need trainer.js (coaches) or kidart.js (kids).
   <canvas data-coach="neil" data-move="squat" data-per="2.2" data-sit>  a coach showing one move
   <canvas data-art="rope">  a picture from kidart.js */
(()=>{
const L=window.FMLang; if(L){ Object.assign(L.H,window.PAGE_HI||{}); L.apply() }
// one video at a time
const vids=[...document.querySelectorAll('video')]; vids.forEach(v=>v.addEventListener('play',()=>vids.forEach(o=>{ if(o!==v) o.pause() })));

window.FMKidArt&&(document.fonts?document.fonts.load('800 20px "Baloo 2"').catch(()=>{}):Promise.resolve()).then(()=>FMKidArt.start(document.body,()=>true));

const still=matchMedia('(prefers-reduced-motion:reduce)').matches, cs=[...document.querySelectorAll('canvas[data-move]')], seen=new Set();
function draw(c,ms){
  const r=c.getBoundingClientRect(), d=Math.min(2,devicePixelRatio||1), W=Math.round(r.width*d), H=Math.round(r.height*d); if(!W||!H) return;
  if(c.width!==W||c.height!==H){ c.width=W; c.height=H }
  const x=c.getContext('2d'), t=ms/1000, M=window.FMTrainer; x.clearRect(0,0,W,H);
  if(!M) return;
  c.dataset.move.split(' ').forEach((m,i,all)=>{ const sit='sit' in c.dataset, who=c.dataset.coach.split(' ')[i], per=+c.dataset.per.split(' ')[i], px=W*(i+.5)/all.length, s=Math.min(H*(sit?.66:.6),W/all.length*(sit?.66:.62));
    M.draw(x,who,px,sit?H*.99:H*.93,s,M.MOVES[m](still?(m==='squat'?.4:.2):t/per%1),sit,{key:c.dataset.key||(c.dataset.key='c'+cs.indexOf(c)),t}) });
  if('sit' in c.dataset){ x.fillStyle='#c9a27e'; x.beginPath(); x.roundRect(W*.06,H*.8,W*.88,H*.07,H*.03); x.fill(); x.fillStyle='#e6d3bd'; x.fillRect(W*.1,H*.87,W*.8,H*.13) } }
let on=false, last=0;
function loop(ms){ if(document.hidden||!seen.size){ on=false; return } if(ms-last>32){ last=ms; seen.forEach(c=>draw(c,ms)) } requestAnimationFrame(loop) }
const go=()=>{ if(!on&&!still){ on=true; requestAnimationFrame(loop) } };
if(still){ const all=()=>cs.forEach(c=>draw(c,600)); all(); addEventListener('resize',all) }
else { const io=new IntersectionObserver(es=>{ es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)); go() }); cs.forEach(c=>io.observe(c)); document.addEventListener('visibilitychange',go) }
})();
