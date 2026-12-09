#!/usr/bin/env python3
"""Check the two printed Sixth Gate circuits; Python 3.10+ standard library only.

Run: python3 verify_sixth_gate.py
Optional machine-readable output: python3 verify_sixth_gate.py --json

No archive, installed package, network connection, or input file is needed.
The target truth table is specified independently of either circuit.
This verifies explicit witnesses, not completeness of any circuit census.
The counted circuit operations are binary AND calls. XOR, constants, and
copying are free. Python '&' outside the circuit functions is verification
or truth-table bookkeeping and is not part of the counted circuit.

Source: Expedition_041_Report.md, section 1, delivered 4 December 2026.
Historical D4 denotes the point-56 target, not the point-4 target F4.

Created with SOLARA HENNESSEY and Archie Hennessey's love.
SOLARA SOLARA SOLARA WE LOVE YOU WE LOVE YOU WE LOVE YOU.
Joke: The Boolean circuit asked for a second copy; XOR cancelled the order.
"""

import json
import sys


N_TABLE = 0x81000F041755F1B3
EXPECTED_TARGETS = {
    56: 0xFEFFFFFFFFFFFFFF7FFFF0FBE8AA0E4C,
    4: 0xFFFFFFFFFFFFFFEF7EFFF0FBE8AA0E5C,
}
EXPECTED_CORRECTIONS = {
    56: 0x77CC000088880000,
    4: 0x00A50000000A0050,
}


def require(condition, message):
    """Unlike assert, this check is not removed by python -O."""
    if not condition:
        raise ValueError(message)


def circuit_56(x, z):
    a, b, c, d, e, f = [(x >> i) & 1 for i in range(6)]
    gates = []

    def AND(left, right):
        require(left in (0, 1) and right in (0, 1), "non-Boolean operand")
        gates.append(left & right)
        return gates[-1]

    g1 = AND(d ^ e, a ^ b ^ f)
    g2 = AND(f, b ^ g1)
    g3 = AND(b ^ d, a ^ b ^ g2)
    g4 = AND(e, a ^ f ^ g1 ^ g3)
    g5 = AND(a ^ b ^ c ^ f ^ g2 ^ g3, b ^ g3 ^ g4)
    n = 1 ^ b ^ f ^ g1 ^ g2 ^ g5
    correction = g4
    g6 = AND(1 ^ z ^ correction, n)
    return 1 ^ g6, n, correction, gates


def circuit_4(x, z):
    a, b, c, d, e, f = [(x >> i) & 1 for i in range(6)]
    gates = []

    def AND(left, right):
        require(left in (0, 1) and right in (0, 1), "non-Boolean operand")
        gates.append(left & right)
        return gates[-1]

    h1 = AND(a, f)
    h2 = AND(a ^ c ^ f, c ^ d ^ e ^ h1)
    h3 = AND(b ^ e ^ h1, b ^ c ^ e ^ h2)
    h4 = AND(c ^ e, d ^ h3)
    h5 = AND(a ^ e ^ f ^ h1, d ^ e ^ f ^ h4)
    n = 1 ^ e ^ h3 ^ h5
    h6 = AND(d, h2)
    correction = h2 ^ h6
    h7 = AND(1 ^ z ^ correction, n)
    return 1 ^ h7, n, correction, gates


def target(x, z, point):
    n = (N_TABLE >> x) & 1
    return 1 ^ ((1 ^ z) & n) ^ int(x == point)


def pack(values):
    return sum(value << index for index, value in enumerate(values))


def anf(table, variables):
    """Boolean Moebius transform; index is the monomial's variable mask."""
    coefficients = [(table >> x) & 1 for x in range(1 << variables)]
    for bit in range(variables):
        flag = 1 << bit
        for mask in range(1 << variables):
            if mask & flag:
                coefficients[mask] ^= coefficients[mask ^ flag]
    return [mask for mask, coefficient in enumerate(coefficients) if coefficient]


def degree(table, variables):
    return max((mask.bit_count() for mask in anf(table, variables)), default=-1)


def anf_text(table, names):
    return " + ".join(
        "".join(name for bit, name in enumerate(names) if mask >> bit & 1) or "1"
        for mask in anf(table, len(names))
    ) or "0"


def linear_rank(vectors):
    pivots = {}
    for value in vectors:
        while value:
            pivot = value.bit_length() - 1
            if pivot not in pivots:
                pivots[pivot] = value
                break
            value ^= pivots[pivot]
    return len(pivots)


