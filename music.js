/* Background music for Grown-up mode: recorded loops in music/, one for each game (made by tools/music/tracks.py, all original tunes).
   A track is fetched only when its game's page is opened. The music dips while the coach speaks, most of all where speech sits, and comes back slowly. */
(()=>{
const REC=2, PAD=.25;   // PAD: each file starts with a bit of the loop's end, and ends with a bit of its start
const LEN={run:26.30136,rocket:29.53846,race:27.42857,rope:30.47619,bunny:31.47542,puddle:30.0,warm:30.6383,power:36.92308,power2:29.38776,ninja:32.54238,bubbles:34.28571,gates:32.0,posep:30.96773,says:35.55556,wash:33.10345,rps:36.92308,desk:36.92308,garden:40.0,kite:31.30435,menu:34.28571};   // seconds in one loop
const COACH={coachWarm:['warm'],coachPower:['power','power2'],coachDesk:['desk']}, turn={};
// Under the coach's voice the music steps back mostly in the speech range, so the beat goes on. A short word (a count, "Up!") needs a smaller step.
const LOUD=.95, TALK=[.95,.72,.5], DIP=[0,-9,-12.5];   // [music alone, under a short word, under a sentence]: loudness, and the cut in the speech range (dB)
let ac=null, out=null, eq=null, src=null, amp=null, name='', t0=0, run=0, level=1, talk=0, lim=null, quietAt=0, keep=null;
const raw=new Map(), ready=new Map();
const has=n=>n in LEN;
// the track for a game. Power Moves takes turns between its two tracks, and a cool-down gets calm music
function pick(k,step){ if(step?.name==='Cool-down') return 'kite'; const c=COACH[k]; if(c) return c[(turn[k]=((turn[k]??-1)+1))%c.length]; return has(k)?k:'menu' }
function load(n){ if(!has(n)) return Promise.resolve(null); if(!raw.has(n)) raw.set(n,fetch(`music/${n}.mp3?v=${REC}`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>{ raw.delete(n); return null })); return raw.get(n) }
async function open(n){ if(ready.has(n)) return ready.get(n); const b=await load(n); if(!b) return null; const a=await ac.decodeAudioData(b.slice(0)); ready.set(n,a); for(const k of ready.keys()) if(ready.size>2&&k!==n&&k!==name) ready.delete(k); return a }
function mix(tc){ if(!out) return; const t=ac.currentTime; out.gain.setTargetAtTime(talk?Math.min(TALK[talk],LOUD*level):LOUD*level,t,tc); eq.gain.setTargetAtTime(DIP[talk],t,tc) }
function chain(c){ if(out&&ac===c) return; ac=c; ready.clear(); out=c.createGain(); eq=c.createBiquadFilter(); eq.type='peaking'; eq.frequency.value=1700; eq.Q.value=.45; out.gain.value=LOUD*level; eq.connect(out); out.connect(bus(c)) }
// the music and the coach share one limiter, so together they never crackle
function bus(c){ if(lim?.context!==c){ lim=c.createDynamicsCompressor(); lim.threshold.value=-4; lim.knee.value=3; lim.ratio.value=20; lim.attack.value=.002; lim.release.value=.12; const g=c.createGain(); g.gain.value=.98; lim.connect(g); g.connect(c.destination) } return lim }
// false: the track could not be loaded
async function play(c,n){ stop(); chain(c); const my=++run; name=n; let a=null; try{ a=await open(n) }catch{} if(my!==run) return true; if(!a) return false;
  const from=keep?.n===n?keep.at:0; keep=null; src=c.createBufferSource(); amp=c.createGain(); src.buffer=a; src.loop=true; src.loopStart=PAD; src.loopEnd=PAD+LEN[n]; src.connect(amp); amp.connect(eq);
  t0=c.currentTime+.02-from; amp.gain.setValueAtTime(0,t0+from); amp.gain.linearRampToValueAtTime(1,t0+from+(from?.4:.15)); src.start(t0+from,PAD+from); return true }
function stop(hold=false){ run++; if(src){ const t=ac.currentTime, s=src; if(hold) keep={n:name,at:Math.max(0,t-t0)%LEN[name]}; amp.gain.cancelScheduledValues(t); amp.gain.setTargetAtTime(0,t,.12); s.stop(t+.8); src=amp=null } name='' }
function speak(n){ const now=performance.now(); if(n){ quietAt=now+140; if(n!==talk){ const more=n>talk; talk=n; mix(more?.03:.12) } } else if(talk&&now>quietAt){ talk=0; mix(.16) } }   // n: 1 for a short word, 2 for a sentence. Down at once, and soon back up
function setLevel(v){ if(v!==level){ level=v; mix(.4) } }
window.FMMusic={pick,load,play,stop,speak,bus,setLevel,has,LEN,get name(){ return src?name:'' },get talk(){ return talk },get out(){ return out },get src(){ return src }};
})();
