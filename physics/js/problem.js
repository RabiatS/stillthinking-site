// Made by scripts/sister-sites.py. Do not edit by hand.
// The question generator, matching the app's Core/Problem.swift number for number. Every other kind comes from the bank.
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

/** The kinds written in code, from the numbers the bank keeps for them. */
export function builtIn(name, v) {
  const [a, b, c, d] = v
  const order = {
    gcd: () => [b * c, a * c], remainder: () => [a, (b - 1) * c + d, b], perimeter: () => [b, a], evenMatrix: () => [a, c, b],
    residue: () => [a, b, c === 1], betterDeal: () => [a, c, b, d], breakEven: () => [a * c, b, a + b], queue: () => [a * b, a * b + a],
  }[name]
  return { k: name, v: order ? order() : v }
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
