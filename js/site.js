// What makes this site Daily Math. Daily Chemistry and Daily Physics have their own, in sites/, and share everything else.
const realms = [
  { id: 'numbers', name: 'Numbers', hint: 'Sums, percentages, primes' },
  { id: 'algebra', name: 'Algebra', hint: 'Finding x' },
  { id: 'geometry', name: 'Geometry', hint: 'Shapes, angles, distance' },
  { id: 'graphs', name: 'Graphs', hint: 'Lines and curves' },
  { id: 'linear', name: 'Linear algebra', hint: 'Vectors, matrices, machine learning' },
  { id: 'calculus', name: 'Calculus', hint: 'Change and area' },
  { id: 'change', name: 'Differential equations', hint: 'How things grow and settle' },
  { id: 'life', name: 'Real life', hint: 'Money, health, choices' },
]

export const site = {
  name: 'Still Thinking', subject: '', key: 'stillthinking.v1', realms,
  /** How far today's question had got on 1 January 2027: the list began on 26 December 2026. */
  daysBefore: 6,
  /** True where the picture gives every step its own share, the last included. */
  isStretched: false,
  isBright: (id, level) => id === 'numbers' && level <= 2,
  squares: { first: '🟦', later: '🟧', shown: '⬜' },
  cardColors: ['#C98416', '#2946C4'],
  about: [],
  /** The app, once Apple has approved it. Until then the link leads nowhere, so the button stays hidden. */
  store: { id: '6852584035', isPublic: false },
  others: [{ name: 'Daily Chemistry', link: 'chemistry/', image: 'images/chemistry.png' }, { name: 'Daily Physics', link: 'physics/', image: 'images/physics.png' }],
}
