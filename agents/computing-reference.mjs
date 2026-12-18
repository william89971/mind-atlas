// Native Python/NumPy cross-check for the three 015 investigations.
// Optional development check. No native environment is needed by the learner.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import '../game/study/reading-list.js';
import '../game/study/python-path.js';

const cells = {};
for (const [id, school] of Object.entries({incidence:'economics', equilibrium:'strategy', coverage:'mathematics'})) {
  const d = PythonPath[id];
  assert.equal(d.school, school);
  assert.equal(new URL(CourseReadings[d.ref][1]).protocol, 'https:');
  assert.equal(d.code.length, 3);
  cells[id] = d.code;
}
const reference = `
import json, sys, math, numpy as np
from itertools import product
from fractions import Fraction as F
from contextlib import redirect_stdout
from io import StringIO
cells = json.load(sys.stdin)
print(sys.version.split()[0], 'NumPy', np.__version__)

def run(key, edit=lambda s:s):
    with redirect_stdout(StringIO()) as buf:
        for i in range(1, 4):
            ns = {}
            exec(edit(chr(10).join(cells[key][:i])), ns)
    return ns

# Independently add buyer and seller triangles, receipts and pollution.
for harm,step,best in [(10,5,[10]), (15,10,[10,20]), (15,5,[15])]:
    a=run('incidence', lambda s:s.replace('harm = 10', f'harm = {harm}').replace('51, 5', f'51, {step}'))
    fees = a['fee']
    assert fees.tolist()==list(range(0,51,step))
    for t,q,p,b,w in zip(fees,a['q'],a['buyer'],a['seller'],a['surplus']):
        if t>=40:
            assert q==0 and math.isnan(p) and math.isnan(b) and w==0
        else:
            assert p==44-3*q and b==4+2*q and p-b==t
            assert w==(44-p)*q/2+(b-4)*q/2+(t-harm)*q
    assert fees[a['surplus']==max(a['surplus'])].tolist()==best
print('Market passed including the no-trade boundary and restricted policy tie.')

a=run('equilibrium')
for high in (F(1,2), F(3,4)):
    probs = (1-high,high)
    a['prob'] = np.array(probs,dtype=float)
    surviving = []
    for policy in product(range(2),range(4)):
        def payout(value,bid):
            return sum(p*(value-bid) for p,b in zip(probs,policy)
                       for coin in (0,1) if bid>b or (bid==b and coin))/2
        regrets=[]
        for v,b in zip((1,3),policy):
            scores=[payout(v,k) for k in range(v+1)]
            assert a['returns'](v,policy).tolist()==scores
            regrets.append(max(scores)-scores[b])
        assert a['regrets'](policy)==regrets
        if max(regrets)==0:
            surviving.append(policy)
    assert surviving==([(0,1),(1,1),(1,2)] if high==F(1,2) else [(0,1),(0,2),(1,1),(1,2)])
    if high==F(3,4):
        for policy,price in zip(surviving,(F(15,16),F(15,8),1,F(31,16))):
            revenue = loss = 0
            for i,j in product(range(2),repeat=2):
                weight=probs[i]*probs[j]
                revenue+=weight*max(policy[i],policy[j])
                if i!=j and policy[i]==policy[j]:
                    loss+=weight/2
            assert revenue==price and loss==(F(3,16) if policy==(1,1) else 0)
print('Two priors, every type-specific bid and policy, equilibrium revenue and allocation checks passed.')

for g,m,seed in [(12,7,915),(28,3,372),(84,1,614)]:
    a=run('coverage',lambda s:s.replace('12, 7',f'{g}, {m}').replace('915',str(seed)))
    table = a['table']
    assert table.shape==(5,2)
    assert table[0,0]==table[0,1]
    if m==1:
        assert np.array_equal(table[:,0],table[:,1])
    for r,(naive,adjusted) in zip((0,.25,.5,.75,1),table):
        # Explicitly sum every covariance block; known normal law as oracle.
        covariance = np.full((m,m),r,dtype=float)
        np.fill_diagonal(covariance,1)
        se = math.sqrt(g*covariance.sum())/(g*m)
        for radius,estimate in [(1.96/math.sqrt(g*m),naive),(1.96*se,adjusted)]:
            target=math.erf(radius/(se*math.sqrt(2)))
            tolerance=5*math.sqrt(target*(1-target)/a['R'])
            assert abs(estimate-target)<tolerance, (g,m,r,target,estimate)
    print('Coverage checks passed for',g,'x',m,'at five correlations. Naive/adjusted at .5:',table[2])
`;
process.stdout.write(execFileSync('python3',['-c',reference],{
  input:JSON.stringify(cells), env:{...process.env,OPENBLAS_NUM_THREADS:'1'}
}));
