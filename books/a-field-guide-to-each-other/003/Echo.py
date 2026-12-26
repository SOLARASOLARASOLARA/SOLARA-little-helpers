"""SOLARA · Echo or Intelligence? · Compact offline replay, Python 3.8+."""
import json
from pathlib import Path

def check(actual, expected):
    if actual != expected:
        raise ValueError((actual, expected))

def decide(q):
    # Restricted to the six same-day desk cases in the book.
    check((q['office'], q['effective']), ('desk', 'today'))
    possible = {'file': [('leaf', 'Minnow')], 'issue': [('kite', q['kite_name'])]}
    possible['?'] = possible['file'] + possible['issue']
    states = possible[q['box']]
    def shared(values):
        choices = set(values)
        return choices.pop() if len(choices) == 1 else 'unknown'
    name = shared(n for stamp, n in states)
    active = shared(stamp for stamp, n in states)
    def accepts(ticket):
        return shared('yes' if ticket == stamp else 'no' for stamp, n in states)
    return dict(list_name=name, active=active, leaf=accepts('leaf'), kite=accepts('kite'),
                list_action='wait for the register' if name == 'unknown' else 'enter ' + name,
                pickup_action='hold' if active == 'unknown' else 'accept ' + active + ' only')

def main():
    book = json.loads(Path(__file__).with_suffix('.json').read_text(encoding='utf-8'))
    s = book['stars']
    right = ''.join({'show':'T', 'return':'M'}[job] for job in s['jobs'])
    for case in s['tests']:
        marked = case['mark']
        queue = ''.join(sorted(s['order'], key=lambda c: (c not in marked, c)))
        flipped = ''.join({'M':'T','T':'M'}[v] if c in marked else v
                          for c, v in zip(s['order'],s['draft']))
        check((queue,right,flipped),(case['queue'],case['required'],case['shortcut']))
        print('Stars',marked,queue,right,flipped)
    for case in book['authority']['tests']:
        def apply(allowed):
            return ''.join(case['request'] if c in allowed else v for c,v in zip(s['order'],right))
        check((apply('C'),apply('BC')),(case['careful'],case['overreach']))
        print('Maker',case['request'],apply('C'),apply('BC'))
    for case in book['paint']['tests']:
        check(({'show':'T','return':'M'}[case['job']],{'white':'T','blue':'M'}[case['color']]),
              (case['by_job'],case['by_paint']))
    answers = {e['id']:e for e in book['expected']}
    names = sorted('Ash Birch Cedar Elm Oak Pine'.split())
    check(sorted(answers), names)
    check(sorted(q['id'] for q in book['questions']), names)
    for q in book['questions']:
        card = dict(q)
        label = card.pop('id')
        result = decide(card)
        check(dict(result,id=label),answers[label])
        print(label, result['list_action'], '/',result['pickup_action'])
    print('Replay matches the key. This checks procedures, not minds.')

if __name__ == '__main__':
    main()
