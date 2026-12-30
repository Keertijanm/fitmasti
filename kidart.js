/* The pictures on the Kid mode home page: the players, a small moving scene for each game, and the big scene at the top.
   Everything is our own artwork, drawn here with code, so there are no picture files to load.
   SCENES: one entry per game or routine, in a box of 200 x 150. bg() is painted once and kept, fg(t) moves (t in seconds). */
(()=>{
const PI=Math.PI, {sin,cos,abs,max,min}=Math, T2=PI*2, INK='#2a1a5e';
const wv=(t,per)=>(1-cos(t/per*T2))/2;
let c;
/* ---------- brushes ---------- */
const circ=(x,y,r,col)=>{ c.fillStyle=col; c.beginPath(); c.arc(x,y,max(0,r),0,7); c.fill() };
const oval=(x,y,a,b,col,rot=0)=>{ c.fillStyle=col; c.beginPath(); c.ellipse(x,y,a,b,rot,0,7); c.fill() };
const box=(x,y,w,h,r,col)=>{ c.fillStyle=col; c.beginPath(); c.roundRect(x,y,w,h,r); c.fill() };
const poly=(p,col)=>{ c.fillStyle=col; c.beginPath(); p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.closePath(); c.fill() };
const line=(p,w,col)=>{ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])); c.stroke() };
const limb=(p,w,col,o)=>{ line(p,w+o*2,INK); line(p,w,col) };
const grad=(y0,y1,...cols)=>{ const g=c.createLinearGradient(0,y0,0,y1); cols.forEach((k,i)=>g.addColorStop(i/(cols.length-1),k)); return g };
const sky=(...cols)=>{ c.fillStyle=grad(0,150,...cols); c.fillRect(-300,-300,800,750) };
const at=(x,y,rot,k,f)=>{ c.save(); c.translate(x,y); c.rotate(rot); c.scale(k,k); f(); c.restore() };
const cloud=(x,y,k,col='#ffffffe6')=>{ for(const [a,b,r] of [[-14,2,8],[-4,-4,11],[8,-1,9],[17,3,6]]) circ(x+a*k,y+b*k,r*k,col); box(x-22*k,y+2*k,45*k,8*k,4*k,col) };
const hill=(x,y,a,b,col)=>oval(x,y,a,b,col);
const star=(x,y,r,col,rot=0,q=.5)=>poly([...Array(10)].map((_,i)=>[x+sin(rot+i*PI/5)*r*(i%2?q:1),y-cos(rot+i*PI/5)*r*(i%2?q:1)]),col);
const rays=(x,y,R,n,col,rot=0)=>{ for(let i=0;i<n;i++){ const a=rot+i*T2/n, d=PI/n*.5; poly([[x,y],[x+cos(a-d)*R,y+sin(a-d)*R],[x+cos(a+d)*R,y+sin(a+d)*R]],col) } };
const shade=(x,y,a)=>oval(x,y,a,a*.2,'#1b10453d');
const flower=(x,y,k,col,sway=0)=>{ line([[x,y],[x+sway*.4,y-14*k]],2.4*k,'#2f9e5b'); oval(x+4*k,y-5*k,4*k,2*k,'#3fbf6f',-.5); for(let i=0;i<5;i++) circ(x+sway*.4+cos(i*T2/5+sway*.05)*4.4*k,y-15*k+sin(i*T2/5+sway*.05)*4.4*k,3.4*k,col); circ(x+sway*.4,y-15*k,2.8*k,'#ffd23f') };
const sun=(x,y,r,t=0)=>{ rays(x,y,r*2,12,'#ffd23f66',t*.15); circ(x,y,r,'#ffd23f'); circ(x-r*.25,y-r*.25,r*.55,'#ffe88a') };

