"""Record the Grown-up mode music into music/<name>.mp3, and write the exact loop lengths into music.js.

Every tune here is original. Drums and basses are made in studio.py. The tuned instruments are FluidR3 GM (MIT licence).
Setup:  apt install fluidsynth fluid-soundfont-gm ffmpeg;  pip install numpy scipy soundfile mido
Run:    python tools/music/tracks.py [name name ...]        (no names: all, four at a time)
Each file holds the loop with a little of its end before it and a little of its start after it (PAD), so it loops without a click whatever the
phone adds when it opens an mp3. All tracks come out equally loud. Then raise REC in music.js, so phones fetch the new files."""
import sys, os, re, subprocess, tempfile
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import studio
from studio import *
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); LUFS=-16
P=lambda h:[[tuple(float(x) if i==0 else int(x) for i,x in enumerate(n.split())) for n in bar.split(',')] for bar in h.split('|')]   # "beat note, beat note | next bar"

def dhol(s,bar,g=1,full=True): # chaal: the walking bhangra beat
    s.pat('dhol',bar,'x..x..x.x..x..x.' if not full else 'X..x..x.X..x.xx.',dholb,g=.8*g); s.pat('dhol',bar,'xoxxoxxoxoxxoxxo',dholt,g=.62*g,pan=.15)
def roll(s,bar,fn=snare,g=.6):
    for j in range(8): s.hit('drum',bar,2+j/4,fn,g=g*(.4+.08*j))
    s.put('fx',bar,0,riser(4*s.B-.03),.8)

def phonk(out,bpm,R,H):
    s=Song(bpm,16); H=P(H)
    for i in range(16):
        dr=i>=2 and i not in(8,9); r=R[i%4]
        for b,m in H[i%4]: s.put('lead',i,b,cowbell(m+(12 if i>=12 else 0)),.8 if dr else .6)
        s.pat('hats',i,'..x...x...x...x.',hat,30,g=.6 if dr else .3)
        if dr:
            for b in range(4): s.hit('kick',i,b,kick)
            for b in(0,.75,1.5,2.5,3.25): s.put('bass',i,b,b808(r+(12 if b==3.25 else 0),.8*s.B,dr=4),.75)
            s.pat('drum',i,'....X.......X...',clap); s.pat('hats',i,'xoxoxoxoxoxoxxxx',hat,90,g=.7,pan=.2); dhol(s,i,.75)
        else: s.pat('drum',i,'x.......x.......',kick,g=.7); s.put('bass',i,0,b808(r,1.6*s.B,dr=3),.6)
        if i in(1,9): roll(s,i,clap)
        if i in(2,10): s.put('fx',i,0,impact(),.8); s.put('fx',i,0,crash(),1)
    return s.mix(out,dict(lead=-15,bass=-15,kick=-12,dhol=-17,hats=-28,fx=-21,drum=-16),pump=.6,rev=.14,drive=1.5)

def bhangra(out,bpm,C,R,H,horn=111):
    s=Song(bpm,16,sw=.12); H=P(H)
    for i in range(16):
        dr=i>=2 and i not in(8,9); ch=C[i%4]; r=R[i%4]
        for b,m in H[i%4]: s.put('lead',i,b,tumbi(m-12),.8,-.15)
        dhol(s,i,1,full=dr); s.pat('drum',i,'....x.......x...',clap,g=.9)
        if dr:
            for b in range(4): s.hit('kick',i,b,kick); s.put('bass',i,b+.5,bass(r+12,.4*s.B,900),.7); s.put('bass',i,b+.75,bass(r+12,.2*s.B,700),.5); s.put('keys',i,b+.5,stab([c+12 for c in ch]),.6)
            s.pat('hats',i,'..x...x...x...x.',hat,28,g=.8)
        if i>=12 or 4<=i<8:
            for b,m in H[i%4]: s.note(horn,i,b,m-12,.42,84)
        elif dr:
            for b in(0,1.5,3):
                for c in ch: s.note(61,i,b,c+12,.3,80)
        if i in(1,9): roll(s,i)
        if i in(2,10): s.put('fx',i,0,crash(),1); s.put('fx',i,0,impact(),.5)
    return s.mix(out,{'lead':-15.5,'dhol':-13.5,'bass':-16,'keys':-21,'hats':-27,str(horn):-20,'61':-20,'fx':-22,'kick':-12.5,'drum':-17},pump=.55,rev=.16,drive=1.3)

