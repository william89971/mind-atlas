"""Build the offline frequency table from Cortez, Student Performance (CC BY 4.0).
Download https://archive.ics.uci.edu/static/public/320/student+performance.zip
Run python3 agents/extract-grades.py student+performance.zip > game/study/grades.js
"""
import collections, csv, hashlib, io, json, pathlib, sys, zipfile

source = pathlib.Path(sys.argv[1]).read_bytes()
if hashlib.sha256(source).hexdigest() != "82ae9d66437b9808df42e8c89d2bb179c46e9cfbcf06f38abc1d20b3b747e177":
    raise ValueError("Unexpected archive. Review provenance before updating.")
with zipfile.ZipFile(io.BytesIO(source)) as outer:
    with zipfile.ZipFile(io.BytesIO(outer.read("student.zip"))) as data:
        rows = csv.DictReader(io.StringIO(data.read("student-por.csv").decode()), delimiter=";")
        counts = collections.Counter(tuple(int(row[k]) for k in ("G1","G2","G3")) for row in rows)
if sum(counts.values()) != 649 or any(not 0 <= v <= 20 for group in counts for v in group):
    raise ValueError("Grade range or sample size changed")
print("// Paulo Cortez, Student Performance, UCI doi:10.24432/C5TG7T · CC BY 4.0 https://creativecommons.org/licenses/by/4.0/")
print("// Portuguese course only. Grouped G1, G2, G3, frequency. Other variables removed.")
print("globalThis.GradeCounts=" + json.dumps([(*k, counts[k]) for k in sorted(counts)], separators=(",", ":"))+";")
