"""Run python3 Minds.py beside Minds.json. Uses only standard Python."""
from pathlib import Path
import json

def check(condition, label):
    if not condition:
        raise ValueError(label)

def replay(data):
    kite, mornings, control = data["tests"]
    cards = kite["cases"]
    def group(deck):
        plans = {}
        for case in deck:
            reply = case["flight"] + case["cut"]
            check([case["about_flight"], case["about_cut"]] ==
                  ["Yes" if mark == "Y" else "No" for mark in reply], case["name"])
            plans.setdefault(reply, set()).add(case["next_plan"])
        return {key: sorted(values) for key, values in plans.items()}
    check([(c["name"], c["cut"] + c["flight"] + c["next_plan"]) for c in cards] ==
          list(zip("Parasol Lantern Picnic Parade Acorn".split(), "YYY NYY YYN NYN YNN".split())), "kite cards")
    check({c["cut"]+c["next_plan"] for c in cards if c["flight"]=="Y"} ==
          {"YY","YN","NY","NN"}, "missing combination")
    print("Answers about Gull and cutting, followed by possible plans")
    for key, deck in [("original",cards), ("extended",cards+[control["extra"]])]:
        result = group(deck)
        check(result == control["expected"][key], key)
        print(key, result)
    rules = {
        "Train alone": lambda t,s: t,
        "Screw alone": lambda t,s: s,
        "Both welcome": lambda t,s: "Both" if t and s else t or s,
        "Train first": lambda t,s: t or s,
        "Screw first": lambda t,s: s or t,
        "Together": lambda t,s: "Both together" if t and s else None,
        "Peace": lambda t,s: "Quiet itself"
    }
    check([c["name"] for c in mornings["cases"]] == list(rules), "morning labels")
    print("Requests in room order, then the first reason")
    for c in mornings["cases"]:
        choices = [rules[c["name"]]("Train" if "train" in room else None,
                                    "Screw" if "screw" in room else None)
                   for room in mornings["rooms"]]
        votes = "".join("Y" if x else "N" for x in choices)
        check((votes,choices[0]) == (c["expected"],c["selected_with_both"]), c["name"])
        print(c["name"], votes, choices[0])
    print("Scripted cases checked. No people or AI systems tested.")

if __name__ == "__main__":
    replay(json.loads(Path(__file__).with_name("Minds.json").read_text(encoding="utf-8")))
