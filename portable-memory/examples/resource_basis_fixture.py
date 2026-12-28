"""Original classroom fixture: contained copper is not saleable production.
All mine examples are invented, not investment or mine-planning advice.
"""
from decimal import Decimal as D

def contained_tonnes(ore_tonnes, grade_percent):
    if ore_tonnes < 0 or not D(0) <= grade_percent <= D(100):
        raise ValueError("invalid mass or grade")
    return ore_tonnes * grade_percent / D(100)

def hypothetical_recovery(contained, recovery_percent):
    if recovery_percent is None:
        return None
    if not D(0) <= recovery_percent <= D(100):
        raise ValueError("invalid recovery")
    return contained * recovery_percent / D(100)

def compare_reported_scope(a, b):
    return "comparable basis; check independence" if a == b else "different scope; retain both"

def main():
    # Original fictional exercise: mineralized rock, not a current reserve.
    contained = contained_tonnes(D(12000), D("1.5"))
    assert contained == D(180)
    assert hypothetical_recovery(contained, None) is None
    assert hypothetical_recovery(contained, D(80)) == D(144)
    assert compare_reported_scope("mine subtotal", "mine subtotal plus reclamation") == "different scope; retain both"
    assert compare_reported_scope("mine subtotal", "mine subtotal") == "comparable basis; check independence"
    print("5/5 synthetic checks passed; not a mine valuation or extraction forecast")

if __name__ == "__main__":
    main()
