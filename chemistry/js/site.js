// What makes this site Daily Chemistry. Made from sites/chemistry/site.js by scripts/sister-sites.py.
const atoms = Array.from({ length: 6 }, (_, i) => { const a = (90 + 60 * i) * Math.PI / 180; return [332 + 248 * Math.cos(a), 332 + 248 * Math.sin(a)] })
const between = (a, b, t) => a + (b - a) * t
const bond = i => { const a = atoms[i], b = atoms[(i + 1) % 6]; return { line: [between(a[0], b[0], .44), between(a[1], b[1], .44), between(a[0], b[0], .56), between(a[1], b[1], .56), 34], color: 'first', needs: Math.max(i, (i + 1) % 6) + 1 } }
const realms = [
  { id: 'atoms', name: 'Atoms', hint: 'Protons, electrons, isotopes' },
  { id: 'reactions', name: 'Reactions', hint: 'Balancing, electrons, batteries' },
  { id: 'moles', name: 'Moles', hint: 'How much makes how much' },
  { id: 'solutions', name: 'Solutions and acids', hint: 'Concentration and pH' },
  { id: 'energy', name: 'Energy and rates', hint: 'Heat, bonds, speed' },
  { id: 'equilibrium', name: 'Equilibrium', hint: 'Where reactions settle' },
  { id: 'organic', name: 'Organic', hint: 'Carbon and its molecules' },
  { id: 'life', name: 'Real life', hint: 'Kitchen, medicine, fuel' },
]
export const site = {
  name: 'Still Thinking: Chemistry', subject: 'Chemistry', key: 'stillthinking.chemistry.v1', realms,
  daysBefore: 0, isStretched: true, isBright: () => false,
  squares: { first: '🟩', later: '🟪', shown: '⬜' },
  cardColors: ['#9A3F9E', '#0B7A66'],
  about: [['Real life', 'Chemistry from the kitchen, the medicine cabinet and the road. It is for practice, never medical advice.']],
  /** The app, once Apple has approved it. Until then the link leads nowhere, so the button stays hidden. */
  store: { id: '6852666506', isPublic: false },
  others: [{ name: 'Daily Math', link: '../', image: '../images/math.png' }, { name: 'Daily Physics', link: '../physics/', image: '../images/physics.png' }],
  units: String.raw`°C|g|mg|kg|mL|L|mol|kJ|J|K|mV|nM|nm|pm|A|C`, said: { '→': ' makes ', '⇌': ' in balance with ' },
  mark: {
    parts: 6, arrives: 'gathers',
    pieces: [0, 1, 2, 3, 4, 5].map(bond).concat(atoms.slice(0, 5).map(([x, y], i) => ({ circle: [x, y, 78], color: 'second', needs: i + 1 }))),
    dots: { x: atoms[5][0], y: atoms[5][1], r: 78, size: 21, apart: 58 },
  },
}