def haryanvi(out,bpm,R,H,d=0,soft=False):
    s=Song(bpm,12,sw=.1); H=P(H)
    for i in range(12):
        r=R[i%4]; dr=i>=1 and i!=7
        for b,m in H[i%4]:
            s.put('lead',i,b,tumbi(m+d,.3),.75,.12)
            if i>=8 or i<2: s.note(20,i,b,m+d-12,.4,74)            # short harmonium notes
        if dr:
            for b,q,to in((0,1.2,None),(1.75,.6,None),(2.5,1.3,r+12 if i%2 else r+7)): s.put('bass',i,b,b808(r,q*s.B,to),.85); s.hit('kick',i,b,kick)
            s.pat('drum',i,'....X.......X...',clap); s.pat('drum',i,'....x.......x..o',snare,g=.6)
            s.pat('hats',i,'x.x.x.xxx.x.x.x.',hat,85,g=.8,pan=.2)
            if not soft:
                for j in range(6): s.hit('hats',i,3.5+j/12 if i%2 else 1.5+j/12,hat,100,g=.3+.05*j,pan=-.2)
            s.pat('dhol',i,'x..x..x...x..x..',dholb,g=.55); s.pat('dhol',i,'..x..x.x..x..xx.',dholt,g=.6,pan=-.2)
        else: s.pat('drum',i,'x...x...x...x...',rim,g=.8); s.put('bass',i,0,b808(r,2*s.B),.5)
        if i==7: roll(s,i,clap,.5)
        if i in(1,8) and not soft: s.put('fx',i,0,impact(),.7)
        if i in(1,8): s.put('fx',i,0,crash(),.8)
    return s.mix(out,{'lead':-15.5,'20':-19,'bass':-13.5,'dhol':-18,'hats':-27,'fx':-21,'kick':-13,'drum':-15},pump=.35,rev=.15,drive=1.4)

def nagada(out):
    s=Song(104,16); CH=[(38,[50,57,62,65]),(34,[50,58,62,65]),(41,[53,60,65,69]),(36,[52,55,60,67])]
    HN=P('0 74,1.5 77,2 76,3 74|0 74,1.5 77,2 79,3 77|0 77,1.5 81,2 79,3 77|0 76,1.5 72,2 74,3 76')
    for i in range(16):
        r,no=CH[i%4]; dr=i>=2 and i not in(8,9)
        for j,f,g in [(0,62,1),(3,82,.6),(6,82,.75),(8,62,.9),(10,110,.5),(11,110,.6),(14,82,.8),(15,110,.55)]: s.hit('nag',i,j/4,taiko,f,g=.75*g,pan={62:0,82:-.35,110:.4}[f])
        for j,x in enumerate([0,2,1,2,3,2,1,2]*2):
            s.note(45,i,j/4,no[x]+12,.3,104 if j%4==0 else 76); s.put('strings',i,j/4,bow(no[x]+12),1 if j%4==0 else .6,.3 if j%2 else -.3); s.put('strings',i,j/4,bow(no[x]),.8 if j%4==0 else .5)
        if dr:
            for b in(0,1,2,2.75,3): s.hit('kick',i,b,kick)
            for j in(0,3,6,8,11,14): s.put('bass',i,j/4,bass(r,.2,800),.8)
            for b in((0,1.5) if i%2 else (0,1.5,3)):
                for n in no: s.note(61,i,b,n+(0 if n>52 else 12),.4,104)
            s.pat('drum',i,'....X.......X...',clap); s.pat('hats',i,'x.x.x.x.x.x.x.xx',shaker,g=.8); s.pat('nag',i,'..xx..x...xx.xxx',dholt,g=.45,pan=.25)
        if i>=12 or 4<=i<8:
            for b,m in HN[i%4]: s.note(60,i,b,m-12,.9 if b!=1.5 else .45,92)
        if i in(1,9): roll(s,i,clap,.6)
        if i in(2,10): s.put('fx',i,0,impact(),.8)
    return s.mix(out,{'nag':-13.5,'strings':-17,'45':-19,'61':-16.5,'60':-16,'bass':-18,'hats':-28,'fx':-19,'kick':-14,'drum':-17},pump=.35,rev=.24,verb=1.3,drive=1.35)

