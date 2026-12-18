// Offline checks for original Python displayed in bridges-d.js. No learner input.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import '../game/study/bridges-d.js';
const courseIds=['computation','parsinglab','decode'];
const units=JSON.parse(readFileSync(new URL('../docs/handoff/continuation.json',import.meta.url))).courses.flatMap(c=>c.units);
const code=[];
for(const id of courseIds){
  const course=Bridges[id];
  assert(course.needs.every(unit=>units.includes(unit)));
  for(const name of ['title','teach','example','task','hint','solution','reader'])assert(course[name].trim());
  for(const prose of [course.example,course.solution]){
    for(const paragraph of prose.split('\n\n'))if(paragraph.startsWith('def '))code.push(paragraph);
  }
  for(const [label,url,task] of course.sources)assert(label&&task&&new URL(url).protocol==='https:');
}
assert.equal(code.length,5);
const check=String.raw`
import statistics as st
from itertools import product
from math import isclose, comb, sqrt
for a,b in [([5,3,7],[3,3,3]),([6,6,1,9],[4,4,3,3]),([6,6,1,9],[3,3,4,4]),([1,2],[1,2])]:
    m,se=compare(a,b)
    assert m==st.mean(a)-st.mean(b)
    assert isclose(se,st.stdev(x-y for x,y in zip(a,b))/sqrt(len(a)))
for a,b in [([],[]),([1],[1]),([1],[1,2]),([1,2],[1])]:
    try:
        compare(a,b)
    except ValueError:
        continue
    raise AssertionError('invalid pair accepted')
for n in range(8):
    for t in product('xy',repeat=n):
        expected=comb(2*n-2,n-1)//n if n and 'y' not in t else 0
        assert chart_count(t)==count(t,0,n)==expected
rows=[(2,1,1),(1,3,0)]
def score(x,z,w):
    return x*w[0]+z*w[1]
def loss(w):
    return st.mean((score(x,z,w)-y)**2/2 for x,z,y in rows)
w=(1,-.5)
next_w=update(rows,w)
for j in range(2):
    def move(h):
        return [v+h*(i==j) for i,v in enumerate(w)]
    gradient=(loss(move(.0001))-loss(move(-.0001)))/.0002
    assert isclose(next_w[j],w[j]-.4*gradient)
assert isclose(loss(w),.125) and isclose(loss(next_w),.0625)
for weights in [w,next_w]:
    for x,z,y in rows:
        assert (score(x,z,weights)>.5)==y
        assert score(x,z,weights)==score(x,-z,(weights[0],-weights[1]))
assert isclose(score(2,3,next_w),.9)
`;
execFileSync('python3',['-I','-'],{input:[...code,check].join('\n\n'),timeout:15000});
console.log('Bridge D passed five displayed Python functions, paired estimates, 255 token sequences and a finite-difference decoder check.');
