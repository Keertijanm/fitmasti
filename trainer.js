/* The Grown-up coaches, Vyomika and Neil: how they look and how they move.
   The body is a small 3D skeleton (x: right on the screen, y: up, z: towards you; 1 = the size s) that is drawn flat, so knees, elbows and hips
   bend the way real ones do. draw() takes the same pose as the Kid coach in index.html and returns the same joints, numbered like the body tracker.
   MOVES: a richer version of each coach-game move. The timing (u from 0 to 1) must stay in step with MOVES in index.html, because scoring follows it. */
(()=>{
const PI=Math.PI, {sin,cos,max,min,hypot,atan2,abs}=Math, clamp=(v,a,b)=>max(a,min(b,v)), mix=(a,b,t)=>a+(b-a)*t, ease=t=>(t=clamp(t,0,1),t*t*(3-2*t));
const LOOK={
  vyomika:{f:true, sh:.142,hip:.082,waist:.088,chest:.128,arm:.86,leg:1, skin:'#c98d63',skinD:'#a96f49',lip:'#a8473f',hair:'#2a1a17',hairL:'#4a2f27',
    top:'#e4574f',topD:'#c4433f',topM:'#d64d47',trim:'#ffe3d3',pants:'#5b4080',pantsD:'#432e61',stripe:'#e4574f',shoe:'#f7f3ee',sole:'#e4574f',sleeve:.34},
  neil:{f:false, sh:.182,hip:.08,waist:.118,chest:.158,arm:1.08,leg:1.08, skin:'#b67c52',skinD:'#94603c',lip:'#8d4a3a',hair:'#1f1614',hairL:'#3d2b25',
    top:'#2f6fd0',topD:'#2558ab',topM:'#2a63bd',trim:'#dbe8ff',pants:'#37434f',pantsD:'#28323c',stripe:'#8fb8ff',shoe:'#f4f6f8',sole:'#2f6fd0',sleeve:.52}
};
const TH=.345, SN=.325, AN=.055, UA=.262, FA=.24, STAND=AN+TH+SN-.012;

/* ---------- moves ---------- */
const wv=u=>(1-cos(u*PI*2))/2, T2=PI*2;
const arm=(a,b,az=0,bz=0,hold=0)=>({a,b,az,bz,hold}), mixArm=(p,q,t)=>arm(mix(p.a,q.a,t),mix(p.b,q.b,t),mix(p.az,q.az,t),mix(p.bz,q.bz,t),mix(p.hold,q.hold,t));
const REST=arm(.16,.06,.02,.28), HIPHAND={...arm(.82,-.62,-.12,.25),hold:1}, HIGH=arm(2.95,3.08,.05,.05);
const MOVES={
  rope:u=>{ const j=max(0,sin(u*T2+PI/2)), k=u*T2, w=j>0?0:abs(sin(u*T2+PI/2)); return {ls:.06,jump:j*.085,c:.05+w*.13,L:arm(.3,1.05+.12*sin(k),-.1,.45+.12*cos(k)),R:arm(.3,1.05+.12*sin(k),-.1,.45+.12*cos(k)),rope:k} },
  march:u=>{ const a=sin(u*T2), l=ease(max(0,a)), r=ease(max(0,-a)), A=s=>arm(.14,-.1-max(0,s)*.12,-.05+s*.6,1.5+s*.75); return {kl:l,kr:r,ls:.02,out:.42,hip:a*.028,twist:a*.16,bob:abs(a)*.012,L:A(-a),R:A(a)} },
  jacks:u=>{ const w=wv(u), h=abs(sin(u*T2)), s=1-h, A=arm(mix(.14,2.86,w),mix(.1,3.02,w)-sin(w*PI)*.22,.04,.12); return {ls:w*.95,jump:h*.06,c:s*s*.15,L:A,R:A} },
  squat:u=>{ const w=ease(wv(u)), A=mixArm(REST,arm(.12,-.06,1.42,1.5),w); return {c:w,ls:.34,yaw:.62,L:A,R:A,look:w*.5} },
  reach:u=>{ const w=ease(wv(u)), A=arm(mix(.16,3,w),mix(.06,3.1,w)-sin(w*PI)*.12,.05,mix(.28,.02,w)); return {ls:.12,toes:w*.045,L:A,R:A,look:-w*.35} },
  plane:u=>{ const k=sin(u*T2), A=s=>arm(PI/2+s*k*.05,PI/2+s*k*.07,.02,.03); return {ls:.2,lean:k*.012,tilt:k*3,L:A(1),R:A(-1)} },
  star:u=>{ const k=sin(u*T2), A=arm(2.38+k*.03,2.44+k*.04,.03,.05); return {ls:1,c:.02+.02*k,L:A,R:A} },
  side:u=>{ const w=ease(wv(u)), q=(.5-w)*2, up=arm(2.82,3.5,.04,.08), side=t=>{ const x=mixArm(HIPHAND,up,t); x.b+=sin(t*PI)*.75; return x }; return {ls:.42,lean:q*.15,hip:-q*.035,tilt:q*-13,L:side(1-w),R:side(w)} },
  tilt:u=>{ const q=(.5-wv(u))*2; return {tilt:sin(q*PI/2)*25,shrug:-.12,L:REST,R:REST} },
  shrug:u=>{ const w=ease(wv(u)); return {shrug:w*1.15-.1,look:w*.12,L:arm(.18+w*.06,.02,.02,.3),R:arm(.18+w*.06,.02,.02,.3)} }
};

/* ---------- pose to skeleton ---------- */
function toArm(a,b){ return arm(a,b,0,b<-.2?.001:0) }
function oldArm(a,eb,fa){ if(fa!=null) return toArm(a,fa); if(eb) return toArm(a,a+eb*(a<1.5?1:-1)*.6); return a<.6?arm(a,a-.1,.02,.25):arm(a,a+(a>1.8?.08:.02)) }
function norm(P){ if(P.kl===1&&P.al>2.5) P={...P,tree:1}; const f=P.fa==null?[null,null]:Array.isArray(P.fa)?P.fa:[P.fa,P.fa]; return {ls:0,c:0,kl:0,kr:0,jump:0,tilt:0,shrug:0,lean:0,hip:0,twist:0,yaw:0,toes:0,bob:0,look:0,...P,
  L:P.L||oldArm(P.al??.2,P.eb,f[0]),R:P.R||oldArm(P.ar??.2,P.eb,f[1])} }
// two bones from a to b, bending towards pole
function ik(a,b,l1,l2,pole){ let d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]], D=hypot(...d)||1e-6; const m=(l1+l2)*.9995; if(D>m){ d=d.map(v=>v*m/D); b=[a[0]+d[0],a[1]+d[1],a[2]+d[2]]; D=m }
  const n=d.map(v=>v/D), q=(l1*l1-l2*l2+D*D)/(2*D), h=Math.sqrt(max(0,l1*l1-q*q)), k=pole[0]*n[0]+pole[1]*n[1]+pole[2]*n[2]; let p=pole.map((v,i)=>v-n[i]*k); const pl=hypot(...p)||1; p=p.map(v=>v/pl);
  return [[a[0]+n[0]*q+p[0]*h,a[1]+n[1]*q+p[1]*h,a[2]+n[2]*q+p[2]*h],b] }
