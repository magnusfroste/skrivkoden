#!/usr/bin/env python3
"""generate.py – samlar varje mening appen säger till stemmer.json (för mp3.py)."""
import json
import os
import re

HERE = os.path.dirname(os.path.abspath(__file__))
data = open(os.path.join(HERE, "public", "data.js"), encoding="utf-8").read()
app = open(os.path.join(HERE, "public", "app.js"), encoding="utf-8").read()

# läs ordlistan ur data.js via node (JS-objekt, inte JSON)
import subprocess
skriv = json.loads(subprocess.run(
    ["node", "-e", "global.window={};require('./public/data.js');console.log(JSON.stringify(window.SKRIV))"],
    capture_output=True, text=True, check=True, cwd=HERE).stdout)

lines = []
for n in (1, 2, 3):
    lines.append(skriv["NIVA_TAL"][str(n)])
for n in (1, 2, 3):
    for t in skriv["NIVA"][str(n)]:
        ord_ = t["ord"]
        lines.append(ord_[0].upper() + ord_[1:] + ".")
        lines.append("Rätt! " + ord_[0].upper() + ord_[1:] + ".")
        lines.append(t["hint"])
lines += ["Nästan. Prova igen.", "Nivå 1 klar.", "Nivå 2 klar.",
          "Alla nivåer klara! Du kan skrivkoden."]

# alla tala('...')-strängar med fast text måste finnas med
for m in re.findall(r"tala\('([^']+)'", app):
    if "+" not in m:
        lines.append(m)

seen, unika = set(), []
for s in lines:
    if s not in seen:
        seen.add(s)
        unika.append(s)

json.dump(unika, open(os.path.join(HERE, "stemmer.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print(len(unika), "meningar")
