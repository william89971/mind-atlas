"""Possible numerical checks for the independent Python tasks. Review reasoning separately."""
import json
import math
from pathlib import Path
from statistics import mean


def timing(times):
    if not times:
        raise ValueError("no measurements")
    total = 0
    for t in times:
        total += t
    return total / len(times) / 1000, (times[-1] - times[0]) / 1000


def eligible(times, closed=False):
    keep = [t for t in times if 200 <= t and (t < 900 or closed and t == 900)]
    return len(keep), mean(keep) if keep else None


def precision(hits, false):
    if min(hits, false) < 0:
        raise ValueError("negative count")
    return hits / (hits + false) if hits + false else None


def transitions(tokens, cue):
    counts = {}
    for left, right in zip(tokens, tokens[1:]):
        if left == cue:
            counts[right] = counts.get(right, 0) + 1
    total = sum(counts.values())
    return {k: v / total for k, v in counts.items()}


def predict(outcomes, alpha):
    p = 0
    values = []
    for y in outcomes:
        values.append(p)
        p += alpha * (y - p)
    return values


def loss(predicted, observed):
    assert len(predicted) == len(observed)
    return mean((v - y)**2 for v, y in zip(predicted, observed))


def quadrature(rate, n):
    left = sum(rate(i / n) for i in range(n)) / n
    right = sum(rate(i / n) for i in range(1, n + 1)) / n
    return left, (left + right) / 2


def weighted(rows, i, j):
    return sum((r[j] - r[i]) * r[3] for r in rows) / sum(r[3] for r in rows)


times = [300, 400, 500, 600]
assert timing(times) == (.45, .3)
assert timing(times[::-1]) == (.45, -.3)
assert eligible([199, 200, 900]) == (1, 200)
assert eligible([199, 200, 900], True) == (2, 550)
assert eligible([150, 1000]) == (0, None)
assert precision(0, 0) is None and precision(0, 1) == 0
assert precision(3, 0) == 1 and precision(3, 9) == .25
try:
    precision(-1, 1)
except ValueError:
    pass
else:
    raise AssertionError("negative count accepted")
training = "ba di ba go ba di ba".split()
assert transitions(training, "ba") == {"di": 2/3, "go": 1/3}
assert transitions(training, "ku") == transitions(["ba"], "ba") == {}
held = "ba go ba di ba di".split()
forecast = transitions(training, "ba")
followers = [b for a,b in zip(held,held[1:]) if a == "ba"]
assert followers.count(max(forecast, key=forecast.get)) == 2
assert followers.count(max(training, key=training.count)) == 0

train, test = [1, 1, 1, 0], [1, 0, 1, 0]
alpha = min([.2, .8], key=lambda a: loss(predict(train, a), train))
assert alpha == .8
continued = predict(train + test, alpha)[len(train):]
assert math.isclose(continued[0], .1984)
assert loss(continued, test) > loss([.5]*4, test)
print("Frozen alpha, test loss, reset loss", alpha, loss(continued, test), loss(predict(test, alpha), test))

for n in [2,4,8,16]:
    assert quadrature(lambda t: 5, n) == (5,5)
    left, chord = quadrature(lambda t: 1 + 6*t*t, n)
    assert left <= 3 <= left + 6/n
    assert chord - 3 == 1/n**2
    print("Panels, left and chord absolute errors", n, 3-left, chord-3)
rows = json.loads((Path(__file__).parents[1]/"game/study/grades.js").read_text().split("GradeCounts=")[1].strip().rstrip(";"))
for sample in [rows, [r for r in rows if r[2] > 0]]:
    a,b,c = weighted(sample,0,1), weighted(sample,1,2), weighted(sample,0,2)
    assert math.isclose(a + b, c)
    print("N, G2-G1, G3-G2, G3-G1", sum(r[3] for r in sample), a,b,c)
print("Independent numerical task examples passed")