function skeleton(W,P,seated,t){
  const br=sin(t*1.7)*.5+.5, lift=P.jump+P.bob+P.toes, S={};
  let py=STAND-P.c*.275, px=P.hip+P.lean*.3, pz=-P.c*.17;
  const foot=sd=>[sd*(.088+P.ls*.225),AN+P.jump+P.toes,P.c*.02];
  // wide feet bring the hips down, so both legs can reach the floor
  if(!seated) for(const sd of [-1,1]) if(!(sd<0?P.kl:P.kr)){ const f=foot(sd), dx=f[0]-(px+sd*W.hip); py=min(py,AN+Math.sqrt(max(.01,(TH+SN-.006)**2-dx*dx-(pz-f[2])**2))) }
  py+=lift; if(seated){ py=.47; pz=0 }
  const roll=P.hip*1.1; S.pel=[px,py,pz]; S.hipL=[px-W.hip*cos(roll),py-W.hip*sin(roll),pz]; S.hipR=[px+W.hip*cos(roll),py+W.hip*sin(roll),pz];
  if(!seated) for(const [n,sd,k] of [['L',-1,P.kl],['R',1,P.kr]]){ const h=S['hip'+n], f=foot(sd); let toe=0;
    if(k>0){ const th=k*1.42, m=min(1,k*2.6), o=P.out??(P.yaw?.08:.75), fk=P.tree?[-sd*.055,AN+.3*k,.05]:[h[0]+sd*(sin(th)*TH*sin(o)-.05*o),h[1]-cos(th)*TH-cos(k*.3)*SN,h[2]+sin(th)*TH*cos(o)-sin(k*.3)*SN]; for(let i=0;i<3;i++) f[i]=mix(f[i],fk[i],m); toe=k*(P.tree?1.1:.5) }
    const [kn,an]=ik(h,f,TH,SN,[sd*(P.tree&&k?4:.12+P.ls*.35+P.c*.35+(P.yaw?0:k*1.1)),.05,1]); S['kn'+n]=kn; S['an'+n]=an; const pt=toe+clamp(P.jump*9,0,.75)+P.toes*9, out=.22+P.ls*.25;
    S['toe'+n]=[an[0]+sd*sin(out)*.12*cos(pt*.8),an[1]-.024-sin(pt)*.11,an[2]+cos(out)*.125*cos(pt*.8)]; S['heel'+n]=[an[0]-sd*sin(out)*.03,an[1]-.03+sin(pt)*.025,an[2]-.035] }
  // spine: leans to the side, folds forward at the hips in a squat
  const len=.405+br*.004-max(0,P.shrug)*.004, fold=P.c*.62, sx=P.lean+P.hip*.35, dx=sx-px, up=Math.sqrt(max(.05,len*len-dx*dx)); S.ch=[sx,py+up*cos(fold),pz+up*sin(fold)]; S.fold=fold;
  const inc=-dx/len*.75, tw=P.twist; S.inc=inc;
  for(const [n,sd,A] of [['L',-1,P.L],['R',1,P.R]]){ const hi=ease((A.a-1.1)/1.7), w=W.sh-hi*.022+br*.002, sh=[S.ch[0]+sd*w*cos(inc)*cos(tw),S.ch[1]+sd*w*sin(inc)+hi*.04+P.shrug*.055-.012,S.ch[2]-sd*w*sin(tw)];
    const dir=(a,z,l)=>[sd*sin(a)*cos(z)*l,-cos(a)*cos(z)*l,sin(z)*l], e=dir(A.a,A.az,UA), f=dir(A.b,A.bz,FA), el=sh.map((v,i)=>v+e[i]), wr=el.map((v,i)=>v+f[i]); if(A.b<-.2) wr[2]+=.16;
    if(A.hold>0){ const h=S['hip'+n], [e2,w2]=ik(sh,[h[0]+sd*.05,h[1]+.06,h[2]+.02],UA,FA,[sd,-.1,-.35]); for(let i=0;i<3;i++){ el[i]=mix(el[i],e2[i],A.hold); wr[i]=mix(wr[i],w2[i],A.hold) } }
    S['sh'+n]=sh; S['el'+n]=el; S['wr'+n]=wr; const h=dir(A.b,A.bz,.05); S['hd'+n]=wr.map((v,i)=>v+h[i]) }
  const ta=P.tilt*PI/180, na=-inc*.35+(-ta)*-1; S.neck=[S.ch[0],S.ch[1]+.012,S.ch[2]]; S.ha=-ta+inc*-.25;   // head angle on the screen
  S.head=[S.neck[0]+sin(S.ha)*(W.f?.165:.178),S.neck[1]+cos(S.ha)*(W.f?.165:.178)*cos(fold*.35)+max(0,-P.shrug)*.01,S.neck[2]+.012+fold*.05];
  return S }