/* ---------- the players ---------- */
const WHO={
  kiwi:{skin:'#f3b98c',hair:'#5b3320',style:'pony',top:'#2ed3a4',topD:'#1fb489',shorts:'#4b2fb0',shoe:'#ff5d8f',band:'#ff5d8f',badge:'K'},
  tara:{skin:'#c98350',hair:'#2b1a18',style:'tails',top:'#ff5d8f',topD:'#e0417a',shorts:'#5a35c4',shoe:'#ffd23f',tie:'#ffd23f',badge:'*'},
  veer:{skin:'#d99a66',hair:'#2a1b1b',style:'spiky',top:'#ffb627',topD:'#ee9a12',shorts:'#1f6fd1',shoe:'#ff5d5d',badge:'5'},
  zoya:{skin:'#a8683d',hair:'#1f1518',style:'buns',top:'#59c3ff',topD:'#35a5e6',shorts:'#ff7a2f',shoe:'#fff',tie:'#ff5d8f',badge:'3'},
  jeet:{skin:'#dba273',hair:'#1f8fe0',style:'patka',top:'#7a5cf0',topD:'#6246d6',shorts:'#23418f',shoe:'#3ce0b4',badge:'7'},
  mia:{skin:'#ffd0ad',hair:'#c4562a',style:'curly',top:'#8be26b',topD:'#6cc84d',shorts:'#d63f86',shoe:'#59c3ff',badge:'M'},
  ninja:{skin:'#e3a877',hair:'#2f2470',style:'hood',top:'#3d3092',topD:'#2f2470',shorts:'#3d3092',shoe:'#ff5d8f',band:'#ff5d8f',badge:'',sleeve:1}
};
// P: al/ar arms and fl/fr lower arms (0 = down, PI/2 = out, PI = up; l is the left of the picture), ls feet apart, c squat, kl/kr knee up, jump, tilt of the head, lean, sit
function kid(x,y,s,who,P,t=0){
  const W=typeof who==='string'?WHO[who]:who, {al=.25,ar=.25,ls=0,c:q=0,kl=0,kr=0,jump=0,tilt=0,lean=0,hip=0,sit=0,cape=0,rope=null,look=0,oh=0}=P, fl=P.fl??al+(al<1.5?-.12:.1), fr=P.fr??ar+(ar<1.5?-.12:.1), o=s*.022;
  const fy=y-jump*s, hy=fy-s*(.42*(1-q*.42)+.02), hx=x+lean*s*.45+hip*s, sy=hy-s*.33, sx=x+lean*s+hip*s*.4, sh=s*.135, J={};
  c.save(); c.lineCap=c.lineJoin='round';
  if(!sit&&jump>=0) shade(x,y+s*.03,s*(.3+ls*.12)*(1-min(.5,jump)));
  if(cape){ const f=sin(t*7)*s*.04, a=cape===1?1:cape; c.fillStyle='#ff3f6e'; c.strokeStyle=INK; c.lineWidth=o*2; c.beginPath(); c.moveTo(sx-sh,sy); c.quadraticCurveTo(hx-s*.42*a,hy,hx-s*.36*a+f,fy-s*.02); c.quadraticCurveTo(hx-s*.1,fy-s*.12-f,hx+s*.36*a+f,fy-s*.02); c.quadraticCurveTo(hx+s*.42*a,hy,sx+sh,sy); c.closePath(); c.stroke(); c.fill() }
  // legs
  if(!sit) for(const d of [-1,1]){ const k=d<0?kl:kr, h=[hx+d*s*.075,hy], f=[hx-hip*s+d*s*(.1+ls*.2),fy-k*s*.2], n=[hx-hip*s*.4+d*s*(.09+ls*.11+q*.16+k*.1),k>0?hy+s*(.2-k*.12):(hy+fy)/2-q*s*.03]; if(k>0) f[0]=h[0]+d*s*.05+(f[0]-h[0]-d*s*.05)*(1-k);
    limb([h,n,f],s*.1,W.sleeve?W.shorts:W.skin,o); limb([h,[h[0]+(n[0]-h[0])*.55,h[1]+(n[1]-h[1])*.55]],s*.135,W.shorts,o);
    line([[f[0],f[1]-s*.045],[f[0],f[1]-s*.02]],s*.105,'#fff'); oval(f[0]+d*s*.03,f[1]+s*.005,s*.1+o,s*.058+o,INK); oval(f[0]+d*s*.03,f[1]+s*.005,s*.1,s*.058,W.shoe); c.fillStyle='#ffffffd9'; c.fillRect(f[0]+d*s*.03-s*.075,f[1]+s*.03,s*.15,s*.018); J[d<0?'fl':'fr']=f; J[d<0?'nl':'nr']=n; J[d<0?'hl':'hr']=h }
  const rp=f=>{ if(rope!=null&&(sin(rope)>=0)===f){ const m=(sy-s*.62+y+s*.05)/2+(y+s*.05-sy+s*.62)/2*cos(rope), [a,b]=[J.wl,J.wr]; c.globalAlpha=f?.6:1; c.strokeStyle='#ff3f6e'; c.lineWidth=s*(f?.025:.04); c.beginPath(); c.moveTo(...a); c.bezierCurveTo(a[0]-s*.25,a[1]+(m-a[1])*1.33,b[0]+s*.25,b[1]+(m-b[1])*1.33,...b); c.stroke(); c.globalAlpha=1 } };
  // body
  const arms=[[-1,al,fl],[1,ar,fr]].map(([d,a,b])=>{ const p=[sx+d*sh,sy+s*.045], e=[p[0]+d*sin(a)*s*.21,p[1]+cos(a)*s*.21], w=[e[0]+d*sin(b)*s*.21,e[1]+cos(b)*s*.21]; J[d<0?'wl':'wr']=w; J[d<0?'el':'er']=e; J[d<0?'sl':'sr']=p; return [p,e,w] });
  rp(true);
  const body=()=>{ c.beginPath(); c.moveTo(sx-sh-s*.035,sy+s*.05); c.quadraticCurveTo(sx-sh,sy-s*.02,sx,sy-s*.02); c.quadraticCurveTo(sx+sh,sy-s*.02,sx+sh+s*.035,sy+s*.05); c.lineTo(hx+s*.155,hy); c.quadraticCurveTo(hx,hy+s*.09,hx-s*.155,hy); c.closePath() };
  body(); c.strokeStyle=INK; c.lineWidth=o*2; c.stroke(); c.fillStyle=W.top; c.fill(); c.save(); c.clip(); c.fillStyle=W.topD; c.beginPath(); c.ellipse(hx+s*.17,hy-s*.06,s*.11,s*.3,.1,0,7); c.fill(); if(!sit){ c.fillStyle=W.shorts; c.fillRect(hx-s*.3,hy-s*.03,s*.6,s*.2) } c.restore();
  if(W.badge){ circ((sx+hx)/2,(sy+hy)/2+s*.015,s*.075,'#ffffffe8'); if(W.badge==='*') star((sx+hx)/2,(sy+hy)/2+s*.015,s*.06,W.topD); else { c.fillStyle=W.topD; c.font=`800 ${s*.11}px "Baloo 2",sans-serif`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(W.badge,(sx+hx)/2,(sy+hy)/2+s*.025) } }
  // arms
  for(const [p,e,w] of arms){ limb([p,e,w],s*.08,W.sleeve?W.top:W.skin,o); circ(w[0],w[1],s*.058+o,INK); circ(w[0],w[1],s*.058,W.skin); line([e,w],s*.076,W.sleeve?W.top:W.skin); if(W.sleeve) circ(w[0],w[1],s*.056,W.skin); limb([p,[p[0]+(e[0]-p[0])*.5,p[1]+(e[1]-p[1])*.5]],s*.105,W.top,o); circ(p[0]+(hx-p[0])*.3,p[1]+s*.02,s*.05,W.top) }
  // head
  const hX=sx, hY=sy-s*.21; J.hd=[hX,hY]; c.save(); c.translate(hX,hY); c.rotate(-tilt*PI/180); const R=s*.225, sw=sin(t*5+x)*.12, H=W.hair, st=W.style, L=look*s*.03;
  const out=(f)=>{ f(o,INK); f(0) };
  if(st==='pony') out((e,k)=>{ oval(R*1.02,R*.12+s*.03,s*.085+e,s*.155+e,k||H,-.45+sw); if(!k) circ(R*.88,-R*.38,s*.035,W.band) });
  if(st==='tails') for(const d of [-1,1]) out((e,k)=>{ oval(d*R*1.13,R*.2,s*.07+e,s*.13+e,k||H,d*(-.25+sw)); if(!k) circ(d*R*.98,-R*.28,s*.032,W.tie) });
  if(st==='buns') for(const d of [-1,1]) out((e,k)=>{ circ(d*R*.72,-R*.95,s*.085+e,k||H); if(!k) circ(d*R*.62,-R*.78,s*.028,W.tie) });
  if(st==='patka') out((e,k)=>circ(0,-R*1.18,s*.065+e,k||H));
  if(st==='curly') out((e,k)=>{ for(let i=0;i<=8;i++){ const a=PI*(1.18-i*.17); circ(cos(a)*R*1.02,-sin(a)*R*1.02+R*.02,s*.082+e,k||H) } });
  if(st==='spiky') out((e,k)=>{ const p=[[-1.02,-.1],[-1.2,-.62],[-.82,-.6],[-.78,-1.22],[-.36,-.95],[-.02,-1.42],[.28,-.96],[.72,-1.26],[.76,-.66],[1.2,-.66],[1.02,-.1]].map(a=>[a[0]*R,a[1]*R]); if(k){ c.strokeStyle=k; c.lineWidth=e*2; c.beginPath(); p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a)); c.stroke() } poly(p,k||H) });
  if(st==='hood'){ const f=sin(t*6)*s*.03; for(const a of [.05,.16]){ line([[R*.9,-R*.15],[R*1.5,-R*.2+f+a*s],[R*1.9,-R*.05-f+a*s*1.3]],s*.05+o*2,INK); line([[R*.9,-R*.15],[R*1.5,-R*.2+f+a*s],[R*1.9,-R*.05-f+a*s*1.3]],s*.05,W.band) } }
  if(st!=='hood') for(const d of [-1,1]) out((e,k)=>circ(d*R*.98,R*.12,s*.045+e,k||W.skin));
  oval(0,0,R+o,R*.95+o,INK); oval(0,0,R,R*.95,W.skin);
  c.save(); c.beginPath(); c.ellipse(0,0,R,R*.95,0,0,7); c.clip(); c.fillStyle=H;
  if(st==='hood'){ c.fillRect(-R,-R,R*2,R*2); box(-R*.82+L,-R*.3,R*1.64,R*.62,R*.3,W.skin); c.fillStyle=W.band; c.fillRect(-R,-R*.62,R*2,R*.26) }
  else if(st==='patka'){ c.beginPath(); c.moveTo(-R,-R*.05); c.quadraticCurveTo(-R*.5,-R*.62,0,-R*.5); c.quadraticCurveTo(R*.5,-R*.62,R,-R*.05); c.lineTo(R,-R*1.2); c.lineTo(-R,-R*1.2); c.fill(); c.strokeStyle='#00000022'; c.lineWidth=s*.012; c.beginPath(); c.moveTo(-R*.6,-R*.45); c.quadraticCurveTo(0,-R*1.1,R*.6,-R*.45); c.stroke() }
  else if(st==='spiky'){ poly([[-1,-.1],[-.72,-.45],[-.45,-.2],[-.2,-.52],[.1,-.25],[.4,-.52],[.65,-.22],[1,-.1],[1,-1.2],[-1,-1.2]].map(a=>[a[0]*R,a[1]*R]),H) }
  else { c.beginPath(); c.moveTo(-R,R*.05); c.quadraticCurveTo(-R*.85,-R*.4,-R*.1,-R*.52); c.quadraticCurveTo(R*.8,-R*.45,R,R*.05); c.lineTo(R,-R*1.2); c.lineTo(-R,-R*1.2); c.fill(); c.fillStyle='#ffffff1c'; c.beginPath(); c.ellipse(-R*.35,-R*.72,R*.35,R*.1,-.4,0,7); c.fill() }
  if(W.band&&st==='pony'){ c.strokeStyle=W.band; c.lineWidth=s*.05; c.beginPath(); c.arc(0,R*.5,R*1.22,PI*1.12,PI*1.88); c.stroke() }
  if(P.mask){ box(-R*.86,-R*.2,R*1.72,R*.5,R*.22,'#4b2fb0') }
  c.restore();
  const blink=(t+x*.13)%3.6<.13; for(const d of [-1,1]){ const X=d*R*.4+L, Y=R*.06; if(P.mask) oval(X,Y,s*.05,s*.058,'#fff'); if(blink) line([[X-s*.03,Y],[X+s*.03,Y]],s*.018,INK); else { oval(X,Y,s*.034,s*.046,INK); circ(X+s*.011,Y-s*.017,s*.013,'#fff') } }
  if(st!=='hood'){ circ(-R*.64,R*.38,s*.035,'#ff5d7a66'); circ(R*.64,R*.38,s*.035,'#ff5d7a66'); if(oh) oval(L,R*.52,s*.03,s*.038,'#7a1f3d'); else { c.fillStyle='#7a1f3d'; c.beginPath(); c.moveTo(-R*.32+L,R*.36); c.quadraticCurveTo(L,R*.44,R*.32+L,R*.36); c.quadraticCurveTo(R*.26+L,R*.78,L,R*.78); c.quadraticCurveTo(-R*.26+L,R*.78,-R*.32+L,R*.36); c.fill(); c.save(); c.clip(); circ(L,R*.86,R*.22,'#ff7a93'); c.fillStyle='#fff'; c.fillRect(-R*.3+L,R*.34,R*.6,R*.1); c.restore() } }
  P.hat?.(R,s); c.restore(); rp(false); c.restore(); return J }

