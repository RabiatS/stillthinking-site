// What makes this site Daily Physics. Made from sites/physics/site.js by scripts/sister-sites.py.
const at = (i, length) => { const a = 20 * (2 - i) * Math.PI / 180; return [332 - length * Math.sin(a), 82 + length * Math.cos(a)] }
const swings = [0, 1, 2, 3, 4]
const realms = [
  { id: 'motion', name: 'Motion', hint: 'Speed, braking, time itself' },
  { id: 'forces', name: 'Forces', hint: 'Pushes, balance, orbits' },
  { id: 'energy', name: 'Energy', hint: 'Lifting, falling, springs' },
  { id: 'waves', name: 'Waves and sound', hint: 'Echoes, pitch, the sea' },
  { id: 'light', name: 'Light', hint: 'Mirrors, lenses, photons' },
  { id: 'electricity', name: 'Electricity and magnetism', hint: 'Current, circuits, magnets' },
  { id: 'heat', name: 'Heat', hint: 'Temperature, engines, planets' },
  { id: 'life', name: 'Real life', hint: 'Roads, bills, batteries' },
]
export const site = {
  name: 'Still Thinking: Physics', subject: 'Physics', key: 'stillthinking.physics.v1', realms,
  daysBefore: 0, isStretched: true, isBright: () => false,
  squares: { first: '🟧', later: '🟦', shown: '⬜' },
  cardColors: ['#0F6B84', '#B04A16'],
  about: [['Real life', 'Physics from the road, the kitchen and the power bill. Numbers are rounded for practice, so do not plan anything important with them.']],
  /** The app, once Apple has approved it. Until then the link leads nowhere, so the button stays hidden. */
  store: { id: '6852854563', isPublic: false },
  others: [{ name: 'Daily Math', link: '../', image: '../images/math.png' }, { name: 'Daily Chemistry', link: '../chemistry/', image: '../images/chemistry.png' }],
  units: String.raw`°C|g|kg|cm|mm|km|m/s|m|s|kJ|J|kWh|Wh|W|K|kPa|N|V|Hz|kHz|dB|nm|eV|GeV|ohms|A`, said: { '→': ' to ' },
  mark: {
    parts: 5, arrives: 'swings', hub: [332, 82, 32],
    pieces: swings.flatMap(i => {
      const [x, y] = at(i, 334), turn = 20 * (2 - i), rod = { line: [332, 82, x, y, 30], color: 'first', needs: i + 1, turn }
      return i < 4 ? [rod, { circle: [...at(i, 430), 72], color: 'second', needs: i + 1, turn }] : [rod]
    }),
    dots: { x: at(4, 430)[0], y: at(4, 430)[1], r: 72, size: 22, apart: 58 },
  },
}
