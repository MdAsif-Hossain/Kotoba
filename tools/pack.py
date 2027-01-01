"""Create an offline import file: python tools/pack.py 2"""
import base64,json,sys
from pathlib import Path
ch=int(sys.argv[1])
folder=Path(f'Chapter_{ch}')
meta=json.loads((folder/'chapter.json').read_text(encoding='utf-8-sig'))
script=Path('words.js') if ch==1 else folder/'cards.js'
cards=json.loads(script.read_text(encoding='utf-8-sig').split('=',1)[1])
assert sum(part[2] for part in meta['parts'])==len(cards)
audio={}
for card in cards:
    for mode in ('word','spell','example'):
        name=f"{card['id']}-{mode}.mp3"
        data=base64.b64encode((Path('audio')/name).read_bytes()).decode('ascii')
        audio[name]='data:audio/mpeg;base64,'+data
Path(f'kotoba-{ch}.json').write_text(json.dumps(dict(meta,id=ch,cards=cards,audio=audio),ensure_ascii=False),encoding='utf8')
