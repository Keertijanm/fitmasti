/* Background music for Grown-up mode: recorded loops in music/, one for each game (made by tools/music/tracks.py, all original tunes).
   A track is fetched only when its game is opened. The music dips while the coach speaks, most of all where speech sits, and comes back slowly. */
(()=>{
const REC=1, PAD=.25;   // PAD: each file starts with a bit of the loop's end, and ends with a bit of its start
const LEN={rocket:29.53846,race:27.42857,rope:30.47619,bunny:31.47541,puddle:30.0,warm:30.6383,power:36.92308,power2:29.38776,ninja:32.54237,bubbles:34.28571,gates:32,posep:30.96774,says:35.55556,wash:33.10345,rps:36.92308,desk:36.92308,garden:40,kite:31.30435,menu:34.28571};   // seconds in one loop
const COACH={coachWarm:['warm'],coachPower:['power','power2'],coachDesk:['desk']}, turn={};
const LOUD=.5, TALK=.18, DIP=-7;   // how loud the music is, how loud under the coach's voice, and the extra cut (dB) in the speech range
let ac=null, out=null, eq=null, src=null, amp=null, name='', t0=0, run=0, level=1, talk=false, quietAt=0, keep=null;
const raw=new Map(), ready=new Map();
const has=n=>n in LEN;
// the track for a game. Power Moves takes turns between its two tracks, and a cool-down gets calm music
function pick(k,step){ if(step?.name==='Cool-down') return 'kite'; const c=COACH[k]; if(c) return c[(turn[k]=((turn[k]??-1)+1))%c.length]; return has(k)?k:'menu' }
function load(n){ if(!has(n)) return Promise.resolve(null); if(!raw.has(n)) raw.set(n,fetch(`music/${n}.mp3?v=${REC}`).then(r=>r.ok?r.arrayBuffer():Promise.reject()).catch(()=>{ raw.delete(n); return null })); return raw.get(n) }
async function open(n){ if(ready.has(n)) return ready.get(n); const b=await load(n); if(!b) return null; const a=await ac.decodeAudioData(b.slice(0)); ready.set(n,a); for(const k of ready.keys()) if(ready.size>2&&k!==n&&k!==name) ready.delete(k); return a }
function mix(tc){ if(!out) return; const t=ac.currentTime; out.gain.setTargetAtTime(talk?TALK*Math.min(1,level*1.2):LOUD*level,t,tc); eq.gain.setTargetAtTime(talk?DIP:0,t,tc) }
function chain(c){ if(out&&ac===c) return; ac=c; ready.clear(); out=c.createGain(); eq=c.createBiquadFilter(); eq.type='peaking'; eq.frequency.value=1700; eq.Q.value=.45; out.gain.value=talk?TALK:LOUD*level; eq.connect(out); out.connect(c.destination) }
// false: the track could not be loaded
async function play(c,n){ stop(); chain(c); const my=++run; name=n; let a=null; try{ a=await open(n) }catch{} if(my!==run) return true; if(!a) return false;
  const from=keep?.n===n?keep.at:0; keep=null; src=c.createBufferSource(); amp=c.createGain(); src.buffer=a; src.loop=true; src.loopStart=PAD; src.loopEnd=PAD+LEN[n]; src.connect(amp); amp.connect(eq);
  t0=c.currentTime+.02-from; amp.gain.setValueAtTime(0,t0+from); amp.gain.linearRampToValueAtTime(1,t0+from+(from?.4:.15)); src.start(t0+from,PAD+from); return true }
function stop(hold=false){ run++; if(src){ const t=ac.currentTime, s=src; if(hold) keep={n:name,at:Math.max(0,t-t0)%LEN[name]}; amp.gain.cancelScheduledValues(t); amp.gain.setTargetAtTime(0,t,.12); s.stop(t+.8); src=amp=null } name='' }
function speak(on){ const now=performance.now(); if(on){ quietAt=now+350; if(!talk){ talk=true; mix(.045) } } else if(talk&&now>quietAt){ talk=false; mix(.4) } }   // down at once, back up slowly, and not between two lines
function setLevel(v){ if(v!==level){ level=v; mix(.4) } }
window.FMMusic={pick,load,play,stop,speak,setLevel,has,LEN,get name(){ return src?name:'' },get talk(){ return talk },get out(){ return out },get src(){ return src }};
})();