/* ---------- things and animals ---------- */
function bunny(x,y,s,t){ const e=sin(t*6)*.12; for(const d of [-1,1]){ oval(x+d*s*.3,y-s*1.2,s*.2+1,s*.62+1,INK,d*(.16+e)); oval(x+d*s*.3,y-s*1.2,s*.2,s*.62,'#fff',d*(.16+e)); oval(x+d*s*.3,y-s*1.15,s*.09,s*.42,'#ffb3c7',d*(.16+e)) }
  oval(x,y,s*.78+1,s*.66+1,INK); oval(x,y,s*.78,s*.66,'#fff'); for(const d of [-1,1]){ circ(x+d*s*.3,y-s*.08,s*.1,INK); circ(x+d*s*.3+s*.03,y-s*.12,s*.04,'#fff'); circ(x+d*s*.5,y+s*.16,s*.11,'#ffb3c7') } oval(x,y+s*.1,s*.09,s*.06,'#ff5d8f'); c.strokeStyle=INK; c.lineWidth=s*.07; c.beginPath(); c.arc(x-s*.09,y+s*.18,s*.09,0,PI); c.arc(x+s*.09,y+s*.18,s*.09,0,PI); c.stroke() }
function frog(x,y,s,t){ for(const d of [-1,1]){ oval(x+d*s*.7,y+s*.35,s*.38+1,s*.24+1,INK); oval(x+d*s*.7,y+s*.35,s*.38,s*.24,'#45b83f') } oval(x,y,s*.85+1,s*.62+1,INK); oval(x,y,s*.85,s*.62,'#5fd14f'); oval(x,y+s*.22,s*.55,s*.34,'#c9f5a6');
  for(const d of [-1,1]){ circ(x+d*s*.42,y-s*.52,s*.28+1,INK); circ(x+d*s*.42,y-s*.52,s*.28,'#5fd14f'); circ(x+d*s*.42,y-s*.54,s*.19,'#fff'); if(t%2.7<.12) circ(x+d*s*.42,y-s*.52,s*.2,'#5fd14f'); else circ(x+d*s*.42,y-s*.52,s*.1,INK) } c.strokeStyle=INK; c.lineWidth=s*.08; c.beginPath(); c.arc(x,y-s*.1,s*.38,.35,PI-.35); c.stroke() }
function rocket(x,y,s,t){ const f=1+sin(t*22)*.15; for(const [w,h,k] of [[.42,1.25,'#ff7a2f'],[.27,.85,'#ffd23f'],[.13,.45,'#fff']]) { c.fillStyle=k; c.beginPath(); c.moveTo(x-s*w,y+s*.78); c.quadraticCurveTo(x-s*w,y+s*(.9+h*.4*f),x,y+s*(.8+h*f)); c.quadraticCurveTo(x+s*w,y+s*(.9+h*.4*f),x+s*w,y+s*.78); c.fill() }
  for(const d of [-1,1]) for(const [k,e] of [[INK,1.4],['#ff5d8f',0]]) poly([[x+d*(s*.4),y+s*.15-e],[x+d*(s*.95+e),y+s*.75],[x+d*(s*.9+e),y+s*1+e],[x+d*s*.35,y+s*.75+e]],k);
  const b=()=>{ c.beginPath(); c.moveTo(x,y-s*1.4); c.bezierCurveTo(x+s*.75,y-s*.8,x+s*.6,y+s*.4,x+s*.4,y+s*.8); c.lineTo(x-s*.4,y+s*.8); c.bezierCurveTo(x-s*.6,y+s*.4,x-s*.75,y-s*.8,x,y-s*1.4); c.closePath() }; b(); c.strokeStyle=INK; c.lineWidth=2.8; c.stroke(); c.fillStyle='#fff'; c.fill(); c.save(); c.clip(); c.fillStyle='#ff5d8f'; c.fillRect(x-s,y-s*1.5,s*2,s*.68); c.fillStyle='#d9d3f5'; c.fillRect(x+s*.28,y-s*.82,s,s*2); c.fillStyle='#ffd23f'; c.fillRect(x-s,y+s*.5,s*2,s*.14); c.restore(); circ(x,y-s*.3,s*.3,INK); circ(x,y-s*.3,s*.23,'#59c3ff'); circ(x-s*.07,y-s*.38,s*.07,'#fff') }
