// Three editable cells per investigation. The problem belongs in a fresh implementation.
globalThis.PythonPath={
  samples:{
    name:'01 · Read a reaction time',
    lesson:['A name is a handle for a value. Run from the top. Python evaluates the right side of = before binding the name on the left. So total = total + 1 reads the old value first. A comment after # documents your intent. print shows a value. Arithmetic uses * for multiply and / for divide. The units live in your reasoning, so include them in names.',
    'A list keeps observations in order in square brackets. Positions start at zero. Times [300, 500] have sum 800 ms and arithmetic mean 800/2 = 400 ms. Giving each trial equal weight makes a long delay influential. Sorting would lose the time order. To graph a sequence here, print a short list of plain numbers. Horizontal position follows list order.',
    'Try changing only the final observation. Trace which printed lines must change first. A mean summarizes the sample. It cannot tell you if a pause was motor, perceptual or technical.'],
    predict:'Before running, predict the units of the last result and how replacing 700 by 400 changes it.',
    code:[`times_ms = [300, 500, 700]
print(times_ms[0])`,`total = sum(times_ms)
count = len(times_ms)
print(total, count)`,`print(times_ms)
print("Seconds", total / count / 1000)`],
    assignment:'Replace the example with four new times. Without sum, calculate the mean in seconds and the contrast of last minus first. Reverse the order and explain the invariant.',
    debug:'If the mean is in hundreds of seconds, trace ms → s. Divide by 1000 exactly once. Check a list of two equal 250 ms times.',
    check:'Two 250 ms observations must average .25 s. Reversal preserves the mean and negates the endpoint difference.',
    ref:'mit14',focus:'Lecture 5 · lists. Predict whether assigning another name copies a list. Try changing its first item through that name.'},
  selectrt:{
    name:'02 · Decide which trials to keep',
    lesson:['A written policy must become an executable rule. for t in times assigns each successive time to t. A colon opens an indented block. The comparisons <= and < include or exclude equality respectively. In Python, low <= t < high means both conditions must hold. An if runs its block only for a true condition. else handles the remaining cases.',
    'Start with an empty list. append changes that list in place. After each pass it must contain exactly the eligible times seen so far. This fact, called a loop invariant, is stronger than matching one final mean. Predict the list after each iteration on paper. A condition inside an expression chooses between two values, so an empty list need never cause division by zero.',
    'Here 200 and 900 ms are invented analysis boundaries. Set rules before comparing groups. A rule that removes more slow trials in one condition changes who or what your result represents. Report the counts and check sensitivity.'],
    predict:'Trace 199, 200 and 900 by hand. What fails if kept is created inside the loop?',
    code:[`times = [199, 200, 350, 450, 900]
kept = []`,`for t in times:
    if 200 <= t < 900:
        kept.append(t)
    else:
        print("Excluded", t)`,`print(kept)
print("Eligible", len(kept))
print(sum(kept) / len(kept) if kept else None)`],
    assignment:'Implement two groups, with a count and mean for each. Include a boundary and an all-excluded group. Change only the upper inequality and report how much your conclusion depends on it.',
    debug:'Print t and kept at the end of each pass. A one-item list after several eligible times suggests a reset or replacement inside the loop.',
    check:'Here 200 enters but 900 does not. Including 900 increases the count from 3 to 4. An empty group has no sample mean. Returning zero would invent evidence.',
    ref:'py14',focus:'Sections 4.1–4.3. Before reading, guess whether range(2,5) includes 5. Use it to print three trial numbers.'},
  contracts:{
    name:'03 · Design and test a function',
    lesson:['A function bundles an operation under a name. def introduces a recipe. Calling it binds arguments to local names in order. return stops the call and passes back a value that another expression can use. A print alone would show the value but pass back None. Check arguments before arithmetic.',
    'Suppose 4 signals occur and a listener detects 3. The hit rate is 3/4. It estimates detection given a signal. Dividing by all trials, including silent ones, answers a different question. When no signal occurs the rate is undefined. None records this case without confusing it with zero success.',
    'Write a contract before coding. Here counts are assumed integers. For invalid order raise an exception, a named failure that stops the calculation. A test uses == to compare and assert to stop on false. Read the final error line first, then isolate the smallest failing input. Try changing <= to <. Which test catches it?'],
    predict:'What must differ between rate(0,0) and rate(0,2)?',
    code:[`def rate(hits, signals):
    if not 0 <= hits <= signals:
        raise ValueError("check count order")
    if signals == 0:
        return None
    return hits / signals`,`assert rate(0, 0) is None
assert rate(0, 2) == 0
assert rate(3, 3) == 1`,`print([rate(i, 4) for i in range(5)]) # collect one output per i
print("Rate", rate(3, 4))`],
    assignment:'Write a new function returning precision, the fraction of alarms that are true. Take hits and false alarms as inputs. Test no alarms, only false alarms, only hits and an invalid negative. Explain why high hit rate can coexist with low precision.',
    debug:'A failed assertion identifies a broken contract. Print the returned value beside its inputs. Check the empty denominator before computing the ratio.',
    check:'With 3 hits, 1 miss and 9 false alarms the hit rate is .75 and precision is .25. Guard negative counts and the empty sum separately.',
    ref:'py14',focus:'Section 4.8 · defining functions. Predict what happens without return, then test with a nested call.'},
  tally:{
    name:'04 · Build a transition counter',
    lesson:['For a toy stream of syllables, estimate how often ba is followed by each possible next token. A token is one observed item. Quotes mark text, split() breaks on whitespace. The final token has no next observation. For four tokens there are three adjacent pairs. range(n) yields indices from 0 through n−1.',
    'A dictionary maps a key to a value, here a follower to its count. Empty braces make an empty mapping. get(key, 0) returns zero for a missing key. Each update reads one old count and replaces it with one more. In ba di ba go ba, only two ba tokens have followers. One di and one go give .5 each. A common mistake divides by three.',
    'An algorithm is a repeatable procedure on inputs. This one makes one pass through the pairs and stores one count per distinct follower. With average constant-time dictionary operations, doubling the stream roughly doubles the update work. Rechecking the entire stream once per distinct follower can cost much more. The tokenization and training sample constrain what these frequencies mean.'],
    predict:'How many eligible ba tokens are present? What would adding a final di do?',
    code:[`tokens = "ba di ba go ba di ba".split()
counts = {}`,`for i in range(len(tokens) - 1):
    if tokens[i] == "ba":
        follower = tokens[i+1]
        counts[follower] = counts.get(follower, 0) + 1`,`print(list(counts.values()))
print("Transitions", counts, sum(counts.values()))`],
    assignment:'Make the cue an argument. Return a dictionary of conditional proportions. Test a missing cue and a final cue. Hold out a new stream, forecast the most frequent follower and compare with always guessing the most common token.',
    debug:'If i+1 falls outside the stream, list the valid left positions. If every count is one, inspect the right side of the update before assigning.',
    check:'ba → di occurs twice in three eligible transitions. For di → ba both eligible transitions end in ba. An empty map can signal no evidence. A tie rule must be chosen before testing.',
    ref:'pydata14',focus:'Section 5.5 · dictionaries. Predict which keys survive a repeated assignment. Rewrite an update without get.'},
  arrays:{
    name:'05 · Build a model of learning',
    lesson:['Import makes a library available. NumPy arrays carry a shape and an element type. A vector has one axis. Subtracting two same-shape vectors pairs corresponding entries. Multiplication by a scalar applies it everywhere. **2 squares each element. This differs from Python lists where * 2 repeats a sequence.',
    'A model starts at prediction p = 0. For outcome y update p to p + α(y−p). At α = .5 a first success moves prediction halfway to 1. A following zero halves it. Each new prediction needs the previous state, so keep a loop for this recurrence. Store predictions before updating. Comparing after updating would let an outcome predict itself.',
    'Mean squared error adds squared prediction misses and divides by their count. Squaring prevents sign cancellation but emphasizes large misses. Compare against predicting a fixed .5. A low error on a hand-picked sequence cannot establish a biological mechanism. Print a numeric list to inspect when the model, not just its average, fails.'],
    predict:'What are the first three predictions? What changes if α is zero?',
    code:[`import numpy as np
y = np.array([1, 0, 1, 1, 0])
print(y.shape)`,`p = 0
before = []
for target in y:
    before.append(float(p))
    p = p + .5 * (target - p)`,`print(before)
errors = y - np.array(before)
print("Loss", np.mean(errors**2))`],
    assignment:'Write predict(outcomes, alpha). Choose between .2 and .8 using only the first four of eight new trials. Freeze that choice. Report its last-four loss against .5 and explain whether resetting the state at the split would change the question.',
    debug:'Check lengths and print the first prediction. A nonzero first prediction means a label has leaked or initialization changed.',
    check:'The starter trace begins 0, .5, .25. At α = 1 the previous outcome is the next prediction. A reset evaluates a new sequence rather than continuation.',
    ref:'npb14',focus:'Basic array operations. Guess how doubling a vector differs from doubling a list, then compare.'},
  areas:{
    name:'06 · Measure integration error',
    need:'integral',
    lesson:['Finish the rates course through accumulation first. A counter has expected rate r(t) = 2 + 3t² events/s over two seconds. The exact primitive 2t + t³ gives 12 events. For a panel from time l to time r the straight chord has average height equal to the mean of the two endpoint rates. Multiply by elapsed seconds to get its area.',
    'linspace gives n+1 points including both endpoints. Slicing with [:-1] drops the last point and [1:] drops the first. Corresponding entries now mark neighboring endpoints. Multiplying their mean height by their width and summing gives a piecewise linear integral. Increasing convex traces sit below these chords. The first two unit panels have areas 3.5 and 9.5.',
    'On a panel of width h starting at x, the quadratic term contributes an exact integral 3x²h + 3xh² + h³. Its chord contributes 3x²h + 3xh² + 1.5h³. Across n equal panels the excess is n h³/2 = 4/n². Predict how doubling n changes this bias. This derivation assumes exact model values. Noise in measured heights is a separate issue.'],
    predict:'At four panels what excess do you expect? Would randomizing the time order preserve it?',
    code:[`import numpy as np
def estimate(n):
    t = np.linspace(0, 2, n+1)
    y = 2 + 3*t**2
    return np.trapezoid(y, x=t)`,`errors = []
for n in [2, 4, 8, 16]:
    errors.append(float(estimate(n) - 12))`,`print(errors)
print("Ratio", errors[0]/errors[1])`],
    assignment:'Replace the library call with two algorithms, left rectangles and endpoint averaging. Validate both on a constant, then graph absolute errors for r = 1 + 6t² on [0,1]. Derive a bound, compare convergence rates and explain why a finite sample alone cannot certify your curve.',
    debug:'Inspect the number of widths. n samples make n−1 panels. Check that heights have rate units, widths have seconds and the order follows time.',
    check:'Exact count 3. At n = 2 the left sum is 1.75 and chord sum 3.25. For this increasing rate, right minus left is 6/n. Doubling panels quarters chord error. Compare against a hand calculation before trusting a graph.',
    ref:'np14',focus:'Examples with x. Predict the sign after reversing both arrays. Explain why an implementation should not silently sort times.'},
  grades:{
    name:'07 · Audit a longitudinal comparison',
    need:'paired',source:'Empirical · Paulo Cortez, Student Performance, UCI doi:10.24432/C5TG7T · CC BY 4.0. Portuguese course only. Aggregated grade triples with counts. Other fields removed.',
    lesson:['A longitudinal comparison follows the same observational units over time. Here the units are student records from two Portuguese schools. G1 and G2 are earlier period grades, G3 the final grade, all on a 0–20 scale. Our target is the mean recorded difference G3 minus G1 in these records. A difference in grades need not measure learning. For instance, scoring difficulty or the use of earlier grades in the final score could matter.',
    'Read each row as first, second, final, frequency. A triple with frequency 3 stands for three records. Transpose (.T) turns columns into vectors. repeat copies each difference its specified number of times. In a toy table differences 2 and −1 have counts 1 and 3. The record mean is (2−3)/4 = −.25. Ignoring counts gives +.5. Never interpret the sorted row order as a time series.',
    'Measure spread by subtracting the mean, squaring the deviations, summing, dividing by n−1 and taking a square root. This is sample standard deviation in grade points. Under independent identical sampling, estimating the mean uses one degree of freedom because deviations sum to zero. Shared schools and possible dependence make an independent sampling interval hard to defend. Report the descriptive result. A histogram counts records in each interval. Here each plotted bin represents one integer difference from −20 to +20.',
    'Retain recorded zeros first. Filtering to final grades above zero selects by outcome. Treat it as a sensitivity exercise. The file alone cannot tell us that every zero represents absence. Compare the populations before explaining the difference. No intervention was assigned. An untreated trajectory under the same conditions is missing.'],
    predict:'Write a dated analysis plan. Specify population, scale comparability, zero rule, contrast and a rival explanation. Which conclusions would remain unsupported even if all records improved?',
    code:[`import json, numpy as np
rows = json.loads(atlas_json)["records"][0]["rows"]
first, middle, final, freq = np.array(rows).T
d = np.repeat(final-first, freq)`,`print(np.bincount(d + 20, minlength=41).tolist())
print("N, mean, SD", len(d), d.mean(), d.std(ddof=1))`,`mask = final > 0
alt = np.repeat((final-first)[mask], freq[mask])
print("Sensitivity", len(alt), alt.mean())`],
    assignment:'Write a reproducible research brief. Verify the original mean by weighted sums without repeat. Compare G2−G1 and G3−G2 and prove their means add to yours on a common sample. State selection, clustering, scale and privacy limits. Propose a prospective comparison with consent, retention checks, baseline balance, outcome masking and a plan for missing outcomes. Export code with the exact question, attribution, results and a claim you would withdraw.',
    debug:'Check that frequencies total 649 and differences stay within ±20. Filtering before repeat requires the same mask for values and weights. Record counts separately for both analyses.',
    check:'649 records, mean change about +.507 points and sample SD 1.821. Excluding final zeros leaves 634 records and +.686. A complete audit explains selection and uncertainty, keeps the sign and units, cites the archive and limits inference to recorded grades. No claim about teaching effects follows.',
    ref:'uci14',focus:'Variable table and dataset notes. Before reading, define the target measure. Afterward distinguish predicting a final grade with earlier scores from estimating an intervention effect.'}
};
