# Small studio for the Grown-up mode music (see tracks.py). Drums and basses are made here from scratch; the tuned instruments are played
# with the FluidR3 GM sound set (MIT licence). All tunes are original.
import numpy as np, soundfile as sf, subprocess, tempfile, os, mido
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
SR=44100; PAD=.25; rng=np.random.default_rng(7); SF2='/usr/share/sounds/sf2/FluidR3_GM.sf2'
hz=lambda m:440*2**((m-69)/12); tt=lambda d:np.arange(int(d*SR))/SR; noise=lambda t:rng.standard_normal(len(t))
def flt(x,k,f,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x,axis=0)
def fade(x,a=.002,r=.02):
    n=len(x); i=np.arange(n); return x*np.minimum(1,i/(a*SR+1))*np.minimum(1,(n-1-i)/(r*SR))
def sweep(f0,f1,k,t): return 2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*k))/SR
# ---- drums ----
def kick(p=1,d=.4): t=tt(d); return fade(np.tanh(np.sin(sweep(170,47,36,t))*np.exp(-t*7.5)*1.8*p)*.85+flt(noise(t),'highpass',2500)*np.exp(-t*260)*.2)
def softkick(): t=tt(.35); return fade(np.sin(sweep(105,48,30,t))*np.exp(-t*9)*.8)
def clap():
    t=tt(.3); n=flt(noise(t),'bandpass',[900,5500]); e=np.exp(-t*19)*.6
    for d in (0,.010,.021): e=e+np.where(t>=d,np.exp(-(t-d)*180),0)*.8
    return fade(n*e*.55)
def snare(): t=tt(.25); return fade(np.sin(sweep(260,185,40,t))*np.exp(-t*24)*.5+flt(noise(t),'bandpass',[1200,8000])*np.exp(-t*20)*.4)
def rim(): t=tt(.08); return fade((np.sin(2*np.pi*1700*t)+np.sin(2*np.pi*820*t))*np.exp(-t*80)*.35+flt(noise(t),'highpass',2000)*np.exp(-t*120)*.15)
def hat(d=80): t=tt(.03+4/d); return fade(flt(noise(t),'highpass',7500,4)*np.exp(-t*d)*.3)
def shaker(): t=tt(.09); return fade(flt(noise(t),'bandpass',[5000,11000])*np.minimum(1,t/.02)*np.exp(-t*45)*.3)
def taiko(f): t=tt(.7); ph=sweep(f*1.7,f,30,t); return fade(np.tanh((np.sin(ph)*np.exp(-t*6.5)+.45*np.sin(ph*1.59)*np.exp(-t*13)+flt(noise(t),'bandpass',[200,1400])*np.exp(-t*38)*.8)*1.5)*.7)
def dholb(g=0): # bass side of the dhol, g: slide up
    t=tt(.34); f=66+34*np.exp(-t*26)+g*26*np.minimum(1,t/.16); return fade(np.tanh(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)*1.7)*.75+flt(noise(t),'bandpass',[250,1100])*np.exp(-t*60)*.4)
def dholt(p=1): # stick side of the dhol
    t=tt(.13); m=sum(np.sin(2*np.pi*f*t)*a for f,a in((410,1),(655,.7),(980,.45),(1390,.3))); return fade(m*np.exp(-t*42)*.38+flt(noise(t),'bandpass',[1800,7000])*np.exp(-t*85)*.55*p)