const bubble=(x,y,r)=>{ circ(x,y,r,'#ffffff3a'); c.strokeStyle='#ffffffd9'; c.lineWidth=1.3; c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); oval(x-r*.35,y-r*.4,r*.28,r*.16,'#fff',-.7) };
const drop=(x,y,r,col='#59c3ff')=>{ c.fillStyle=col; c.beginPath(); c.moveTo(x,y-r*1.7); c.quadraticCurveTo(x+r*1.1,y-r*.2,x+r,y+r*.2); c.arc(x,y+r*.2,r,0,PI); c.quadraticCurveTo(x-r*1.1,y-r*.2,x,y-r*1.7); c.fill() };
function kite(x,y,s,t,rot=0){ at(x,y,rot,s,()=>{ const p=[[0,-20],[15,0],[0,24],[-15,0]]; c.lineJoin='round'; c.strokeStyle=INK; c.lineWidth=3; c.beginPath(); p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.stroke(); poly([p[0],p[1],[0,0]],'#ff5d8f'); poly([p[1],p[2],[0,0]],'#ffd23f'); poly([p[2],p[3],[0,0]],'#59c3ff'); poly([p[3],p[0],[0,0]],'#3ce0b4');
    c.strokeStyle='#fff'; c.lineWidth=1.6; c.beginPath(); c.moveTo(0,24); for(let i=1;i<=12;i++) c.lineTo(sin(i*.8+t*4)*4,24+i*3); c.stroke(); for(const i of [4,8,12]){ const X=sin(i*.8+t*4)*4, Y=24+i*3; poly([[X,Y],[X-5,Y-3],[X-5,Y+3]],'#ff5d8f'); poly([[X,Y],[X+5,Y-3],[X+5,Y+3]],'#ffd23f') } }) }
// a hand sign: 0 fist, 1 open, 2 two fingers
function sign(x,y,s,k,skin){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap=c.lineJoin='round'; const o=1.6, f=(p,w=6.4)=>limb(p,w,skin,o);
  f([[0,20],[0,12]],11); const up=k===1?[[-8,-15],[-2.8,-20],[2.8,-20],[8.4,-15]]:k===2?[null,[-6.5,-19],[5,-19.5],null]:[];
  up.forEach((p,i)=>p&&f([[[-7,-2.4,2.4,7][i],0],p],5.6)); box(-11.5-o,-6-o,23+2*o,19+2*o,7,INK); box(-11.5,-6,23,19,6,skin); up.forEach((p,i)=>p&&line([[[-7,-2.4,2.4,7][i],2],[p[0]*.5+[-7,-2.4,2.4,7][i]*.5,p[1]*.4]],5.6,skin));
  if(k===1) f([[-9,7],[-16,-2]],5.6),box(-10,2,8,9,3,skin); else { c.strokeStyle='#00000040'; c.lineWidth=1.3; c.beginPath(); for(const X of k===2?[0]:[-5.6,0,5.6]){ c.moveTo(X,-5); c.lineTo(X,3) } c.stroke(); f([[-8,6.5],[4,6.5]],5) } c.restore() }
const sofa=(col='#ff7a2f',d='#e0621c')=>{ box(28,92,144,60,16,INK); box(30,94,140,60,14,d); box(20,106,26,50,10,INK); box(22,108,22,50,8,col); box(154,106,26,50,10,INK); box(156,108,22,50,8,col) };
const seat=(col='#ff7a2f')=>{ box(40,128,120,40,10,INK); box(42,130,116,40,8,col) };
const lap=(x,y,s)=>{ for(const d of [-1,1]) limb([[x+d*s*.08,y-s*.02],[x+d*s*.2,y+s*.03]],s*.15,'#4b2fb0',s*.022) };
const glow=(x,y,r,col)=>{ const g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(1,col.slice(0,7)+'00'); c.fillStyle=g; c.fillRect(x-r,y-r,r*2,r*2) };
const meadow=(a='#5fd068',b='#45b85c')=>{ hill(40,168,130,52,b); hill(160,172,120,54,a); c.fillStyle=a; c.fillRect(-300,140,800,300) };
const night=(n=16)=>{ for(let i=0;i<n;i++) circ((i*67)%200,(i*37)%88,i%3?.8:1.4,'#ffffffcc') };

