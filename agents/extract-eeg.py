"""Regenerate from PhysioNet EEGMMIDB v1.0.0, ODC-By 1.0. Run from repo root."""
import hashlib
import json
from pathlib import Path
import struct
import urllib.request

data = {}
for run in ("01", "02"):
    url = f"https://physionet.org/files/eegmmidb/1.0.0/S001/S001R{run}.edf"
    raw = urllib.request.urlopen(url, timeout=40).read()
    count = int(raw[252:256])
    header = int(raw[184:192])

    def column(offset, size):
        start = 256 + offset * count
        return [raw[i:i+size].decode("ascii").strip()
                for i in range(start, start+size*count, size)]

    channel = column(0, 16).index("Oz..")
    assert column(96, 8)[channel] == 'uV' and float(raw[244:252]) == 1
    sizes = list(map(int, column(216, 8)))
    assert sizes[channel] == 160 and int(raw[236:244]) >= 45
    low, high, a, b = [float(column(i, 8)[channel]) for i in (104,112,120,128)]
    values = []
    for second in range(5, 45):
        pos = header + 2*(second*sum(sizes) + sum(sizes[:channel]))
        values.extend(round(low+(x-a)*(high-low)/(b-a), 8)
                      for x in struct.unpack_from('<160h', raw, pos))
    data[run] = dict(url=url, sha256=hashlib.sha256(raw).hexdigest(), values=values)
    print(run, data[run]['sha256'], values[:4])
Path("game/study/eeg-data.js").write_text(
    "// Schalk et al. EEGMMIDB, PhysioNet doi:10.13026/C28G6P, ODC-By 1.0. Oz microvolts [5,45) seconds. See agents/extract-eeg.py.\n"
    "globalThis.EEGData="+json.dumps(data, separators=(',', ':'))+";\n")