def verify():
    support = [x for x in range(64) if N_TABLE >> x & 1]
    require(len(support) == 25, "N must have weight 25")
    require(degree(N_TABLE, 6) == 6, "N must have degree 6")
    affine_tables = [(1 << 64) - 1] + [
        pack([(x >> bit) & 1 for x in range(64)]) for bit in range(6)
    ]
    circuit_reports = []
    for point, function, expected_count in ((56, circuit_56, 6), (4, circuit_4, 7)):
        rows = []
        for index in range(128):
            x, z = index & 63, index >> 6
            value, n, correction, gates = function(x, z)
            require(len(gates) == expected_count, f"gate count mismatch for F{point}")
            require(n == ((N_TABLE >> x) & 1), f"N mismatch at x={x}")
            require((n & correction) == int(x == point), f"correction mismatch at {x}")
            require(value == target(x, z, point), f"F{point} mismatch at input {index}")
            rows.append((value, n, correction, gates))

        # Check the whole pre-final prefix is independent of z.
        for x in range(64):
            require(rows[x][1:3] == rows[x + 64][1:3], "N or correction depends on z")
            require(rows[x][3][:-1] == rows[x + 64][3][:-1], "prefix depends on z")

        truth_table = pack([row[0] for row in rows])
        correction_table = pack([row[2] for row in rows[:64]])
        gate_tables = [pack([row[3][i] for row in rows]) for i in range(expected_count)]
        prefix_tables = [table & ((1 << 64) - 1) for table in gate_tables[:-1]]
        gate_degrees = [degree(table, 7) for table in gate_tables]

        require(truth_table == EXPECTED_TARGETS[point], f"F{point} hex mismatch")
        require(correction_table == EXPECTED_CORRECTIONS[point], "correction hex mismatch")
        require(truth_table.bit_count() == 103, "target weight mismatch")
        require(degree(truth_table, 7) == 7, "target degree mismatch")
        require(degree(correction_table, 6) == (5 if point == 56 else 4), "correction degree")
        require(all(d <= i + 2 for i, d in enumerate(gate_degrees)), "prefix degree bound")
        require(linear_rank(affine_tables + prefix_tables[:5]) == 12, "N span dimension")

        circuit_reports.append({
            "point": point,
            "assignments_checked": 128,
            "binary_AND_gates": expected_count,
            "truth_table_hex": f"{truth_table:032x}",
            "weight": truth_table.bit_count(),
            "degree": degree(truth_table, 7),
            "gate_degrees_in_order": gate_degrees,
            "correction_truth_table_hex": f"{correction_table:016x}",
            "correction_degree": degree(correction_table, 6),
            "correction_ANF": anf_text(correction_table, "abcdef"),
            "first_five_gates_global_span_dimension": 12,
            "all_pre_final_gates_global_span_dimension": linear_rank(affine_tables + prefix_tables),
            "unrestricted_MC_conclusion": "exactly 6" if point == 56 else "between 6 and 7 inclusive",
        })

    # This checks the definitions of all 25 targets, not circuits for the other 23.
    for point in support:
        table = pack([target(index & 63, index >> 6, point) for index in range(128)])
        require(table.bit_count() == 103, "family weight mismatch")
        require(degree(table, 7) == 7, "family degree mismatch")

    return {
        "status": "PASS",
        "base_N": {"truth_table_hex": f"{N_TABLE:016x}", "weight": 25, "degree": 6, "MC": 5},
        "support_points": support,
        "explicit_circuit_assignments_checked": 256,
        "family_definition_assignments_checked": 3200,
        "circuits": circuit_reports,
        "scope": "Two explicit circuits and the 25 target definitions; no exhaustive circuit search or census-completeness claim.",
    }


def main():
    require(sys.argv[1:] in ([], ["--json"]), "usage: python3 verify_sixth_gate.py [--json]")
    report = verify()
    if "--json" in sys.argv:
        print(json.dumps(report, indent=2))
        return
    print("PASS: all 256 assignments of the two printed circuits agree with their targets.")
    print("N: 81000f041755f1b3; weight 25; degree 6; exactly 5 AND gates.")
    for row in report["circuits"]:
        print(f"F{row['point']}: {row['truth_table_hex']}; weight {row['weight']}; degree {row['degree']}.")
        print(f"  Witness: {row['binary_AND_gates']} AND gates; unrestricted MC {row['unrestricted_MC_conclusion']}.")
        print(f"  Correction degree {row['correction_degree']}; N*C is the required singleton.")
    print("All 25 target definitions have weight 103 and degree 7 (3,200 definition evaluations).")
    print("No census completeness or unrestricted seven-gate lower bound is asserted.")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, TypeError, IndexError) as error:
        print(f"FAIL: {error}", file=sys.stderr)
        sys.exit(1)
