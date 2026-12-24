"""Run with Python 3 next to Singing.json. Checks these rules only."""
if not __debug__:
    raise RuntimeError("Enable assertions for this check")
import json, re
from pathlib import Path
def check(d):
    inputs, keys, results = (d[x] for x in ('inputs','expected','observed'))
    assert set(inputs)==set(keys)==set(results)==set('pier-'+s for s in ('5','6','9','10','J'))|set('seat-'+s for s in 'BCDEFG')
    def rec(k): return inputs[k]['record']
    def bag(k): return sorted(re.findall('[a-z]+',rec(k).lower()))
    assert bag('pier-5')==bag('pier-6') and bag('pier-9')==bag('pier-10')
    assert rec('seat-C').replace('felt unwelcome','felt welcome')==rec('seat-E')
    assert rec('seat-C').rsplit('\n',1)[0]==rec('seat-G')
    assert rec('seat-D').rsplit('\n',1)[0]==rec('seat-B')
    for k,case in inputs.items():
        t, q = case['record'],case['question']
        assert set(case)=={'record','question'}
        assert (q is None)==(k=='pier-J')
        key=keys[k]
        if k.startswith('pier'):
            wish=report='-'
            for part in t.lower().split('.'):
                w=part.split()
                if 'note' in w:
                    val='up' if 'higher' in w else 'down' if 'lower' in w else '-'
                    if 'wanted' in w or 'hoped' in w: wish=val
                    else: report=val
            got={'sentence':wish+'/'+report}
            if q:
                words=t.lower().split()
                got['keyword_C']='wish' if 'wanted' in words else 'report' if 'higher' in words else 'open'
            target='/'.join(key[x] for x in ('note_wish','note_report')).replace('unstated','-')
            assert (got['sentence']!=target)==(k=='pier-J')
        else:
            assert 'Kit shows Moss a card.' in t
            assert ('Please check the spelling.' in t)==key['spelling_requested']
            assert ('playwright' in t)==(key['wording_by']=='playwright')
            assert ('Moss writes back' in t)==(key['moss_feeling']!='open')
            if key['moss_feeling']!='open': assert 'I felt '+key['moss_feeling']+'.' in t
            if key['moss_reading']=='welcome': assert 'I knew you were welcoming me.' in t
            if key['moss_reading']=='check only': assert 'I knew you only wanted a spelling check.' in t
            assert ('own welcome to you.' in t)==(key['kit_use']=='supported')
            triple=[key[x] for x in ('kit_use','moss_reading','moss_feeling')]
            misses=[n for n,g,v in zip(['use','reading','feeling'],['supported','welcome','welcome'],triple) if g!=v]
            veto='rehearsal only' if 'rehearsing' in t else 'supported'
            got={'warm_misses':misses,'rehearsal_rule':'fits' if veto==triple[0] else 'miss'}
        assert got==results[k], k
if __name__=='__main__':
    check(json.loads(Path(__file__).with_name('Singing.json').read_text(encoding='utf-8'))['tests'])
    print('Selected rule outputs reproduced')
