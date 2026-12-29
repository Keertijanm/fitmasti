"""Record the Grown-up coach lines of coach.js into coach/<voice>/<lang>/<pool>-<n>.mp3

The voices are made with Kokoro-82M (Apache 2.0): https://github.com/hexgrad/kokoro
Setup:  pip install kokoro-onnx soundfile && pip install --no-deps misaki      (also needs node and ffmpeg)
        get kokoro-v1.0.onnx and voices-v1.0.bin from https://github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
Run:    python tools/coach-voice.py MODEL_FOLDER [vyomika|neil] [en|hi] [pool pool ...]
Only new or changed lines are recorded. Name pools to record them again. Then raise REC in coach.js, so phones fetch the new files."""
import sys, os, json, hashlib, subprocess, tempfile
import numpy as np, soundfile as sf, espeakng_loader
from kokoro_onnx import Kokoro
from phonemizer.backend.espeak.wrapper import EspeakWrapper
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
from misaki import espeak

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# speed (per language), pitch (half tones) and fx (deeper, closer sound) belong to the voice. plain: English as Kokoro reads it, no accent blend
VO = {'neil':    dict(hi={'am_puck': .5, 'hm_psi': .5}, en={'am_puck': 1}, speed=dict(en=1.1, hi=1.1), pitch=0, fx=False, plain=True),
      'vyomika': dict(hi={'af_heart': .5, 'hf_beta': .5}, en={'af_heart': 1}, speed=dict(en=1.0, hi=1.15), pitch=0, fx=False, plain=True)}
NAME = ('vˈaɪəmˌɪkə', 'vjˈoʊmɪkə')     # how English says Vyomika: wrong, right
LANGS = ('en', 'hi')
JS = """global.window={};require(process.argv[1]);const C=window.FMCoach,o=[];for(const k in C.POOL)C.POOL[k].forEach((_,i)=>{for(const v in C.VOICES)for(const h of [0,1])o.push([v,h?'hi':'en',k,i,C.line(k,i,v,h)])});console.log(JSON.stringify(o))"""

class Tok:
    def __init__(s, t): s.text = t
hindi, english = espeak.EspeakG2P('hi'), espeak.EspeakFallback(True)
def phones(t, lang):
    if lang == 'en': return english(Tok(t))[0]
    return hindi(t.replace('।', '.'))

def trim(a):
    i = np.where(np.abs(a) > .012)[0]
    return a[max(0, i[0] - 360):i[-1] + 1400] if len(i) else a

def record(k, text, voice, lang, out, speed=1.0):
    c = VO[voice]; style = sum(k.get_voice_style(n) * w for n, w in c[lang].items())
    plain = lang == 'en' and c.get('plain')
    p = k.tokenizer.phonemize(text, 'en-us').replace(*NAME) if plain else phones(text, lang)
    a, sr = k.create(p, voice=style, speed=c['speed'][lang] * speed, lang='en-us' if plain else 'hi' if lang == 'hi' else 'en-gb', is_phonemes=True)
    a = trim(a); loud = a[np.abs(a) > .02]; a = a / max(1e-4, np.sqrt(np.mean(loud ** 2))) * .16
    with tempfile.NamedTemporaryFile(suffix='.wav') as w:
        sf.write(w.name, np.tanh(a).astype(np.float32), sr); p = 2 ** (c['pitch'] / 12)
        fx = (f'rubberband=pitch={p}:formant=shifted,highpass=f=70,equalizer=f=130:t=q:w=1:g=3,equalizer=f=350:t=q:w=1.2:g=-2,equalizer=f=3200:t=q:w=1:g=3,'
              'acompressor=threshold=-20dB:ratio=3:attack=8:release=120:makeup=2,') if c['fx'] else ''
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', w.name, '-af', fx + 'alimiter=limit=0.84',
            '-map_metadata', '-1', '-ar', '24000', '-ac', '1', '-b:a', '32k', out], check=True)

if __name__ == '__main__':
    model, *want = sys.argv[1:]; vs = [w for w in want if w in VO] or list(VO); ls = [w for w in want if w in LANGS] or list(LANGS); pools = [w for w in want if w not in VO and w not in LANGS]
    lines = json.loads(subprocess.run(['node', '-e', JS, os.path.join(ROOT, 'coach.js')], capture_output=True, check=True).stdout)
    k = Kokoro(f'{model}/kokoro-v1.0.onnx', f'{model}/voices-v1.0.bin')
    for v in vs:
        for l in ls:
            d = os.path.join(ROOT, 'coach', v, l); os.makedirs(d, exist_ok=True); mf = os.path.join(d, 'lines.json')
            old = json.load(open(mf)) if os.path.exists(mf) else {}; new = {}
            for vv, ll, pool, i, text in lines:
                if (vv, ll) != (v, l): continue
                n = f'{pool}-{i}'; h = hashlib.md5(text.encode()).hexdigest()[:8]; f = os.path.join(d, n + '.mp3')
                if old.get(n) != h or not os.path.exists(f) or pool in pools: record(k, text, v, l, f)
                new[n] = h
            for n in set(old) - set(new):
                if os.path.exists(os.path.join(d, n + '.mp3')): os.remove(os.path.join(d, n + '.mp3'))
            json.dump(new, open(mf, 'w'), indent=0); print(v, l, len(new), 'lines')
