"""Optional independent verification. Pass the unmodified PLOS manuscript XML from docs/DEVELOPMENT.md."""
import json
import math
import pathlib
import subprocess
import sys
import xml.etree.ElementTree as ET

root = pathlib.Path(__file__).resolve().parents[1]
table = next(t for t in ET.parse(sys.argv[1]).iter('table-wrap')
             if t.findtext('object-id') == '10.1371/journal.pone.0120644.t003')
rows = list(table.iter('tr'))
assert [e.text for e in rows[0]][1::3] == ['Ebbinghaus', 'Dros']
observed = [[float(row[col].text) for row in rows[1:]] for col in [4, 1]]
actual = json.loads(subprocess.check_output(['node', '-e', """
require('./game/study/models.js');
require('./game/study/retention.js');
console.log(JSON.stringify([Retention.series, Retention.series.map((s,person) =>
  s.map((_,i) => Retention.fit({person,hold:i+1,mode:1})))]))
"""], cwd=root))
assert observed == actual[0]
hours = [1/3, 1, 9, 24, 48, 144, 744]


def fit(y, test, model):
    """Independently minimize amplitude by interval contraction on the same rate grid."""
    train = [h for h in range(7) if h != test]
    best = math.inf
    for i in range(1, 401):
        z = [math.exp(-v * 10**(-5+i/80)) if model == 'e' else
             math.exp(-i * math.log1p(v)/200) for v in hours]

        def loss(a):
            return sum((y[h]-a*z[h])**2 for h in train)

        left, right = 0, 1
        for _ in range(60):
            a, b = (2*left+right)/3, (left+2*right)/3
            if loss(a) > loss(b):
                left = a
            else:
                right = b
        amplitude = (left+right)/2
        if loss(amplitude) < best:
            best = loss(amplitude)
            prediction = amplitude*z[test]
    return best, prediction


for j, series in enumerate(observed):
    for k in ['e', 'p']:
        errors = []
        for hold in range(7):
            sse, predicted = fit(series, hold, k)
            result = actual[1][j][hold][k]
            assert abs(sse-result['sse']) < 1e-12
            assert abs(predicted-result['predicted'][hold]) < 1e-7
            errors.append(abs(series[hold]-predicted))
        print(['Dros', 'Ebbinghaus'][j], k, 'mean absolute error', sum(errors)/7, 'last', errors[-1])
