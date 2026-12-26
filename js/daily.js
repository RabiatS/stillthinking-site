// Picks the day's question. The same seed as the app, so everyone gets the same one.
import { make, answer } from './problem.js'
import { prompt, ask, steps } from './lesson.js'

export const realms = [
  { id: 'numbers', name: 'Numbers', hint: 'Sums, percentages, primes' },
  { id: 'algebra', name: 'Algebra', hint: 'Finding x' },
  { id: 'geometry', name: 'Geometry', hint: 'Shapes, angles, distance' },
  { id: 'graphs', name: 'Graphs', hint: 'Lines and curves' },
  { id: 'linear', name: 'Linear algebra', hint: 'Vectors, matrices, machine learning' },
  { id: 'calculus', name: 'Calculus', hint: 'Change and area' },
  { id: 'change', name: 'Differential equations', hint: 'How things grow and settle' },
  { id: 'life', name: 'Real life', hint: 'Money, health, choices' },
]
export const realmNamed = id => realms.find(r => r.id === id)
export const maxLevel = 6
export const levelName = level => level === maxLevel ? 'Advanced' : `Level ${level}`

const all64 = (1n << 64n) - 1n
function random(seed) {
  let state = seed
  const next = () => {
    state = (state + 0x9E3779B97F4A7C15n) & all64
    let z = state
    z = ((z ^ (z >> 30n)) * 0xBF58476D1CE4E5B9n) & all64
    z = ((z ^ (z >> 27n)) * 0x94D049BB133111EBn) & all64
    return z ^ (z >> 31n)
  }
  // Swift's own way of fitting 64 random bits into a range.
  return (low, high) => {
    const size = BigInt(high - low + 1)
    let m = next() * size
    if ((m & all64) < size) {
      const least = ((1n << 64n) - size) % size
      while ((m & all64) < least) m = next() * size
    }
    return low + Number(m >> 64n)
  }
}

const stories = new Set(['betterDeal', 'discount', 'breakEven', 'positiveTest', 'fence', 'necklace', 'sphereTriangle', 'evenMatrix', 'queue'])
const matrices = new Set(['matrixTimes', 'determinant', 'eigen'])
const unpictured = new Set(['chain', 'secondOrder'])

function problem(realm, level, day, salt) {
  let hash = 0xCBF29CE484222325n
  for (const byte of new TextEncoder().encode(`${realm}|${level}|${day}|${salt}`)) hash = ((hash ^ BigInt(byte)) * 0x100000001B3n) & all64
  const P = make(realm, level, random(hash))
  P.key = `${P.k} ${P.v}`
  P.answer = answer(P)
  P.prompt = prompt(P); P.ask = ask(P); P.steps = steps(P)
  P.isStory = stories.has(P.k); P.isMatrix = matrices.has(P.k); P.hasFigure = !unpictured.has(P.k)
  return P
}

export const question = (realm, level, day) => problem(realm, level, day, 0)
export function example(realm, level, day) {
  const today = question(realm, level, day)
  for (let salt = 1; salt <= 40; salt++) {
    const other = problem(realm, level, day, salt)
    if (other.key !== today.key && other.answer !== today.answer) return other
  }
  return problem(realm, level, day, 1)
}
export const sample = (realm, level) => problem(realm, level, -1, 99)

/** Days since 1 January 2027 where the person is. */
export const dayNumber = (now = new Date()) => Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2027, 0, 1)) / 864e5)
export const dateOf = day => new Date(2027, 0, 1 + day, 12)
