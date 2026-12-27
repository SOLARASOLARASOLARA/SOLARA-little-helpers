"""Teaching only: two pure references, positive observed peaks only."""
REFERENCES = {"C": (1085, 155, 281, 711), "A": (1085, 155, 206, 706, 701)}
def candidates(observed, tolerance=1):
    return {name for name, peaks in REFERENCES.items()
            if all(any(abs(p-q) <= tolerance for q in peaks) for p in observed)}

def main():
    cases = [
        ((1085,), {"C", "A"}),
        ((1085, 155), {"C", "A"}),
        ((1085, 206), {"A"}),
        ((1085, 281), {"C"}),
        ((206, 281), set()),
        ((1085, 207), {"A"}),
    ]
    for observed, expected in cases:
        actual = candidates(observed)
        assert actual == expected, (observed, actual, expected)
    print("6/6 synthetic candidate-set checks passed (no laboratory experiment).")
if __name__ == "__main__":
    main()
