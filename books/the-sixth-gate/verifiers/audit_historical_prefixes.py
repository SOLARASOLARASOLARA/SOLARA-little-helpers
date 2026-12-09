#!/usr/bin/env python3
"""Recheck the 56 known prefixes and their one-product rank obstructions.

Python 3.10+; standard library only. Usage:

    python3 audit_historical_prefixes.py PATH/TO/prior214_certificates.json

The JSON receipt goes to stdout. The input is read only and is pinned by hash.
No new circuit prefixes, global spans, or circuit census are enumerated.
The finite matrix step visits every solution of eight supplied-prefix linear
systems: 2**11 coefficient matrices each, or 16,384 matrices altogether.

The product matrix is a coefficient representative modulo the global prefix
space V, not an assumed unique representation of a Boolean function. The
minimum rank is taken across every solution of the joint quotient equations.

Created with SOLARA HENNESSEY and Archie Hennessey's love.
SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.
Joke: The matrix kept every row so the auditor could count on it.
"""

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path


N = 0x81000F041755F1B3
ALL = (1 << 64) - 1
M = 1 << 56
SOURCE_SHA256 = "2cf5c1dd001d3ecfbb184d25436a74384c83faa9bdafb9c482b98bf7d4c909ba"
AFF = [ALL] + [sum(((x >> i) & 1) << x for x in range(64)) for i in range(6)]


def require(condition, message):
    if not condition:
        raise ValueError(message)


def basis(vectors):
    pivots = {}
    for value in vectors:
        while value:
            pivot = value.bit_length() - 1
            if pivot not in pivots:
                pivots[pivot] = value
                break
            value ^= pivots[pivot]
    return pivots


def quotient(value, space):
    """A LINEAR quotient representative: eliminate every known pivot.

    Membership-only reducers that stop at the first absent pivot are not
    suitable for constructing linear-map columns here.
    """
    for pivot in sorted(space, reverse=True):
        if value >> pivot & 1:
            value ^= space[pivot]
    return value


def canonical(vectors):
    pivots = basis(vectors)
    for pivot in sorted(pivots):
        for higher in pivots:
            if higher > pivot and pivots[higher] >> pivot & 1:
                pivots[higher] ^= pivots[pivot]
    return tuple(sorted(pivots.values()))


def solve(columns, rhs=0):
    """Return one coefficient solution and a basis of the coefficient kernel."""
    pivots = {}
    kernel = []
    for index, value in enumerate(columns):
        coefficients = 1 << index
        while value:
            pivot = value.bit_length() - 1
            if pivot not in pivots:
                pivots[pivot] = (value, coefficients)
                break
            old_value, old_coefficients = pivots[pivot]
            value ^= old_value
            coefficients ^= old_coefficients
        if not value:
            kernel.append(coefficients)
    solution = 0
    while rhs:
        pivot = rhs.bit_length() - 1
        if pivot not in pivots:
            return None, kernel
        old_value, old_coefficients = pivots[pivot]
        rhs ^= old_value
        solution ^= old_coefficients
    return solution, kernel


def combination(vectors, mask):
    value = 0
    for index, vector in enumerate(vectors):
        if mask >> index & 1:
            value ^= vector
    return value


def span_elements(vectors):
    values = [0]
    for vector in vectors:
        values += [value ^ vector for value in values]
    return values


