/* Grown-up mode while you play: every game looks like its card. A soft picture in the card's color, white tiles, teal words, and your coach.
   This file has the same parts as kidart.js (world, player, toy), so the games in index.html call either one. It only draws: rules and scoring stay in index.html. */
(()=>{
const T2=Math.PI*2, PI=Math.PI, {sin,cos,max,min}=Math, clamp=(v,a,b)=>max(a,min(b,v));
const INK='#12302f', TEAL='#0f4c4a', MID='#0f6d67', LINE='#dce6e2', SUN='#f4c65a', CORAL='#e2765a', MINT='#4cc9ad';
let c, col=()=>'#7db9cf', who=()=>'neil';   // col: the color of a game's card. who: the chosen coach
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)), pale=(h,k)=>`rgb(${rgb(h).map(v=>Math.round(255+(v-255)*k)).join()})`, see=(h,a)=>`rgba(${rgb(h).join()},${a})`;
const circ=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.arc(x,y,max(0,r),0,T2); c.fill() }, oval=(x,y,a,b,f,rot=0)=>{ c.fillStyle=f; c.beginPath(); c.ellipse(x,y,a,b,rot,0,T2); c.fill() };
const box=(x,y,w,h,r,f)=>{ c.fillStyle=f; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill() }, edge=(x,y,w,h,r,f,l=1)=>{ c.strokeStyle=f; c.lineWidth=l; c.beginPath(); c.roundRect(x,y,w,h,r); c.stroke() };
const line=(p,w,f)=>{ c.strokeStyle=f; c.lineWidth=w; c.beginPath(); p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.stroke() };
const arc=(x,y,r,w,f,p=1)=>{ c.strokeStyle=f; c.lineWidth=w; c.beginPath(); c.arc(x,y,r,-PI/2,-PI/2+T2*clamp(p,0,1)); c.stroke() };
const pic=(e,x,y,s,rot=0)=>{ c.save(); c.translate(x,y); c.rotate(rot); c.fillStyle='#000'; c.font=`${s}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,0); c.restore() };
// a white tile with a thin line around it, like the cards on the home page
const tile=(x,y,w,h,r,f='#fff')=>{ box(x,y+2,w,h,r,'#12302f24'); box(x,y,w,h,r,f); edge(x,y,w,h,r,LINE) };
const drop=(x,y,r,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(x,y-r*1.6); c.quadraticCurveTo(x+r*1.1,y-r*.1,x+r*.8,y+r*.4); c.arc(x,y+r*.3,r*.85,.1,PI-.1); c.quadraticCurveTo(x-r*1.1,y-r*.1,x,y-r*1.6); c.fill() };
const starAt=(x,y,r,f,rot=0)=>{ c.fillStyle=f; c.beginPath(); for(let i=0;i<10;i++){ const a=i*PI/5-PI/2+rot, q=i%2?r*.5:r; c.lineTo(x+cos(a)*q,y+sin(a)*q) } c.closePath(); c.fill() };
const down=(y,h,a,b)=>{ const q=c.createLinearGradient(0,y,0,y+h); q.addColorStop(0,a); q.addColorStop(1,b); return q };

/* ---------- places ---------- */
const GREEN={coachWarm:1,coachPower:1,coachDesk:1,dance:1,you:1};
// cam: the camera picture is already there. Only its lower edge gets the card's color, so you can always see yourself
function world(k,x,y,w,h,cam){
  const m=GREEN[k]?'#4f9d8a':col(k);
  if(cam){ c.fillStyle=down(y+h*.72,h*.28,see(m,0),see(m,.55)); c.fillRect(x,y+h*.72,w,h*.28) }
  else { c.fillStyle=GREEN[k]?down(y,h,'#eef5f1','#b9d8cf'):down(y,h,pale(m,.12),pale(m,.5)); c.fillRect(x,y,w,h);
    const f=y+h*.82; c.fillStyle='#ffffff59'; c.beginPath(); c.moveTo(x,y+h); c.lineTo(x,f+h*.015); c.quadraticCurveTo(x+w/2,f-h*.025,x+w,f+h*.015); c.lineTo(x+w,y+h); c.fill(); }
  if(k==='puddle'&&!cam){ c.fillStyle=see('#7db9cf',.55); c.fillRect(x,y+h*.82,w,h*.18) } }

/* ---------- the player when the camera is off: your coach ---------- */
const arm=(a,b=a,az=.03,bz=.06)=>({a,b,az,bz,hold:0}), ARMS={down:[.18,.08],up:[2.9,3.02],out:[PI/2,PI/2],star:[2.36,2.46],rope:[.3,1.05,-.1,.45],hold:[1.2,2.3,.1,.2]};
function player(k,x,y,s,{lift=0,phase=0,arms='down',duck=0,tilt=0,seated,floor}){
  const f=s*(seated?1.02:.78), a=sin(phase), run=!seated&&Math.abs(a)>.02, A=arm(...(ARMS[arms]||ARMS.down));
  if(!seated) oval(x,y+f*.01,f*(.34-min(.12,lift/f*.4)),f*.045,'#12302f1f');
  const J=window.FMTrainer.draw(c,who(),x,y,f,{id:arms+duck,L:A,R:A,tilt,jump:lift/f,c:duck*.95,ls:arms==='star'?.95:duck?.5:.12,kl:run?max(0,a)*.9:0,kr:run?max(0,-a)*.9:0},!!seated,{key:'play-'+k});
  if(seated&&k!=='garden'){ const top=y-f*.33, w=f*1.25, to=floor??y+f; box(x-w*.46,top+f*.08,w*.92,to-top,0,'#e6d3bd'); box(x-w/2,top,w,f*.105,f*.04,'#c9a27e') }
  return {wl:J[15],wr:J[16]} }

/* ---------- things to play with ---------- */
const PLANET=['🌙','🪐','🌍','☀️','⭐','🌈','🛸'], RIVAL=['🐢','🐰','🐆'], SIGN=['✊','✋','✌️'];
const GATE={up:{L:arm(2.95,3.06),R:arm(2.95,3.06)},out:{ls:.15,L:arm(PI/2),R:arm(PI/2)},duck:{c:1,ls:.6,L:arm(.7,.9),R:arm(.7,.9)},star:{ls:1,L:arm(2.36,2.46),R:arm(2.36,2.46)}};
const TOYS={
  // words on a tile. p fills it from the left, like a progress bar
  pill(x,y,w,h,f,p,pc=MINT){ const r=min(h*.34,18); tile(x,y,w,h,r,f); if(p!=null){ c.save(); c.beginPath(); c.roundRect(x,y,w,h,r); c.clip(); c.fillStyle=pc; c.globalAlpha=.6; c.fillRect(x,y,w*clamp(p,0,1),h); c.restore(); edge(x,y,w,h,r,LINE) } },
  bed(W,H,y){ const s=min(W,H); box(s*.04,y+s*.012,W-s*.08,H,s*.02,'#e6d3bd'); box(s*.02,y-s*.02,W-s*.04,s*.05,s*.018,'#c9a27e') },   // a planter on the desk
  can(x,y,s,d,t){ c.translate(x,y); c.rotate(d*.18+sin(t*4)*.03); c.scale(s/28,s/28); c.translate(-d*28,9);
    line([[d*12,4],[d*26,-7]],4.6,MID); oval(d*27.5,-8.4,3,6.4,TEAL,d*.5); c.strokeStyle=TEAL; c.lineWidth=3.6; c.beginPath(); c.arc(-d*15,1,9,0,T2); c.stroke(); box(-15,-11,30,25,5,MID); box(-15,5,30,9,4,TEAL); oval(0,-11,13,3,TEAL); box(-10,-6,3.4,9,1.7,'#ffffff66') },
  water(x,y,to,s,t){ for(let i=0;i<14;i++){ const u=(t*1.3+i/14)%1; drop(x+sin(i*2.4)*s*(.08+u*.3),y+(to-y)*(u*.35+u*u*.65),s*(.07+i%3*.015),i%2?'#4f9fc0':'#7db9cf') } },
  // b: 0 a bud to 1 in bloom. wet: it is being watered right now
  bloom(x,y,s,b,f,t,wet){ const H=s*(.4+b*.55), sw=sin(t*1.6+x)*s*.02, X=x+sw, Y=y-H, r=s*(.13+b*.12);
    line([[x,y],[x+sw*.3,y-H*.5],[X,Y]],s*.045,'#3e9b6f'); for(const d of [-1,1]) oval(x+d*s*.13,y-H*.34,s*.14,s*.05,d<0?'#57b487':'#3e9b6f',-d*.6);
    c.fillStyle=f; c.beginPath(); c.moveTo(X-r,Y-r*.5); c.quadraticCurveTo(X-r*.5,Y-r*(.6+b*.4),X-r*.45,Y-r*.2); c.quadraticCurveTo(X,Y-r*2.1,X+r*.45,Y-r*.2); c.quadraticCurveTo(X+r*.5,Y-r*(.6+b*.4),X+r,Y-r*.5); c.quadraticCurveTo(X+r*1.1,Y+r*.9,X,Y+r); c.quadraticCurveTo(X-r*1.1,Y+r*.9,X-r,Y-r*.5); c.fill(); c.fillStyle='#ffffff40'; c.beginPath(); c.ellipse(X,Y-r*.15,r*.36,r*.9,0,0,T2); c.fill();
    if(b>.02&&b<1){ arc(X,Y-r*.2,r*2.1,s*.055,'#ffffffd9'); arc(X,Y-r*.2,r*2.1,s*.055,MID,b) }
    if(b<1&&!wet){ const v=Y-r*3.3+sin(t*3+x)*s*.03; circ(X,v+2,s*.17,'#12302f24'); circ(X,v,s*.17,'#fff'); drop(X,v+s*.02,s*.075,'#4f9fc0') } },
  arrows(x,y,s,d,t){ for(let i=0;i<3;i++){ const u=(t*1.4-i*.22+9)%1, X=x+d*i*s*.6, p=[[X-d*s*.18,y-s*.28],[X+d*s*.12,y],[X-d*s*.18,y+s*.28]]; c.globalAlpha=.45+.55*(1-u); line(p,s*.3,'#fff'); line(p,s*.15,MID) } },
  star(x,y,r,t){ circ(x,y+2,r*1.25,'#12302f24'); circ(x,y,r*1.25,'#fff'); starAt(x,y,r*.92,SUN,sin(t*2+x*.01)*.2) },
  storm(x,y,s,t,hit){ const f=hit?'#c5d0d2':'#7f9297'; for(const [a,b,r] of [[-1,.12,.6],[-.35,-.3,.72],[.42,-.2,.78],[1,.14,.58]]) circ(x+a*s,y+b*s,r*s,f); box(x-s*1.5,y+s*.05,s*3,s*.66,s*.33,f); if(!hit){ c.fillStyle=SUN; c.beginPath(); c.moveTo(x+s*.15,y+s*.35); c.lineTo(x-s*.35,y+s*1.05); c.lineTo(x-s*.02,y+s*1.05); c.lineTo(x-s*.2,y+s*1.65); c.lineTo(x+s*.42,y+s*.85); c.lineTo(x+s*.08,y+s*.85); c.closePath(); c.fill() } },
  lily(x,y,r,on,t){ if(on) for(let k=0;k<2;k++){ const u=(t*.7+k*.5)%1; c.globalAlpha=1-u; c.strokeStyle='#fff'; c.lineWidth=r*.07; c.beginPath(); c.ellipse(x,y,r*(1+u*.5),r*.38*(1+u*.5),0,0,T2); c.stroke() } c.globalAlpha=1; const pad=(dy,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(x,y+dy); c.ellipse(x,y+dy,r,r*.38,0,.3,T2-.08); c.closePath(); c.fill() }; pad(r*.09,on?'#2f8f7a':'#5b8f72'); pad(0,on?MINT:'#86b89a'); if(on){ c.strokeStyle='#fff'; c.lineWidth=r*.05; c.beginPath(); c.ellipse(x,y,r*.7,r*.25,0,.35,T2-.13); c.stroke() } },
  track(x,y,w,h){ tile(x,y,w,h,h*.12); const m=h*.09, l=(h-m*3)/2; for(const i of [0,1]) box(x+m,y+m+i*(l+m),w-m*2,l,l*.22,i?'#d8ebe5':'#eef3f1'); const q=(h-m*2)/8, X=x+w-h*.42; for(let r=0;r<8;r++) for(let a=0;a<2;a++){ c.fillStyle=(r+a)%2?'#fff':INK; c.fillRect(X+a*q,y+m+r*q,q,q) } },
  runner(i,x,y,s){ c.translate(x,y-s*.55); c.scale(-1,1); pic(RIVAL[i],0,0,s*1.35) },   // the pictures look to the left, but the race goes to the right
  orb(i,x,y,r){ tile(x-r,y-r,r*2,r*2,r*.5); pic(PLANET[i%PLANET.length],x,y+r*.06,r*1.25) },
  tank(x,y,w,h,p,n){ tile(x-w/2,y,w,h,w*.34); const m=w*.17, q=(h-m)/n; for(let i=0;i<n;i++) box(x-w/2+m,y+h-(i+1)*q,w-m*2,q-m,w*.13,i<Math.round(p*n)?i===n-1?SUN:MID:'#e7efec') },
  // the coming gate: a white frame with your coach in the shape to make
  gate(w,h,k,ok,t,fade=.85){ const R=w*.07, l=w*.035; box(-w/2,-h/2,w,h,R,ok?'#d5f3eab0':fade<.8?'#ffffff4d':'#ffffff8c'); edge(-w/2,-h/2,w,h,R,'#ffffff',l*1.9); edge(-w/2,-h/2,w,h,R,ok?MINT:MID,l*.8);
    const s=min(h*.4,w*.6), g0=c.globalAlpha; oval(0,s*1.02,s*.4,s*.05,'#12302f26'); c.globalAlpha=g0*min(1,fade+.15); window.FMTrainer.draw(c,who(),0,s,s,GATE[k],false,{key:'gate'}) },
  // a round leather training pad, the kind a boxing coach holds. Same parts as in kidart.js
  pad(x,y,r,f,p,t,em,{near=0,a=0,k=0,spin=0,hot=0}={}){ c.translate(x,y);
    if(!spin&&!hot){ const u=(t*(1+near))%1; c.globalAlpha=(1-u)*.7; arc(0,0,r*(1.3+u*.4),r*.1,'#fff'); c.globalAlpha=1 }
    c.rotate(a); c.scale(1-k*.45,1+k*.28); c.rotate(spin-a);
    circ(0,r*.2,r*1.32,TEAL); circ(0,0,r*1.32,'#fff'); circ(0,0,r*1.22,MID); arc(0,0,r*1.03,r*.15,'#ffffff30'); arc(0,0,r*1.03,r*.15,f,p); circ(0,0,r*.84,'#fff'); arc(0,0,r*.74,r*.03,LINE); pic(em,0,r*.05,r);
    oval(-r*.6,-r*.95,r*.26,r*.07,'#ffffff80',-.6); if(hot>0) circ(0,0,r*1.32,`rgba(255,255,255,${hot})`) },
  pow(x,y,r,f,u,rot){ const e=1-(1-u)**3; c.globalAlpha=1-u; for(let i=0;i<12;i++){ const a=rot+i*T2/12, q=r*(.62+e*.5), l=r*(i%2?.22:.38)*(1-u); const L=[[x+cos(a)*q,y+sin(a)*q],[x+cos(a)*(q+l),y+sin(a)*(q+l)]]; line(L,r*.11,'#fff'); line(L,r*.06,f) } circ(x,y,r*.62*(1-u*.4),'#ffffff66') },
  glove(x,y,s,a,up,k=0){ c.translate(x,y); c.rotate(a); c.scale(1-k*.3,1+k*.2); const G=e=>{ c.beginPath(); c.ellipse(0,0,s*.74+e,s*.62+e,0,0,T2); c.fill(); c.beginPath(); c.ellipse(-s*.12,-up*s*.44,s*.38+e,s*.22+e,up*.25,0,T2); c.fill() }; box(-s*1.12,-s*.44,s*.54,s*.88,s*.14,'#fff'); box(-s*1.05,-s*.37,s*.42,s*.74,s*.1,TEAL); c.fillStyle='#fff'; G(s*.07); c.fillStyle=CORAL; G(0); oval(-s*.12,-up*s*.44,s*.34,s*.17,'#ffffff30',up*.25); oval(s*.12,up*s*.3,s*.26,s*.07,'#ffffff59') },
  joint(x,y,r,f){ circ(x,y,r*1.25,'#fff'); circ(x,y,r*.85,f) },
  log(x,y,w,h){ const q=h*.62; tile(x,y-q/2,w,q,q*.3); c.save(); c.beginPath(); c.roundRect(x+3,y-q/2+3,w-6,q-6,q*.24); c.clip(); c.fillStyle=CORAL; for(let X=x-q;X<x+w+q;X+=q*1.3){ c.beginPath(); c.moveTo(X,y+q/2); c.lineTo(X+q*.6,y+q/2); c.lineTo(X+q*1.2,y-q/2); c.lineTo(X+q*.6,y-q/2); c.fill() } c.restore() },
  bricks(x,y,w,h,b){ c.beginPath(); c.rect(x,y,w,h); c.clip(); c.fillStyle=TEAL; c.fillRect(x,y,w,h); c.fillStyle='#ffffff14'; for(let X=x-h;X<x+w;X+=b*2){ c.beginPath(); c.moveTo(X,y+h); c.lineTo(X+b,y+h); c.lineTo(X+b+h*.5,y); c.lineTo(X+h*.5,y); c.fill() } c.fillStyle='#fff'; c.fillRect(x?x:x+w-b*.12,y,b*.12,h) },
  sponge(x,y,s,rot){ circ(x,y,s*.62,'#ffffff80'); pic('🧽',x,y,s*.86,rot) },
  sign(x,y,s,k){ pic(SIGN[k],x,y,s*.92) },
  bubble(x,y,r,big){ const q=c.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r); q.addColorStop(0,'#ffffffb3'); q.addColorStop(.6,big?'#f4c65a40':'#bfe3f033'); q.addColorStop(1,big?'#e2765ab3':'#4f9fc0a6'); circ(x,y,r,q); arc(x,y,r,max(2,r*.05),'#ffffffe6'); if(big){ arc(x,y,r*1.14,max(2,r*.07),SUN) } oval(x-r*.4,y-r*.42,r*.2,r*.11,'#fff',-.7) },
  hand(x,y,r){ circ(x,y,r,'#ffffff66'); arc(x,y,r,r*.14,'#fff'); arc(x,y,r*.84,r*.12,MID) },
  frame(x,y,w,h,r,o){ edge(x-o/2,y-o/2,w+o,h+o,r+o/2,'#12302f2e',o+4); edge(x-o/2,y-o/2,w+o,h+o,r+o/2,'#fff',o) },
  wall(W,H,x,y,w,h,r){ c.beginPath(); c.rect(0,0,W,H); c.roundRect(x,y,w,h,r); c.clip('evenodd'); c.fillStyle=down(0,H,pale(col('wash'),.14),pale(col('wash'),.5)); c.fillRect(0,0,W,H); box(x-w*.05,y+h+w*.045,w*1.1,w*.04,w*.012,'#fff') },
  btn(x,y,w,h,f,on){ tile(x,y,w,h,h*.2,on?'#d5f3ea':'#fff'); if(on) edge(x+1.5,y+1.5,w-3,h-3,h*.18,MID,3) },
  disc(x,y,r,f){ circ(x,y+2,r,'#12302f24'); circ(x,y,r,'#fff'); arc(x,y,r*.95,r*.09,f==='#ffd23f'?MID:LINE) },
  rays(){}, sunburst(){},
  // a light stage for Dance Party: rings on the floor spread with every beat
  stage(x,y,w,h,fy,b){ c.fillStyle=down(y,h,'#eef5f1','#b9d8cf'); c.fillRect(x,y,w,h); const k=b-Math.floor(b), cx=x+w/2, r=min(w,h)*.36; for(let i=0;i<3;i++){ const u=(k+i)/3; c.globalAlpha=(1-u)*.9; c.strokeStyle='#fff'; c.lineWidth=r*.035; c.beginPath(); c.ellipse(cx,fy,r*(.55+u*1.1),r*.17*(.55+u*1.1),0,0,T2); c.stroke() } c.globalAlpha=1; oval(cx,fy,r*(.62-.04*k),r*.12,'#ffffffb3') },
  // a white card in the middle of the picture, on a soft shade
  card(x,y,w,h,cw,ch){ c.fillStyle='#0d2a2e8c'; c.fillRect(x,y,w,h); tile(x+(w-cw)/2,y+(h-ch)/2,cw,ch,min(cw,ch)*.08) }
};
/* ---------- Masti Run: the road and the things on it. Same parts as in kidart.js, in calm colors ---------- */
const LANDS=[
  {sky:['#bfe0ea','#eef7f4'],g:['#b9dcc4','#aed4ba'],road:['#f3f6f4','#e9efec'],hill:['#a7d0b4','#8fc2a4'],leaf:'#3e9b6f'},
  {sky:['#f3cbb0','#fdf1e0'],g:['#f1dfbd','#ebd6ae'],road:['#faf6ee','#f3ebdd'],hill:['#8fc3cf','#e6cb9d'],leaf:'#4f9d8a'},
  {sky:['#33566b','#e8b9a0'],g:['#7f9fa3','#76969b'],road:['#dfe8e8','#d3dfe0'],hill:['#45667a','#2f4f62'],leaf:'#f4c65a'},
  {sky:['#8fb7cf','#f4f8fa'],g:['#e8f0f3','#dce8ed'],road:['#ffffff','#f1f5f6'],hill:['#c4d8e2','#9dbccb'],leaf:'#2f7f76'}];
const dk=z=>5/(5+z);
Object.assign(TOYS,{
  dsky(w,h,hy,n,t,turn){ const L=LANDS[n], z=min(w/200,h/200), X=-turn*w*.12; c.fillStyle=down(0,hy,...L.sky); c.fillRect(0,0,w,hy+2);
    circ(w*(n===1?.5:.22)+X*.3,hy*(n===1?.8:.5),(n===1?22:14)*z,n===2?'#fbe9c8':'#ffffffb3'); if(n===2) for(let i=0;i<18;i++) circ((i*.7549%1)*w,(i*.5698%1)*hy*.6,1.2,'#ffffffb3');
    for(let i=0;i<3;i++){ const q=((i*.37+.15+t*.006)%1.2-.1)*w, y=hy*(.3+i*.14); box(q,y,(34+i*8)*z,5*z,2.5*z,'#ffffff99'); box(q+8*z,y-3.4*z,(16+i*4)*z,6*z,3*z,'#ffffff99') }
    if(n===1){ c.fillStyle=L.hill[0]; c.fillRect(0,hy-9*z,w,12*z); for(let i=0;i<6;i++) box((i*.618%1)*w,hy-(7-i%3*2.4)*z,18*z,1.2*z,z,'#ffffff80') }
    else if(n===2) for(let i=-2;i*20*z<w+60*z;i++){ const b=(14+((i+9)*37%26))*z; box(i*20*z+X,hy-b,17*z,b+3,2*z,L.hill[i&1]); for(let a=0;a<b/(7*z)-1;a++) if((a+i)&1) box(i*20*z+X+4*z,hy-b+(4+a*7)*z,9*z,2.4*z,z,'#fbe9c899') }
    else if(n===3) for(const [q,a,b] of [[.08,.24,34],[.4,.2,24],[.68,.26,38],[.98,.2,26]]){ const x=w*q+X; c.fillStyle=L.hill[1]; c.beginPath(); c.moveTo(x-w*a,hy+2); c.lineTo(x,hy-b*z); c.lineTo(x+w*a,hy+2); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w*a*.28,hy-b*z*.72); c.lineTo(x,hy-b*z); c.lineTo(x+w*a*.28,hy-b*z*.72); c.lineTo(x+w*a*.08,hy-b*z*.78); c.lineTo(x-w*a*.06,hy-b*z*.7); c.fill() }
    if(n!==2) for(const [q,a,b,f] of n===1?[[0,.3,14,1],[1,.34,16,1]]:n===3?[[.2,.5,7,0],[.8,.5,8,0]]:[[.2,.4,20,0],[.8,.42,24,0],[.02,.3,14,1],[.5,.3,10,1],[.95,.3,15,1]]) oval(w*q+X*(1+f*.6),hy+4*z,w*a,b*z,L.hill[f]) },
  droad(w,h,hy,fy,lw,d,n,turn,cx){ const L=LANDS[n], X=(o,k)=>w/2+(o-cx)*lw*k+turn*(1-k)**2*w*.34, Y=k=>hy+(fy-hy)*k, far=76, near=5/((h-hy)/(fy-hy))-5-.4, st=4; c.fillStyle=L.g[0]; c.fillRect(0,hy,w,h-hy);
    const band=(a,b,k0,k1,f)=>{ c.fillStyle=f; c.beginPath(); c.moveTo(X(a,k0),Y(k0)-.8); c.lineTo(X(b,k0),Y(k0)-.8); c.lineTo(X(b,k1),Y(k1)+.7); c.lineTo(X(a,k1),Y(k1)+.7); c.fill() };
    for(let i=Math.floor((d+far)/st);(i+1)*st>d+near;i--){ const k0=dk(min(far,(i+1)*st-d)), k1=dk(max(near,i*st-d)), e=i&1; if(e){ c.fillStyle=L.g[1]; c.fillRect(0,Y(k0),w,Y(k1)-Y(k0)+.7) }
      band(-1.66,1.66,k0,k1,'#ffffff'); band(-1.6,1.6,k0,k1,MID); band(-1.54,1.54,k0,k1,L.road[e]); if(e) for(const q of [-.5,.5]) band(q-.02,q+.02,k0,k1,'#9fbdb5') } },
  dprop(x,y,s,i,n){ const L=LANDS[n]; oval(x,y,s*.42,s*.08,'#12302f1f');
    if(n===2){ box(x-s*.035,y-s*1.4,s*.07,s*1.4,s*.03,TEAL); circ(x,y-s*1.45,s*.42,'#f4c65a2e'); circ(x,y-s*1.45,s*.16,'#fbe3a6') }
    else if(n===3){ box(x-s*.05,y-s*.3,s*.1,s*.3,s*.02,'#8a6a50'); for(const [b,a] of [[.2,.42],[.55,.33],[.88,.23]]){ c.fillStyle=i%2?L.leaf:'#3b8f84'; c.beginPath(); c.moveTo(x-a*s,y-b*s); c.lineTo(x,y-(b+.55)*s); c.lineTo(x+a*s,y-b*s); c.fill() } c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-s*.09,y-s*1.22); c.lineTo(x,y-s*1.43); c.lineTo(x+s*.09,y-s*1.22); c.fill() }
    else if(n===1){ line([[x,y],[x+s*.07,y-s*.6],[x+s*.18,y-s*1.15]],s*.09,'#b08a68'); for(const [a,q] of [[-.65,.12],[-.45,-.3],[.1,-.42],[.55,-.25],[.7,.15]]){ const p=[x+s*.18,y-s*1.15]; c.fillStyle=q<0?L.leaf:'#3b8573'; c.beginPath(); c.moveTo(...p); c.quadraticCurveTo(p[0]+a*s*.5,p[1]+(q-.36)*s,p[0]+a*s,p[1]+q*s); c.quadraticCurveTo(p[0]+a*s*.45,p[1]+(q-.12)*s,...p); c.fill() } }
    else { box(x-s*.05,y-s*.6,s*.1,s*.6,s*.03,'#9a7860'); oval(x,y-s*1.02,s*.36,s*.52,i%2?L.leaf:'#57b487'); oval(x-s*.1,y-s*1.16,s*.15,s*.24,'#ffffff26') } },
  dhurdle(x,y,w,s,hit){ if(hit){ c.globalAlpha=.5; c.translate(x,y); c.rotate(.12); c.translate(-x,-y+s*.1) } for(const q of [-.46,-.155,.155,.46]) box(x+w*q-s*.04,y-s*.42,s*.08,s*.42,s*.02,TEAL); tile(x-w/2,y-s*.5,w,s*.19,s*.05); const m=w/12; c.save(); c.beginPath(); c.roundRect(x-w/2,y-s*.5,w,s*.19,s*.05); c.clip(); for(let i=0;i<12;i+=2){ c.fillStyle=CORAL; c.beginPath(); c.moveTo(x-w/2+i*m,y-s*.5); c.lineTo(x-w/2+(i+1)*m,y-s*.5); c.lineTo(x-w/2+(i+1.5)*m,y-s*.31); c.lineTo(x-w/2+(i+.5)*m,y-s*.31); c.fill() } c.restore() },
  dblock(x,y,s,i,n,hit){ if(hit) c.globalAlpha=.5; oval(x,y,s*.5,s*.09,'#12302f26'); box(x-s*.42,y-s*.86,s*.84,s*.88,s*.1,TEAL); box(x-s*.42,y-s*.86,s*.84,s*.12,s*.06,'#2b6f6a'); c.save(); c.beginPath(); c.roundRect(x-s*.32,y-s*.62,s*.64,s*.4,s*.06); c.clip(); c.fillStyle='#fff'; c.fillRect(x-s*.32,y-s*.62,s*.64,s*.4); c.fillStyle=SUN; for(let q=-.5;q<.5;q+=.24){ c.beginPath(); c.moveTo(x+q*s,y-s*.22); c.lineTo(x+(q+.12)*s,y-s*.22); c.lineTo(x+(q+.32)*s,y-s*.62); c.lineTo(x+(q+.2)*s,y-s*.62); c.fill() } c.restore() },
  dbar(x,y,w,s,t,hit){ if(hit) c.globalAlpha=.5; for(const d of [-1,1]) box(x+d*w/2-s*.05,y-s*1.75,s*.1,s*1.75,s*.03,TEAL); tile(x-w/2,y-s*1.62,w,s*.48,s*.08); box(x-w/2+3,y-s*1.23,w-6,s*.08,s*.03,CORAL); for(const q of [-.3,0,.3]){ const X=x+w*q, Y=y-s*(1.5-Math.abs(sin(t*4))*.05); line([[X-s*.13,Y],[X,Y+s*.13],[X+s*.13,Y]],s*.06,MID) } },
  darch(x,y,w,s,n,t){ c.lineCap='butt'; for(const [l,f] of [[.5,'#ffffff'],[.36,MID],[.12,SUN]]){ c.strokeStyle=f; c.lineWidth=s*l; c.beginPath(); c.ellipse(x,y,w*.5+s*.2,s*2.5,0,PI,T2); c.stroke() } },
  dgo(x,y,s,t){ for(let i=0;i<2;i++){ const Y=y-s*(.9+i*.32)-Math.abs(sin(t*5))*s*.08, p=[[x-s*.2,Y-s*.1],[x,Y+s*.1],[x+s*.2,Y-s*.1]]; line(p,s*.19,'#fff'); line(p,s*.1,MID) } },
  dlines(w,h,x,y,p,t){ for(let i=0;i<10;i++){ const a=i*2.4+Math.floor(t*12)*.7, u=(t*2+i*.37)%1, r=min(w,h)*(.32+u*.6); line([[x+cos(a)*r,y+sin(a)*r],[x+cos(a)*r*1.15,y+sin(a)*r*1.15]],1.5+u*2.5,'#ffffff80') } },
  // your coach from behind. s: as in Kid mode
  runner3(x,y,s,P,t){ const f=s*.82, A=(a,up)=>up?arm(2.2,2.7,.1,.1):{a:.2,b:-.06,az:a*.75,bz:1.35+a*.5,hold:0}, up=P.jump>.05; oval(x,y,f*(.3-min(.12,P.jump*.3)),f*.04,'#12302f26');
    window.FMTrainer.draw(c,who(),x,y,f,{back:1,fist:1,jump:P.jump*1.1,c:P.c?P.c*.95:.05,ls:P.c?.45:.05,out:.12,kl:up?.55:P.kl*.95,kr:up?.75:P.kr*.95,lean:P.lean*.8,tilt:P.trip?sin(t*30)*6:0,L:A(P.al,up),R:A(P.ar,up)},false,{key:'run'}) }
});
const on=(ctx,f)=>{ const was=c; c=ctx; c.save(); c.lineCap=c.lineJoin='round'; try{ return f() }finally{ c.restore(); c=was } };
const toy=Object.fromEntries(Object.entries(TOYS).map(([k,f])=>[k,(ctx,...a)=>on(ctx,()=>f(...a))]));
// what a pill looks like: ready (white), do it now (yellow), well done (teal), missed (coral)
const TONE={'#ffd23f':[SUN,INK],'#3ce0b4':[MID,'#ffffff'],'#ff5d8f':['#fbe6df','#9c3f26'],'#ffb3c7':['#fbe6df','#9c3f26']};
if(window.FMTrainer) window.FMPlayArt={toy,world:(ctx,...a)=>on(ctx,()=>world(...a)),player:(ctx,...a)=>on(ctx,()=>player(...a)),tone:k=>TONE[k]||['#ffffff',INK],setup(o){ col=o.col; who=o.who }};
})();