def parai(f=270): t=tt(.16); m=sum(np.sin(2*np.pi*f*r*t)*a for r,a in((1,1),(1.59,.7),(2.14,.5),(2.65,.35),(3.5,.2))); return fade(m*np.exp(-t*30)*.35+flt(noise(t),'bandpass',[1500,6500])*np.exp(-t*75)*.6)
def tabna(f=294): t=tt(.4); m=sum(np.sin(2*np.pi*f*k*t)*a*np.exp(-t*q) for k,a,q in((1,.35,16),(2,1,11),(3,.55,15),(4,.2,24))); return fade(m*.33+flt(noise(t),'bandpass',[1500,6000])*np.exp(-t*190)*.3)
def tabti(): t=tt(.07); return fade(flt(noise(t),'bandpass',[700,3500])*np.exp(-t*75)*.45)
def tabge(g=1): t=tt(.42); f=82+g*42*np.minimum(1,(t/.13)**1.5); return fade(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*7.5)*.75+flt(noise(t),'bandpass',[200,900])*np.exp(-t*90)*.15)
def impact(): t=tt(1.5); return fade(np.tanh(np.sin(sweep(110,36,9,t))*np.exp(-t*3.8)*1.6)*.8+flt(noise(t),'lowpass',2600)*np.exp(-t*6)*.45,r=.2)
def crash(): t=tt(1.6); return fade(flt(noise(t),'highpass',4500)*np.exp(-t*3.4)*.22,r=.3)
def riser(d): t=tt(d); u=t/d; n=noise(t); return fade((flt(n,'bandpass',[500,1800])*(1-u)+flt(n,'bandpass',[2200,8000])*u)*u**2.4*.4)
# ---- synths ----
def saw(f,t,lim=28): return sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,min(lim,int(16000/f))+1))*.6
def bass(m,d,lp=700,dr=1.8): t=tt(d); f=hz(m); x=flt(saw(f,t),'lowpass',lp)*.8+np.sin(2*np.pi*f*t)*.8; return fade(np.tanh(x*np.exp(-t*3)*dr)*.5,.004,.03)
def b808(m,d,to=None,dr=2.2): # deep hip hop bass, may slide to another note
    t=tt(d); f=np.full(len(t),hz(m)); 
    if to is not None: f=hz(m)*(hz(to)/hz(m))**np.clip((t/d-.45)/.25,0,1)
    f=f*(1+1.2*np.exp(-t*55)); x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*2.2); return fade(np.tanh(x*dr)*.6,.002,.05)
def cowbell(m,d=.3): # the phonk lead
    t=tt(d); f=hz(m); q=lambda f:sum(np.sin(2*np.pi*f*k*t)/k for k in range(1,12,2) if f*k<15000); return fade(np.tanh(flt(q(f)+.55*q(f*1.483),'bandpass',[350,5500])*(np.exp(-t*30)*.6+np.exp(-t*9)*.55)*1.8)*.42)
def stab(ms,d=.22,lp=3200): t=tt(d); x=sum(saw(hz(m)*q,t,20) for m in ms for q in(.994,1.006))/len(ms); return fade(flt(x,'lowpass',lp)*np.exp(-t*11)*.5,.004,.03)
def tumbi(m,d=.22): # one-string pluck with the little slide up into the note
    t=tt(d); f=hz(m)*(1-.055*np.exp(-t*60)); ph=2*np.pi*np.cumsum(f)/SR; return fade(np.tanh(sum(np.sin(ph*k)*(1/k**.75)*np.exp(-t*(9+k*2.6)) for k in range(1,11))*.8)*.4,.001)