BASS=[((0,0),(.5,12),(1,0),(1.75,12),(2,0),(2.5,12),(2.75,10),(3,7),(3.5,12)),((0,0),(.75,0),(1.5,7),(2,0),(2.75,12),(3.5,7)),((0,0),(.5,12),(1,0),(1.5,12),(2,0),(2.5,12),(3,0),(3.5,12))]
def disco(out,bpm,C,R,H,lead,d=0,echo=True,bs=0,strings=True,sw=.08,tab=370,gtr=0):
    s=Song(bpm,16,sw=sw); H=P(H); G=[((2,3,6,7,10,11,14,15),(2,3,6,9,10,13,14)),((0,3,6,10,12),(0,3,6,8,11,14)),((2,6,10,14),(2,6,7,10,14,15))][gtr]
    for i in range(16):
        ch=C[i%4]; r=R[i%4]; full=i not in(8,)
        for j in G[i%2]:
            for c in ch[1:]: s.note(28,i,j/4,c+12,.13,88); s.note(27,i,j/4,c+12,.11,50)
        for b in((0,2.5) if bs!=1 else (.5,2,3.5)):
            for c in ch: s.note(4,i,b,c,1.2 if b==0 else .6,74)
        if full:
            for b in range(4): s.hit('kick',i,b,kick,g=.9)
            s.pat('drum',i,'....x.......x...',clap,g=.95)
        s.pat('hats',i,'..x...x...x...x.',hat,30,g=.75); s.pat('hats',i,'o.o.o.o.o.o.o.oo',shaker,g=.8,pan=.25)
        for b,o in BASS[bs]: s.note(33,i,b,r+o,.35,104); s.put('bass',i,b,bass(r+o,.2,500,1.2),.3)
        if i>=2 and i!=8:
            for b,m in H[i%4]:
                s.note(lead,i,b,m+d,.6,100)
                if echo: s.note(lead,i,b+.125,m+d,.4,58)
        if strings and i>=10:
            for b,c in((0,ch[2]+12),(1.5,ch[3]+12),(2.5,ch[2]+12)): s.note(48,i,b,c,.5,92); s.note(48,i,b,c+12,.5,80)
        if i==8: roll(s,i,clap,.35)
        if i in(2,9): s.put('fx',i,0,crash(),.7)
        s.pat('dhol',i,'......x...x..x..' if gtr!=1 else '..x..x....x..x.x',tabna,tab,g=.55,pan=-.25)
    return s.mix(out,{'28':-20,'27':-24,'4':-20,'33':-14.5,str(lead):-16,'48':-20.5,'hats':-26,'dhol':-22,'fx':-24,'bass':-21,'kick':-13.5,'drum':-16.5},pump=.4,rev=.2,drive=1.15)

def bansuri(out,bpm,C,R,H,pl=(1,1.75,3.5)):
    s=Song(bpm,12,sw=.22,tail=2)
    for i in range(12):
        ch=C[i%4]
        for j,c in enumerate(ch): s.note(4,i,.02*j,c,1.6,66); s.note(4,i,2.5+.02*j,c,1.1,56)
        for b,c in zip(pl,(2,3,1)): s.note(24,i,b,ch[c]+12,.7,58)
        s.pat('kick',i,'x......x..x.....',softkick,g=.9); s.pat('drum',i,'....x.......x...',rim,g=.8); s.pat('drum',i,'....x.......x...',snare,g=.3); s.pat('hats',i,'x.x.x.x.x.xox.x.',hat,110,g=.35)
        for b,o,d in((0,0,1.3),(1.75,0,.5),(2.5,7,1)): s.note(32,i,b,R[i%4]+o,d,92)
        if i not in(0,8):
            for b,m,d,be in H[i%4]: s.note(73,i,b,m,d,82,be)
        if i>=4: s.pat('tab',i,'..o...x..o....xo',tabna,hz(R[0]+(24 if R[0]<40 else 12))*1,g=.6,pan=.25); s.pat('tab',i,'x.......x..x....',tabge,g=.5,pan=.1)
    return s.mix(out,{'4':-17,'24':-23,'73':-16.5,'32':-17,'drum':-23,'hats':-32,'tab':-22,'kick':-18},pump=.18,rev=.3,verb=1.6,drive=.8)

