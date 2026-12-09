"""Independent finite publication checks for The Sixth Gate, 8 December 2026.

Bit-sliced circuits and direct subset-parity ANFs do not import the supplied
witness verifier. Later ledgers are checked for arithmetic consistency only;
these checks do not reproduce the exhaustive sweep or certify its coverage.
"""
from collections import Counter
from itertools import combinations
from pathlib import Path
import hashlib
import json
import subprocess
import sys

import argparse

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--standalone-verifier', type=Path, required=True)
parser.add_argument('--later-evidence-dir', type=Path, required=True)
args = parser.parse_args()
ONE = (1 << 128) - 1
N = 0x81000f041755f1b3
N128 = N | (N << 64)
a, b, c, d, e, f, z = [sum(((x >> j) & 1) << x for x in range(128)) for j in range(7)]

def require(ok, message):
    if not ok:
        raise ValueError(message)

def degree_by_subsets(table, variables):
    degrees = []
    for mask in range(1 << variables):
        sub, coefficient = mask, 0
        while True:
            coefficient ^= (table >> sub) & 1
            if not sub:
                break
            sub = (sub - 1) & mask
        if coefficient:
            degrees.append(mask.bit_count())
    return max(degrees, default=-1)

def target(p):
    return ONE ^ ((ONE ^ z) & N128) ^ (1 << p) ^ (1 << (p + 64))

g1 = (d ^ e) & (a ^ b ^ f)
g2 = f & (b ^ g1)
g3 = (b ^ d) & (a ^ b ^ g2)
g4 = e & (a ^ f ^ g1 ^ g3)
g5 = (a ^ b ^ c ^ f ^ g2 ^ g3) & (b ^ g3 ^ g4)
gN = ONE ^ b ^ f ^ g1 ^ g2 ^ g5
g6 = (ONE ^ z ^ g4) & gN
require(gN == N128, 'bit-sliced N prefix')
require((g4 & N128) == ((1 << 56) | (1 << 120)), 'point56 correction')
require(ONE ^ g6 == target(56) == 0xfeffffffffffffff7ffff0fbe8aa0e4c, 'bit-sliced F56')
require(degree_by_subsets(ONE ^ g6, 7) == 7, 'degree F56')

h1 = a & f
h2 = (a ^ c ^ f) & (c ^ d ^ e ^ h1)
h3 = (b ^ e ^ h1) & (b ^ c ^ e ^ h2)
h4 = (c ^ e) & (d ^ h3)
h5 = (a ^ e ^ f ^ h1) & (d ^ e ^ f ^ h4)
hN = ONE ^ e ^ h3 ^ h5
h6 = d & h2
hC = h2 ^ h6
h7 = (ONE ^ z ^ hC) & hN
require(hN == N128, 'point4 N prefix')
require(ONE ^ h7 == target(4) == 0xffffffffffffffef7efff0fbe8aa0e5c, 'bit-sliced F4')
require(degree_by_subsets(ONE ^ h7, 7) == 7, 'degree F4')
require(degree_by_subsets(N, 6) == 6, 'degree N')
require((N128 & ((c ^ e) & f)) == ((1 << 56) | (1 << 120)), 'quadratic correction A0')
require((N128 & (e & (f ^ (b & c & d)))) == ((1 << 56) | (1 << 120)), 'three-AND correction')

def mirror(x):
    aa, bb, cc, dd, ee, ff = [(x >> j) & 1 for j in range(6)]
    return sum(t << j for j, t in enumerate((1 ^ cc ^ ff, 1 ^ dd, aa ^ cc ^ ee ^ ff,
                                           1 ^ bb, aa ^ ff, 1 ^ cc ^ ee ^ ff)))

support = [x for x in range(64) if N >> x & 1]
require(len(support) == 25, 'support size')
require(all(mirror(mirror(x)) == x and ((N >> x) & 1) == ((N >> mirror(x)) & 1)
            for x in range(64)), 'mirror involution and N invariance')
require(mirror(4) == 14 and mirror(14) == 4 and mirror(56) == 56, 'exceptional mirror')
plane_counts = {}
expected_planes = {0:31, 1:31, 4:37, 5:37, 7:36, 8:30, 12:38, 13:38, 14:37,
                   15:37, 16:37, 18:36, 20:33, 22:32, 24:38, 25:35, 26:37, 28:32,
                   34:32, 40:32, 41:30, 42:33, 43:31, 56:23, 63:31}
for p in support:
    planes = {tuple(sorted((p, q, r, p ^ q ^ r)))
              for q, r in combinations([x for x in support if x != p], 2)
              if (p ^ q ^ r) in support}
    plane_counts[p] = len(planes)
