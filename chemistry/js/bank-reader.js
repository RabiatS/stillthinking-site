// Made by scripts/sister-sites.py. Do not edit by hand.
// Reads the question bank, the same way the app's Core/Bank.swift does. The bank itself is bank.js, made by questions/build.py.
import bank from './bank.js'
import { site } from './site.js'
import { plain as plainWords } from './formula.js'

export const kinds = bank.kinds
const mod = (a, n) => ((a % n) + n) % n
const gcd = (a, b) => b ? gcd(b, a % b) : a

/** For each realm and level, the order questions come up in. Nothing repeats until all have been asked. */
const order = Object.fromEntries(Object.entries(bank.turns).map(([realm, levels]) => [realm, levels.map((turns, i) => {
  const here = kindsAt(realm, i + 1), used = here.map(() => 0)
  return turns.map(t => [here[t], used[t]++])
})]))
export function kindsAt(realm, level) { return bank.kinds.filter(k => k.realm === realm && k.level === level) }
export const turn = (realm, level, day) => { const turns = order[realm][level - 1]; return turns[mod(day, turns.length)] }

/** Today's question, the same for everyone. */
export const sharedNumber = day => Math.max(day + site.daysBefore + 1, 1)
export const sharedTurn = day => { const [k, row] = bank.everyone[mod(day + site.daysBefore, bank.everyone.length)]; return [bank.kinds[k], row] }

const operations = {
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '//': (a, b) => Math.floor(a / b),
  '%': (a, b) => a - b * Math.floor(a / b), '**': (a, b) => a ** b, '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b,
  '>=': (a, b) => a >= b, '==': (a, b) => a === b, '!=': (a, b) => a !== b, neg: a => -a, not: a => !a,
  min: Math.min, max: Math.max, abs: Math.abs, sqrt: Math.sqrt, gcd: (a, b) => gcd(Math.abs(a), Math.abs(b)),
  fact: n => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f },
  comb: (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = Math.round(c * (n - k + i) / i); return c },
  round: x => Math.floor(x + 0.5), floor: Math.floor, sin: Math.sin, cos: Math.cos, exp: Math.exp, log: Math.log, atan2: Math.atan2,
}

/** Works out a small expression such as ["+", "a", 3]. */
export function value(node, v) {
  if (typeof node === 'number') return node
  if (typeof node === 'string') return v[node]
  const [op, a, b, c] = node
  switch (op) {
    case 's': return text(a, v)
    case 'if': return value(value(a, v) ? b : c, v)
    case 'and': return value(a, v) && value(b, v)
    case 'or': return value(a, v) || value(b, v)
  }
  return b === undefined ? operations[op](value(a, v)) : operations[op](value(a, v), value(b, v))
}

const plain = x => { const h = Math.floor(x * 100 + 0.5); return String(h / 100) }
/** `+` puts the sign in front, `c` drops a 1, and `p` is for the pen, which writes without spaces. */
function written(x, format) {
  const size = format.includes('c') && Math.abs(x) === 1 ? '' : plain(Math.abs(x)), sign = x < 0 ? '−' : '+'
  if (format.startsWith('+')) return x === 0 ? '' : format.endsWith('p') ? sign + size : ` ${sign} ${size}`
  return (x < 0 && size !== '0' ? '−' : '') + size
}
export const text = (pieces, v) => pieces.map(p => {
  if (typeof p === 'string') return p
  const x = value(p[1], v)
  return typeof x === 'string' ? x : written(x, p[0])
}).join('')

export function values(kind, row) {
  const v = Object.create(null)
  v.pi = Math.PI
  kind.names.forEach((name, i) => { v[name] = kind.deck[row][i] })
  for (const [name, node] of kind.lets) v[name] = value(node, v)
  return v
}

export function read(kind, row) {
  const v = values(kind, row)
  return {
    prompt: text(kind.prompt, v), ask: text(kind.ask, v), answer: Math.round(value(kind.answer, v)) + 0,
    steps: kind.steps.map(([line, why]) => ({ line: text(line, v), why: plainWords(text(why, v)) })),
    isStory: kind.story, isMatrix: kind.matrix, hasFigure: kind.fig.length > 0,
  }
}
