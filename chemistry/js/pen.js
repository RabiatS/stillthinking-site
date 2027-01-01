// Made by scripts/sister-sites.py. Do not edit by hand.
// Math on the page: printed for the question, handwritten for the working.
import { glyphs } from './glyphs.js'
import { surface, palette } from './sketch.js'
import { isFormula, parse, spoken, keepUnits } from './formula.js'
export { spoken }

const isLetter = c => /\p{L}/u.test(c)
const short = new Set(['of', 'by', 'is', 'it', 'in', 'to', 'at', 'ln'])
/** Variables are one letter, or two side by side as in dx. Longer runs are words. */
function isInWord(i, tokens) {
  const joins = t => t && t.place === 'line' && isLetter(t.c)
  let a = i, b = i
  while (joins(tokens[a - 1])) a--
  while (joins(tokens[b + 1])) b++
  const run = tokens.slice(a, b + 1).map(t => t.c).join('')
  return run.length > 2 || (tokens[i].place === 'line' && short.has(run))
}

export function printed(string, className, isStory) {
  const box = document.createElement('span')
  box.className = `math ${className ?? ''}`
  if (isStory && !isFormula) { box.textContent = string; return box }
  const said = document.createElement('span')
  said.className = 'said'; said.textContent = spoken(string)
  const shown = document.createElement('span')
  shown.setAttribute('aria-hidden', 'true')
  const tokens = parse(keepUnits(string))
  tokens.forEach(({ c, place }, i) => {
    const piece = document.createElement(place === 'raised' ? 'sup' : place === 'lowered' ? 'sub' : !isFormula && isLetter(c) && !isInWord(i, tokens) ? 'i' : 'span')
    if (!isFormula && place !== 'line' && isLetter(c)) piece.className = 'variable'
    if (c === '∫') piece.className = 'integral'
    piece.textContent = c
    // A number, its space and its unit stay on one line. A no-break space is too wide in some serif fonts.
    if (c === '\u00a0' && shown.lastChild) { const joined = document.createElement('span'); joined.className = 'joined'; joined.append(shown.lastChild, ' '); shown.append(joined) }
    else if (tokens[i - 1]?.c === '\u00a0') shown.lastChild.append(piece)
    else shown.append(piece)
  })
  box.append(said, shown)
  return box
}

const measured = new Map()
function strokesOf(c) {
  if (!measured.has(c)) {
    const [d, advance] = glyphs[c]
    measured.set(c, {
      advance,
      strokes: d.split('M').filter(Boolean).map(part => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
        path.setAttribute('d', 'M' + part)
        return { path: new Path2D('M' + part), length: path.getTotalLength() }
      }),
    })
  }
  return measured.get(c)
}

/** One line of handwriting, laid out once in pen units. */
function layOut(string) {
  const strokes = []
  let x = 0, limits = null
  for (const { c, place } of parse(string)) {
    if (c === ' ') { if (isFormula && limits !== null) { x = Math.max(x, limits); limits = null } x += 5; continue }
    if (!glyphs[c]) continue
    const glyph = strokesOf(c), small = 0.58
    let at = [x, 0], size = 1
    if (place === 'line') {
      if (limits !== null) { x = Math.max(x, limits); at[0] = x; limits = null }
      x += glyph.advance
    } else if (place === 'raised') {
      size = small; at = [limits === null ? x - 0.5 : x, -4]; x += glyph.advance * small
    } else if (isFormula) {
      // Small figures sit side by side, and a charge goes back above them.
      const from = limits ?? x - 1
      size = small; at = [from, 9.5]; limits = from + glyph.advance * small
    } else {
      size = small; at = [x - 3, 13]; limits = x - 3 + glyph.advance * small + 2
    }
    for (const s of glyph.strokes) strokes.push({ ...s, at, size })
  }
  return { strokes, width: Math.max(x, limits ?? 0) }
}

/** The working by hand. At 2.5 the pen is halfway through the third move. */
export function handwriting(lines, isBright, progress = () => 0) {
  const laid = lines.map(layOut), widest = Math.max(...laid.map(l => l.width), 1)
  return surface('pen', (c, w, h) => {
    const row = Math.min(h / lines.length, 58), scale = Math.min(row / 27, (w - 8) / widest)
    c.strokeStyle = palette(isBright).pen; c.lineCap = c.lineJoin = 'round'
    laid.forEach(({ strokes }, i) => {
      const written = i === 0 ? 1 : Math.min(Math.max((progress() - (i - 1) - 0.2) / 0.8, 0), 1), head = written * strokes.length
      strokes.forEach((s, k) => {
        const part = Math.min(Math.max(head - k, 0), 1)
        if (!part) return
        const k1 = s.size * scale, path = new Path2D()
        path.addPath(s.path, new DOMMatrix([k1, 0, -0.12 * k1, k1, 6 + s.at[0] * scale, i * row + row * 0.3 + s.at[1] * scale]))
        c.lineWidth = Math.max(1.3, 1.25 * scale * (s.size < 1 ? 0.8 : 1))
        c.setLineDash(part < 1 ? [s.length * k1 * part, s.length * k1 * 3] : [])
        c.stroke(path)
      })
    })
  })
}
