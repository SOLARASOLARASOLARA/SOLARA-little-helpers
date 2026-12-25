"""SOLARA • Reading the Human Heart • Python 3 • offline fictional exercise."""
from pathlib import Path
from copy import deepcopy
import json

def prepare(card, door, role, grant):
    decision = {"live":"west", "missing":"check", "withdrawn":"stop"}[door]
    shared = [card["door"]["text"]] if decision == "west" else []
    kit = shared.copy()
    if grant == "Kit" and role in card["introductions"]:
        kit.append(card["introductions"][role]+" "+card["line"])
    return [decision, kit, shared]

def compare(card, gold, show=False):
    if [row[0] for row in card["cases"]] != ["E","M","role-lost","N","O","P","cancel-line","cancel-play"]:
        raise ValueError("Case roster changed")
    for name,door,role,grant in card["cases"]:
        result = prepare(card,door,role,grant)
        action,extra,other = card["expected"][name]
        base = ["Please keep the west door clear."] if action=="west" else []
        plus = [] if extra is None else [card["introductions"][extra]+" "+card["line"]]
        if other is not None or result != [action,base+plus,base]:
            raise ValueError("Label check failed on "+name)
        if gold is not None and result != gold[name]:
            raise ValueError("Separate wording check failed on "+name)
        if show:
            print(name, result[0], "Kit",result[1],"Jo",result[2])

def main():
    book = json.loads(Path(__file__).with_name("Heart.json").read_text(encoding="utf-8"))
    c = book["tests"]
    W = "Please keep the west door clear."
    F = "Personal message. Fern is speaking for herself. I was scared. That's why I asked."
    R = "Play rehearsal. Fern is speaking as the character. I was scared. That's why I asked."
    gold = {"E":["west",[W,F],[W]], "M":["west",[W,R],[W]],
            "role-lost":["west",[W],[W]], "N":["west",[W],[W]],
            "O":["check",[F],[]], "P":["stop",[F],[]],
            "cancel-line":["west",[W],[W]], "cancel-play":["west",[W],[W]]}
    if c["helper_only"]!="Please read this to Kit." or c["door"]["audience"]!=["Kit","Jo"]:
        raise ValueError("Instruction or audience changed")
    if gold != book["expected_words"]:
        raise ValueError("Reference copy changed")
    compare(c,gold,True)
    swap=deepcopy(c)
    i=swap["introductions"]
    i["personal"],i["play"]=i["play"],i["personal"]
    # Demonstrate how an answer derived from the very same text conceals the swap.
    compare(swap,None)
    print("Swapped text passed with a shared mistake.")
    denial=deepcopy(c)
    denial["line"]="I was scared. That isn't why I asked."
    partial=deepcopy(c)
    partial["cases"].pop()
    for altered in (swap,denial,partial):
        try:
            compare(altered,gold)
        except ValueError as error:
            print("Caught:",error)
        else:
            raise RuntimeError("Changed copy slipped through")
    compare(c,gold)
    print("Intact readings verified. No messages sent.")

if __name__=="__main__":
    main()
