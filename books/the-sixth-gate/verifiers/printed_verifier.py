"""The Sixth Gate, Appendix B. Python 3.10+; no packages needed."""
TARGET_N = 0x81000f041755f1b3
TARGET_F = 0xfeffffffffffffff7ffff0fbe8aa0e4c


def circuit(x, z):
    a, b, c, d, e, f = [(x >> i) & 1 for i in range(6)]
    gates = 0

    def AND(u, v):
        nonlocal gates
        gates += 1
        return u & v

    g1 = AND(d ^ e, a ^ b ^ f)
    g2 = AND(f, b ^ g1)
    g3 = AND(b ^ d, a ^ b ^ g2)
    g4 = AND(e, a ^ f ^ g1 ^ g3)
    g5 = AND(a ^ b ^ c ^ f ^ g2 ^ g3, b ^ g3 ^ g4)
    n = 1 ^ b ^ f ^ g1 ^ g2 ^ g5
    g6 = AND(1 ^ z ^ g4, n)
    return n, g4, 1 ^ g6, gates


def degree(table, variables):
    coefficients = [(table >> i) & 1
                    for i in range(1 << variables)]
    for bit in range(variables):
        for mask in range(1 << variables):
            if mask & (1 << bit):
                coefficients[mask] ^= coefficients[mask ^ (1 << bit)]
    return max((mask.bit_count()
                for mask, value in enumerate(coefficients) if value),
               default=-1)


table = 0
for z in (0, 1):
    for x in range(64):
        n, correction, answer, gates = circuit(x, z)
        expected_n = (TARGET_N >> x) & 1
        singleton = int(x == 56)
        expected = 1 ^ ((1 ^ z) & expected_n) ^ singleton
        if (gates != 6 or n != expected_n
                or (n & correction) != singleton
                or answer != expected):
            raise RuntimeError(f"Circuit failed at x={x}, z={z}")
        table |= answer << (x + 64 * z)

if (table != TARGET_F or table.bit_count() != 103
        or degree(table, 7) != 7 or degree(TARGET_N, 6) != 6):
    raise RuntimeError("Truth table, weight, or degree failed")
print("PASS: all 128 inputs; six ANDs; degree seven.")
print(f"F56 = {table:032x}")