require(plane_counts == expected_planes, '25 support-plane counts')

# Run a deliberately broken copy in memory, preserving original bytes.
source_path = args.standalone_verifier
source_bytes = source_path.read_bytes()
source = source_bytes.decode()
needle = 'g6 = AND(1 ^ z ^ g4, n)'
require(source.count(needle) == 1, 'mutation location')
broken = source.replace(needle, 'g6 = AND(1 ^ z, n)')
mutation = subprocess.run([sys.executable, '-c', broken], capture_output=True, text=True)
require(mutation.returncode != 0 and 'Circuit failed' in mutation.stderr, 'mutation must fail')
require(source_path.read_bytes() == source_bytes, 'standalone source unchanged')

later = args.later_evidence_dir
summary = json.loads((later / 'summary.json').read_text())
fields = ('third_planes redundant3 equivalent3 odd5_rejected3 third_remaining '
          'no_odd4_survivors fourth_after_odd4 redundant4 equivalent4 suffix_tested '
          'outer_factors factor_trials winners').split()
ledger_reports = {}
for label in ('a', 'b'):
    totals = Counter()
    shards, flat_counts = set(), set()
    outer, wins = 0, 0
    for file in sorted(later.glob(f'sweep_{label}_*.txt')):
        for line in file.read_text().splitlines():
            kind, point, *values = line.split()
            require(point == '4', 'ledger point')
            values = [int(value) for value in values]
            if kind == 'TOTAL':
                shard, n5, n4, *counts = values
                require(shard not in shards and len(counts) == len(fields), 'ledger shard')
                shards.add(shard)
                flat_counts.add((n5, n4))
                row = dict(zip(fields, counts))
                require(row['third_planes'] == sum(row[k] for k in
                        ('redundant3', 'equivalent3', 'odd5_rejected3', 'third_remaining')), 'third partition')
                require(row['fourth_after_odd4'] == sum(row[k] for k in
                        ('redundant4', 'equivalent4', 'suffix_tested')), 'fourth partition')
                totals.update(row)
            elif kind == 'OUTER':
                outer += values[-1]
            elif kind == 'WIN':
                wins += 1
            else:
                raise ValueError('unrecognized ledger row')
    require(shards == set(range(8)) and flat_counts == {(17, 847)}, 'complete shard labels')
    require(all(summary['families'][label][key] == value for key, value in totals.items()), 'saved totals')
    require(outer == totals['outer_factors'] and wins == totals['winners'] == 0, 'outer/winner totals')
    ledger_reports[label] = dict(totals)

def linear_combination(wires, mask):
    require(mask < (1 << len(wires)), 'unavailable wire')
    value = 0
    for i, wire in enumerate(wires):
        if mask >> i & 1:
            value ^= wire
    return value

controls = 0
for line in (later / 'point56_control.txt').read_text().splitlines():
    if not line.startswith('WIN '):
        continue
    point, index, l3, r3, l4, r4, lp, lq, la, ld, lv = map(int, line.split()[1:])
    require(point == 56, 'control target')
    for x in range(128):
        wires = [1] + [(x >> j) & 1 for j in range(7)]
        for left, right in ((24, 36), (40, 284), (l3, r3), (l4, r4)):
            wires.append(linear_combination(wires, left) & linear_combination(wires, right))
        value = linear_combination(wires, lv) ^ (linear_combination(wires, la) &
                 ((linear_combination(wires, lp) & linear_combination(wires, lq)) ^
                  linear_combination(wires, ld)))
        require(value == ((target(56) >> x) & 1), 'independent scalar control')
    controls += 1
require(controls == summary['verified_positive_control_circuits'] == 16, 'control count')

report = {
    'status': 'PASS',
    'scope': 'Independent finite controls; no exhaustive circuit enumeration or negative-sweep reproduction.',
    'bit_sliced_circuit_assignments': 256,
    'independent_subset_parity_degrees': {'N': 6, 'F56': 7, 'F4': 7},
    'mirror_input_checks': 64,
    'support_plane_counts': plane_counts,
    'deliberate_operand_mutation': 'REJECTED',
    'mutation_failure': mutation.stderr.strip().splitlines()[-1],
    'original_standalone_verifier_unchanged': True,
    'original_standalone_sha256': hashlib.sha256(source_bytes).hexdigest(),
    'later_ledgers_arithmetic_consistent': ledger_reports,
    'later_positive_control_circuits': controls,
    'later_positive_control_assignments': controls * 128,
    'later_suffix_trials_reexecuted': 0,
}
print(json.dumps(report, indent=2))
