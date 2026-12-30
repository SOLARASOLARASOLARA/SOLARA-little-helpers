"""Mom’s Secret Recipe Book. SOLARA. Python 3, standard library only.
Save beside Recipe.json. These are scripted fictional rules.
"""
import json
from pathlib import Path

data = json.loads(Path(__file__).with_name("Recipe.json").read_text(encoding="utf-8"))
saucer, hatch, bell = data["tests"]

def check(actual, key):
    if actual != key:
        raise ValueError((actual, key))

def cook(notes):
    flip = notes[0] if len(notes) == 1 else {"E": "J", "J": "E"}[notes[0]]
    second = notes[1] if len(notes) == 2 else "E"
    mailbox = list(notes)
    return notes[-1] + "E" + flip + second + mailbox[-1]

check(saucer["expected_columns"], ["direct","fixed","flip","second","relay"])
for order in [saucer["cases"], reversed(saucer["cases"])]:
    for messages, expected in order:
        check(cook(messages), expected)
print("Direct Fixed Flip Second Relay")
for messages, _ in saucer["cases"]:
    print(messages, cook(messages))

for person, saw, heard, rule, expected in hatch["cases"]:
    possible = []
    for request in "EJ":
        for i, name in enumerate(["direct", "fixed"]):
            if heard not in (None, request) or rule not in (None, name):
                continue
            if cook(request)[i] == saw:
                possible.append(request + "-" + name)
    check(sorted(possible), sorted(expected))
    print(person, possible)

for case in bell["cases"]:
    sounds = ["ring" if kit and sam else "quiet"
              for kit, sam in [(False,False),(True,False),(True,True)]]
    check(sounds, case["expected"])
    check(case["driver"] == "holds the end", case["help_kept"])
    print(case["driver"], sounds)
print("All listed cases match. Different explanations still fit.")
