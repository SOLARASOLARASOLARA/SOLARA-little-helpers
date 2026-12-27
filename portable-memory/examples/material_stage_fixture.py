"""Invented commodity classification exercise; no real market data."""
from pathlib import Path
from tempfile import TemporaryDirectory
from hashlib import sha256

def classify(a, b, *, operation="compare", disjoint=None):
    required = ("stage", "basis", "unit", "region", "year")
    if any(not row.get(key) for row in (a,b) for key in required):
        return "unknown"
    if a["stage"] != b["stage"]:
        return "cross-stage"
    if any(a[key] != b[key] for key in required[1:]):
        return "basis mismatch"
    if operation == "sum":
        return "sum eligible" if disjoint is True else "unknown"
    return "comparable"

def row(stage="mine", basis="recoverable metal", unit="t", region="example district", year="2030"):
    return dict(stage=stage, basis=basis, unit=unit, region=region, year=year)

mine = row()
refinery = row(stage="refinery", basis="refined metal")
cases = [
    ("A", mine, mine.copy(), {}, "comparable"),
    ("B", mine, refinery, {"operation":"sum"}, "cross-stage"),
    ("C", refinery, dict(refinery, unit="kg"), {}, "basis mismatch"),
    ("D", refinery, refinery.copy(), {"operation":"sum","disjoint":True}, "sum eligible"),
    ("E", refinery, dict(refinery, region=None), {}, "unknown"),
    ("F", row(stage="price",basis="cathode",unit="cents/lb"), row(stage="price",basis="mine concentrate",unit="cents/lb"), {}, "basis mismatch"),
]
for label, a, b, args, expected in cases:
    actual = classify(a,b,**args)
    assert actual == expected, (label, actual, expected)
    print(label, actual)
print("6/6 classifications passed")
