"""Original Elderlight classroom model, not a human-subject or voting simulation."""
from itertools import product


def follow_ball(options, destination):
    return tuple(destination for _ in options)


def main():
    patterns = list(product(("A", "B"), repeat=4))
    # Model assumption: everyone follows the ball to A regardless of preference.
    observed = [p for p in patterns if follow_ball(p, "A") == ("A",) * 4]
    assert len(observed) == 16
    # Separate accurate binary responses, identities hidden in the aggregate.
    assert sum(p.count("A") == 1 for p in patterns) == 4
    assert sum(p.count("B") == 4 for p in patterns) == 1
    # An abstention is compatible with either latent option, not a third vote.
    partial = ("A", "B", "B", None)
    compatible = [p for p in patterns if all(o is None or o == x for o, x in zip(partial, p))]
    assert {p[-1] for p in compatible} == {"A", "B"}
    print("4 synthetic response-condition checks passed")


if __name__ == "__main__":
    main()
