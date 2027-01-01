// Made by scripts/sister-sites.py. Do not edit by hand.
// The icon for the day, filling in as questions get done, with its last piece still thinking. The shapes are in site.js.
import { site } from './site.js'
const { mark } = site, svg = 'http://www.w3.org/2000/svg'
const make = (tag, set, ...inside) => { const el = document.createElementNS(svg, tag); for (const [k, v] of Object.entries(set)) el.setAttribute(k, v); el.append(...inside); return el }

export function daySquare() {
  const { dots } = mark
  const pieces = mark.pieces.map(({ line, circle, color, needs, turn = 0 }, i) => {
    const el = line ? make('line', { x1: line[0], y1: line[1], x2: line[2], y2: line[3], 'stroke-width': line[4], class: `piece ${color}` }) : make('circle', { cx: circle[0], cy: circle[1], r: circle[2], class: `piece ${color}` })
    el.style.setProperty('--turn', `${-turn}deg`); el.style.setProperty('--wait', `${i * 0.05}s`)
    return { el, needs }
  })
  const last = make('circle', { cx: dots.x, cy: dots.y, r: dots.r, class: 'last' })
  const thinking = make('g', { class: 'thinking' }, ...[-1, 0, 1].map(k => make('circle', { cx: dots.x + k * dots.apart, cy: dots.y, r: dots.size })))
  const hub = mark.hub ? [make('circle', { cx: mark.hub[0], cy: mark.hub[1], r: mark.hub[2], class: 'hub' })] : []
  const box = document.createElement('div')
  box.className = `square mark ${mark.arrives}`; box.setAttribute('aria-hidden', 'true')
  box.append(make('svg', { viewBox: '0 0 664 664' }, ...pieces.map(p => p.el), ...hub, last, thinking))
  return { box, fill: p => { for (const { el, needs } of pieces) el.classList.toggle('on', p * mark.parts >= needs - 0.001); box.classList.toggle('whole', p >= 0.999) } }
}

/** The finished icon on the picture that gets shared. `u` is one of the icon's 664 units. */
export function paintMark(c, x0, y0, u, colors) {
  const at = (x, y) => [x0 + x * u, y0 + y * u]
  const dot = ([x, y, r], color) => { c.fillStyle = color; c.beginPath(); c.arc(...at(x, y), r * u, 0, 7); c.fill() }
  for (const { line, circle, color } of mark.pieces) {
    if (circle) { dot(circle, colors[color]); continue }
    c.strokeStyle = colors[color]; c.lineWidth = line[4] * u; c.lineCap = 'round'
    c.beginPath(); c.moveTo(...at(line[0], line[1])); c.lineTo(...at(line[2], line[3])); c.stroke()
  }
  if (mark.hub) dot(mark.hub, colors.ink)
  dot([mark.dots.x, mark.dots.y, mark.dots.r], colors.ink)
}
