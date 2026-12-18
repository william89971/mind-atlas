// Original constructed examples. Preserve the meaning and order of form v1.
Object.assign(globalThis.Advanced ||= {},{
  economics:{
    title:'From a household budget to a river tax',
    needs:['functions','slope','integral','valuation','gradient'],
    stages:[
      {
        title:'Buy minutes or books?',
        teach:'A utility function ranks bundles. Its level need have no interpersonal meaning. Suppose x hours of study space and y books are divisible and nonnegative. A household prefers more of either good at any positive bundle. With positive prices p and r and income I, the budget is px + ry ≤ I. Every point on the frontier spends exactly I. For utility √(xy), maximize xy because the square root preserves order. Substitute y = (I − px)/r. Completing the square gives xy = I²/(4pr) − (p/r)(x − I/(2p))². Every deviation loses value, proving a global optimum at x = I/(2p), y = I/(2r).',
        example:'In this invented market, £60 at £5 per hour and £3 per book buys six hours and ten books at the optimum. One hour costs 5/3 books. At the optimum the ratio y/x equals that opportunity cost. With indivisible books you would have to check feasible neighboring bundles.',
        problem:'The reading room charges a compulsory £9 admission fee before an hourly rate of £6. With £99 in hand, books at £2 and the same preferences, how many hours should a visitor buy? Assume the only alternative to entry is no hours.',
        answer:7.5,unit:'hours',
        hint:'First ask how much remains after the fixed fee. Compare with the utility of a bundle containing zero hours.',
        solution:'Spending money after entry is £90. Half buys hours, so 45/6 = 7.5. The other £45 buys 22.5 books. Utility is positive while refusing entry gives zero under this particular preference.'
      },
      {
        title:'When tangency has no answer',
        teach:'One more unit of x displaces p/r units of y when all money is spent. For linear utility ax + by with a and b positive, that trade changes utility by a − bp/r. If the change is positive spend everything on x. If negative choose only y. At equality every bundle on the frontier ties. An interior tangency equation can miss both endpoint choices and multiplicity.',
        example:'In this invented case, a researcher values a transcription hour at four units and a captioning hour at three. Prices are £8 and £5. A pound buys .5 versus .6 units of utility. With no minimums or capacity limits, all money goes to captioning.',
        problem:'Two services yield 6x + 4y. They cost £9 and £6 per hour, with budget £54. Characterize every optimum. Then introduce a two-hour maximum on y and cut its price to £4. Find the new bundle and explain why a price-only rule fails.',
        answer:null,unit:'',
        hint:'Compare marginal value per pound, then draw the capped segment. Is there any gain from leaving money unspent?',
        solution:'Initially both ratios equal 2/3. Every nonnegative point on 9x + 6y = 54 ties. With the discount y yields one unit per pound and should be bought up to the cap. Spend £8 on two hours of y and £46 on 46/9 hours of x. A rule assigning everything to y is infeasible.'
      },
      {
        title:'Keep a living standard fixed',
        teach:'A price rise changes both relative prices and purchasing power. To separate them, find the minimum expenditure sustaining old utility u at the new prices. For √(xy) the target requires xy ≥ u². Since (√(px) − √(ry))² ≥ 0, expenditure px + ry is at least 2u√(pr). Equal spending attains it. Compare the old optimum with this compensated bundle to isolate substitution, then compare the compensated and actual new bundles to isolate the income component.',
        example:'With £80 and both prices £2 the original bundle (20,20) gives u = 20. If p rises to £8 while r stays £2, preserving u costs £160 and yields (10,40). At the old income the new bundle is (5,20). The decline in x splits into −10 from substitution and −5 from reduced purchasing power.',
        problem:'Start at income £72 and prices £3 and £3. Only the first price rises, to £12. How much extra money at the new prices restores the original utility? Report the transfer alone.',
        answer:72,unit:'pounds',
        hint:'Recover the old bundle first. Price the cheapest bundle yielding that same satisfaction at the new relative prices.',
        solution:'Originally the household buys (12,12), so u = 12. Minimum expenditure becomes 2 × 12 × √36 = £144, attained at (6,24). The additional £72 restores utility. Buying the old bundle instead would cost £180.'
      },
      {
        title:'Operate at a loss?',
        teach:'A price taker treats market price P as fixed. Marginal cost is the derivative of total cost with respect to output. Suppose producing q ≥ 0 units per day costs F + cq + bq² pounds per day, with b positive. An unavoidable daily fee F remains even during shutdown. Profit changes at rate P − c − 2bq and curves down. Optimal output is max(0,(P − c)/(2b)). Operating can beat shutdown while still losing money. When the fee becomes avoidable on exit, compare the best operating profit to zero instead.',
        example:'With P = 14, c = 4, b = 1 and F = 30, best output is five. Revenue 70 minus cost 75 gives −5. Shutdown loses 30. Before signing a new agreement, exit would avoid the loss if prices and alternatives are unchanged.',
        problem:'A second firm has daily cost 18 + 3q + 2q². At what unit price is its best operating profit exactly zero if the £18 fee is avoidable only by exiting?',
        answer:15,unit:'pounds per unit',
        hint:'Set operating profit to zero at the optimum, using price equal to marginal cost. Check that the proposed quantity is positive.',
        solution:'At positive output P = 3 + 4q. Substitution into profit gives 2q² − 18. The feasible zero is q = 3, requiring P = 15. At that price continuing and exiting tie in the long run.'
      },
      {
        title:'Two firms choose quantities',
        teach:'Two firms simultaneously choose nonnegative outputs x and y. Both receive price A − B(x + y) with B positive. Marginal cost c is constant. Take amounts per day, with money in pounds and a positive slope magnitude B. A tax t per unit reduces the first firm’s profit to (A − c − t − By)x − Bx². Its best response is max(0,(A − c − t − By)/(2B)). Exchange x and y for the rival. At an interior equilibrium subtracting the two first-order equations gives x = y, so each supplies (A − c − t)/(3B). If A ≤ c + t both produce zero. These are assumptions about strategic timing and price formation.',
        example:'Let A = 42, B = 2 and c = 6, with zero tax. Each firm chooses six, total output is twelve and price is 18. Holding the other at six, a move to seven gives profit (16 − 6) × 7 = 70, below 72. The negative quadratic coefficient rules out all other profitable deviations too.',
        problem:'Under demand 54 − 2Q, constant marginal cost 9 and a tax of 3 per unit, how much more would a competitive industry supply in total than two identical simultaneous quantity setters?',
        answer:7,unit:'units per day',
        hint:'For competition equate buyer price to marginal cost plus tax. For strategic supply, include both firms before taking the difference.',
        solution:'Competitive output is (54 − 12)/2 = 21. Each strategic firm produces (54 − 12)/6 = 7. The two together produce 14, leaving a gap of seven units per day.'
      },
      {
        title:'Correct two distortions with one instrument',
        teach:'Suppose marginal harm h is constant per unit. Consumer surplus is willingness to pay minus actual spending. Count profits, consumer surplus and tax revenue equally and subtract damage. With linear inverse demand A − BQ and constant marginal cost c, net surplus is the area below demand minus production cost and damage, (A − c − h)Q − BQ²/2. The nonnegative optimum is max(0,(A − c − h)/B). Competition reaches it with tax h. Two quantity setters already restrict output. For a positive target, solve 2(A − c − t)/(3B) = (A − c − h)/B. This gives t = (3h − A + c)/2. A negative answer is a subsidy. Financing, measurement error or restrictions on instruments may change the recommendation.',
        example:'For A = 36, B = 1, c = 6 and h = 8, efficient Q is 22. Untaxed strategic output is 20. A positive tax pushes Q further below the target. A subsidy of three per unit reaches it if lump-sum financing is available.',
        problem:'For A = 50, B = 2, c = 8 and h = 16, find the tax that decentralizes efficient output under simultaneous two-firm competition. Give the signed tax in pounds per unit.',
        answer:3,unit:'pounds per unit',
        hint:'Derive the target from net gains and then work backward through the joint supply rule.',
        solution:'Net marginal gains vanish at Q = 13. Under strategic supply Q = (42 − t)/3. Thus 42 − t = 39 and t = 3. The full damage tax of 16 would undershoot the target.'
      }
    ],
    project:'Submit a reproducible policy memorandum for a constructed river economy with price 68 − 2Q and two identical firms of marginal cost 8. Analyze low and high constant marginal harms of 10 and 30 pounds. Derive the efficient quantity, competitive and strategic quantities without a tax and the welfare ranking of no tax, a full damage tax and your preferred nonnegative strategic tax. Graph or tabulate the best responses and test at least one unilateral deviation. State the implied revenue and propose a rebate. Then defend a choice when the two harms are equally probable and the rate must be set in advance.',
    rubric:'Require derivations, consistent units and explicit distributional weights. Low harm makes the efficient quantity 25, above untaxed duopoly output 20. High harm makes it 15. Distinguish the unconstrained instrument from the nonnegative one, account for lost trade and avoid double counting revenue. With equal probabilities and risk-neutral welfare, mean harm is 20 so zero tax reaches the expected optimum among fixed rates. Compare a precautionary alternative and specify evidence that would change the choice.',
    defense:'In an invented case a regulator observes price 32 and total output 12 on demand 56 − 2Q under zero tax. Find a marginal cost compatible with competitive behavior and a different one compatible with symmetric two-firm quantity choice. For each, derive the efficient output and implementing tax at constant marginal harm 8. Defend the data you would seek before legislating.',
    standard:'Price takers imply cost 32, efficient output 8 and tax 8. Two quantity setters imply cost 20, efficient output 14 and tax −6. Under a nonnegative constraint choose zero in the latter case. Require a demonstration that price and quantity alone cannot distinguish the models, a substantive account of subsidy finance and evidence about costs, conduct or exogenous demand shifts.',
    sources:[
      ['Jonathan Gruber · MIT 14.01 problem sets','https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/lists/problem-sets/','Before checking solutions, solve set 1 problem 3 on utility, set 3 problem 3 on aggregate supply and set 5 problem 3 on Cournot competition. Identify which price each decision maker takes as fixed.'],
      ['MIT 14.01 · Lecture 24, Externalities','https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/resources/lec-24-externalities/','Predict when a damage tax implements efficiency. Watch the corrective taxation segment or read its transcript. Revisit the steel example with market power and explain which step changes.']
    ]
  },
  mathematics:{
    title:'How much trust should a measurement get?',
    needs:['slope','tangent','dotread','gradient','paired','resampling'],
    stages:[
      {
        title:'Prove a slope by controlling its error',
        teach:'A derivative controls the slope error for every sufficiently small nonzero step h. To prove the slope of f at a is L, take any positive tolerance ε. Find a positive distance δ such that 0 < |h| < δ implies |(f(a+h) − f(a))/h − L| < ε. The order matters. The tolerance comes first. The distance can depend on the tolerance and on a, but must work for every qualifying h. A graph of sampled points cannot make this guarantee.',
        example:'For f(x) = x² the difference quotient is 2a + h for h ≠ 0. After subtracting 2a its absolute error is |h|. Setting δ = ε works at every a, including a = 0. The exclusion of zero permits canceling h.',
        problem:'Prove that the derivative of f(x) = x³ at a = 2 is 12 using the tolerance definition. Give an explicit δ that works on both sides and explain why substituting h = 0 at the outset would fail.',
        answer:null,unit:'',
        hint:'Expand the cube, cancel h, then temporarily restrict |h| below one so the quadratic error can be bounded by a multiple of |h|.',
        solution:'The quotient is 12 + 6h + h². For |h| < 1 its error is at most 6|h| + |h|² ≤ 7|h|. Choose δ = min(1,ε/7). Then the error is strictly below ε. The original quotient is undefined at zero. Accept any correctly justified positive distance.'
      },
      {
        title:'Organize local changes in a Jacobian',
        teach:'For a map F with several inputs and outputs, collect the partial derivatives into a matrix J. Row i is the gradient of output i. Column j describes changing only input j. For a differentiable map, now writing x for a vector of inputs, F(x + u) = F(x) + Ju + R(u), where the size of the remainder divided by the length of u tends to zero. For a smooth scalar function g applied afterward, the first-order changes compose as the row gradient of g times J times u. This is the multivariable chain rule.',
        example:'For F(x,y) = (x² + y, xy) at (2,3), the rows are (4,1) and (3,2). A displacement (.1,−.2) predicts changes (.2,−.1). The exact changes are (.21,−.12). The missing terms are the square of the x displacement and the product of both displacements. Halving the step quarters both errors.',
        problem:'Use the same F at (1,4). A downstream score is twice the first output minus the second. Find its instantaneous rate along x = 1 + 3t and y = 4 − t at t = 0.',
        answer:-1,unit:'score units per time unit',
        hint:'Apply each row of the Jacobian to the input velocity first. Keep the velocity length because t measures time.',
        solution:'The rows are (2,1) and (4,1). Multiplying by (3,−1) gives rates 5 and 11, so the score changes at 2 × 5 − 11 = −1. A direct expansion gives the same linear term.'
      },
      {
        title:'A stationary point can be a saddle',
        teach:'A stationary point is a point where every partial derivative vanishes. At an unconstrained differentiable minimum every directional slope vanishes. The Hessian H contains the second partial derivatives. For a quadratic f and displacement u, the exact change is the dot product of the gradient and u plus ½uᵀHu. The superscript T turns a column into a row. If uᵀHu is positive for every nonzero u, a stationary point uniquely minimizes this quadratic. If its sign differs by direction, the point is a saddle. A zero second-order change may require examining higher terms in a nonquadratic function.',
        example:'For f = 2x² + 2xy + y² the origin has zero gradient and f = x² + (x + y)². The sum is positive except at the origin. In contrast x² − y² rises along the x axis and falls along the y axis.',
        problem:'A colleague claims positive diagonal entries in a Hessian suffice for a minimum. Test this with f = x² + 4xy + y² at the origin. Exhibit two directions and explain what a coordinate-by-coordinate search misses.',
        answer:null,unit:'',
        hint:'Move along the two diagonals of the plane. What sign does the cross term have in each?',
        solution:'The second derivatives on the diagonal are both 2. Along (t,t) the value is 6t². Along (t,−t) it is −2t². Every neighborhood contains an improvement and a deterioration despite positive curvature on both coordinate axes. A search taking one coordinate at a time could stall at zero.'
      },
      {
        title:'Optimize on a constraint',
        teach:'Minimize a smooth cost f(x,y) subject to a smooth equation g(x,y) = b. Along every feasible smooth path the derivative of g is zero, so feasible velocities are perpendicular to its gradient. At a regular interior optimum the derivative of f vanishes in every tangent direction too. When the gradient of g is nonzero this forces the two gradients to be parallel, giving ∇f = λ∇g. This identifies candidates. Check endpoints, feasibility and curvature separately.',
        example:'Minimize x² + 4y² for x + y = 10. The equations 2x = λ = 8y imply x = 4y, giving (8,2). Substituting y = 10 − x into the objective gives 5(x − 8)² + 80, proving global minimality. A cap x ≤ 6 would instead put the minimum at x = 6.',
        problem:'Minimize 3x² + y² subject to 2x + y = 14 and x,y ≥ 0. Report the minimizing x coordinate.',
        answer:4,unit:'units of x',
        hint:'The two constraint derivatives are unequal. Divide each cost derivative by its corresponding constraint derivative before equating them.',
        solution:'The equations give 6x = 2λ and 2y = λ, hence 3x = 2y. This yields (4,6). The substituted quadratic is 7(x − 4)² + 84, so neither endpoint beats it.'
      },
      {
        title:'Weight correlated instruments',
        teach:'Two readings X,Y estimate the same quantity without bias. Their variances are a,b and covariance c, the expected product of their centered values. A weighted estimate wX + (1 − w)Y still has the right mean. Squaring the centered sum and averaging gives V = aw² + b(1 − w)² + 2cw(1 − w). The coefficient a + b − 2c is the variance of X − Y, so cannot be negative. If positive, completing the square puts the minimum at w = (b − c)/(a + b − 2c). For weights restricted to [0,1], move an outside optimum to the nearest endpoint.',
        example:'Suppose a = 4, b = 9 and c = 1. The weight on X is 8/11. Positive covariance means averaging cancels less noise than it would under independence. With identical instruments a = b = c the denominator vanishes and every weight has the same variance.',
        problem:'For a = 1, b = 4 and c = 1.5, what is the minimum achievable variance when both weights must be nonnegative?',
        answer:1,unit:'squared measurement units',
        hint:'Distinguish the optimal weight from the variance at that weight. Check the boundary before reporting.',
        solution:'The unrestricted weight is (4 − 1.5)/(1 + 4 − 3) = 1.25. On [0,1] the minimum is at w = 1. Its variance equals a = 1. A negative weight on the second instrument would change the feasible set.'
      },
      {
        title:'Keep paired measurements together',
        teach:'A bootstrap repeatedly draws observations with replacement from the empirical distribution and recalculates the statistic. For independently sampled people measured by two instruments, draw entire pairs. This preserves the covariance within a person. If the weight was estimated using the sample, refit it in each resample to represent that extra source of uncertainty. Singular samples need a declared fallback. More resamples refine the calculation for this sample, while more independent people improve the evidence about the population.',
        example:'Two constructed people give (X,Y) = (1,3) and (3,5). With fixed equal weights, their combined readings are 2 and 4. Drawing two people with replacement gives means 2, 3, 3 and 4, equally likely. Their variance is .5, using all four outcomes with divisor four. Drawing each instrument separately would erase their perfect positive association.',
        problem:'Three independent people give pairs (0,8), (4,6), (8,4). Use fixed equal weights. Find the exact variance across all ordered bootstrap means from samples of three people drawn with replacement. Report the variance of the resampling distribution itself.',
        answer:2/9,unit:'squared measurement units',
        hint:'First form one reading per person. Calculate its variance under equal draw probabilities, then use independence of the three draws conditional on the observed sample.',
        solution:'The combined values are 4, 5 and 6. A single draw has variance (1 + 0 + 1)/3 = 2/3. A mean of three independent draws divides this by three, giving 2/9 ≈ .222222. Enumerating the 27 ordered resamples gives the same answer.'
      }
    ],
    project:'Constructed calibration challenge. Six independent specimens with known true value ten give paired readings (8,9), (9,11), (10,8), (10,12), (11,9), (12,11). Estimate the covariance matrix using divisor five and derive the minimum-variance nonnegative weights summing to one. Compare with a single reading and equal weights. Program all 6⁶ ordered paired bootstrap resamples. First keep the weights fixed, then re-estimate them. Use equal weights if the variance of the difference is zero and count such cases. Report both resampling distributions and explain why calibration on the same six specimens cannot prove performance elsewhere.',
    rubric:'Check centering, covariance units, a proof of the constrained minimum and complete enumeration including repeated indices. The observed means are ten, variances 2 and 2.4 and covariance .4. Require an explicit rule for near-singular cases, a comparison on separately simulated or held-out observations and a distinction between resampling uncertainty and bias from common calibration drift.',
    defense:'Two unbiased devices report X and Y with variances 9 and 4 and covariance 5. An engineer allows signed weights but requires they sum to one. Derive the optimum, compare nonnegative weights and explain the effect of a common additive bias of .3. Then derive the Jacobian of the transformation from (X,Y) to (combined estimate, X − Y) for your fixed signed weights and decide whether information has been lost.',
    standard:'With w on X the curvature coefficient is 3, giving w = −1/3 and weight 4/3 on Y. Variance is 11/3 versus 4 at w = 0 under nonnegativity. Both estimates inherit bias .3 and their mean squared errors rise by .09. The Jacobian rows (−1/3,4/3) and (1,−1) have determinant −1, so the linear map is invertible. Require an explanation of why retaining only the combined estimate loses the difference.',
    sources:[
      ['MIT 18.02SC · Part B','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-b-chain-rule-gradient-and-directional-derivatives/','Predict which quantity changes when the path speed doubles. Work through sessions 32–36 on differentials and gradients, then reconstruct the score derivative by composition.'],
      ['MIT 18.02SC · Part C','https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-c-lagrange-multipliers-and-constrained-differentials/','Before sessions 39–40, draw a cost contour touching the feasible line. Afterwards identify where the proof requires a regular constraint.'],
      ['Chris Piech · Correlation','https://chrispiech.github.io/probabilityForComputerScientists/en/part3/correlation/','Predict how correlation affects averaging. Use the covariance identities to derive the variance of a weighted pair.'],
      ['Computational and Inferential Thinking §13.2','https://inferentialthinking.com/chapters/13/2/bootstrap/index.html','Identify the sampling unit before the worked example. Rebuild it with paired records and compare it with separate-column sampling.']
    ]
  }
});
