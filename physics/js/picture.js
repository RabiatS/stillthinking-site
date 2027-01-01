// Made by scripts/sister-sites.py. Do not edit by hand.
// The picture for any question: drawn in code for the first kind in a level, from the bank for the rest.
// Matches Figures/BankFigure.swift.
import { draw as drawBuiltIn } from './figures.js'
import { Graph, during } from './sketch.js'
import { value, values, text } from './bank-reader.js'
import { site } from './site.js'

export function draw(P, s, p) {
  if (!P.kind) return drawBuiltIn(P, s, p)
  const v = values(P.kind, P.row)
  const count = P.kind.steps.length, along = site.isStretched ? p * count / (count - 1) : p
  for (let k = 0; k < 6; k++) v['s' + k] = during(k, along)
  paint(P.kind.fig, s, v, {})
}

const around = (x, y, r, from, to) => {
  const count = Math.max(2, Math.trunc(Math.abs(to - from) / 4))
  return Array.from({ length: count + 1 }, (_, i) => { const t = (from + (to - from) * i / count) * Math.PI / 180; return { x: x + r * Math.cos(t), y: y - r * Math.sin(t) } })
}
const colors = new Set(['first', 'second', 'ink', 'dim', 'paper', 'surface'])

function paint(shapes, s, v, at) {
  for (const [name, ...a] of shapes) {
    if (name === 'for') {
      const end = Math.trunc(value(a[2], v))
      for (let i = Math.trunc(value(a[1], v)); i < end; i++) { v[a[0]] = i; paint(a[3], s, v, at) }
      continue
    }
    const n = i => Number(value(a[i], v))
    const color = i => colors.has(a[i]) ? a[i] : value(a[i], v)
    const points = i => { const q = a[i].map(e => value(e, v)); return q.flatMap((x, j) => j % 2 ? [] : [{ x, y: q[j + 1] }]) }
    const curve = i => x => value(a[i], { ...v, x })
    switch (name) {
      case 'box': s.box(n(0), n(1), n(2), n(3), color(4), { opacity: n(5), round: n(6) }); break
      case 'frame': s.frame(n(0), n(1), n(2), n(3), color(4), { opacity: n(5), dashed: n(6) !== 0 }); break
      case 'line': s.line(points(0), color(1), { width: n(2), opacity: n(3), drawn: n(4) }); break
      case 'poly': s.fill(points(0), color(1), { opacity: n(2) }); break
      case 'dot': s.dot(n(0), n(1), n(2), color(3), { opacity: n(4) }); break
      case 'arc': if (n(3) !== n(4)) s.line(around(n(0), n(1), n(2), n(3), n(4)), color(5), { width: n(6), opacity: n(7) }); break
      case 'pie': s.fill([{ x: n(0), y: n(1) }, ...around(n(0), n(1), n(2), n(3), n(4))], color(5), { opacity: n(6) }); break
      case 'text': s.text(text(a[0], v), n(1), n(2), n(3), color(4), { opacity: n(5), anchor: n(6) > 0 ? 'right' : n(6) < 0 ? 'left' : 'center' }); break
      case 'graph': at.graph = new Graph(s, { x: [n(0), n(1)], y: [n(2), n(3)] }); v.gx0 = n(0); v.gx1 = n(1); at.graph.axes(); break
      case 'curve': at.graph.curve(color(1), { width: n(2), opacity: n(3), drawn: n(4), from: n(5), to: n(6) }, curve(0)); break
      case 'area': at.graph.area(color(3), { opacity: n(4), from: n(1), to: n(2) }, curve(0)); break
      case 'field': at.graph.field((x, y) => value(a[0], { ...v, x, y })); break
      case 'gdot': at.graph.dot(n(0), n(1), color(2), { opacity: n(3), size: n(4) }); break
      case 'gline': at.graph.path(points(0), color(1), { width: n(2), opacity: n(3), drawn: n(4) }); break
      case 'gtext': { const p = at.graph.point(n(1), n(2)); s.text(text(a[0], v), p.x + n(6), p.y + n(7), n(3), color(4), { opacity: n(5) }); break }
      default: throw new Error(`No way to draw ${name}`)
    }
  }
}