/* ---------- drawing ---------- */
let g;
function smooth(pts){ const n=pts.length; g.beginPath(); g.moveTo((pts[n-1][0]+pts[0][0])/2,(pts[n-1][1]+pts[0][1])/2); for(let i=0;i<n;i++){ const p=pts[i], q=pts[(i+1)%n]; g.quadraticCurveTo(p[0],p[1],(p[0]+q[0])/2,(p[1]+q[1])/2) } g.closePath() }
// a limb from a to b. prof: how thick it is on the way, [part of the way, half width, more on the outer side]
function limb(a,b,prof,s,col,dark,side,flat){ const dx=b[0]-a[0], dy=b[1]-a[1], L=hypot(dx,dy)||1, k=min(1,L/(s*.05)), ux=dx/L, uy=dy/L, nx=-uy, ny=ux, l=[], r=[];
  for(const [t,w,o=0] of prof){ const x=a[0]+dx*t, y=a[1]+dy*t, A=(w+(side>0?o:0))*s, B=(w+(side<0?o:0))*s; l.push([x-nx*A,y-ny*A]); r.push([x+nx*B,y+ny*B]) }
  const w0=prof[0][1]*s*.75, w1=prof.at(-1)[1]*s*.75, cap0=[a[0]-ux*w0*k,a[1]-uy*w0*k], cap1=[b[0]+ux*w1*k,b[1]+uy*w1*k];
  g.fillStyle=col; smooth(flat?[cap0,...l,l.at(-1),r.at(-1),...r.reverse()]:[cap0,...l,cap1,...r.reverse()]); g.fill();
  if(dark){ const sh=(nx>0||nx===0&&ny>0)?r.reverse():l; const q=sh.map((p,i)=>{ const t=prof[i][0], x=a[0]+dx*t, y=a[1]+dy*t; return [mix(x,p[0],.35),mix(y,p[1],.35)] }); g.fillStyle=dark; smooth([...sh,...q.reverse()]); g.fill() } }
