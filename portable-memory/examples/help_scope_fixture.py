"""Original isolated classroom exercise: ordinary optional help only."""
# MIT; see ../LICENSE-MIT.txt.
def classify(authorized, withdrawn=False, expansion=False, answer=None):
    if withdrawn:
        return "STOP"
    if not authorized:
        return "HOLD"
    if not expansion:
        return "PROCEED"
    if answer is True:
        return "PROCEED"
    if answer is False:
        return "DO_NOT_EXPAND"
    return "HOLD_EXPANSION"

if __name__ == "__main__":
    cases = [
        ("A", dict(authorized=True), "PROCEED"),
        ("B", dict(authorized=False), "HOLD"),
        ("C", dict(authorized=True, expansion=True), "HOLD_EXPANSION"),
        ("D", dict(authorized=True, expansion=True, answer=False), "DO_NOT_EXPAND"),
        ("E", dict(authorized=True, expansion=True, answer=True), "PROCEED"),
        ("F", dict(authorized=True, withdrawn=True), "STOP"),
    ]
    for name, args, expected in cases:
        observed = classify(**args)
        assert observed == expected, (name, observed, expected)
        print(f"{name}: {observed}")
    print(f"{len(cases)}/{len(cases)} synthetic classifications passed")