def santoor(out,bpm,C,H,sa=262,fl=True,arp=(0,2,3,2,1,2,3,2)):
    s=Song(bpm,12,tail=2); H=P(H)
    for i in range(12):
        ch=C[i%4]
        for j,x in enumerate(arp): s.note(24,i,j/2,ch[x],.9,70 if j%4==0 else 54)
        if i not in(0,8):
            for b,m in H[i%4]: s.note(15,i,b,m,1,94)
        s.pat('tab',i,'x...x...o.......',tabge,g=.75); s.pat('tab',i,'x...o...x...x.o.',tabna,sa,g=.6,pan=.2); s.pat('tab',i,'...x..x...x.x..x',tabti,g=.6,pan=.2)
        for b,o,d in((0,0,1.4),(2,7,.9),(3,0,.8)): s.note(32,i,b,ch[0]-(12 if ch[0]>40 else 0)+o,d,86)
        s.pat('hats',i,'..o...o...o...o.',shaker,g=.7,pan=-.3)
        if fl and i>=8:
            for b,m,d in [(0,ch[3]+12,1.6),(2,ch[2]+12,1.5)]: s.note(73,i,b,m,d,60,[(0,-1.5),(.2,0),(1,0)])
    return s.mix(out,{'24':-18,'15':-15.5,'73':-21,'32':-19,'tab':-18.5,'hats':-32},rev=.32,verb=1.7,drive=.8)