const dot=(p,r,c)=>{ g.fillStyle=c; g.beginPath(); g.arc(p[0],p[1],r,0,7); g.fill() };
const hairState={}, blend={};
const mixPose=(a,b,k)=>{ const o={...b}; for(const n of ['ls','c','kl','kr','jump','tilt','shrug','lean','hip','twist','yaw','toes','bob','look']) o[n]=mix(a[n],b[n],k); o.L=mixArm(a.L,b.L,k); o.R=mixArm(a.R,b.R,k); return o };

function draw(ctx,who,x,y,s,pose,seated=false,opt={}){
  g=ctx; const W=LOOK[who]||LOOK.neil, t=opt.t??performance.now()/1000; let P=norm(pose);
  // a new move starts from where the last one ended
  if(pose.id){ const B=(blend[opt.key||who]??={id:pose.id,t:-9}); if(B.id!==pose.id){ B.id=pose.id; B.t=t; B.from=B.last } if(B.from&&t-B.t<.45) P=mixPose(B.from,P,ease((t-B.t)/.45)); B.last=P }
  const S=skeleton(W,P,seated,t), cy=cos(P.yaw), sy=sin(P.yaw);
  const pr=p=>{ const X=(p[0]-S.pel[0])*cy+(p[2])*sy+S.pel[0], Z=-(p[0]-S.pel[0])*sy+p[2]*cy, k=1+Z*.16; return [x+X*k*s,y-((p[1]-.8)*k+.8-Z*.13)*s,Z] };
  const J=[], q={}; for(const n of ['hipL','hipR','knL','knR','anL','anR','toeL','toeR','heelL','heelR','shL','shR','elL','elR','wrL','wrR','hdL','hdR','ch','pel','neck','head']) if(S[n]) q[n]=pr(S[n]);
  g.save(); g.lineCap=g.lineJoin='round';
  const armBack=n=>S['wr'+n][2]<S.ch[2]-.03&&S['el'+n][2]<S.ch[2]+.02;
  const A=n=>{ const sd=n==='L'?-1:1, m=W.arm, a=q['sh'+n], e=q['el'+n], w=q['wr'+n], h=q['hd'+n];
    limb(a,e,[[0,.05*m],[.35,.049*m],[.75,.04*m],[1,.034*m]],s,W.skin,W.skinD,sd);
    // sleeve
    const c=[mix(a[0],e[0],W.sleeve),mix(a[1],e[1],W.sleeve)], f=W.f?1.04:1.08; limb(a,c,[[0,.05*m*f],[.5,.052*m*f],[1,.052*m*f]],s,sd>0?W.topM:W.top,null,sd,true); const nx=-(e[1]-a[1]), ny=e[0]-a[0], nl=hypot(nx,ny)||1, hw=.05*m*f*s; g.strokeStyle=W.trim; g.lineWidth=s*.009; g.beginPath(); g.moveTo(c[0]-nx/nl*hw,c[1]-ny/nl*hw); g.lineTo(c[0]+nx/nl*hw,c[1]+ny/nl*hw); g.stroke()
    limb(e,w,[[0,.035*m],[.28,.039*m,.004],[.7,.029*m],[1,.022*m]],s,W.skin,W.skinD,sd);
    // hand
    const dx=h[0]-w[0], dy=h[1]-w[1], L=hypot(dx,dy)||1, ux=dx/L, uy=dy/L, ln=max(L,s*.02); g.fillStyle=W.skin; g.save(); g.translate(w[0]+dx*.55,w[1]+dy*.55); g.rotate(atan2(uy,ux)); g.beginPath(); g.ellipse(0,0,ln*.5+s*.022,s*.031*m,0,0,7); g.fill(); g.beginPath(); g.ellipse(s*.004,-sd*s*.026,s*.024,s*.011,-sd*.5,0,7); g.fill(); g.restore();
    if(n==='L'){ g.strokeStyle='#20262e'; g.lineWidth=s*.022; const bx=mix(e[0],w[0],.93), by=mix(e[1],w[1],.93), wl=hypot(w[0]-e[0],w[1]-e[1])||1, ox=-(w[1]-e[1])/wl*s*.023*m, oy=(w[0]-e[0])/wl*s*.023*m; g.beginPath(); g.moveTo(bx-ox,by-oy); g.lineTo(bx+ox,by+oy); g.stroke(); dot([bx,by],s*.015,W.trim) }   // watch
  };
  const leg=n=>{ const sd=n==='L'?-1:1, m=W.leg, h=q['hip'+n], k=q['kn'+n], a=q['an'+n], tO=q['toe'+n], hl=q['heel'+n];
    // shoe
    g.fillStyle=W.sole; const sx=tO[0]-hl[0], syy=tO[1]-hl[1], u=hypot(sx,syy)||1; limb([hl[0],hl[1]+s*.014],[tO[0],tO[1]+s*.014],[[0,.03],[.5,.034],[1,.034]],s,W.sole); limb(hl,tO,[[0,.034],[.45,.04],[1,.034]],s,W.shoe,'#d9d6d2',sd);
    if(W.f){ dot(k,s*.043,W.pants); limb(k,a,[[0,.046*m],[.28,.051*m,.004],[.7,.034*m],[1,.026*m]],s,W.pants,W.pantsD,sd); limb(h,k,[[0,.078*m],[.3,.077*m,.004],[.75,.056*m],[1,.046*m]],s,W.pants,W.pantsD,sd);
      g.strokeStyle=W.sole; g.lineWidth=s*.02; g.beginPath(); const an=[mix(k[0],a[0],.97),mix(k[1],a[1],.97)]; g.moveTo(an[0]-s*.024,an[1]); g.lineTo(an[0]+s*.024,an[1]); g.stroke() }
    else { dot(k,s*.044,W.skin); limb(k,a,[[0,.045*m],[.28,.052*m,.005],[.7,.034*m],[1,.027*m]],s,W.skin,W.skinD,sd);
      g.strokeStyle='#ffffff'; g.lineWidth=s*.046; const an=[mix(k[0],a[0],.95),mix(k[1],a[1],.95)]; g.beginPath(); g.moveTo(...an); g.lineTo(a[0],a[1]); g.stroke();
      limb(h,k,[[0,.076*m],[.4,.07*m,.004],[1,.047*m]],s,W.skin,W.skinD,sd); const c=[mix(h[0],k[0],.74),mix(h[1],k[1],.74)]; limb(h,c,[[0,.084*m],[.5,.085*m,.006],[.9,.08*m,.008],[1,.078*m,.008]],s,W.pants,W.pantsD,sd) } };
  const rope=f=>{ if(P.rope!=null&&opt.rope&&(sin(P.rope)>=0)===(f==='back')) opt.rope(q.hdL,q.hdR,q.head[1]-s*.24,y+s*.03,P.rope,s) };
  if(opt.ghost){ g.restore(); for(const [i,n] of [[0,'head'],[11,'shL'],[12,'shR'],[13,'elL'],[14,'elR'],[15,'wrL'],[16,'wrR'],[23,'hipL'],[24,'hipR'],[25,'knL'],[26,'knR'],[27,'anL'],[28,'anR']]) if(q[n]) J[i]=q[n]; return J }   // only where the joints are
  // far things first
  rope('back'); const arms=['L','R'].sort((a,b)=>q['sh'+a][2]-q['sh'+b][2]), front=n=>P.front||q['wr'+n][2]>q.ch[2]+.05||S['wr'+n][1]>S['sh'+n][1]&&false, backArms=arms.filter(n=>!front(n)), frontArms=arms.filter(front);
  // long hair hangs behind the shoulders
  const hx=q.head[0], hy=q.head[1], hs=(hairState[opt.key||who]??={x:hx/s,y:hy/s,vx:0,vy:0,ox:0,oy:0,t}); { const dt=clamp(t-hs.t,0,.05); hs.t=t; if(dt>0){ const ax=(hx/s-hs.x), ay=(hy/s-hs.y); hs.x=hx/s; hs.y=hy/s; hs.vx+=(-hs.ox*90-hs.vx*7)*dt-ax*7; hs.vy+=(-hs.oy*90-hs.vy*7)*dt-ay*7; hs.ox=clamp(hs.ox+hs.vx*dt,-.12,.12); hs.oy=clamp(hs.oy+hs.vy*dt,-.1,.1) } }
  const headT=()=>{ g.translate(hx,hy); g.rotate(S.ha) }, fx=sin(P.yaw)*.055;
  if(W.f){ g.save(); headT(); const ox=hs.ox*s, oy=hs.oy*s, bx=-fx*s*1.6, sd=P.yaw?-1:1; g.fillStyle=W.hair; smooth([[bx+sd*s*.02,-s*.145],[bx+sd*s*.1,-s*.15],[bx+sd*s*.155+ox*.5,-s*.07+oy*.4],[bx+sd*s*.165+ox,s*.05+oy],[bx+sd*s*.125+ox*1.3,s*.16+oy*1.2],[bx+sd*s*.105+ox*1.1,s*.07+oy],[bx+sd*s*.08+ox*.4,-s*.03]]); g.fill(); g.strokeStyle=W.hairL; g.lineWidth=s*.008; g.beginPath(); g.moveTo(bx+sd*s*.09,-s*.12); g.quadraticCurveTo(bx+sd*s*.15+ox*.6,-s*.03+oy*.5,bx+sd*s*.13+ox*1.1,s*.1+oy); g.stroke(); g.restore() }
  backArms.forEach(A);
  // hips and legs
  if(!seated){ const L=['L','R'].sort((a,b)=>q['kn'+a][2]-q['kn'+b][2]); const pel=()=>{ const a=q.hipL, b=q.hipR, w=s*(W.f?.076:.078)*W.leg, up=s*.075; g.fillStyle=W.pants; smooth([[a[0]-w*.6,a[1]-up],[b[0]+w*.6,b[1]-up],[b[0]+w*1.04,b[1]],[b[0]+w*.7,b[1]+s*.055],[(a[0]+b[0])/2,(a[1]+b[1])/2+s*.06],[a[0]-w*.7,a[1]+s*.055],[a[0]-w*1.04,a[1]]]); g.fill() };
    leg(L[0]); pel(); leg(L[1]);
    J[23]=q.hipL; J[24]=q.hipR; J[25]=q.knL; J[26]=q.knR; J[27]=q.anL; J[28]=q.anR }
  // torso
  { const c=q.ch, p=q.pel, a=q.shL, b=q.shR, w=cy*.75+.25, ang=S.inc, ax=cos(ang), ay=-sin(ang), M=(k,off,dn=0)=>[mix(c[0],p[0],k)+off*ax*s*w,mix(c[1],p[1],k)+off*ay*s*w*(1-k)+dn*s], ns=.05*(W.f?.85:1.08);
    // neck
    limb([c[0],c[1]+s*.03],[mix(c[0],hx,.62),mix(c[1],hy,.62)],[[0,ns+.012],[.4,ns],[1,ns*.96]],s,W.skinD);
    const bot=seated?1.35:W.f?1:1.1, body=[[c[0]-s*.05,c[1]-s*.022],[c[0]+s*.05,c[1]-s*.022],[mix(c[0],b[0],.62),mix(c[1],b[1],.62)-s*.034],[b[0]+s*.03*w,b[1]-s*.022],[b[0]+s*.022*w,b[1]+s*.05],M(.36,W.chest),M(.7,W.waist),M(.9,W.f?.118:.128),M(bot+.03,W.f?.138:.142),M(bot+.07,0),M(bot+.03,-(W.f?.138:.142)),M(.9,-(W.f?.118:.128)),M(.7,-W.waist),M(.36,-W.chest),[a[0]-s*.022*w,a[1]+s*.05],[a[0]-s*.03*w,a[1]-s*.022],[mix(c[0],a[0],.62),mix(c[1],a[1],.62)-s*.034]];
    g.fillStyle=W.top; smooth(body); g.fill(); g.save(); g.clip();
    g.fillStyle=W.topD; smooth([M(-.1,.2),M(.2,W.chest*.72),M(.45,W.chest*.62),M(.7,W.waist*.55),M(1.6,.07),M(1.6,.3),M(.4,.3)]); g.fill();
    const f=fx*s*.9; g.fillStyle=W.skin; g.beginPath(); g.ellipse(c[0]+f,c[1]-s*.02,s*(W.f?.058:.05),s*(W.f?.062:.04),0,0,7); g.fill(); g.strokeStyle=W.trim; g.lineWidth=s*.009; g.stroke();   // neckline
    // initial on the chest
    g.restore(); const m=M(.27,W.f?-.062:-.082); g.fillStyle=W.trim; g.font=`800 ${s*.052}px Manrope,sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(who[0].toUpperCase(),m[0]+f,m[1]) }
  // head
  g.save(); headT(); const F=fx*s, sk=W.skin, fw=W.f?.078:.084, R=(a,b)=>[a*s,b*s];
  g.fillStyle=W.skinD; g.beginPath(); g.ellipse(-s*(fw+.002)-F*.5,s*.012,s*.014,s*.024,0,0,7); g.ellipse(s*(fw+.002)-F*.5,s*.012,s*.014,s*.024,0,0,7); g.fill();
  if(!W.f){ g.fillStyle=W.hair; smooth([R(-.09,.0),R(-.096,-.07),R(-.075,-.135),R(0,-.158),R(.075,-.14),R(.097,-.07),R(.09,0),R(0,-.04)]); g.fill() } else { g.fillStyle=W.hair; g.beginPath(); g.ellipse(-F*.6,-s*.03,s*.095,s*.108,0,0,7); g.fill() }
  g.fillStyle=sk; const face=W.f?[R(-.074,-.09),R(0,-.115),R(.074,-.09),R(.083,-.01),R(.074,.052),R(.036,.104),R(0,.116),R(-.036,.104),R(-.074,.052),R(-.083,-.01)]:[R(-.08,-.09),R(0,-.115),R(.08,-.09),R(.087,-.01),R(.083,.058),R(.047,.108),R(0,.118),R(-.047,.108),R(-.083,.058),R(-.087,-.01)]; smooth(face); g.fill();
  g.save(); g.clip();
  if(!W.f){ g.fillStyle='#2a1c18b8'; smooth([R(-.1,.012),R(-.074,.03),R(-.05,.052),R(-.024,.046),R(0,.05),R(.024,.046),R(.05,.052),R(.074,.03),R(.1,.012),R(.1,.13),R(0,.15),R(-.1,.13)].map(p=>[p[0]+F*.8,p[1]])); g.fill(); g.fillStyle=sk; g.beginPath(); g.ellipse(F,s*.067,s*.035,s*.017,0,0,7); g.fill() }
  else { g.fillStyle='#d9705a40'; g.beginPath(); g.ellipse(-s*.05+F,s*.03,s*.02,s*.014,0,0,7); g.ellipse(s*.05+F,s*.03,s*.02,s*.014,0,0,7); g.fill() }
  g.fillStyle=W.hair; if(W.f) smooth([R(-.12,-.13),R(.12,-.13),R(.1,-.01),R(.076,-.036),R(.045,-.076),R(-.018,-.094),R(-.056,-.068),R(-.08,-.03),R(-.1,-.01)].map(p=>[p[0]+F*.6,p[1]])); else smooth([R(-.12,-.15),R(.12,-.15),R(.096,.004),R(.081,-.05),R(.055,-.077),R(0,-.071),R(-.05,-.08),R(-.08,-.05),R(-.096,.004)].map(p=>[p[0]+F*.6,p[1]])); g.fill(); g.restore();
  const ly=clamp(P.look,-1,1)*s*.014, blink=(t%3.7)<.12, ex=.034;
  for(const d of [-1,1]){ const X=d*ex*s*(.55+.45*cy)+F, Y=s*.0+ly; g.strokeStyle=W.hair; g.lineWidth=s*(W.f?.0085:.0125); g.beginPath(); g.moveTo(X-d*s*.016,Y-s*.029); g.quadraticCurveTo(X+d*s*.004,Y-s*.038,X+d*s*.021,Y-s*.028); g.stroke();
    if(blink){ g.lineWidth=s*.007; g.beginPath(); g.moveTo(X-s*.014,Y); g.lineTo(X+s*.014,Y); g.stroke() }
    else { g.fillStyle='#fffaf4'; g.beginPath(); g.ellipse(X,Y,s*.0165,s*.0115,0,0,7); g.fill(); dot([X+F*.12,Y],s*.0098,'#2a1712'); dot([X+F*.12+s*.003,Y-s*.003],s*.003,'#fff'); g.strokeStyle='#1c110e'; g.lineWidth=s*(W.f?.0075:.005); g.beginPath(); g.moveTo(X-s*.017,Y-s*.003); g.quadraticCurveTo(X,Y-s*.017,X+s*.018,Y-s*(d>0&&W.f?.007:.003)); g.stroke() } }
  g.strokeStyle=W.skinD; g.lineWidth=s*.0075; g.beginPath(); g.moveTo(F*1.25-s*.008,s*.034+ly); g.quadraticCurveTo(F*1.35,s*.041+ly,F*1.25+s*.01,s*.033+ly); g.stroke();
  g.fillStyle='#fff'; g.beginPath(); g.moveTo(F-s*.031,s*.058+ly*.6); g.quadraticCurveTo(F,s*.068+ly*.6,F+s*.031,s*.058+ly*.6); g.quadraticCurveTo(F,s*.098+ly*.6,F-s*.031,s*.058+ly*.6); g.fill(); g.strokeStyle=W.lip; g.lineWidth=s*.007; g.stroke();
  if(!W.f){ g.fillStyle=W.hair; smooth([R(-.09,-.075),R(-.088,-.13),R(-.04,-.168),R(.03,-.172),R(.082,-.142),R(.093,-.078),R(.05,-.092),R(-.02,-.084),R(-.06,-.094)]); g.fill(); g.strokeStyle=W.hairL; g.lineWidth=s*.007; g.beginPath(); for(const [a,b,c,d] of [[-.05,-.1,-.03,-.15],[-.01,-.095,.015,-.158],[.035,-.1,.052,-.145]]){ g.moveTo(a*s,b*s); g.quadraticCurveTo((a-.005)*s,(d+.01)*s,c*s,d*s) } g.stroke() }
  else { g.strokeStyle=W.hairL; g.lineWidth=s*.006; g.beginPath(); g.moveTo(-s*.03,-s*.1); g.quadraticCurveTo(s*.02,-s*.13,s*.06,-s*.09); g.stroke(); g.fillStyle=W.top; g.beginPath(); g.ellipse((P.yaw?-1:1)*s*.05-F*1.6,-s*.137,s*.02,s*.012,.6,0,7); g.fill(); dot([-s*.082-F*.5,s*.042],s*.006,'#f4c65a'); if(F<s*.01) dot([s*.082-F*.5,s*.042],s*.006,'#f4c65a') }
  g.restore();
  frontArms.forEach(A); rope('front'); g.restore();
  J[0]=q.head; J[11]=q.shL; J[12]=q.shR; J[13]=q.elL; J[14]=q.elR; J[15]=q.wrL; J[16]=q.wrR; return J }

window.FMTrainer={draw,MOVES,LOOK};
})();
