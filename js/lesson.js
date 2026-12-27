// Made by scripts/web-from-swift.py from the app. Do not edit by hand.
import { Problem, div, range, short, total, rodSum, signed, coefficient, tail, penTail, quadratic, penQuadratic, dollars } from './problem.js'
const step = (line, why) => ({ line, why })
export function prompt(P) { switch (P.k) {
case 'add': { const [a, b] = P.v; return `${a} + ${b}` }
case 'times': { const [a, b] = P.v; return `${a} × ${b}` }
case 'percent': { const [p, whole] = P.v; return `${p}% of ${whole}` }
case 'gcd': { const [a, b] = P.v; return `${a} and ${b}` }
case 'remainder': { const [base, power, prime] = P.v; return `${base}^{${power}} ÷ ${prime}` }
case 'addEquation': { const [x, b] = P.v; return `x + ${b} = ${x + b}` }
case 'linear': { const [a, x, b] = P.v; return `${a}x + ${b} = ${a * x + b}` }
case 'square': { const [half, x] = P.v; return `x^2 + ${2 * half}x = ${x * x + 2 * half * x}` }
case 'system': { const [x, y, a] = P.v; return `x + y = ${x + y}\n${a}x − y = ${signed(a * x - y)}` }
case 'cubic': { const [p, q] = P.v; return `x^3 − ${1 + p + q}x^2 + ${p + q + p * q}x − ${p * q} = 0` }
case 'dot': { const [a, b, x, y] = P.v; return `(${a}, ${b}) · (${x}, ${y})` }
case 'matrixTimes': { const [a, b, c, d, , ] = P.v; return `${a}   ${b}\n${c}   ${d}` }
case 'determinant': { const [a, b, c, d] = P.v; return `${a}   ${b}\n${c}   ${d}` }
case 'bestFit': { const [m, e1, e2, e3] = P.v; return Problem.fitPoints(m, e1, e2, e3).map(($0, $1) => (`(${$1 + 1}, ${$0})`)).join(`, `) }
case 'eigen': { const [a, b] = P.v; return `${a}   ${b}\n${b}   ${a}` }
case 'perimeter': { const [w, h] = P.v; return `Rectangle, ${w} by ${h}` }
case 'angle': { const [a, b] = P.v; return `Triangle, ${a}° and ${b}°` }
case 'right': { const [a, b, ] = P.v; return `Right triangle, ${a} and ${b}` }
case 'box': { const [a, b, c, ] = P.v; return `Box, ${a} by ${b} by ${c}` }
case 'cosine': { const [a, b, ] = P.v; return `Triangle, ${a}, ${b}, 60°` }
case 'readLine': { const [m, b, ] = P.v; return `y = ${coefficient(m)}x${tail(b)}` }
case 'slope': { const [m, x, y, dx] = P.v; return `(${signed(x)}, ${signed(y)})\n(${signed(x + dx)}, ${signed(y + m * dx)})` }
case 'roots': { const [p, q] = P.v; return `y = ${quadratic(-(p + q), p * q)}` }
case 'vertex': { const [h, k] = P.v; return `y = ${quadratic(-2 * h, h * h + k)}` }
case 'sineZeros': { const [k] = P.v; return `y = sin ${k}x` }
case 'limit': { const [a] = P.v; return `(x^2 − ${a * a}) / (x − ${a})` }
case 'derivative': { const [a, b, ] = P.v; return `f(x) = ${coefficient(a)}x^2 + ${coefficient(b)}x` }
case 'integral': { const [a, b] = P.v; return `∫_{0}^{${b}} ${coefficient(a)}x^2 dx` }
case 'chain': { const [a, b, ] = P.v; return `f(x) = (${a}x${tail(b)})^3` }
case 'factorialIntegral': { const [a, n] = P.v; return `∫_{0}^{∞} ${coefficient(a)}x^{${n}}e^{−x} dx` }
case 'constantRate': { const [k, start, ] = P.v; return `y′ = ${k},  y(0) = ${start}` }
case 'linearRate': { const [a, start, ] = P.v; return `y′ = ${2 * a}x,  y(0) = ${start}` }
case 'settle': { const [value, rate] = P.v; return `y′ = ${value * rate} − ${rate}y` }
case 'separable': { const [start, , ] = P.v; return `yy′ = x,  y(0) = ${start}` }
case 'secondOrder': { const [p, q] = P.v; return `y″ − ${p + q}y′ + ${p * q}y = 0` }
case 'betterDeal': { const [n1, each1, n2, each2] = P.v; return `${n1} eggs cost ${dollars(n1 * each1)}. ${n2} eggs cost ${dollars(n2 * each2)}.` }
case 'discount': { const [price, off, extra] = P.v; return `A jacket that costs $${price} is ${off}% off. Your code takes another ${extra}% off the sale price.` }
case 'breakEven': { const [fee, member, guest] = P.v; return `A gym charges $${guest} a visit. Members pay $${fee} once, then $${member} a visit.` }
case 'positiveTest': { const [sick, alarms] = P.v; return `Of 1,000 people, ${sick} have an illness. A test catches all ${sick}, but also flags ${alarms} healthy people.` }
case 'fence': { const [length] = P.v; return `You have ${length} m of fence for a rectangular yard. One side is the house, so it needs no fence.` }
case 'twoSquares': { const [n] = P.v; return `a^2 + b^2 = ${n}` }
case 'necklace': { const [beads, colors] = P.v; return `A ring of ${beads} beads, each one of ${colors} colors. Turning the ring does not make it a different one.` }
case 'sphereTriangle': { const [a, b, c, sphere] = P.v; return `A triangle drawn on a sphere has angles of ${a}°, ${b}° and ${c}°. The whole sphere has an area of ${sphere}.` }
case 'lissajous': { const [a, b] = P.v; return `x = cos ${a}t\ny = cos(${b}t + π/${2 * a})` }
case 'evenMatrix': { const [size, d, r] = P.v; return `A ${size} by ${size} matrix has ${d} all along its diagonal and ${r} everywhere else.` }
case 'residue': { const [power, pole, ] = P.v; return `z^${power} / ((z − ${pole})(z − ${pole + 1}))` }
case 'standingWave': { const [, k] = P.v; return `y″ + λy = 0\ny(0) = y(${k == 1 ? `π` : `π/${k}`}) = 0` }
case 'queue': { const [arrive, serve] = P.v; return `Patients walk in at random, ${arrive} an hour. One doctor can see ${serve} an hour on average, though visits vary at random.` }
} }
export function ask(P) { switch (P.k) {
case 'add': { return `What does it come to?` }
case 'times': { return `What does it come to?` }
case 'percent': { return `What does it come to?` }
case 'gcd': { return `What is the largest number that divides both?` }
case 'remainder': { return `What is the remainder?` }
case 'addEquation': { return `What is x?` }
case 'linear': { return `What is x?` }
case 'system': { return `What is x?` }
case 'square': { return `What is the positive x?` }
case 'cubic': { return `It has three solutions. What is the largest?` }
case 'dot': { return `What is the dot product?` }
case 'matrixTimes': { const [, , , , x, y] = P.v; return `Multiply it by the point (${x}, ${y}). What is the first number of the result?` }
case 'determinant': { return `What is the determinant?` }
case 'bestFit': { return `Fit y = mx to these points by least squares. What is m?` }
case 'eigen': { return `What is the larger eigenvalue?` }
case 'perimeter': { return `How far is it all the way around?` }
case 'angle': { return `What is the third angle, in degrees?` }
case 'right': { return `Those are the two shorter sides. How long is the longest?` }
case 'box': { return `How long is the line from corner to opposite corner?` }
case 'cosine': { return `Two sides and the angle between them. How long is the third side?` }
case 'readLine': { const [, , x] = P.v; return `What is y when x is ${x}?` }
case 'slope': { return `What is the slope of the line through these points?` }
case 'roots': { return `What is the larger x where the curve crosses the x-axis?` }
case 'vertex': { return `What is the lowest value of y?` }
case 'sineZeros': { return `How many times does it cross the x-axis between 0 and 2π, not counting the ends?` }
case 'limit': { const [a] = P.v; return `What does it approach as x gets close to ${a}?` }
case 'derivative': { const [, , x] = P.v; return `What is f′(${x})?` }
case 'chain': { const [, , x] = P.v; return `What is f′(${x})?` }
case 'integral': { return `What is the area?` }
case 'factorialIntegral': { return `What does it equal?` }
case 'constantRate': { const [, , x] = P.v; return `What is y(${x})?` }
case 'linearRate': { const [, , x] = P.v; return `What is y(${x})?` }
case 'separable': { const [, x, ] = P.v; return `What is y(${x})?` }
case 'settle': { return `What value does y settle at?` }
case 'secondOrder': { return `y = e^{rx} solves it for two values of r. What is the larger one?` }
case 'betterDeal': { return `Pick the better deal. How many cents is each egg?` }
case 'discount': { return `How many dollars do you pay?` }
case 'breakEven': { return `At how many visits do both cost the same?` }
case 'positiveTest': { return `You test positive. What is the chance you have it, in percent?` }
case 'fence': { return `What is the largest area you can enclose, in square meters?` }
case 'twoSquares': { return `How many pairs of whole numbers (a, b) work? Negatives and zero count.` }
case 'necklace': { return `How many different rings are there?` }
case 'sphereTriangle': { return `What is the area of the triangle?` }
case 'lissajous': { return `How many times does the curve cross itself?` }
case 'evenMatrix': { return `What is its determinant?` }
case 'residue': { const [, pole, both] = P.v; return `Integrate once counterclockwise around |z| = ${both ? `${pole + 2}` : `${pole}.5`}, then divide by 2πi. What do you get?` }
case 'standingWave': { const [n, ] = P.v; return `Only some λ allow a solution that is not flat. What is number ${n}, counting up from the smallest?` }
case 'queue': { return `How many minutes does the average patient spend there, waiting and being seen?` }
} }
export function steps(P) { switch (P.k) {
case 'twoSquares': { const [n] = P.v; let all = Problem.factors(n), good = all.filter(($0, $1) => ($0.prime % 4 == 1))
            let written = all.map(($0, $1) => ($0.times == 1 ? `${$0.prime}` : `${$0.prime}^${$0.times}`)).join(`×`)
            let list = good.map(($0, $1) => (`${$0.prime}`)).join(` and `)
            return [
                step(`a^2+b^2=${n}`, `These are the grid points that sit exactly on a circle. Counting them is a question about primes.`),
                step(`${n}=${written}`, `Factor it. In the Gaussian integers a + bi, a prime one more than a multiple of 4 splits in two. The others do not.`),
                step(good.map(($0, $1) => (`${$0.prime}: ${$0.times}+1=${$0.times + 1}`)).join(`, `), `Only ${list} ${good.length == 1 ? `splits` : `split`}. Each can share its halves between a + bi and a − bi in one more way than its power.`),
                step(`4×${good.map(($0, $1) => (`${$0.times + 1}`)).join(`×`)}=${P.answer}`, `Four quarter turns, 1, i, −1 and −i, multiply that by 4.`),
            ]
break }
case 'necklace': { const [n, k] = P.v; let fixed = range(1, n + 1).map(($0, $1) => (Problem.power(k, Problem.shared($0, n)))), sum = total(fixed)
            return [
                step(`${k}^${n}=${Problem.power(k, n)}`, `Pinned down, the beads can be colored this many ways. Turning makes many of them the same.`),
                step(fixed.reverse().map(String).join(`+`), `Burnside: for each of the ${n} turns, count the colorings it leaves looking the same. A turn by j links beads into gcd(j, ${n}) loops.`),
                step(`=${sum}`, `Add them up, over the whole group of turns.`),
                step(`${sum}/${n}=${P.answer}`, `Divide by the ${n} turns. The average number left unchanged is the number of different rings.`),
            ]
break }
case 'sphereTriangle': { const [a, b, c, sphere] = P.v; let over = a + b + c - 180
            return [
                step(`${a}°+${b}°+${c}°=${a + b + c}°`, `On a flat page this would be 180°. On a sphere it is always more.`),
                step(`${a + b + c}°-180°=${over}°`, `The extra is the curvature the triangle holds. That is Gauss and Bonnet's theorem.`),
                step(`${over}/720`, `The whole sphere holds 720° of it, spread evenly, so this is the triangle's share.`),
                step(`${sphere}×${over}/720=${P.answer}`, `Take that share of the sphere's area.`),
            ]
break }
case 'lissajous': { const [a, b] = P.v; return [
                step(`x=cos ${a}t, y=cos(${b}t+π/${2 * a})`, `A crossing is two different times at the same place. Both x and y have to match.`),
                step(`(${a}-1)×${b}=${(a - 1) * b}`, `x matches when the times are 1/${a} of a turn apart, or a multiple of it. y then matches by mirroring, ${b} ways each.`),
                step(`${a}×(${b}-1)=${a * (b - 1)}`, `Now the other way round: y by the gap, x by mirroring.`),
                step(`${(a - 1) * b}+${a * (b - 1)}=${P.answer}`, `Nothing is counted twice, because the shift keeps the curve from folding onto itself.`),
            ]
break }
case 'evenMatrix': { const [n, d, r] = P.v; let small = d - r, big = d + (n - 1) * r
            return [
                step(`${small}i+${r}n`, `Split it: ${small} times the identity, plus ${r} times the matrix of all ones. Call them i and n.`),
                step(`λ=${d}+${n - 1}×${r}=${big}`, `The vector of all ones is stretched by a whole row's total.`),
                step(`λ=${d}-${r}=${small}, ${n - 1}×`, `Anything whose entries add to zero is wiped out by the ones, so only ${small} is left. There are ${n - 1} such directions.`),
                step(`${big}×${small}^${n - 1}=${P.answer}`, `A determinant is the product of the eigenvalues. Equally correlated data has exactly this shape.`),
            ]
break }
case 'residue': { const [power, p, both] = P.v; let q = p + 1, atP = Problem.power(p, power), atQ = Problem.power(q, power)
            let first = [
                step(`z=${p}, ${q}`, `Away from these two poles the function is smooth, and smooth parts add nothing around a loop.`),
                step(both ? `${p}<${p + 2}, ${q}<${p + 2}` : `${p}<${p}.5<${q}`, both ? `Both poles are inside the circle.` : `Only ${p} is inside the circle, so ${q} does not count.`),
                step(`z=${p}: ${p}^${power}/(${p}-${q})=-${atP}`, `The residue: cover up z − ${p} and put ${p} into what is left.`),
            ]
            return first.concat(both
                ? [step(`z=${q}: ${q}^${power}/(${q}-${p})=${atQ}`, `The same at the other pole.`),
                   step(`${atQ}-${atP}=${P.answer}`, `Cauchy: the integral over 2πi is the sum of the residues inside.`)]
                : [step(`=-${atP}`, `Cauchy: the integral over 2πi is the sum of the residues inside, and there is just one.`)])
break }
case 'standingWave': { const [n, k] = P.v; let root = n * k
            return [
                step(`y=sin(√λx)`, `Starting from y(0) = 0, a positive λ gives a sine wave. Zero or negative λ only allows the flat line.`),
                step(k == 1 ? `√λπ=nπ` : `√λπ/${k}=nπ`, `It has to be back at zero at the far end, so a whole number n of half waves must fit.`),
                step(k == 1 ? `√λ=n` : `√λ=${k}n`, `So only certain λ work. These are the notes a string of this length can play.`),
                step(`λ=${root}^2=${P.answer}`, `Number ${n} has ${n} half waves.`),
            ]
break }
case 'queue': { const [arrive, serve] = P.v; let gap = serve - arrive, there = arrive / gap
            return [
                step(`${arrive}/${serve}`, `The doctor is busy for this share of the time. Random gaps are why a line forms even with time to spare.`),
                step(`${arrive}/(${serve}-${arrive})=${there}`, `The chance of n people there shrinks by that share each time. Average it and you get ${there} people.`),
                step(`${there}/${arrive}×60=${P.answer}`, `Little's law: people there, divided by people arriving, is time spent. ${P.answer} minutes. ${gap == 1 ? `One more arrival an hour and the line never stops growing.` : `One more arrival an hour makes it ${short(60 / (gap - 1))}.`}`),
            ]
break }
case 'add': { const [a, b] = P.v; let gap = 10 - a % 10
            return [
                step(`${a}+${b}`, `${a} is close to a round number. Use that.`),
                step(`=${a}+${gap}+${b - gap}`, `Take ${gap} from ${b} to fill ${a} up.`),
                step(`=${a + gap}+${b - gap}`, `Now one side is a round ${a + gap}.`),
                step(`=${a + b}`, `Adding to a round number is easy.`),
            ]
break }
case 'times': { const [a, b] = P.v; let o = a - 10
            return [
                step(`${a}×${b}`, `${b} rows of ${a}. How many altogether?`),
                step(`=(10+${o})×${b}`, `${a} is 10 and ${o}, so split every row.`),
                step(`=${10 * b}+${o * b}`, `${b} tens are ${10 * b}, and ${b} × ${o} is ${o * b}.`),
                step(`=${a * b}`, `Pack the small ones into tens and count again.`),
            ]
break }
case 'percent': { const [p, whole] = P.v; let tens = div(p, 10), ten = div(whole, 10)
            if (p % 10 == 0) {
                return [
                    step(`${p}% of ${whole}`, `Find a piece that is easy, then build up.`),
                    step(`10%→${ten}`, `One tenth of ${whole} is ${ten}.`),
                    step(`${tens}×${ten}=${P.answer}`, `${p}% is ${tens} of those pieces.`),
                ]
            }
            return [
                step(`${p}% of ${whole}`, `Find a piece that is easy, then build up.`),
                step(`10%→${ten}`, `One tenth of ${whole} is ${ten}.`),
                step(`5%→${ten / 2}`, `Half of that piece is 5%.`),
                step(`${tens}×${ten}+${ten / 2}=${P.answer}`, `${p}% is ${tens} tens and one 5%.`),
            ]
break }
case 'gcd': { const [a, b] = P.v; let rounds = Problem.euclid(a, b)
            return [step(`${a}, ${b}`, `Draw a rectangle, ${a} by ${b}. Which square tiles fill it exactly?`)].concat(rounds.map((round) => (round.left == 0
                        ? step(`${round.a}=${round.times}×${round.b}`, `Squares of ${round.b} fill the rest with nothing left, so ${round.b} tiles everything.`)
                        : step(`${round.a}=${round.times}×${round.b}+${round.left}`, `Cut off the biggest squares, ${round.b} wide. A strip ${round.left} wide is left.`))))
break }
case 'remainder': { const [base, power, prime] = P.v; let cycle = prime - 1, turns = div(power, cycle), rest = power % cycle
            let small = Problem.power(base, rest)
            return [
                step(`${base}^{${power}}÷${prime}`, `Far too big to multiply out. Remainders repeat, so look for the loop.`),
                step(`${base}^{${cycle}}→1`, `${prime} is prime, so ${base} to the power ${cycle} always leaves 1. That is Fermat's little theorem.`),
                step(`${power}=${turns}×${cycle}+${rest}`, `${turns} whole loops, each leaving 1. Only ${base}^{${rest}} is left over.`),
                step(`${base}^{${rest}}=${small}→${small % prime}`, small < prime ? `${small} is already less than ${prime}.` : `${small} divided by ${prime} leaves ${small % prime}.`),
            ]
break }
case 'addEquation': { const [x, b] = P.v; return [
                step(`x+${b}=${x + b}`, `Both sides are the same length.`),
                step(`x=${x + b}-${b}`, `Take ${b} off both. They still match.`),
                step(`x=${x}`, `What is left is x.`),
            ]
break }
case 'linear': { const [a, x, b] = P.v; return [
                step(`${a}x+${b}=${a * x + b}`, `${a} rods of x and ${b} more match ${a * x + b}.`),
                step(`${a}x=${a * x}`, `Take ${b} off both sides.`),
                step(`x=${x}`, `Share ${a * x} between ${a} rods.`),
            ]
break }
case 'square': { const [h, x] = P.v; let c = x * x + 2 * h * x, side = x + h
            return [
                step(`x^2+${2 * h}x=${c}`, `A square of side x, and ${2 * h} rods of length x. Together they cover ${c}.`),
                step(`x^2+${h}x+${h}x=${c}`, `Move half the rods underneath. Nothing is added.`),
                step(`x^2+${2 * h}x+${h * h}=${c}+${h * h}`, `A corner is missing. It is ${h} by ${h}, so add ${h * h} to both sides.`),
                step(`(x+${h})^2=${side * side}`, `Now it is one whole square of side x + ${h}.`),
                step(`x+${h}=${side}, x=${x}`, `The side is ${side}, so x is ${x}. The other solution, −${side + h}, is a length you cannot draw.`),
            ]
break }
case 'system': { const [x, y, a] = P.v; let s = x + y, t = a * x - y
            return [
                step(`x+y=${s}`, `Each equation is a line. The answer is where they cross.`),
                step(`${a}x-y=${t}`, `One has +y and the other −y, so adding them removes y.`),
                step(`${a + 1}x=${s + t}`, `Add left to left and right to right.`),
                step(`x=${x}`, `Divide by ${a + 1}. The lines do cross there.`),
            ]
break }
case 'cubic': { const [p, q] = P.v; return [
                step(`x^3-${1 + p + q}x^2+${p + q + p * q}x-${p * q}=0`, `Try small numbers first. x = 1 works, so x − 1 is a factor.`),
                step(`(x-1)(${penQuadratic(-(p + q), p * q)})=0`, `Divide it out. A quadratic is left, and you know those.`),
                step(`(x-1)(x-${p})(x-${q})=0`, `${p} and ${q} add to ${p + q} and multiply to ${p * q}.`),
                step(`x=1, ${p}, ${q}`, `Any factor can be zero. The largest is ${q}.`),
            ]
break }
case 'dot': { const [a, b, x, y] = P.v; return [
                step(`(${a}, ${b}), (${x}, ${y})`, `Two lists of numbers. Think of inputs, and how much each one matters.`),
                step(`${a}×${x}+${b}×${y}`, `Multiply the ones that match, first with first and second with second.`),
                step(`=${a * x}+${b * y}=${P.answer}`, `Add them up. One artificial neuron does exactly this.`),
            ]
break }
case 'matrixTimes': { const [a, b, , , x, y] = P.v; return [
                step(`(${a}, ${b}), (${x}, ${y})`, `A matrix moves points. Its top row decides the first number, so that row is all you need.`),
                step(`${a}×${x}+${b}×${y}`, `It is a dot product: the row with the point.`),
                step(`=${a * x}+${b * y}=${P.answer}`, `The point lands ${P.answer} across. A layer of a neural network is many of these at once.`),
            ]
break }
case 'determinant': { const [a, b, c, d] = P.v; return [
                step(`${a}×${d}-${b}×${c}`, `The matrix turns a 1 by 1 square into a slanted one. The determinant is its new area.`),
                step(`=${a * d}-${b * c}`, `Multiply down one diagonal, then the other.`),
                step(`=${P.answer}`, `Every shape grows ${P.answer} times bigger. A zero would mean it was squashed flat.`),
            ]
break }
case 'bestFit': { const [m, e1, e2, e3] = P.v; let y = Problem.fitPoints(m, e1, e2, e3)
            return [
                step(`(1, ${y[0]}), (2, ${y[1]}), (3, ${y[2]})`, `No line y = mx goes through all three. Find the one whose misses, squared, add up to the least.`),
                step(`1×${y[0]}+2×${y[1]}+3×${y[2]}=${14 * m}`, `Dot the x values with the y values.`),
                step(`1×1+2×2+3×3=14`, `Dot the x values with themselves.`),
                step(`m=${14 * m}/14=${m}`, `Divide, and the misses are as small as they can be. This is what training a model means.`),
            ]
break }
case 'eigen': { const [a, b] = P.v; return [
                step(`(${a}-λ)^2-${b}×${b}=0`, `An eigenvalue λ makes this determinant zero. Take λ off the diagonal, then cross-multiply.`),
                step(`(${a}-λ)^2=${b * b}`, `Move ${b * b} across.`),
                step(`${a}-λ=${b}, -${b}`, `A square root goes both ways.`),
                step(`λ=${a - b}, ${a + b}`, `The larger one is ${a + b}, the most this matrix can stretch anything. Finding that direction is how PCA simplifies data.`),
            ]
break }
case 'perimeter': { const [w, h] = P.v; return [
                step(`${w}+${h}+${w}+${h}`, `Walk all four sides.`),
                step(`=2×(${w}+${h})`, `Every side comes in a pair.`),
                step(`=2×${w + h}=${P.answer}`, `Add one pair, then double it.`),
            ]
break }
case 'angle': { const [a, b] = P.v; return [
                step(`${a}°+${b}°+x`, `Tear off the corners of any triangle and they line up.`),
                step(`${a}°+${b}°+x=180°`, `Together they make a straight line, 180°.`),
                step(`x=180°-${a + b}°`, `The two you know use up ${a + b}°.`),
                step(`x=${P.answer}°`, `The rest is the third angle.`),
            ]
break }
case 'right': { const [a, b, c] = P.v; return [
                step(`${a}, ${b}, c`, `Draw a square on each side.`),
                step(`c^2=${a}^2+${b}^2`, `In a right triangle, the two small squares have exactly the area of the big one.`),
                step(`c^2=${a * a}+${b * b}=${c * c}`, `Add the areas.`),
                step(`c=√${c * c}=${c}`, `The side of a square with that area.`),
            ]
break }
case 'box': { const [a, b, c, d] = P.v; let floor = a * a + b * b
            return [
                step(`${a}, ${b}, ${c}`, `The diagonal hides two right triangles.`),
                step(`e^2=${a}^2+${b}^2=${floor}`, `First cross the floor. Leave it squared, you will need it that way.`),
                step(`d^2=${floor}+${c}^2=${d * d}`, `Now climb. The floor line and the height make another right triangle.`),
                step(`d=√${d * d}=${d}`, `Take the root once, at the end.`),
            ]
break }
case 'cosine': { const [a, b, c] = P.v; return [
                step(`${a}, ${b}, 60°`, `No right angle, so Pythagoras needs a correction.`),
                step(`c^2=${a}^2+${b}^2-2×${a}×${b}×cos 60°`, `The law of cosines takes off more the narrower the angle.`),
                step(`c^2=${a * a + b * b}-${a * b}`, `cos 60° is one half, so it cancels the 2.`),
                step(`c=√${c * c}=${c}`, `Take the root.`),
            ]
break }
case 'readLine': { const [m, b, x] = P.v; return [
                step(`y=${coefficient(m)}x${penTail(b)}`, `The line pairs every x with one y.`),
                step(`y=${m}×${x}${penTail(b)}`, `Put ${x} where x is, and go up to the line.`),
                step(`y=${m * x + b}`, `Read across to find y.`),
            ]
break }
case 'slope': { const [m, x, y, dx] = P.v; return [
                step(`(${x}, ${y}), (${x + dx}, ${y + m * dx})`, `Slope is how far up for each step across.`),
                step(`${x}→${x + dx}: ${dx}`, `Go across first: ${dx}.`),
                step(`${y}→${y + m * dx}: ${m * dx}`, m > 0 ? `Then up: ${m * dx}.` : `Then down, so it is negative: ${signed(m * dx)}.`),
                step(`${m * dx}/${dx}=${m}`, `Divide up by across.`),
            ]
break }
case 'roots': { const [p, q] = P.v; return [
                step(`0=${penQuadratic(-(p + q), p * q)}`, `On the x-axis, y is 0.`),
                step(`0=(x${penTail(-p)})(x${penTail(-q)})`, `Find two numbers that add to ${signed(-(p + q))} and multiply to ${signed(p * q)}.`),
                step(`x=${p}, ${q}`, `A product is zero only when one part is. The larger is ${q}.`),
            ]
break }
case 'vertex': { const [h, k] = P.v; return [
                step(`y=${penQuadratic(-2 * h, h * h + k)}`, `Find the bottom of the curve without guessing.`),
                step(`y=(x-${h})^2-${h * h}${penTail(h * h + k)}`, `Complete the square. The −${h * h} pays back what the square added.`),
                step(`y=(x-${h})^2${penTail(k)}`, `A square is never below 0. It reaches 0 at x = ${h}.`),
                step(`y=${k}`, `So the lowest y is ${signed(k)}.`),
            ]
break }
case 'sineZeros': { const [k] = P.v; return [
                step(`y=sin ${k}x`, `Plain sin x is zero at 0, π, 2π and so on.`),
                step(`${k}x=π, 2π, 3π...`, `Now it is zero whenever ${k}x lands on one of those.`),
                step(`x=π/${k}, 2π/${k}...`, `Divide by ${k}. The zeros sit ${k} times closer together.`),
                step(`2×${k}-1=${2 * k - 1}`, `${2 * k} gaps fit before 2π, and between them are ${2 * k - 1} crossings.`),
            ]
break }
case 'limit': { const [a] = P.v; return [
                step(`(x^2-${a * a})/(x-${a})`, `At x = ${a} this is 0/0, a hole. Look at what happens around it.`),
                step(`=(x-${a})(x+${a})/(x-${a})`, `The top is a difference of two squares.`),
                step(`=x+${a}`, `Near the hole, x − ${a} is not zero, so it cancels.`),
                step(`→${a}+${a}=${2 * a}`, `Slide x toward ${a}. The value heads for ${2 * a}.`),
            ]
break }
case 'derivative': { const [a, b, x] = P.v; return [
                step(`f(x)=${coefficient(a)}x^2+${coefficient(b)}x`, `f′ is the slope of the curve at one exact point.`),
                step(`f′(x)=${2 * a}x+${b}`, `x² changes at a rate of 2x, and x at a rate of 1.`),
                step(`f′(${x})=${2 * a}×${x}+${b}`, `Put in the point, x = ${x}.`),
                step(`=${P.answer}`, `The line that just touches the curve there climbs ${P.answer} for every 1 across.`),
            ]
break }
case 'integral': { const [a, b] = P.v; let f = `${coefficient(a)}x^2`
            return [
                step(`∫_{0}^{${b}}${f}dx`, `How much space is under the curve? Three rods leave gaps at the top.`),
                step(`≈${short(rodSum(a, b, 6))}`, `Twice as many rods, half as wide. The gaps shrink.`),
                step(`≈${short(rodSum(a, b, 12))}`, `Twice as many again. The total climbs toward something.`),
                step(`≈${short(rodSum(a, b, 96))}`, `96 rods, and the steps almost disappear.`),
                step(a % 3 == 0 ? `=${a / 3 == 1 ? `` : `${a / 3}×`}${b}^3=${P.answer}` : `=${a == 1 ? `` : `${a}×`}${b}^3/3=${P.answer}`,
                     `Let the width go to zero and the sum becomes the integral. The curve x² gives x³/3, and the area is exact.`),
            ]
break }
case 'chain': { const [a, b, x] = P.v; let inside = a * x + b
            return [
                step(`f(x)=(${a}x${penTail(b)})^3`, `One function sits inside another.`),
                step(`f′(x)=3(${a}x${penTail(b)})^2×${a}`, `Take the outside first, then multiply by how fast the inside changes, ${a}.`),
                step(`f′(${x})=3×${inside}^2×${a}`, `At x = ${x} the inside is ${inside}.`),
                step(`=${P.answer}`, `Multiply it out.`),
            ]
break }
case 'factorialIntegral': { const [a, n] = P.v; let lead = a == 1 ? `` : `${a}×`
            return [
                step(`∫_{0}^{∞}${coefficient(a)}x^{${n}}e^{-x}dx`, `It runs forever, yet e to the −x dies so fast that the area is finite.`),
                step(`=${lead}${n}∫_{0}^{∞}x^{${n - 1}}e^{-x}dx`, `Integrate by parts. The end pieces vanish, the power drops by one, and ${n} comes out front.`),
                step(`=${lead}` + range(1, n + 1).reverse().map(String).join(`×`), `Do it again until the power is gone. What is left has area 1.`),
                step(`=${P.answer}`, `A factorial, hidden inside an area.`),
            ]
break }
case 'constantRate': { const [k, start, x] = P.v; return [
                step(`y′=${k}`, `Every small line shows the slope there. It is ${k} everywhere.`),
                step(`y=${k}x+${start}`, `The same slope everywhere is a straight line. It starts at ${start}.`),
                step(`y=${k}×${x}+${start}=${P.answer}`, `Follow it to x = ${x}.`),
            ]
break }
case 'linearRate': { const [a, start, x] = P.v; return [
                step(`y′=${2 * a}x`, `The slope grows as you go right.`),
                step(`y=${coefficient(a)}x^2+c`, `What has ${2 * a}x as its slope? ${coefficient(a)}x², plus any constant.`),
                step(`y=${coefficient(a)}x^2+${start}`, `At x = 0 it must be ${start}. That picks one curve out of them all.`),
                step(`y=${coefficient(a)}${a == 1 ? `` : `×`}${x}^2+${start}=${P.answer}`, `Follow it to x = ${x}.`),
            ]
break }
case 'settle': { const [value, rate] = P.v; return [
                step(`y′=${value * rate}-${rate}y`, `Low y climbs and high y falls. You do not need to solve it.`),
                step(`${value * rate}-${rate}y=0`, `Settled means not changing, so the slope is 0.`),
                step(`y=${value * rate}/${rate}=${value}`, `Every path is pulled to this level, wherever it starts.`),
            ]
break }
case 'separable': { const [start, x, y] = P.v; return [
                step(`y dy=x dx`, `Put everything with y on one side and x on the other.`),
                step(`y^2=x^2+c`, `Integrate both sides. The halves cancel into the constant.`),
                step(`y^2=x^2+${start * start}`, `At x = 0, y is ${start}, so the constant is ${start * start}.`),
                step(`y=√(${x * x}+${start * start})=${y}`, `Put in x = ${x}. y starts positive, so it stays positive.`),
            ]
break }
case 'secondOrder': { const [p, q] = P.v; return [
                step(`y=e^{rx}`, `Try something whose slope looks like itself.`),
                step(`r^2-${p + q}r+${p * q}=0`, `Each derivative brings down an r, and e never reaches zero, so divide it out.`),
                step(`(r-${p})(r-${q})=0`, `A calculus problem has become a quadratic.`),
                step(`r=${p}, ${q}`, `The larger is ${q}. It is the one that wins as x grows.`),
            ]
break }
case 'betterDeal': { const [n1, each1, n2, each2] = P.v; return [
                step(`${n1}→${n1 * each1}, ${n2}→${n2 * each2}`, `The packs are different sizes, so the prices cannot be compared yet. Put both in cents.`),
                step(`${n1 * each1}/${n1}=${each1}`, `Find the price of one egg in the first pack.`),
                step(`${n2 * each2}/${n2}=${each2}`, `Do the same for the second.`),
                step(`${Math.min(each1, each2)}<${Math.max(each1, each2)}`, each1 < each2 ? `The small pack wins. Bigger is not always cheaper.` : `The big pack is cheaper per egg, if you will eat them all.`),
            ]
break }
case 'discount': { const [price, off, extra] = P.v; let sale = price * (100 - off) / 100
            return [
                step(`${price}, -${off}%, -${extra}%`, `It is tempting to add the discounts. The second one only works on the sale price.`),
                step(`${price}×${100 - off}%=${sale}`, `${off}% off means you pay ${100 - off}%.`),
                step(`${sale}×${100 - extra}%=${P.answer}`, `Now take the code off ${sale}, not off ${price}.`),
            ]
break }
case 'breakEven': { const [fee, member, guest] = P.v; return [
                step(`${fee}+${member}x=${guest}x`, `Call the number of visits x, and write what each choice costs.`),
                step(`${fee}=${guest - member}x`, `Each visit, a member saves ${guest - member}.`),
                step(`x=${fee}/${guest - member}=${P.answer}`, `That is how many visits pay back the fee. Go more often than that and join.`),
            ]
break }
case 'positiveTest': { const [sick, alarms] = P.v; return [
                step(`1000→${sick}, ${1000 - sick}`, `Picture 1,000 real people. ${sick} are ill and ${1000 - sick} are not.`),
                step(`${sick}+${alarms}=${sick + alarms}`, `Everyone who tests positive: the ill ones, and the false alarms.`),
                step(`${sick}/${sick + alarms}=${P.answer}%`, `Only ${sick} of those ${sick + alarms} are ill. A rare illness makes most alarms false, even with a good test.`),
            ]
break }
case 'fence': { const [length] = P.v; let w = length / 4
            return [
                step(`x+x+y=${length}`, `Two sides of x and one of y use up the fence.`),
                step(`x(${length}-2x)`, `So the area depends on x alone. Too thin or too wide both waste fence.`),
                step(`${length}-4x=0, x=${w}`, `At the top of the curve the slope is zero.`),
                step(`${w}×${length / 2}=${P.answer}`, `Half the fence goes along the house, and a quarter down each side.`),
            ]
break }
} }