UP=lambda k:[(0,-k),(.22,0),(1,0)]
T={ # one track for each game
'rocket':lambda o:phonk(o,130,[30,30,33,28],'0 66,.75 66,1.5 67,2 66,2.5 64,3 61,3.5 64|0 66,.75 66,1.5 69,2 67,2.5 66,3 64,3.5 61|0 69,.75 69,1.5 71,2 69,2.5 67,3 66,3.5 67|0 64,.75 67,1.5 66,2 64,2.5 61,3 59,3.5 61'),
'run':lambda o:phonk(o,146,[33,29,36,31],'0 69,.5 69,.75 72,1.5 76,2 74,2.5 72,3 69,3.5 72|0 72,.5 72,.75 69,1.5 72,2 77,2.5 76,3 72,3.5 69|0 76,.5 76,.75 79,1.5 76,2 74,2.5 72,3 74,3.5 76|0 74,.5 74,.75 71,1.5 74,2 79,2.5 77,3 74,3.5 71'),
'race':lambda o:phonk(o,140,[28,28,29,31],'0 64,.5 64,.75 65,1.5 64,2 67,2.5 65,3 64,3.5 62|0 64,.5 64,.75 65,1.5 67,2 69,2.5 67,3 65,3.5 64|0 65,.5 65,.75 67,1.5 65,2 69,2.5 67,3 65,3.5 60|0 67,.5 67,.75 65,1.5 64,2 62,2.5 65,3 62,3.5 59'),
'rope':lambda o:bhangra(o,126,[[55,59,62],[55,59,62],[53,57,60],[60,64,67]],[31,31,29,36],'0 79,.5 79,.75 83,1 81,1.5 79,2 86,2.5 83,2.75 81,3 79,3.5 74|0 79,.5 79,.75 83,1 81,1.5 83,2 86,2.5 83,3 81,3.5 83|0 77,.5 77,.75 81,1 79,1.5 77,2 84,2.5 81,2.75 79,3 77,3.5 72|0 76,.5 79,1 84,1.5 83,2 79,2.5 81,3 79,3.5 78'),
'bunny':lambda o:bhangra(o,122,[[57,61,64],[57,61,64],[55,59,62],[50,54,57]],[33,33,31,38],'0 81,.25 81,.75 85,1.5 83,2 81,2.75 79,3 76|0 81,.25 81,.75 85,1.5 88,2 85,2.75 83,3 81|0 79,.25 79,.75 83,1.5 86,2 83,2.75 81,3 79|0 78,.5 81,1 86,1.5 85,2 81,3 78,3.5 79',horn=65),
'puddle':lambda o:bhangra(o,128,[[52,55,59],[52,55,59],[50,54,57],[48,52,55]],[28,28,38,36],'0 76,.5 79,1 78,1.5 76,2 83,2.5 81,3 79,3.5 78|0 76,.5 79,1 83,1.5 86,2 83,2.5 81,3 79|0 74,.5 78,1 81,1.5 78,2 81,2.5 79,3 78,3.5 74|0 76,.5 79,1 84,1.5 83,2 79,2.5 78,3 76',horn=21),
'warm':lambda o:haryanvi(o,94,[33,33,29,31],'0 69,.5 72,.75 74,1 76,1.75 74,2 72,2.5 74,3 69|0 69,.5 72,.75 74,1 76,1.75 79,2 76,2.5 74,3 72,3.5 74|0 77,.5 76,.75 74,1 76,1.75 74,2 72,2.5 69,3 72|0 74,.5 76,.75 74,1 72,1.75 71,2 74,2.5 67,3 71,3.5 67',soft=True),
'power':nagada,
'power2':lambda o:haryanvi(o,98,[28,28,36,38],'0 76,.25 76,.75 79,1.5 81,2 79,2.5 76,3 74|0 76,.25 76,.75 79,1.5 83,2 81,2.5 79,3 76|0 79,.25 79,.75 76,1.5 84,2 83,2.5 79,3 76|0 78,.25 78,.75 81,1.5 83,2 81,2.5 78,3 74'),
'ninja':lambda o:disco(o,118,[[59,62,66,69],[55,59,62,66],[62,66,69,73],[57,61,64,69]],[35,31,38,33],'0 78,.75 81,1.5 83,2.25 81,3 78,3.5 76|0 74,.75 76,1.5 78,2.5 76,3 74,3.5 71|0 74,.75 78,1.5 81,2.25 83,3 85,3.5 83|0 81,.75 78,1.5 76,2.5 73,3 76',15),
'bubbles':lambda o:disco(o,112,[[55,59,62,66],[52,55,59,62],[48,52,55,59],[50,54,57,60]],[31,28,36,38],'0 79,.5 83,1 86,1.5 83,2.5 81,3 79|0 76,.5 79,1 83,1.5 79,2.5 78,3 76|0 76,.5 79,1 83,2 84,2.5 83,3 79|0 78,.5 81,1 84,1.5 81,2.5 78,3 74',12,bs=1,gtr=2,tab=392,strings=False),
'gates':lambda o:disco(o,120,[[52,55,59,62],[48,52,55,59],[50,55,59,62],[50,54,57,62]],[28,36,31,38],'0 76,.5 79,.75 78,1 76,2 83,2.75 81,3 79|0 79,.5 83,.75 81,1 79,2 76,2.75 74,3 72|0 74,.5 79,1 83,1.5 81,2 79,3 74|0 78,.5 81,1 78,1.5 76,2 74,3 78',104,d=-12,echo=False,bs=2,gtr=0,tab=330),
'posep':lambda o:disco(o,124,[[48,55,60,64],[45,52,55,60],[53,57,60,65],[50,55,59,62]],[36,33,29,31],'0 72,.5 76,1 79,1.75 79,2.5 76,3 79|0 76,.5 79,1 81,1.75 79,2.5 76,3 72|0 77,.5 81,1 84,1.75 81,2.5 79,3 77|0 79,.5 83,1 86,1.75 83,2.5 81,3 79',61,d=-12,echo=False,bs=2,gtr=2,tab=392),
'says':lambda o:disco(o,108,[[53,57,60,65],[50,53,57,60],[46,53,58,62],[48,52,58,60]],[29,38,34,36],'0 77,.75 81,1.5 84,2.5 81,3 82,3.5 81|0 77,.75 74,1.5 81,2.5 77,3 76,3.5 74|0 74,.75 77,1.5 82,2.5 81,3 79,3.5 77|0 76,.75 79,1.5 82,2.5 79,3 76,3.5 72',108,bs=1,gtr=1,sw=.2,tab=349,strings=False),
'wash':lambda o:disco(o,116,[[52,57,61,64],[54,57,61,64],[50,57,62,66],[52,56,59,64]],[33,30,38,28],'0 76,.5 81,1 83,1.5 85,2.5 83,3 81|0 81,.5 83,1 85,1.5 88,2.5 85,3 81|0 86,.75 85,1.5 83,2 81,3 78|0 80,.5 83,1 88,1.5 85,2.5 83,3 80',73,echo=False,bs=0,gtr=1,tab=440),
'rps':lambda o:disco(o,104,[[50,53,57,60],[50,53,55,59],[50,53,57,60],[52,55,57,60]],[38,31,38,33],'0 74,.5 77,.75 79,1.5 81,2.5 79,3 77|0 79,.5 77,.75 74,1.5 71,2.5 74,3 77|0 74,.5 77,.75 79,1.5 81,2.25 84,3 81|0 79,.5 76,.75 74,1.5 72,2.5 69,3 72',7,d=-12,echo=False,bs=1,gtr=1,sw=.22,tab=294,strings=False),
'desk':lambda o:bansuri(o,78,[[55,59,62,66],[54,57,61,64],[52,55,59,62],[57,62,64,67]],[43,42,40,33],[[(0,74,1.4,UP(2)),(1.5,78,.9,None),(2.5,81,1.2,UP(3))],[(0,78,1.1,[(0,0),(.55,0),(.8,-2),(1,-2)]),(1.5,76,.8,None),(2.5,73,1.1,UP(-1))],[(0,74,.6,None),(.75,76,.6,None),(1.5,78,1.7,[(0,-2),(.2,0),(.6,0),(.75,3),(.9,0),(1,0)])],[(0,76,1.6,UP(-2)),(2,74,.6,None),(2.75,71,1,UP(2))]]),
'garden':lambda o:bansuri(o,72,[[48,55,59,64],[47,54,57,62],[45,52,55,60],[50,54,57,62]],[36,35,33,38],[[(0,79,1.2,UP(3)),(1.5,76,.8,None),(2.5,74,1.2,UP(-2))],[(0,74,.7,None),(1,78,1.2,UP(2)),(2.5,81,1.2,UP(2))],[(0,79,1.1,[(0,0),(.5,0),(.8,-3),(1,-3)]),(1.5,72,.8,None),(2.5,76,1.2,UP(2))],[(0,74,1.6,UP(2)),(2,71,.7,None),(3,69,.9,UP(-2))]],pl=(.75,2,3)),
'kite':lambda o:santoor(o,92,[[48,55,60,64],[45,52,57,60],[41,48,57,60],[43,50,55,62]],'0 76,.5 79,1 81,1.5 79,2 76,3 74,3.5 76|0 72,.5 74,1 76,2 79,2.5 76,3 74|0 72,.5 76,1 79,1.5 81,2 84,3 81,3.5 79|0 79,.5 76,1 74,2 76,2.5 74,3 72'),
'menu':lambda o:santoor(o,84,[[45,52,57,61],[50,54,57,62],[42,49,54,57],[40,47,52,56]],'0 76,.5 81,1 83,2 85,3 83|0 81,.5 78,1 81,2 86,3 85|0 85,.5 81,1 78,2 81,3 76|0 76,.5 80,1 83,2 80,3 76',sa=440,fl=False,arp=(0,1,2,3,2,1,2,1))}

def make(k):
    studio.rng=np.random.default_rng(sum(map(ord,k)))
    with tempfile.TemporaryDirectory() as d:
        w=d+'/a.wav'; L=T[k](w); e=subprocess.run(['ffmpeg','-hide_banner','-i',w,'-af','ebur128','-f','null','-'],capture_output=True,text=True).stderr
        x,_=sf.read(w); x*=10**((LUFS-float(re.findall(r'I:\s+(\S+) LUFS',e)[-1]))/20); x=np.where(np.abs(x)>.7,np.sign(x)*(.7+.25*np.tanh((np.abs(x)-.7)/.25)),x); sf.write(w,x,SR)
        subprocess.run(['ffmpeg','-y','-v','error','-i',w,'-b:a','96k','-map_metadata','-1','-write_xing','0',f'{ROOT}/music/{k}.mp3'],check=True)
    return k,round(L,5)
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: got=dict(ex.map(make,sys.argv[1:] or T))
    print(got); f=ROOT+'/music.js'
    if os.path.exists(f):
        js=open(f).read()
        for k,L in got.items(): js=re.sub(rf'(\b{k}:)[\d.]+(?=[,}}])',rf'\g<1>{L}',js)
        open(f,'w').write(js)