def bow(m,d=.16): t=tt(d); f=hz(m); x=sum(saw(f*q,t) for q in(.994,1,1.007))/3; return fade(flt(flt(x,'lowpass',3400),'highpass',200)*np.exp(-t*13)*.7,.008,.03) # short bowed string
class Song:
    def __init__(s,bpm,bars,tail=1.2,sw=0): s.B=60/bpm; s.bpm=bpm; s.bars=bars; s.sw=sw; s.D=bars*4*s.B+tail; s.N=int(s.D*SR); s.bus={}; s.kicks=[]; s.midi={}; s.cache={}
    def t(s,bar,b): # b in beats; swing moves the off 16ths
        q=b*4; off=s.sw*s.B/4 if abs(q-round(q))<1e-6 and round(q)%2 else 0; return (bar*4+b)*s.B+off
    def put(s,bus,bar,b,x,g=1,pan=0,hum=.003):
        a=s.bus.setdefault(bus,np.zeros((s.N,2))); i=max(0,int((s.t(bar,b)+(rng.normal()*hum if hum else 0))*SR)); x=x[:max(0,s.N-i)]
        if bus=='kick': s.kicks.append(i/SR)
        a[i:i+len(x),0]+=x*g*min(1,1-pan); a[i:i+len(x),1]+=x*g*min(1,1+pan)
    def hit(s,bus,bar,b,fn,*a,g=1,pan=0,var=3): # a few takes of each hit, so repeats do not sound like a machine
        k=(fn.__name__,str(a),int(rng.integers(var))); 
        if k not in s.cache: s.cache[k]=fn(*a)
        s.put(bus,bar,b,s.cache[k],g*(1+rng.normal()*.05),pan)
    def pat(s,bus,bar,p,fn,*a,g=1,pan=0,div=4): # 'X' loud, 'x' normal, 'o' soft
        for i,c in enumerate(p):
            if c in 'Xxo': s.hit(bus,bar,i/div,fn,*a,g=g*{'X':1.15,'x':.85,'o':.45}[c],pan=pan)
    def note(s,inst,bar,b,m,d,v=90,bend=None): # tuned instrument. bend: [(from 0 to 1 in the note, half tones)]
        s.midi.setdefault(inst,[]).append((s.t(bar,b)+max(0,rng.normal()*.004),d*s.B,m,int(np.clip(v+rng.normal()*4,1,127)),bend))
    def mix(s,out,lv,pump=.0,rev=.18,verb=.9,drive=1.1,wet={}):
        for inst,ev in s.midi.items(): s.bus[str(inst)]=s.render(inst,ev)
        env=np.ones(s.N)
        for k in s.kicks: i=int(k*SR); n=int(.2*SR); L=len(env[i:i+n]); env[i:i+n]=np.minimum(env[i:i+n],(1-pump)+pump*np.linspace(0,1,n)[:L]**.8)
        ir=rng.standard_normal((int(verb*SR),2))*np.exp(-np.arange(int(verb*SR))/SR*6/verb)[:,None]; ir=flt(ir,'bandpass',[300,5500]); ir/=np.sqrt((ir**2).sum(0))
        dry=np.zeros((s.N,2)); send=np.zeros((s.N,2)); F=int(.05*SR)
        for k,x in s.bus.items(): # lv is how loud each part is at its loud moments, in dB, so every balance is set the same way
            fr=np.sqrt((x[:len(x)//F*F].reshape(-1,F*2)**2).mean(1)); g=10**(lv[k]/20)/(np.percentile(fr[fr>fr.max()*.05],85)+1e-9); x=x*g; x=x if k in('kick','drum') else x*env[:,None]; dry+=x; send+=x*wet.get(k,0 if k in('kick','bass') else 1)
        o=dry+np.stack([fftconvolve(send[:,c],ir[:,c])[:s.N] for c in(0,1)],1)*rev
        L=int(round(s.bars*4*s.B*SR)); lp=o[:L].copy(); q=o[L:]; lp[:len(q)]+=q          # the tail rings on into the start, so the loop has no gap
        lp=flt(np.concatenate([lp,lp]),'highpass',38)[L:]; pk=np.percentile(np.abs(lp),99.7); lp=lp/pk*.8
        low=flt(np.concatenate([lp,lp]),'lowpass',150); h=flt(np.tanh(low*3.5),'bandpass',[170,900])[L:]; lp=lp+h*.55          # overtones of the kick and bass, so a small phone speaker still carries the beat
        lp=np.tanh(lp*drive)/drive*.9
        P=int(PAD*SR); sf.write(out,np.concatenate([lp[-P:],lp,lp[:P]]),SR); return L/SR
    def render(s,inst,ev):
        prog=inst if isinstance(inst,int) else int(str(inst).split('-')[0]); mf=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mf.tracks.append(tr); T=lambda x:int(round(x*960)) # 120 bpm: 960 ticks a second
        chs=[c for c in range(16) if c!=9]; msgs=[]; 
        for c in chs: msgs+=[(0,0,mido.Message('program_change',channel=c,program=prog)),(0,0,mido.Message('control_change',channel=c,control=101,value=0)),(0,1,mido.Message('control_change',channel=c,control=100,value=0)),(0,2,mido.Message('control_change',channel=c,control=6,value=12)),(0,3,mido.Message('control_change',channel=c,control=91,value=0)),(0,3,mido.Message('control_change',channel=c,control=93,value=0))]
        for i,(t,d,m,v,bend) in enumerate(sorted(ev,key=lambda e:e[0])):
            c=chs[i%15]; pb=lambda h:mido.Message('pitchwheel',channel=c,pitch=int(np.clip(h/12*8191,-8191,8191)))
            pts=bend or [(0,0)]; msgs.append((T(t),4,pb(pts[0][1]))); msgs.append((T(t),5,mido.Message('note_on',channel=c,note=int(m),velocity=v))); msgs.append((T(t+d),6,mido.Message('note_off',channel=c,note=int(m))))
            if bend:
                for u in np.linspace(0,1,40): msgs.append((T(t+u*d*.98),5,pb(np.interp(u,[p[0] for p in pts],[p[1] for p in pts]))))
        last=0
        for t,_,m in sorted(msgs,key=lambda x:(x[0],x[1])): m.time=t-last; last=t; tr.append(m)
        with tempfile.TemporaryDirectory() as d:
            mf.save(d+'/a.mid'); subprocess.run(['fluidsynth','-ni','-q','-g','.5','-R','0','-C','0','-r',str(SR),'-F',d+'/a.wav',SF2,d+'/a.mid'],check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL); x,_=sf.read(d+'/a.wav')
        o=np.zeros((s.N,2)); n=min(len(x),s.N); o[:n]=x[:n]; return o
