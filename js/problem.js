// The question generator, matching the app's Core/Problem.swift number for number.
export const div = (a, b) => Math.trunc(a / b)
export const range = (from, to) => Array.from({ length: Math.max(to - from, 0) }, (_, i) => from + i)
export const total = list => list.reduce((a, b) => a + b, 0)

export const Problem = {
  power: (base, exponent) => base ** exponent,
  shared: (a, b) => b === 0 ? a : Problem.shared(b, a % b),
  fitPoints: (m, e1, e2, e3) => [m + e1, 2 * m + e2, 3 * m + e3],
  euclid(a, b) {
    const rounds = []
    while (b) { rounds.push({ a, b, times: div(a, b), left: a % b }); [a, b] = [b, a % b] }
    return rounds
  },
  factors(n) {
    const found = []
    for (let prime = 2; n > 1; prime++) {
      let times = 0
      while (n % prime === 0) { n /= prime; times++ }
      if (times) found.push({ prime, times })
    }
    return found
  },
}

/** `r(low, high)` gives a whole number, both ends included. */
export function make(realm, level, r) {
  const pick = list => list[r(0, list.length - 1)]
  const p = (k, ...v) => ({ k, v })
  switch (realm + level) {
    case 'numbers1': { const ones = r(6, 9), a = r(2, 6) * 10 + ones, tens = r(1, 4) * 10; return p('add', a, tens + r(11 - ones, 9)) }
    case 'numbers2': return p('times', r(12, 19), r(3, 9))
    case 'numbers3': return p('percent', pick([15, 25, 35, 40, 45, 60, 65, 70]), r(2, 14) * 20)
    case 'numbers4': {
      const [small, large] = pick([[3, 7], [3, 8], [4, 9], [5, 7], [5, 8], [5, 12], [4, 11], [5, 13], [3, 10], [7, 9]]), g = r(4, 12)
      return p('gcd', large * g, small * g)
    }
    case 'numbers5': { const prime = pick([7, 11, 13]), base = pick([2, 3, 5]), loops = r(2, 6); return p('remainder', base, (prime - 1) * loops + r(2, 3), prime) }
    case 'algebra1': return p('addEquation', r(3, 15), r(4, 12))
    case 'algebra2': return p('linear', r(2, 6), r(2, 9), r(2, 12))
    case 'algebra3': return p('square', r(2, 5), r(1, 6))
    case 'algebra4': return p('system', r(1, 6), r(1, 6), r(2, 4))
    case 'algebra5': { const a = r(2, 4); return p('cubic', a, a + r(1, 4)) }
    case 'geometry1': { const h = r(3, 9); return p('perimeter', h + r(2, 8), h) }
    case 'geometry2': return p('angle', r(8, 16) * 5, r(7, 15) * 5)
    case 'geometry3': return p('right', ...pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29]]))
    case 'geometry4': return p('box', ...pick([[2, 1, 2, 3], [3, 2, 6, 7], [4, 2, 4, 6], [4, 1, 8, 9], [4, 4, 7, 9], [6, 2, 9, 11], [6, 6, 7, 11], [4, 3, 12, 13], [10, 2, 11, 15]]))
    case 'geometry5': return p('cosine', ...pick([[8, 3, 7], [8, 5, 7], [15, 7, 13], [21, 5, 19], [15, 8, 13], [21, 16, 19], [16, 6, 14], [16, 10, 14], [24, 9, 21]]))
    case 'graphs1': return p('readLine', r(1, 3), r(-2, 4), r(2, 5))
    case 'graphs2': return p('slope', pick([-3, -2, -1, 1, 2, 3]), r(-2, 1), r(-2, 3), r(2, 4))
    case 'graphs3': { const a = pick([-4, -3, -2, -1, 1, 2]); return p('roots', a, Math.max(a + r(2, 5), 1)) }
    case 'graphs4': return p('vertex', r(1, 5), r(-6, 6))
    case 'graphs5': return p('sineZeros', r(2, 7))
    case 'linear1': return p('dot', r(1, 6), r(1, 6), r(1, 6), r(1, 6))
    case 'linear2': return p('matrixTimes', r(1, 3), r(1, 3), r(0, 2), r(1, 3), r(1, 4), r(1, 4))
    case 'linear3': return p('determinant', r(3, 6), r(1, 2), r(1, 2), r(3, 6))
    case 'linear4': { const e = pick([[1, 1, -1], [-1, -1, 1], [2, -1, 0], [-2, 1, 0], [-1, 2, -1], [1, -2, 1]]); return p('bestFit', r(3, 7), ...e) }
    case 'linear5': return p('eigen', r(3, 9), r(1, 6))
    case 'calculus1': return p('limit', r(2, 9))
    case 'calculus2': return p('derivative', r(1, 3), r(1, 6), r(1, 4))
    case 'calculus3': { const b = r(1, 6); return p('integral', b % 3 === 0 ? r(1, 4) : pick([3, 6]), b) }
    case 'calculus4': { const a = r(2, 3), x = r(1, 2); return p('chain', a, r(-1, 3), x) }
    case 'calculus5': return p('factorialIntegral', r(1, 4), r(3, 4))
    case 'change1': return p('constantRate', r(2, 5), r(1, 8), r(2, 6))
    case 'change2': return p('linearRate', r(1, 3), r(1, 8), r(2, 4))
    case 'change3': return p('settle', r(2, 9), r(2, 5))
    case 'change4': return p('separable', ...pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [8, 15, 17]]))
    case 'change5': { const a = r(1, 4); return p('secondOrder', a, a + r(1, 4)) }
    case 'life1': {
      const cheap = r(4, 9) * 5, [small, big] = pick([[6, 10], [8, 12], [10, 16], [12, 18], [12, 20]]), dear = cheap + r(1, 3) * 5
      return r(0, 3) === 0 ? p('betterDeal', small, cheap, big, dear) : p('betterDeal', small, dear, big, cheap)
    }
    case 'life2': return p('discount', r(2, 8) * 20, pick([25, 50, 75]), pick([20, 40]))
    case 'life3': { const member = r(2, 6), gap = r(3, 7); return p('breakEven', gap * r(5, 12), member, member + gap) }
    case 'life4': return p('positiveTest', ...pick([[10, 90], [10, 40], [20, 80], [5, 95], [20, 180], [5, 45], [8, 72], [10, 30], [12, 48]]))
    case 'life5': return p('fence', r(4, 15) * 8)
    case 'numbers6': return p('twoSquares', pick([25, 45, 50, 65, 85, 90, 125, 130, 145, 170, 200, 221, 225, 325, 425, 625, 1105]))
    case 'algebra6': return p('necklace', r(5, 7), r(3, 5))
    case 'geometry6': return p('sphereTriangle', r(7, 11) * 10, r(7, 11) * 10, r(7, 11) * 10, r(1, 4) * 720)
    case 'graphs6': return p('lissajous', ...pick([[3, 2], [4, 3], [5, 2], [5, 3], [5, 4], [7, 2], [7, 3], [2, 3], [3, 4]]))
    case 'linear6': { const rest = r(1, 3), size = r(3, 5); return p('evenMatrix', size, rest + r(2, 4), rest) }
    case 'calculus6': return p('residue', r(2, 5), r(1, 3), r(0, 2) > 0)
    case 'change6': return p('standingWave', r(2, 6), r(1, 3))
    case 'life6': { const gap = pick([1, 2, 3, 4, 5]), arrive = gap * r(2, 5); return p('queue', arrive, arrive + gap) }
  }
  throw new Error(`No question for ${realm} ${level}`)
}

