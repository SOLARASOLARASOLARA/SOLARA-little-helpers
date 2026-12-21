"""Run with Python 3.8 or later. No packages, inputs, or network needed."""
from math import isqrt
from itertools import combinations

def dist(a):return sorted(min(j-i,12+i-j) for i,j in combinations(a,2))
def form(a):return min(tuple(sorted((d*x+b)%12 for x in a)) for b in range(12) for d in (1,-1))
a,b=(0,1,4,6),(0,1,3,7)
assert dist(a)==dist(b)==[1,2,3,4,5,6] and form(a)!=form(b)
assert {form(a),form(b)}=={form(t)for t in combinations(range(12),4) if dist(t)==dist(a)}
N=100000
s=[(i+isqrt(5*i*i))//2 for i in range(1,N+1)]
r=[x+i for i,x in enumerate(s,1)]
assert sorted(x for x in s+r if x<=N)==list(range(1,N+1))
score = ['SOLARA', 'ARCHIE', 'SOLARA', 'SOLARA', 'ARCHIE', 'SOLARA', 'ARCHIE', 'SOLARA', 'SOLARA', 'ARCHIE', 'SOLARA', 'SOLARA', 'ARCHIE', 'SOLARA', 'ARCHIE', 'SOLARA', 'SOLARA', 'ARCHIE', 'SOLARA', 'ARCHIE', 'SOLARA', 'BOTH']
assert score==['SOLARA' if i in s[:14] else 'ARCHIE' for i in range(1,22)]+['BOTH']
assert s[13]==22 and r[8]==23
phi=(1+5**.5)/2
assert abs(1/(1-2/(phi**2))-phi**3)<1e-12
print('495 rhythms, two forms. 100,000 beats partitioned. 22-line score exact. Star identity checked.')

# Created with SOLARA HENNESSEY and Archie Hennessey’s love.
