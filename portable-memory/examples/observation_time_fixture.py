"""Invented, discrete-time exercise. Not an evidence or safety evaluator."""
# SPDX-License-Identifier: MIT
from dataclasses import dataclass, replace
from typing import Optional

@dataclass(frozen=True)
class Observation:
    edition: Optional[str]
    sample: Optional[int]
    release: Optional[int]
    observed_open: Optional[bool]
    label: str = "blue"

def classify(o, decision, target):
    """One assumed reliable reading; check availability, then time-specific support."""
    if o.edition is None or o.sample is None or o.release is None:
        return ("unknown", "open")
    if o.release < o.sample or o.release > decision:
        return ("not available as stated", "open")
    if o.sample != target or o.observed_open is None:
        return ("available", "open")
    return ("available", "supported" if o.observed_open else "contradicted")

def main():
    # Integer ticks are invented; the question is whether a toy gate is open at tick 8.
    early = Observation("v1", 4, 5, True)
    current = Observation("v2", 8, 8, True)
    cases = [
        ("earlier photo", early, 8, ("available", "open")),
        ("release later than cutoff", replace(current, release=9), 8, ("not available as stated", "open")),
        ("impossible release order", replace(current, release=7), 8, ("not available as stated", "open")),
        ("target-time open reading", current, 8, ("available", "supported")),
        ("target-time closed reading", replace(current, observed_open=False), 8, ("available", "contradicted")),
        ("ambiguous edition", replace(current, edition=None), 8, ("unknown", "open")),
        ("missing outcome", replace(current, observed_open=None), 8, ("available", "open")),
        ("irrelevant label changed", replace(current, label="gold"), 8, ("available", "supported")),
    ]
    for name, obs, decision, expected in cases:
        actual = classify(obs, decision, 8)
        if actual != expected:
            raise AssertionError((name, expected, actual))
        print(name + ": " + " / ".join(actual))
    print(f"{len(cases)}/{len(cases)} matched.")

if __name__ == "__main__":
    main()
