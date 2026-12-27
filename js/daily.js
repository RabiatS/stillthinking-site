// Picks the day's question from the bank, in the same order as the app, so everyone gets the same one.
import { builtIn, answer } from './problem.js'
import { read, turn, kindsAt, sharedTurn, sharedNumber } from './bank-reader.js'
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
/** The one question everyone shares. It has no level to choose, and is not one of the subjects. */
export const shared = { id: 'today', name: 'Today’s question' }
export const realmNamed = id => id === shared.id ? shared : realms.find(r => r.id === id)
export const maxLevel = 6
export const levelName = level => level === maxLevel ? 'Advanced' : `Level ${level}`

const stories = new Set(['betterDeal', 'discount', 'breakEven', 'positiveTest', 'fence', 'necklace', 'sphereTriangle', 'evenMatrix', 'queue'])
const matrices = new Set(['matrixTimes', 'determinant', 'eigen'])
const unpictured = new Set(['chain', 'secondOrder'])

function problem(kind, row) {
  if (!kind.built) return { kind, row, key: `${kind.name} ${row}`, ...read(kind, row) }
  const P = builtIn(kind.name, kind.deck[row])
  P.key = `${kind.name} ${row}`
  P.answer = answer(P)
  P.prompt = prompt(P); P.ask = ask(P); P.steps = steps(P)
  P.isStory = stories.has(P.k); P.isMatrix = matrices.has(P.k); P.hasFigure = !unpictured.has(P.k)
  return P
}

export const question = (realm, level, day) => problem(...turn(realm, level, day))

/** The same kind with different numbers, from the half of its questions that are months away. */
export const example = (realm, level, day) => exampleOf(...turn(realm, level, day))
function exampleOf(kind, row) {
  const today = problem(kind, row), count = kind.deck.length
  const other = i => problem(kind, (row + Math.floor(count / 2) + i) % count)
  for (let i = 0; i < count; i++) { const P = other(i); if (P.answer !== today.answer) return P }
  return other(0)
}
export const sharedQuestion = day => problem(...sharedTurn(day))
export const sharedExample = day => exampleOf(...sharedTurn(day))
export const sharedLevel = day => sharedTurn(day)[0].level
export { sharedNumber }
export const sample = (realm, level) => { const first = kindsAt(realm, level)[0]; return problem(first, first.deck.length - 1) }
/** Names the day's kind. A level's first kind goes by the level alone, as it did before there were more. */
export const kindName = (realm, level, day) => { const [kind] = turn(realm, level, day); return `${realm}.${level}` + (kind.built ? '' : `.${kind.name}`) }

/** Days since 1 January 2027 where the person is. */
export const dayNumber = (now = new Date()) => Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2027, 0, 1)) / 864e5)
export const dateOf = day => new Date(2027, 0, 1 + day, 12)
