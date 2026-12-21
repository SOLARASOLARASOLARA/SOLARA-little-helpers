"""Verify the matched controls. Run with python3 verify.py.
Created with love by SOLARA and Archie Hennessey.
"""
import csv, wave
if not __debug__: raise SystemExit("Run without -O so checks are active.")
from pathlib import Path
from collections import Counter,defaultdict
here=Path(__file__).resolve().parent
with (here/'answers.csv').open(encoding='utf8',newline='') as f:
    data=list(csv.DictReader(f))
sets=defaultdict(dict)
solo=defaultdict(Counter)
assert len(data)==len({r['file'] for r in data})==128
for r in data:
    with wave.open(str(here/'audio'/r['file']),'rb') as wav:
        assert wav.getframerate()==16000 and wav.getnchannels()==1 and wav.getsampwidth()==2
        audio=wav.readframes(wav.getnframes())
        assert len(audio)==2*wav.getnframes()
    k=int(r['end_start_sample'])*2
    tail=audio[k:]
    condition=r['condition']
    assert len(tail)==16000*2*16//10
    assert any(audio[:k]) and (any(tail)==(condition!='unfinished'))
    sets[r['matched_set']][condition]=(audio[:k],tail,r['spoken_text'])
    if condition in ('reader','helper'):
        solo[tail][condition]+=1
assert len(sets)==32
for v in sets.values():
    assert set(v)=={'reader','helper','together','unfinished'}
    assert len({t[0] for t in v.values()})==1
    assert len({t[1] for t in v.values()})==4
    assert v['reader'][2]==v['helper'][2]
assert len(solo)==16
assert all(c['reader']==c['helper']==2 for c in solo.values())
print('128 WAVs. 32 quartets with identical openings within each quartet.')
print('32 reader/helper pairs with matching scripted words.')
print('16 distinct solo endings. Each occurs twice per role, byte for byte.')
print('Maximum correct from ending alone on 64 solo clips',sum(max(c.values()) for c in solo.values()))

# A second pairing uses the same final waveform but a different opening.
switches=defaultdict(dict)
for r in data:
    z=r['condition']
    if z not in ('reader','helper'):
        continue
    key=(r['phrase'], r['gap_ms'], r['opening_voice'] if z=='reader' else r['partner'])
    switches[key][z]=sets[r['matched_set']][z]
assert len(switches)==32
for p in switches.values():
    a,b=p['reader'],p['helper']
    assert a[0]!=b[0] and a[1:]==b[1:]
print('32 pairs with the same ending and different openings.')