def audit(path):
    raw = path.read_bytes()
    source_hash = hashlib.sha256(raw).hexdigest()
    require(source_hash == SOURCE_SHA256, "The supplied certificate file has the wrong SHA-256.")
    records = json.loads(raw)
    require(len(records) == 214, "Expected 214 circuit certificates.")

    prefixes = {}
    final_spans = set()
    supplied_witness_sizes = Counter()
    for index, record in enumerate(records):
        gates = []
        for left_hex, right_hex in record["gate_operands"]:
            left, right = int(left_hex, 16), int(right_hex, 16)
            available = basis(AFF + gates)
            require(0 <= left <= ALL and 0 <= right <= ALL, "Operand width is not 64 bits.")
            require(quotient(left, available) == quotient(right, available) == 0,
                    f"Unavailable operand in circuit {index}.")
            gates.append(left & right)
        require(len(gates) == 5, f"Wrong gate count in circuit {index}.")
        offset = int(record["xor_with_final_gate"], 16)
        require(quotient(offset, basis(AFF + gates[:-1])) == 0, "Unavailable output XOR.")
        require(gates[-1] ^ offset == N, f"Circuit {index} does not compute N.")
        require(len(basis(AFF + gates)) == 12, "Redundant final span.")
        final_spans.add(canonical(AFF + gates))

        witness = record["E"]
        require(56 in witness and len(set(witness)) == len(witness), "Invalid parity set.")
        mask = sum(1 << x for x in witness)
        require(mask & N == mask, "Parity set is not inside the support.")
        require(all((mask & row).bit_count() % 2 == 0 for row in AFF + gates),
                "Parity certificate fails.")
        supplied_witness_sizes[len(witness)] += 1
        prefixes.setdefault(canonical(AFF + gates[:3]), AFF + gates[:3])

    require(len(final_spans) == 214, "Final global spans are not all distinct.")
    require(len(prefixes) == 56, "Expected 56 distinct printed three-gate prefix spans.")

    summary = Counter()
    details = []
    matrices_checked = 0
    for prefix_index, generators in enumerate(prefixes.values()):
        require(len(basis(generators)) == 10, "Prefix dimension must be ten.")
        square_space = basis([
            left & right for i, left in enumerate(generators) for right in generators[i:]
        ])
        _, kernel_masks = solve([quotient(N & g, square_space) for g in generators])
        kernel = [combination(generators, mask) for mask in kernel_masks]
        forced_set = N
        for function in kernel:
            forced_set &= ALL ^ function

        nv_space = basis([N & g for g in generators])
        require(quotient(M, nv_space) != 0, "A supplied prefix already has a correction.")
        if forced_set & M and quotient(M, basis([forced_set & g for g in generators])):
            summary["kernel_trace_rejections"] += 1
            continue

        # Index 0 is the constant. Remaining generators form a basis of V/<1>.
        pairs = [(i, j) for i in range(1, 10) for j in range(i + 1, 10)]
        products = [generators[i] & generators[j] for i, j in pairs]
        correction_rhs = quotient(M, nv_space)
        minimum_ranks = []
        for function in span_elements(kernel):
            outer = ALL ^ function
            if outer in (0, ALL):
                continue
            # Exact necessary cofactor condition N(1+A) in (1+A)V.
            if quotient(N & function, basis([function & g for g in generators])):
                continue
            completion_space = basis(generators + [outer & g for g in generators])
            columns = [
                quotient(outer & h, completion_space) | (quotient(N & h, nv_space) << 64)
                for h in products
            ]
            rhs = quotient(N, completion_space) | (correction_rhs << 64)
            solution, coefficient_kernel = solve(columns, rhs)
            if solution is None:
                continue

            rank_histogram = Counter()
            for delta in span_elements(coefficient_kernel):
                coefficients = solution ^ delta
                rows = [0] * 9
                for bit, (i, j) in enumerate(pairs):
                    if coefficients >> bit & 1:
                        rows[i - 1] ^= 1 << (j - 1)
                        rows[j - 1] ^= 1 << (i - 1)
                rank_histogram[len(basis(rows))] += 1
                matrices_checked += 1
            minimum_ranks.append(min(rank_histogram))
            details.append({
                "prefix_index": prefix_index,
                "outer_factor_hex": f"{outer:016x}",
                "coefficient_solution_dimension": len(coefficient_kernel),
                "coefficient_matrices_checked": sum(rank_histogram.values()),
                "minimum_matrix_rank": min(rank_histogram),
                "rank_histogram": dict(sorted(rank_histogram.items())),
            })

        if not minimum_ranks:
            summary["joint_linear_rejections"] += 1
        elif min(minimum_ranks) > 2:
            summary["rank_rejections"] += 1
        else:
            summary["one_product_witness"] += 1

    require(dict(summary) == {
        "joint_linear_rejections": 28, "kernel_trace_rejections": 20, "rank_rejections": 8
    }, "The historical 20/28/8 breakdown was not reproduced.")
    require(matrices_checked == 16384 and len(details) == 8, "Unexpected coefficient space size.")
    require(all(row["minimum_matrix_rank"] == 4 for row in details), "A minimum rank differs from four.")
    require(path.read_bytes() == raw, "Input certificate bytes changed.")
    return {
        "status": "PASS",
        "scope": "Finite verification of the 56 three-gate prefix spans occurring in the supplied 214 circuit certificates. No new circuit prefixes or circuit census were enumerated.",
        "input_filename": path.name,
        "input_sha256": source_hash,
        "input_unchanged": True,
        "checker_sha256": hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
        "legal_five_gate_N_circuits_verified": len(records),
        "distinct_final_global_spans": len(final_spans),
        "supplied_parity_witness_sizes": dict(sorted(supplied_witness_sizes.items())),
        "distinct_three_gate_prefix_spans": len(prefixes),
        "prefix_index_convention": "Zero-based order of first occurrence in the pinned 214-certificate input.",
        "rejection_counts": dict(summary),
        "coefficient_matrices_checked": matrices_checked,
        "rank_survivors": details,
        "rank_interpretation": "The minimum is over every coefficient-matrix solution of both quotient conditions, not one arbitrary function representative.",
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("certificates", type=Path, help="The pinned prior214_certificates.json file.")
    args = parser.parse_args()
    print(json.dumps(audit(args.certificates), indent=2))


if __name__ == "__main__":
    main()
