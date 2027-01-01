"""Build a chapter script and local MP3 files from annotated cards."""
import json,re,sys
from functools import lru_cache
from pathlib import Path
import numpy as np
import soundfile as sf
import pyopenjtalk as j

def kana(text):
    return re.sub(r'(?:[一-龯]+|[A-Z0-9-]+[ァ-ヶー]*)\[([ぁ-ん・ー]+)\]',r'\1',text)

@lru_cache(maxsize=384)
def speak(text,speed):
    samples,rate=j.tts(text,speed=speed)
    assert rate==48000
    samples=samples/max(abs(samples))
    ix=np.flatnonzero(abs(samples)>.009)
    samples=samples[max(0,ix[0]-3360):ix[-1]+4800]
    # Gentle presence boost for consonants, with headroom for MP3 encoding.
    hz=np.fft.rfftfreq(len(samples),1/rate)
    gain=np.interp(hz,[0,90,250,1250,3000,5200,8500],[0,0.65,1,1,1.32,1.18,1])
    x=np.fft.irfft(np.fft.rfft(samples)*gain,n=len(samples))
    return .84*x/np.max(np.abs(x))

def sound(unit):
    return ''.join(chr(ord(c)+96) if 'ぁ'<=c<='ん' else c for c in unit)

def build(ch):
    folder=Path(f'Chapter_{ch}')
    if ch==1:
        cards=json.loads(Path('words.js').read_text(encoding='utf8').split('=',1)[1])
    else:
        cards=json.loads((folder/'cards.json').read_text(encoding='utf-8-sig'))
    assert len({w['id'] for w in cards})==len(cards)
    # Work on one chapter at a time and keep the source order.
    from concurrent.futures import ProcessPoolExecutor
    from itertools import repeat
    with ProcessPoolExecutor(max_workers=4) as pool:
        cards=list(pool.map(render_card,repeat(ch),cards))
    target=Path('words.js') if ch==1 else folder/'cards.js'
    name='words' if ch==1 else f'chapter{ch}'
    target.write_text(f'const {name} = '+json.dumps(cards,ensure_ascii=False,indent=2),encoding='utf8')

def render_card(ch,w):
    i=w['id']
    assert (0<=i<1000 if ch==1 else ch*1000<=i<(ch+1)*1000)
    t=kana(w['wordReading']).replace('～','').replace(' ','').replace('(','、').replace(')','').replace('／','、').replace('・','、')
    t=t.replace('？','').replace('…','')
    units=re.findall('[^、][ゃゅょャュョァィゥェォーっッ]*',t)
    if ch==1:
        units=w['units']
        t=''.join(units)
    w['units']=units
    w['nativeSpeed']={'word':.75,'example':.75,'spell':.65}
    chunks=[np.r_[speak(sound(p),.62),np.zeros(13300)] for p in units]
    w['ends']=(np.cumsum([len(c) for c in chunks])/48000).round(3).tolist()
    text=re.sub(r'\[[^]]+\]','',w['exampleReading'])
    ex=w.get('speech',text)
    spoken=w.get('pronunciation',sound(t))
    if ch>=4:
        # Use the reviewed phonetic readings, including particle pronunciations.
        spoken=sound(spoken)
        ex=sound(ex)
    if ch==1:
        spoken={38:'コンニチワ',60:'ハハ'}.get(i,t)
        ex={8:'チチワイシャデス。',48:'アシタワニューガクシキデス。',54:'ナンサイデスカ。',60:'ハハワニホンジンデス。',72:'センセーワニホンジンデス。',63:'イモートワジュッサイデス。'}.get(i,ex)
    print(i,j.g2p(spoken,kana=True),j.g2p(ex,kana=True),flush=True)
    for mode,x in [('spell',np.concatenate(chunks)),('word',speak(spoken,.68)),('example',speak(ex,.68))]:
        sf.write(f'audio/{i}-{mode}.mp3',x,48000,compression_level=.15)
    return w

if __name__=='__main__':
    for ch in sys.argv[1:]:
        build(int(ch))
