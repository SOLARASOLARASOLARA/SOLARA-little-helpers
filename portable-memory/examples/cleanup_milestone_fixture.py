"""Six original classroom classifications; no actual site data."""
def classify(evidence, claim):
    if evidence["operation"] != claim["operation"]:
        return "different operation"
    if evidence["scope"] != claim["scope"]:
        return "scope mismatch"
    if claim["milestone"] == "unlimited exposure" and evidence["milestone"] != claim["milestone"]:
        return "exposure not established"
    if evidence["estimate"]:
        return "estimate, not completion"
    if evidence["milestone"] != claim["milestone"]:
        return "different milestone"
    if evidence["date"] != claim["date"]:
        return "dates unresolved"
    return "supported as reported"

def row(operation, scope, milestone, date, estimate=False):
    return dict(operation=operation, scope=scope, milestone=milestone, date=date, estimate=estimate)

cases = [
    (row("metal recovery", "A", "finished", 1930), row("remediation", "A", "finished", 1930), "different operation"),
    (row("remediation", "A", "construction completed", 2001), row("remediation", "A", "construction completed", 2001), "supported as reported"),
    (row("remediation", "A", "deleted", 2004), row("remediation", "whole site", "deleted", 2004), "scope mismatch"),
    (row("remediation", "whole site", "deleted", 2010), row("remediation", "whole site", "unlimited exposure", 2010), "exposure not established"),
    (row("monitoring", "A", "finished", 2030, True), row("monitoring", "A", "finished", 2030), "estimate, not completion"),
    (row("remediation", "A", "construction completed", 2001), row("remediation", "A", "construction completed", 2002), "dates unresolved"),
]

if __name__ == "__main__":
    for i, (evidence, claim, expected) in enumerate(cases, 1):
        actual = classify(evidence, claim)
        if actual != expected:
            raise AssertionError((i, actual, expected))
        print(f"{i}: {actual}")
    print("6/6 invented cleanup milestone cases passed")