/* ---------- one scene for each game ---------- */
const flap=(t,per,a,b)=>a+(b-a)*wv(t,per);
const SCENES={
  dance:{ bg(){ sky('#1a0f4d','#4b1f8f','#8a2fb0'); for(let r=0;r<4;r++) for(let i=-4;i<5;i++){ const y0=112+r*r*3.4, y1=112+(r+1)**2*3.4, k0=.8+r*.3, k1=.8+(r+1)*.3; poly([[100+i*26*k0,y0],[100+(i+1)*26*k0,y0],[100+(i+1)*26*k1,y1],[100+i*26*k1,y1]],['#ff5d8f','#ffd23f','#3ce0b4','#59c3ff','#b28cff'][(i+r*2+10)%5]) } },
    fg(t){ const b=t*2; c.globalCompositeOperation='lighter'; for(let i=0;i<4;i++){ const a=sin(t*.9+i*1.7)*.5; poly([[100,16],[100+(a+i*.5-.75)*150-14,150],[100+(a+i*.5-.75)*150+14,150]],['#ff5d8f30','#59c3ff30','#ffd23f2a','#3ce0b42e'][i]) } c.globalCompositeOperation='source-over';
      line([[100,0],[100,10]],1.5,'#fff'); circ(100,20,12,INK); circ(100,20,11,'#cfc6ff'); for(let i=0;i<14;i++) circ(100+cos(i*2.4+t)*(i*.72),20+sin(i*2.4+t)*(i*.72),1.7,['#fff','#ff9ec0','#8fdcff','#ffe88a'][(i+(b|0))%4]);
      const k=sin(b*PI/2), P={al:1.7+k*.9,fl:2.6+k*.5,ar:1.7-k*.9,fr:2.6-k*.5,hip:k*.07,lean:k*.05,kl:max(0,k)*.5,kr:max(0,-k)*.5,tilt:k*8};
      kid(62,136,72,'kiwi',P,t); neon(142,136,72,P) } },
  coachWarm:{ bg(){ sky('#6fd0ff','#c9f1ff','#eafbd0'); cloud(38,30,.9); cloud(160,22,.7); meadow(); for(const x of [14,186]){ box(x-3,88,6,30,2,'#8a5a34'); circ(x,78,17,'#2fa35a'); circ(x-6,72,9,'#4cc474') } }, fg(t){ sun(100,18,11,t); const k=sin(t*2), A=PI/2; const P={al:A+k*.9,ar:A-k*.9,fl:A+k*1.1,fr:A-k*1.1,lean:k*.06,ls:.5,tilt:-k*10}; kid(63,134,72,'kiwi',P,t); kid(141,136,62,'veer',P,t-.12) } },
  coachPower:{ bg(){ sky('#ff8a2f','#ffb347','#ffd86b'); shade(100,140,60) }, fg(t){ rays(100,84,190,14,'#fff3',t*.25); c.globalAlpha=1; const w=wv(t,1); for(const [x,y,r] of [[24,34,9],[176,30,11],[30,108,7],[172,104,8]]) star(x,y,r*(1+w*.25),'#fff',t); kid(100,136,88,'zoya',{al:.3+w*2.2,ar:.3+w*2.2,ls:w,jump:sin(w*PI)*.12},t) } },
  coachDesk:{ bg(){ sky('#bfe9ff','#e6f7ff','#fff1d6'); box(132,16,48,44,6,'#fff'); box(136,20,18,36,3,'#8fdcff'); box(158,20,18,36,3,'#8fdcff'); circ(166,32,6,'#ffd23f'); box(18,34,40,4,2,'#d98a4a'); for(const [x,h,k] of [[21,16,'#ff5d8f'],[28,20,'#3ce0b4'],[35,14,'#ffd23f'],[42,18,'#7a5cf0']]) box(x,34-h,6,h,1,k) },
    fg(t){ const w=sin(t*1.8), up=2.55; kid(88,158,86,'jeet',{al:up+w*.2,ar:up-w*.2,fl:up+.4+w*.3,fr:up+.4-w*.3,lean:w*.08,tilt:-w*9,sit:1},t); box(-4,122,208,34,4,INK); box(-4,124,208,34,4,'#e59a52'); box(-4,124,208,6,2,'#f6b677'); poly([[128,92],[168,92],[174,123],[122,123]].map(p=>[p[0],p[1]]),INK); box(129,93,38,28,3,'#8fdcff'); box(120,119,56,6,3,'#cfd3ea'); star(148,107,8,'#ffd23f',t); box(26,106,16,18,4,INK); box(28,108,12,15,3,'#ff5d8f') } },
  posep:{ bg(){ sky('#ff6fa8','#ff9fbf','#ffd9a8'); for(let i=0;i<9;i++){ const h=[34,52,40,62,30,48,58,36,46][i]; box(i*24-8,150-h,20,h+4,2,i%2?'#a63a86':'#8a2f7a'); for(let a=0;a<h/12-1;a++) for(const b of [4,11]) c.fillStyle='#ffe88a',c.fillRect(i*24-8+b,156-h+a*12,4,5) } }, fg(t){ rays(100,70,170,12,'#ffffff26',t*.12); cloud((t*9+20)%260-30,34,.7); cloud((t*6+150)%260-30,104,.6); const f=sin(t*2.4)*4; at(102,82+f,.38,1,()=>kid(0,42,88,'tara',{al:.35,fl:1.7,ar:2.95,fr:3.05,cape:1,mask:1,jump:-.0001,kl:.5,tilt:8},t)); star(168,30,8,'#fff',t) } },
  says:{ bg(){ sky('#ffd23f','#ffe27a','#fff2bf'); for(let i=0;i<24;i++) circ((i%6)*40+(i/6&1)*20,(i/6|0)*40+10,4,'#ffffff55'); c.fillStyle='#ffb627'; c.fillRect(-300,132,800,300) }, fg(t){ const say=(t%4)<2.2, w=say?sin(t*7)*.25:0; kid(56,142,74,'kiwi',{al:.8,fl:-.9,ar:2.2+w,fr:2.7+w,look:.8},t); kid(150,143,64,'mia',say?{al:2.5+w,ar:2.5-w}:{al:PI/2,ar:PI/2,fl:PI/2,fr:PI/2,kl:.8,oh:1},t); const s=say?1+sin(t*9)*.04:.92; at(116,30,0,s,()=>{ poly([[-26,6],[-40,24],[-12,12]],INK); box(-32,-20,64,36,16,INK); poly([[-24,6],[-36,20],[-14,10]],'#fff'); box(-30,-18,60,32,14,'#fff'); if(say) for(const d of [-1,0,1]) star(d*17,-2,8,['#ff5d8f','#7a5cf0','#16c98d'][d+1],t*2); else { circ(0,-2,11,'#ff5d8f'); line([[-5,-2],[5,-2]],4,'#fff') } }) } },
  bunny:{ bg(){ sky('#ffb36b','#ffd98a','#fff0b8'); cloud(34,40,.8); cloud(168,58,.7); meadow('#8be26b','#6fcf5a'); flower(26,140,.9,'#ff5d8f'); flower(176,142,.9,'#fff'); flower(160,134,.7,'#b28cff') }, fg(t){ sun(170,24,11,t); const u=(t*1.25)%1, j=sin(u*PI)*.24, b=sin(min(1,u*1.05)*PI)*17; kid(100,140,62,'mia',{jump:j,al:2.2+j,ar:2.2+j,ls:.3,kl:j*1.4,kr:j*1.4,c:max(0,.2-j)},t); bunny(100,140-j*62-79-b*.7,12.5,t) } },
  rope:{ bg(){ sky('#ff7a2f','#ffa352','#ffd08a'); for(let i=0;i<5;i++) circ(20+i*42,30+(i%2)*18,9+i%3*4,'#ffffff30'); c.fillStyle='#e25d1c'; c.fillRect(-300,130,800,300); oval(100,140,66,9,'#c94e12') }, fg(t){ const th=t*T2*1.25; kid(100,141,86,'tara',{al:.75,ar:.75,fl:1.25,fr:1.25,jump:.02+max(0,cos(th))*.13,rope:th,kl:max(0,cos(th))*.25,kr:max(0,cos(th))*.25},t) } },
  race:{ bg(){ sky('#3ce0b4','#8df0d3','#d8fff0'); for(let i=0;i<20;i++) circ(i*11,58+(i%3)*4,6,['#ff5d8f','#ffd23f','#59c3ff','#7a5cf0'][i%4]); box(-10,64,220,16,0,'#1fa987'); c.fillStyle='#e8573f'; c.fillRect(-300,80,800,300); for(const y of [96,122]) for(let i=0;i<8;i++) box(i*28-6,y,16,2.4,1,'#ffffffb0') }, fg(t){ for(let i=0;i<6;i++){ const x=200-((t*160+i*47)%260); box(x,88+i*10,26,2,1,'#ffffff80') } for(let i=0;i<10;i++) c.fillStyle=(i+(i/2|0))%2?'#fff':INK,c.fillRect(176+(i%2)*7,46+(i/2|0)*7,7,7); line([[176,44],[176,118]],3,INK);
      const r=(k,x,y,s,w)=>{ const a=sin(k); kid(x,y,s,w,{kl:max(0,a),kr:max(0,-a),al:.7+max(0,-a)*.6,fl:2+max(0,-a)*.6,ar:.7+max(0,a)*.6,fr:2+max(0,a)*.6,jump:abs(cos(k))*.05,lean:.07,look:1},t) }; r(t*11+1,50+sin(t*.7)*5,122,64,'jeet'); r(t*12,114+sin(t*.9)*7,141,72,'zoya') } },
  rocket:{ bg(){ sky('#241466','#5b35b8','#a06bff'); night(26); circ(30,34,13,'#ffb347'); c.strokeStyle='#ffe0a0'; c.lineWidth=2.4; c.beginPath(); c.ellipse(30,34,21,5,-.35,0,7); c.stroke(); c.fillStyle='#c9b8ff'; oval(100,170,150,42,'#c9b8ff'); oval(40,148,14,3.5,'#a893ec'); oval(180,144,12,3,'#a893ec') }, fg(t){ const w=wv(t,1.8); rocket(140,72-w*20+sin(t*30)*.6,29,t); for(let i=0;i<5;i++){ const u=(t*.8+i*.2)%1; circ(140+(i-2)*10*(1+u),134+u*6,9*(1-u)+2,'#ffffff80') } kid(56,140,76,'veer',{c:1-w,ls:.6,al:1.5-w*.9,ar:1.5-w*.9,look:.9},t) } },
  puddle:{ bg(){ sky('#7fd8ff','#b9f0e0','#d9f7a8'); cloud(50,26,1,'#fff'); cloud(150,20,.9,'#fff'); c.fillStyle='#7ed957'; c.fillRect(-300,108,800,300); hill(30,112,70,14,'#7ed957'); hill(170,112,80,12,'#7ed957'); oval(60,138,36,8,'#3fa9ef'); oval(56,136,20,3,'#a6e0ff'); oval(148,138,36,8,'#3fa9ef'); oval(144,136,20,3,'#a6e0ff') }, fg(t){ for(let i=0;i<9;i++){ const u=(t*.9+i*.37)%1; drop(14+i*22,30+u*90,1.7,'#59b8ffcc') } const u=t*.55%1, p=(1-cos(u*T2))/2, h=abs(sin(u*T2)); const x=62+p*76; kid(x,137,70,'veer',{jump:h*.24,al:2+h*.4,ar:2+h*.4,ls:.35,kl:h*.35,kr:h*.35,look:u<.5?.8:-.8},t); if(h<.45) for(const d of [-1,1]) drop(x+d*(22+(.45-h)*20),128-(.45-h)*24,2.6,'#3fa9ef'); const f=abs(sin(t*3.2)); frog(p>.5?34:170,112-f*9,12.5,t) } },
  gates:{ bg(){ sky('#7a2fb8','#d84fb0','#ff8fc4'); for(let i=0;i<14;i++) star((i*53)%200,(i*41)%130,i%3+1.6,'#ffffff90') }, fg(t){ for(let i=6;i>0;i--){ const r=16+i*11+((t*14)%11); c.globalAlpha=min(1,(88-r)/30); c.strokeStyle=['#ffd23f','#3ce0b4','#59c3ff'][(i-(t*14/11|0)%3+3)%3]; c.lineWidth=5; c.beginPath(); c.arc(100,76,max(1,r),0,7); c.stroke() } c.globalAlpha=1; circ(100,76,30,'#ffffff30'); for(let i=0;i<8;i++) star(100+cos(t+i*T2/8)*80,76+sin(t+i*T2/8)*66,5,'#fff',t*2); const k=sin(t*2.4); kid(100,128+k*2,84,'zoya',{al:2.3+k*.12,ar:2.3+k*.12,ls:.95,jump:.001,tilt:k*5},t) } },
  bubbles:{ bg(sit){ sky('#2fb4f2','#7fd9ff','#c9f4ff'); if(!sit) meadow('#38d0b0','#25b397') }, fg(t,sit){ for(let i=0;i<9;i++){ const u=(t*.13+i*.111)%1; bubble((i*47+14)%200+sin(t+i)*6,158-u*175,6+i%4*4) } if(sit) sofa(); const k=sin(t*3); kid(100,sit?152:140,sit?80:76,sit?'jeet':'tara',{al:2.25+k*.35,ar:2.25-k*.35,fl:2.6+k*.3,fr:2.6-k*.3,sit,ls:.3,look:k*.6},t); if(sit) seat(); const p=t*1.5%1; if(p<.35) for(let i=0;i<8;i++) circ((((t*1.5|0)%2)?148:52)+cos(i*PI/4)*(6+p*26),62+sin(i*PI/4)*(6+p*26),2*(1-p*2),'#fff') } },
  ninja:{ bg(sit){ sky('#3a2a8a','#7a4dd8','#ff8fb8'); night(14); circ(150,36,19,'#fff3c4'); circ(144,31,4,'#ffe59a'); circ(156,42,3,'#ffe59a'); c.fillStyle='#2a1a5e'; for(const [x,w] of [[-6,60],[150,64]]){ poly([[x-6,104],[x+w/2,86],[x+w+6,104]],'#2a1a5e'); c.fillRect(x+6,104,w-12,30) } c.fillRect(-300,128,800,300); for(const x of [16,30,168,184]) box(x,110,7,9,1,'#ffd23f') }, fg(t,sit){ const on=(t*1.4|0)%4, S=sit?[[40,52],[160,58],[52,92],[150,96]]:[[34,46],[162,66],[34,98],[164,108]]; S.forEach(([x,y],i)=>{ const a=i===on; glow(x,y,a?26:15,a?'#ffd23fcc':'#3ce0b470'); circ(x,y,a?9:6.5,a?'#ffd23f':'#3ce0b4'); circ(x,y,a?4:2.6,'#fff') }); if(sit) sofa('#ff5d8f','#d63f76'); const L=on%2===0, up=on<2; kid(100,sit?152:138,sit?80:80,'ninja',{al:L?(up?2.4:1.35):.9,fl:L?(up?2.4:1.35):-1,ar:!L?(up?2.4:1.35):.9,fr:!L?(up?2.4:1.35):-1,kl:!L&&!sit?.8:0,kr:L&&!sit?.8:0,lean:(L?-1:1)*.05,sit,look:L?-.8:.8},t); if(sit) seat('#ff5d8f') } },
  wash:{ bg(){ sky('#7fd9ff','#d6f5ff','#fff'); cloud(60,34,.9); cloud(160,50,.7); meadow('#8be26b','#6fcf5a') }, fg(t,sit){ const k=sin(t*2.4), x=100+k*8; if(sit) sofa('#3ce0b4','#1fb489'); const J=kid(x,sit?152:142,sit?80:78,sit?'mia':'zoya',{al:.6,fl:-.6,ar:1.9+k*.5,fr:2.35+k*.45,look:.7,sit},t); if(sit) seat('#3ce0b4');
      const [a,b]=J.wr; c.save(); c.beginPath(); c.rect(-10,-10,220,170); const n=34; c.closePath(); c.moveTo(166,80); c.ellipse(104,80,62,54,0,0,T2); c.clip('evenodd'); c.fillStyle='#8a6a45'; for(let i=0;i<n;i++) circ((i*61)%210-4,(i*43)%160-4,13+i%4*4,['#a07a4ecc','#8a6540cc','#b38a5ccc'][i%3]); c.restore(); for(let i=0;i<9;i++) circ(a+cos(i*2+t*2)*(9+i%3*4),b+sin(i*2+t*2)*(8+i%3*3),3+i%3*1.6,'#ffffffe0'); at(a,b-2,k*.3,1,()=>{ box(-13,-9,26,18,5,INK); box(-11.5,-7.5,23,15,4,'#ffd23f'); circ(-5,-2,1.8,'#eaa800'); circ(3,2,2,'#eaa800'); circ(6,-4,1.3,'#eaa800') });
      c.strokeStyle='#fff'; c.lineWidth=9; c.beginPath(); c.roundRect(3,3,194,144,12); c.stroke(); poly([[34,10],[48,10],[14,66],[14,44]],'#ffffff40') } },
  kite:{ bg(){ sky('#4db8ff','#a6e3ff','#fff0c9'); cloud(40,48,.9); cloud(100,28,.6); meadow() }, fg(t){ const k=sin(t*1.6), X=150+k*12, Y=38+cos(t*2.1)*6; box(26,124,76,40,8,INK); box(28,126,72,40,6,'#ff7a2f'); const J=kid(64,150,78,'veer',{al:2.35+k*.15,ar:2.35+k*.15,fr:2.5+k*.2,sit:1,look:.8,tilt:-6},t); box(30,130,68,30,6,'#ff9a4d'); c.strokeStyle='#fff'; c.lineWidth=1.5; c.beginPath(); c.moveTo(...J.wr); c.quadraticCurveTo((J.wr[0]+X)/2,(J.wr[1]+Y)/2+16,X,Y+8); c.stroke(); kite(X,Y,1.05,t,.35+k*.2) } },
  garden:{ bg(){ sky('#ffb3dc','#ffd9ec','#fff6d8'); cloud(150,30,.8); meadow('#7ed957','#5cc43c'); c.fillStyle='#8a5a34'; c.fillRect(-300,136,800,300) }, fg(t){ const k=sin(t*1.5), L=k<0; for(const [x,col] of [[20,'#ff5d8f'],[40,'#ffd23f'],[160,'#7a5cf0'],[181,'#ff7a2f']]) { const g=(x<100)===L?1+abs(k)*.25:1; flower(x,138,1.7*g,col,sin(t*2+x)*2) } kid(100,152,84,'tara',{al:.8,fl:-.8,ar:.8,fr:-.8,sit:1,tilt:-k*20,hat:(R,s)=>{ const y=-R*1.35, d=L?-1:1; limb([[d*13,y+2],[d*27,y-7]],4,'#3ce0b4',1.6); oval(d*28,y-8,3.4,5.6,INK,d*.5); box(-15,y-11,30,24,6,INK); box(-13,y-9,26,20,5,'#3ce0b4'); box(-13,y+2,26,5,0,'#1fb489'); c.strokeStyle=INK; c.lineWidth=3; c.beginPath(); c.arc(-d*14,y+1,8,0,7); c.stroke() }},t); box(52,130,96,40,8,INK); box(54,132,92,40,6,'#ff7a2f'); if(abs(k)>.35) for(let i=0;i<6;i++){ const u=(t*1.6+i/6)%1; drop(100+(L?-1:1)*(48+u*18+i%2*7),52+abs(k)*14+u*52,2.3,'#3fa9ef') } } },
  rps:{ bg(){ c.fillStyle='#59c3ff'; c.fillRect(-300,-300,800,750); poly([[0,150],[0,0],[86,0],[60,150]],'#ff5d8f'); poly([[60,150],[86,0],[146,0],[128,150]],'#ffd23f'); poly([[128,150],[146,0],[200,0],[200,150]],'#3ce0b4'); for(let i=0;i<18;i++) circ((i*47)%200,(i*61)%150,2.6,'#ffffff50') }, fg(t){ const n=(t*1.1|0)%3; [[36,WHO.kiwi.skin,0],[102,WHO.zoya.skin,1],[164,WHO.jeet.skin,2]].forEach(([x,sk,k],i)=>{ const a=i===n, b=a?abs(sin(t*3.45))*12:0; circ(x,78-b,a?33:28,'#ffffff66'); at(x,80-b,sin(t*3+i)*.1,1,()=>sign(0,0,a?1.45:1.2,k,sk)) }); star(100,20,8,'#fff',t); star(24,24,6,'#fff',-t); star(180,128,7,'#fff',t) } },
  hi:{ bg(){ c.fillStyle='#ffd23f'; c.fillRect(-300,-300,800,750) }, fg(t){ rays(100,90,170,12,'#ffffff3a',t*.2); kid(100,196,122,'kiwi',{al:.5,fl:-.8,ar:2.2,fr:2.6+sin(t*6)*.35,tilt:sin(t*2)*6},t) } },
  /* routines */
  'r-desk':{ bg(){ sky('#59c3ff','#a6e3ff','#e2f6ff'); cloud(30,36,.8); cloud(170,30,.8) }, fg(t){ const w=sin(t*1.7); sofa('#7a5cf0','#6246d6'); kid(72,152,72,'tara',{al:2.6+w*.2,ar:.5,fr:-.7,lean:w*.06,tilt:-w*14,sit:1},t); kid(130,152,72,'jeet',{al:.5,fl:-.7,ar:2.6+w*.2,lean:w*.06,tilt:-w*14,sit:1},t+1); seat('#7a5cf0') } },
  'r-express':{ bg(){ sky('#ff7a2f','#ffa94d','#ffe08a'); c.fillStyle='#d9501a'; c.fillRect(-300,132,800,300) }, fg(t){ rays(160,40,240,12,'#ffffff2b',t*.2); poly([[158,8],[134,52],[152,52],[142,92],[178,40],[159,40],[172,8]],INK); poly([[159,12],[139,49],[156,49],[148,80],[172,43],[154,43],[167,12]],'#ffe14d'); for(let i=0;i<6;i++) box(120-((t*190+i*41)%190),60+i*13,24,2.4,1,'#ffffffa0'); const a=sin(t*12); kid(84,141,86,'veer',{kl:max(0,a),kr:max(0,-a),al:.7+max(0,-a)*.7,fl:2.1,ar:.7+max(0,a)*.7,fr:2.1,jump:abs(cos(t*12))*.06,lean:.08,look:1},t) } },
  'r-full':{ bg(){ sky('#1fbf9a','#5fe3c0','#c9fbe6'); poly([[96,150],[150,34],[210,150]],'#5a48c9'); poly([[150,34],[134,68],[145,62],[152,72],[160,62],[167,68]],'#fff'); poly([[-10,150],[40,70],[100,150]],'#7a66e0'); poly([[40,70],[29,88],[38,85],[43,92],[52,88]],'#fff'); hill(100,172,150,40,'#2fa35a') }, fg(t){ cloud((t*7)%260-30,26,.6); line([[150,36],[150,10]],2.4,INK); poly([[151,10],[172+sin(t*6)*2,16],[151,23]],'#ff5d8f'); const w=wv(t,1.1); kid(46,144,62,'jeet',{al:2.5,ar:.6,fl:2.6+sin(t*6)*.3,kr:.4},t); kid(150,146,60,'zoya',{al:.6,ar:2.5,fr:2.6+sin(t*6)*.3,kl:.4},t); kid(98,146,78,'kiwi',{jump:w*.16,al:2.5,ar:2.5,ls:w*.6},t); at(98,146-w*12.5-101-1,0,1,()=>{ for(const d of [-1,1]){ c.strokeStyle=INK; c.lineWidth=2.6; c.beginPath(); c.arc(d*10,-4,5,0,7); c.stroke() } poly([[-11,-12],[11,-12],[6,3],[-6,3]],INK); poly([[-9,-10],[9,-10],[5,2],[-5,2]],'#ffd23f'); box(-2.5,1,5,6,0,'#e0a800'); box(-8,6,16,4,1.5,INK) }) } }
};
// the dancer made of light, as in Dance Party
function neon(x,y,s,P){ const J={}, fy=y, {al,ar,fl,fr,hip=0,lean=0,kl=0,kr=0}=P, hy=fy-s*.44, hx=x+hip*s, sy=hy-s*.31, sx=x+lean*s; const seg=[]; for(const [d,a,b,k] of [[-1,al,fl,kl],[1,ar,fr,kr]]){ const p=[sx+d*s*.15,sy], e=[p[0]+d*sin(a)*s*.21,p[1]+cos(a)*s*.21], w=[e[0]+d*sin(b)*s*.21,e[1]+cos(b)*s*.21], h=[hx+d*s*.09,hy], f=[x+d*s*.12,fy-k*s*.2], n=[(h[0]+f[0])/2+d*s*(.03+k*.1),(h[1]+f[1])/2-k*s*.08]; J[d]={p,h}; seg.push([[p,e,w],d<0?'#ff5d8f':'#59c3ff'],[[h,n,f],d<0?'#ffd23f':'#3ce0b4']) }
  seg.push([[J[-1].p,J[1].p,J[1].h,J[-1].h,J[-1].p],'#d9a6ff']); c.save(); c.lineCap=c.lineJoin='round'; for(const [w,a] of [[11,.18],[6.5,.4],[3,1]]){ c.globalAlpha=a; for(const [p,k] of seg) line(p,w,k); c.strokeStyle='#ffd23f'; c.lineWidth=w; c.beginPath(); c.arc(sx,sy-s*.2,s*.17,0,7); c.stroke() } c.globalAlpha=1; for(const [p] of seg) for(const q of p) circ(q[0],q[1],1.8,'#fff'); c.restore() }