export function answer({ k, v }) {
  const [a, b, c, d, e, f] = v
  switch (k) {
    case 'add': return a + b
    case 'times': return a * b
    case 'percent': return div(a * b, 100)
    case 'gcd': return Problem.shared(a, b)
    case 'remainder': return a ** (b % (c - 1)) % c
    case 'addEquation': case 'system': return a
    case 'linear': case 'square': case 'cubic': case 'roots': case 'vertex': case 'secondOrder': return b
    case 'dot': return a * c + b * d
    case 'matrixTimes': return a * e + b * f
    case 'determinant': return a * d - b * c
    case 'bestFit': case 'slope': case 'settle': return a
    case 'eigen': return a + b
    case 'perimeter': return 2 * (a + b)
    case 'angle': return 180 - a - b
    case 'right': case 'cosine': case 'separable': return c
    case 'box': return d
    case 'readLine': case 'constantRate': return a * c + b
    case 'sineZeros': return 2 * a - 1
    case 'limit': return 2 * a
    case 'derivative': return 2 * a * c + b
    case 'integral': return a * b ** 3 / 3
    case 'chain': return 3 * a * (a * c + b) ** 2
    case 'factorialIntegral': return a * range(1, b + 1).reduce((x, y) => x * y, 1)
    case 'linearRate': return a * c * c + b
    case 'betterDeal': return Math.min(b, d)
    case 'discount': return div(div(a * (100 - b), 100) * (100 - c), 100)
    case 'breakEven': return a / (c - b)
    case 'positiveTest': return div(100 * a, a + b)
    case 'fence': return a * a / 8
    case 'twoSquares': return 4 * Problem.factors(a).reduce((x, f) => f.prime % 4 === 1 ? x * (f.times + 1) : x, 1)
    case 'necklace': return total(range(1, a + 1).map(i => b ** Problem.shared(i, a))) / a
    case 'sphereTriangle': return div((a + b + c - 180) * d, 720)
    case 'lissajous': return 2 * a * b - a - b
    case 'evenMatrix': return (b - c) ** (a - 1) * (b + (a - 1) * c)
    case 'residue': return (c ? (b + 1) ** a : 0) - b ** a
    case 'standingWave': return (a * b) ** 2
    case 'queue': return 60 / (b - a)
  }
}

// Words and numbers for the lessons.
export function rodSum(a, b, count) { const w = b / count; return total(range(0, count).map(i => a * (i * w) ** 2 * w)) }
export const signed = n => n < 0 ? `−${-n}` : `${n}`
export const coefficient = n => n === 1 ? '' : n === -1 ? '−' : signed(n)
export const tail = n => n === 0 ? '' : n < 0 ? ` − ${-n}` : ` + ${n}`
export const penTail = n => n === 0 ? '' : n < 0 ? `-${-n}` : `+${n}`
const middle = (n, spaced) => {
  if (n === 0) return ''
  const size = Math.abs(n) === 1 ? '' : Math.abs(n)
  return spaced ? ` ${n < 0 ? '−' : '+'} ${size}x` : `${n < 0 ? '-' : '+'}${size}x`
}
export const quadratic = (b, c) => 'x^2' + middle(b, true) + tail(c)
export const penQuadratic = (b, c) => 'x^2' + middle(b, false) + penTail(c)
export const dollars = cents => `$${div(cents, 100)}.${String(cents % 100).padStart(2, '0')}`
/** Two decimals at most, no trailing zeros. */
export const short = x => String(Math.round(x * 100) / 100)
