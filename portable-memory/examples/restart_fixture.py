"""Original, isolated toy catalog restart test. No operational systems."""
from pathlib import Path
import json, subprocess, sys, tempfile

# A fresh process only reads the fixture on disk. No real application settings.
READER = """import json,sys
from pathlib import Path
try:
    print(json.loads(Path(sys.argv[1]).read_text())["edition"])
except (OSError, ValueError, KeyError, TypeError):
    print("unreadable")
"""
def check(persisted, running, expected="edition-2", paths=1):
    with tempfile.TemporaryDirectory() as d:
        p=Path(d)/"toy-catalog.json"
        if persisted is not None:
            p.write_text(json.dumps({"edition":persisted}))
        result=[subprocess.run([sys.executable,"-c",READER,str(p)],check=True,capture_output=True,text=True).stdout.strip() for _ in range(paths)]
        ok=running==expected and all(x==expected for x in result)
        return ok,result

assert check("edition-2","edition-2")== (True,["edition-2"])
assert check("edition-1","edition-2")== (False,["edition-1"])
assert check(None,"edition-2")== (False,["unreadable"])
assert check("edition-2","edition-1")== (False,["edition-2"])
assert check("edition-1","edition-2",paths=3)== (False,["edition-1"]*3)
assert check("edition-2","edition-2",paths=3)== (True,["edition-2"]*3)
print("6/6 isolated fixture classifications; three reads of one file are not independent storage")
