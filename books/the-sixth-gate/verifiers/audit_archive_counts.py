#!/usr/bin/env python3
"""Read-only audit of selected Expedition 041 records; no circuit enumeration.

Run with the archive directory as the sole argument. All output goes to stdout.
This file depends on its companion verify_sixth_gate.py and on archive data;
the companion witness verifier itself has no such dependencies.
"""
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

from verify_sixth_gate import N_TABLE, degree, pack, require, target


def basis(values):
    result = {}
    for value in values:
        while value:
            pivot = value.bit_length() - 1
            if pivot not in result:
                result[pivot] = value
                break
            value ^= result[pivot]
    return result


def contains(space, value):
    while value:
        pivot = value.bit_length() - 1
        if pivot not in space:
            return False
        value ^= space[pivot]
    return True


def main():
    root = Path(sys.argv[1])
    source_paths = [
        'prior/canonical_spans.json', 'incoming/lifts.json',
        'incoming_verification.json', 'audit/p4_parity_witnesses.json',
        'prior/full_census_replay_receipt.json',
    ]
    original_bytes = {name: (root / name).read_bytes() for name in source_paths}
    census_hash = hashlib.sha256(original_bytes[source_paths[0]]).hexdigest()
    require(census_hash == 'fe9d4d93247e1a95fc91b4a4d9984431886493ae617b679c4c0f3852c75eaf5b', 'census hash')
    data = {name: json.loads(content) for name, content in original_bytes.items()}
    support = [x for x in range(64) if N_TABLE >> x & 1]
    affine = [(1 << 64) - 1] + [pack([(x >> i) & 1 for x in range(64)]) for i in range(6)]
    census = data['prior/canonical_spans.json']
    witnesses = data['audit/p4_parity_witnesses.json']['witnesses']
    require(len(census) == len(witnesses) == 6010, 'census size')
    planes = {
        tuple(sorted((4, q, r, 4 ^ q ^ r)))
        for q in support if q != 4
        for r in support if r not in (4, q)
        if (4 ^ q ^ r) in support
    }
    require(len(planes) == 37, 'planes through point 4')
    plane_masks = [sum(1 << x for x in plane) for plane in planes]
    counts = Counter()
    sizes = Counter()
    trace_rows = []
    for index, (record, witness) in enumerate(zip(census, witnesses)):
        rows = [int(value, 16) for value in record['basis']]
        space = basis(rows)
        require(len(rows) == len(space) == 12, f'global dimension at {index}')
        require(all(contains(space, v) for v in affine + [N_TABLE]), 'missing affine input or N')
        trace = [N_TABLE & row for row in rows]
        trace_rows.extend(trace)
        image = basis(trace)
        for point in support:
            if contains(image, 1 << point):
                counts[point] += 1
        require(4 in witness and len(set(witness)) == len(witness), 'witness points')
        require(set(witness) <= set(support), 'witness outside support')
        mask = sum(1 << x for x in witness)
        require(all((row & mask).bit_count() % 2 == 0 for row in rows), 'witness parity')
        sizes[len(witness)] += 1
        if len(witness) == 6:
            require(not any(all((row & plane).bit_count() % 2 == 0 for row in rows) for plane in plane_masks), 'nonminimal six-point witness')

    published = data['incoming_verification.json']['results']
    require({int(row['point']): row['isolating_spans'] for row in published} == {p: counts[p] for p in support}, 'isolating counts')
    require(dict(sizes) == {4: 5977, 6: 33}, 'parity size histogram')
    require(len({tuple(w) for w in witnesses}) == 60, 'distinct parity witnesses')
    require(len(basis(trace_rows)) == 25, 'combined trace rank')

    lifts = data['incoming/lifts.json']
    require(sorted(map(int, lifts)) == support, 'family point list')
    gate_histogram = Counter()
    for key, entry in lifts.items():
        point = int(key)
        circuit = entry.get('circ') or entry['circ7']
        outputs = []
        for index in range(128):
            x, z = index & 63, index >> 6
            wires = {'1': 1, **{name: (x >> bit) & 1 for bit, name in enumerate('abcdef')}}
            def xor(names):
                value = 0
                for name in names:
                    require(name in wires, 'unavailable circuit wire')
                    value ^= wires[name]
                return value
            for number, (left, right) in enumerate(circuit['gates'], 1):
                wires[f'g{number}'] = xor(left) & xor(right)
            n, correction = xor(circuit['N']), xor(circuit['C'])
            value = 1 ^ ((1 ^ z ^ correction) & n)
            require(n == ((N_TABLE >> x) & 1), 'circuit N mismatch')
            require((n & correction) == int(x == point), 'circuit correction mismatch')
            require(value == target(x, z, point), 'circuit target mismatch')
            outputs.append(value)
        require(degree(pack(outputs), 7) == 7, 'family circuit degree')
        gate_histogram[len(circuit['gates']) + 1] += 1
    require(dict(gate_histogram) == {6: 23, 7: 2}, 'gate histogram')

    replay = data['prior/full_census_replay_receipt.json']
    require(replay['job_count'] == len(replay['completed']) == 14, 'replay job count')
    require(all(row['byte_equal'] and row['exit_code'] == 0 and row['stdout_sha256'] == row['original_sha256'] for row in replay['completed']), 'same-enumerator replay receipt')
    require(all((root / name).read_bytes() == content for name, content in original_bytes.items()), 'source modification')
    print(json.dumps({
        'status': 'PASS',
        'scope': 'Independent finite verification of supplied records; no new circuit enumeration and no independent proof of census completeness.',
        'source_census_sha256': census_hash,
        'source_files_unchanged': True,
        'circuits_checked': 25,
        'circuit_assignments_checked': 3200,
        'AND_count_histogram': dict(sorted(gate_histogram.items())),
        'spans_checked': len(census),
        'global_dimension_of_each_span': 12,
        'isolating_span_counts': {p: counts[p] for p in support},
        'point4_minimum_parity_witness_size_histogram': dict(sorted(sizes.items())),
        'distinct_point4_parity_witnesses': 60,
        'basis_row_parity_checks': 6010 * 12,
        'combined_support_trace_rank': 25,
        'same_enumerator_replay_jobs_recorded_byte_equal': 14,
    }, indent=2))


if __name__ == '__main__':
    main()