/* ---------- the big scene at the top ---------- */
function hero(w,h,t,still){ // w x h in CSS pixels
  const wide=w>620, gy=h-(wide?46:34); c.fillStyle=grad(0,h,'#3aa8ff','#8fdcff','#e6f8ff'); c.fillRect(0,0,w,h);
  const X=w/2, Y=h*.98; rays(X,Y,max(w,h)*1.1,18,'#ffffff2e',t*.04);
  const R=wide?w*.44:w*.56; c.lineCap='butt'; ['#ff5d8f','#ff9a3d','#ffd23f','#3ce0b4','#59a8ff','#9a7bff'].forEach((k,i)=>{ c.strokeStyle=k; c.globalAlpha=.85; c.lineWidth=(wide?13:9)+.6; c.beginPath(); c.ellipse(X,h*1.02,R-i*(wide?13:9),(R-i*(wide?13:9))*(wide?.78:.98),0,PI,T2); c.stroke() }); c.globalAlpha=1;
  sun(w*(wide?.07:.1),h*.17,wide?30:20,t); const cl=[[.17,.3,1.3],[.86,.16,1.5],[.62,.09,.8],[.36,.12,.7]]; cl.forEach(([a,b,k],i)=>cloud(((a*w+t*(5+i*2))%(w+120))-30,b*h,k*(wide?1.15:.75)));
  oval(w*.16,gy+42,w*.34,60,'#4cc36a'); oval(w*.86,gy+46,w*.36,66,'#4cc36a'); oval(w*.5,gy+66,w*.62,74,'#5fd672'); c.fillStyle='#5fd672'; c.fillRect(0,gy+30,w,h);
  for(let i=0;i<(wide?12:7);i++) flower((i+.4)*w/(wide?12:7),h-5-(i%3)*7,(wide?1.1:.85),['#ff5d8f','#fff','#ffb627','#b28cff'][i%4],sin(t*2+i)*2);
  const u=(t*1.25)%1, j=sin(u*PI)*.2, w1=wv(t,1.2), th=t*T2*1.15;
  if(wide){ const s=min(150,w*.15);
    kid(w*.085,gy+16,s,'veer',{jump:max(0,cos(th))*.12,al:.75,ar:.75,fl:1.25,fr:1.25,rope:th},t);
    const b=sin(min(1,u*1.05)*PI)*s*.2; kid(w*.235,gy+24,s*.95,'mia',{jump:j,al:2.3+j,ar:2.3+j,ls:.3,kl:j*1.4,kr:j*1.4},t); bunny(w*.235,gy+24-j*s*.95-s*1.2-b,s*.17,t);
    kid(w*.5,gy+30,s*1.02,'tara',{al:.6,fl:-.7,ar:2.35,fr:2.6+sin(t*7)*.32,tilt:sin(t*2)*5},t);
    kid(w*.375,gy+26,s*.92,'jeet',{al:2.35+sin(t*4)*.2,ar:2.35-sin(t*4)*.2,hip:sin(t*4)*.05,kl:max(0,sin(t*4))*.4,kr:max(0,-sin(t*4))*.4},t);
    kid(w*.625,gy+26,s*.95,'kiwi',{al:.3+w1*2.2,ar:.3+w1*2.2,ls:w1,jump:sin(w1*PI)*.1},t);
    kid(w*.77,gy+20,s*.95,'ninja',{al:1.7,fl:1.5,ar:.9,fr:-1,kr:.75+sin(t*3)*.15,lean:-.03,look:-.6},t);
    at(w*.915,h*.62+sin(t*2)*7,-.35,1,()=>kid(0,s*.45,s,'zoya',{al:2.95,fl:3.05,ar:.35,fr:1.7,cape:1,mask:1,jump:-.0001,kr:.5,tilt:-8},t));
  } else { const s=min(118,w*.3);
    const b=sin(min(1,u*1.05)*PI)*s*.2; kid(w*.17,gy+12,s*.86,'mia',{jump:j,al:2.3+j,ar:2.3+j,ls:.3,kl:j*1.4,kr:j*1.4},t); bunny(w*.17,gy+12-j*s*.86-s*1.08-b,s*.16,t);
    kid(w*.83,gy+12,s*.88,'veer',{jump:max(0,cos(th))*.12,al:.75,ar:.75,fl:1.25,fr:1.25,rope:th},t);
    kid(w*.39,gy+20,s,'tara',{al:.6,fl:-.7,ar:2.35,fr:2.6+sin(t*7)*.32,tilt:sin(t*2)*5},t); kid(w*.61,gy+20,s*.96,'kiwi',{al:.3+w1*2.2,ar:.3+w1*2.2,ls:w1*.8,jump:sin(w1*PI)*.1},t) } }

