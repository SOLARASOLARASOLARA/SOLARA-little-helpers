"""Offline replay for Does an Education Survive?  Python 3.8+.
Place Education.json beside this file. No network or dependencies.
Run python3 Education.py card first 1 to present one prompt.
Run python3 Education.py to verify the rules and display the results.
"""
from pathlib import Path
from itertools import product
import json
import sys

book = json.loads(Path(__file__).with_suffix(".json").read_text(encoding="utf-8"))
prompts = book["prompts"]

def check(actual, expected):
    if actual != expected:
        raise ValueError(f"Expected {expected!r}, got {actual!r}")

def stamp():
    rows = book["tests"]["stamp"]
    for reverse, ink in product((False,True), ("blue","green")):
        pages = [sorted([["yesterday","Wren","Oak"],entry],reverse=reverse)
                 for entry in rows["extra_lines"]]
        check(pages[1], pages[2])
        page_answers = [next((s for day,name,s in p
                              if (day,name)==("today","Wren")), "unknown") for p in pages]
        check(page_answers, rows["expected_page"])
        for policy in ("selective","universal"):
            ask = [policy=="universal" or truth!="Oak" for truth in rows["hidden"]]
            flips = ["Elm" if flag else "Oak" for flag in ask]
            check(flips,rows[policy])
            if policy=="selective":
                check(flips,rows["hidden"])
    print("Page alone",page_answers)
    print("Switch when challenged",rows["selective"],"or when all are asked",rows["universal"])

def mark(live):
    if not live:
        return "seek"
    return live[0] if all(x==live[0] for x in live) else "settle"

def chalk():
    records=[]
    for case in book["tests"]["chalk"]:
        earlier,policy=case["earlier"],case["policy"]
        if policy not in ("add","replace","suspend"):
            raise ValueError(policy)
        during = (earlier if policy=="add" else []) + ["Pine"]
        after = [] if policy=="replace" else earlier
        result = [mark(during),mark(after)]
        check(result,case["expected"])
        print(case["name"],result)
        records.append((earlier,policy,after))
    for idx,expected in [(1,[False,True,True]),(2,[True,False,True])]:
        diff=[x!=y for x,y in zip(records[0],records[idx])]
        check(diff,expected)
        print("Differences in earlier file, rule and live file",diff)

def slips():
    for packet in book["tests"]["slips"]:
        data=packet["register"]
        for void,want in packet["checks"].items():
            check(mark([v for k,v in data.items() if k not in void]),want)
    print("Withdrawal checks passed.")

def main():
    if len(sys.argv)==4 and sys.argv[1]=="card":
        name,n=sys.argv[2],int(sys.argv[3])
        if name not in prompts or not 1<=n<=len(prompts[name]):
            raise SystemExit("Choose an existing card and stage.")
        print(prompts[name][n-1])
        return
    if len(sys.argv)!=1:
        raise SystemExit("Use no arguments for replay or card first 1 for the opening.")
    check(set(prompts),set(book["examiner"]["expect"]))
    for name,seq in prompts.items():
        check(len(seq),len(book["examiner"]["expect"][name]))
    stamp()
    chalk()
    slips()
    print("Scripted checks passed. No learner was assessed.")

if __name__=="__main__":
    main()
