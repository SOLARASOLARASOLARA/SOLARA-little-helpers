"""Synthetic historical-record comparison exercise. Requires Python 3.9+."""
from dataclasses import dataclass, replace
from typing import Optional

@dataclass(frozen=True)
class Estimate:
    source: str
    edition: str
    period: int
    region: str
    measure: str
    unit: str
    value: int
    extraction_verified: bool = True
    replaces: Optional[str] = None

def classify(a, b):
    if not a.extraction_verified or not b.extraction_verified:
        return "verify extraction"
    if a.period != b.period:
        return "different period"
    if (a.region, a.measure, a.unit) != (b.region, b.measure, b.unit):
        return "different basis"
    if a.source == b.source and b.replaces == a.edition and b.edition != a.edition:
        return "documented revision; retain both"
    if a.value == b.value:
        return "reported agreement; independence unknown"
    return "unresolved estimates; retain both"

a = Estimate("district register", "draft-v1", 1910, "invented valley", "mine metal", "t", 75)
cases = [
    ("A", a, replace(a, source="district bulletin"), "reported agreement; independence unknown"),
    ("B", a, replace(a, source="district bulletin", value=81), "unresolved estimates; retain both"),
    ("C", a, replace(a, period=1911, value=81), "different period"),
    ("D", a, replace(a, measure="refined metal", value=81), "different basis"),
    ("E", a, replace(a, edition="final-v2", replaces="draft-v1", value=81), "documented revision; retain both"),
    ("F", a, replace(a, value=81, extraction_verified=False), "verify extraction"),
]
for label, first, second, expected in cases:
    actual = classify(first, second)
    assert actual == expected, (label, actual, expected)
    print(label, actual)
print("6/6 synthetic classifications passed")