/* ---------- keep the pictures moving, only the ones you can see ---------- */
const seen=new Set(), io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target)),{rootMargin:'60px'}):null, calm=matchMedia('(prefers-reduced-motion:reduce)');
let list=[], raf=0, last=0, ok=()=>false;
function fit(el){ const d=min(2,devicePixelRatio||1), w=el.clientWidth, h=el.clientHeight; if(!w||!h) return null; const W=Math.round(w*d), H=Math.round(h*d); if(el.width!==W||el.height!==H||!el._ready){ el.width=W; el.height=H; el._bg=null; el._ready=1 } return {w,h,W,H,d} }
function paint(el,t){ const m=fit(el); if(!m) return; const x=el.getContext('2d'), k=el.dataset.art, sit=el.dataset.sit?1:0;
  if(k==='hero'){ c=x; c.setTransform(m.d,0,0,m.d,0,0); hero(m.w,m.h,t); return }
  const S=SCENES[k]; if(!S) return; const z=max(m.W/200,m.H/150), ox=(m.W-200*z)/2, oy=(m.H-150*z)*(m.W/m.H>1.4?.8:.5);   // fill the card; a wide card loses more of the sky than of the floor
  if(!el._bg){ const b=el._bg=document.createElement('canvas'); b.width=m.W; b.height=m.H; c=b.getContext('2d'); c.setTransform(z,0,0,z,ox,oy); S.bg(sit) }
  c=x; c.setTransform(1,0,0,1,0,0); c.drawImage(el._bg,0,0); c.setTransform(z,0,0,z,ox,oy); c.save(); S.fg(t,sit); c.restore() }
function loop(now){ raf=0; if(!ok()||document.hidden) return; if(now-last>38){ last=now; const t=now/1000; for(const el of list) if(!io||seen.has(el)) paint(el,t+(el._o||0)) } raf=requestAnimationFrame(loop) }
function start(root,on){ ok=on||ok; stop(); if(!ok()) return; list=[...root.querySelectorAll('canvas[data-art]')]; seen.clear(); list.forEach((el,i)=>{ el._o=i*1.7+.4; io?.observe(el); paint(el,calm.matches?.35+i*.11:performance.now()/1000+el._o) }); if(!calm.matches) raf=requestAnimationFrame(loop) }
function stop(){ cancelAnimationFrame(raf); raf=0; for(const el of list) io?.unobserve(el) }
let rz=0; addEventListener('resize',()=>{ clearTimeout(rz); rz=setTimeout(()=>{ if(ok()) for(const el of list) paint(el,calm.matches?.35:performance.now()/1000+(el._o||0)) },120) });
document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&!raf&&ok()&&!calm.matches) raf=requestAnimationFrame(loop) });
window.FMKidArt={start,stop,has:k=>k in SCENES,SCENES};
})();
