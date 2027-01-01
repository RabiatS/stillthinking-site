// Made by scripts/sister-sites.py. Do not edit by hand.
// The drawing surface the figures use: 100 by 66, scaled to fit. Matches Figures/Sketch.swift.
import { range, short } from './problem.js'
import { isFormula, parse } from './formula.js'

export const serif = 'ui-serif, "New York", Charter, "Iowan Old Style", Cambria, "Times New Roman", serif'
export const stillness = matchMedia('(prefers-reduced-motion: reduce)')
const dark = matchMedia('(prefers-color-scheme: dark)')

/** The page's own colours, read from style.css so there is one place to change them. */
let colors
export function palette(isBright = false) {
  if (!colors) {
    const css = getComputedStyle(document.documentElement)
    colors = Object.fromEntries(['paper', 'surface', 'ink', 'dim', 'first', 'second', 'pen', 'bright-first', 'bright-second', 'bright-pen'].map(n => [n, css.getPropertyValue(`--${n}`).trim()]))
  }
  const { paper, surface, ink, dim } = colors, pre = isBright ? 'bright-' : ''
  return { paper, surface, ink, dim, first: colors[pre + 'first'], second: colors[pre + 'second'], pen: colors[pre + 'pen'] }
}

/** How far a move has gone: 0 before step `k`, 1 once it is done, eased in between. */
export const during = (k, p) => { const t = Math.min(Math.max(p - k, 0), 1); return t * t * (3 - 2 * t) }
export const mix = (a, b, t) => a + (b - a) * t
export const stride = ({ from, through, by }) => range(0, Math.floor((through - from) / by + 1e-9) + 1).map(i => from + i * by)

/** Options can come anywhere after the plain values. */
const sort = args => {
  const at = args.findIndex(a => a && typeof a === 'object' && !Array.isArray(a))
  return at < 0 ? [args, {}] : [args.toSpliced(at, 1), args[at]]
}

export class Sketch {
  first = 'first'; second = 'second'
  constructor(context, width, height, colors) {
    this.c = context; this.colors = colors
    this.k = Math.min(width / 100, height / 66)
    this.x0 = (width - 100 * this.k) / 2; this.y0 = (height - 66 * this.k) / 2
  }
  X(x) { return this.x0 + x * this.k }
  Y(y) { return this.y0 + y * this.k }
  /** Runs `paint` with the colour ready, unless there is nothing to see. */
  with(color, opacity, paint) {
    if (!(opacity > 0)) return
    const c = this.c
    c.save()
    c.globalAlpha *= Math.min(opacity, 1) * (color === 'penSoft' ? 0.55 : 1)
    c.fillStyle = c.strokeStyle = this.colors[color === 'penSoft' ? 'pen' : color]
    paint(c)
    c.restore()
  }
  trace(points, close) {
    this.c.beginPath()
    points.forEach((p, i) => this.c[i ? 'lineTo' : 'moveTo'](this.X(p.x), this.Y(p.y)))
    if (close) this.c.closePath()
  }
  box(...args) {
    const [[x, y, w, h, color], { opacity = 1, round = 0 }] = sort(args)
    if (!(w > 0 && h > 0)) return
    this.with(color, opacity, c => { c.beginPath(); c.roundRect(this.X(x), this.Y(y), w * this.k, h * this.k, round * this.k); c.fill() })
  }
  frame(...args) {
    const [[x, y, w, h, color = 'ink'], { opacity = 1, dashed }] = sort(args)
    this.with(color, opacity, c => {
      c.lineWidth = 0.5 * this.k
      if (dashed) c.setLineDash([1.6 * this.k, 1.6 * this.k])
      c.strokeRect(this.X(x), this.Y(y), w * this.k, h * this.k)
    })
  }
  line(...args) {
    const [[points, color = 'ink'], { width = 0.8, opacity = 1, drawn = 1, close }] = sort(args)
    if (points.length < 2 || !(drawn > 0)) return
    this.with(color, opacity, c => {
      c.lineWidth = width * this.k; c.lineCap = c.lineJoin = 'round'
      this.trace(points, close)
      if (drawn < 1) {
        const all = close ? [...points, points[0]] : points
        const length = all.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - all[i].x, p.y - all[i].y), 0) * this.k
        c.setLineDash([length * drawn, length * 2])
      }
      c.stroke()
    })
  }
  fill(...args) {
    const [[points, color], { opacity = 1 }] = sort(args)
    this.with(color, opacity, c => { this.trace(points, true); c.fill() })
  }
  dot(...args) {
    const [[x, y, r = 1.5, color = 'ink'], { opacity = 1 }] = sort(args)
    if (r > 0) this.with(color, opacity, c => { c.beginPath(); c.arc(this.X(x), this.Y(y), r * this.k, 0, 7); c.fill() })
  }
  ring(x, y, r, color = 'ink') {
    this.dot(x, y, r, 'paper')
    this.with(color, 1, c => { c.lineWidth = 0.6 * this.k; c.beginPath(); c.arc(this.X(x), this.Y(y), r * this.k, 0, 7); c.stroke() })
  }
  text(...args) {
    const [[string, x, y, size = 6, color = 'ink'], { opacity = 1, anchor = 'center', italic }] = sort(args)
    if (opacity > 0.01) this.with(color, opacity, c => {
      c.font = `${italic ? 'italic ' : ''}${size * this.k}px ${serif}`
      c.textBaseline = 'middle'
      if (isFormula && /[_^]/.test(string)) return this.formula(string, x, y, size * this.k, anchor)
      c.textAlign = anchor
      c.fillText(string, this.X(x), this.Y(y) + size * this.k * 0.04)
    })
  }
  /** Words with small figures in them, laid out piece by piece. */
  formula(string, x, y, size, anchor) {
    const { c } = this, font = place => { c.font = `${place === 'line' ? size : size * 0.66}px ${serif}` }
    const pieces = parse(string).reduce((all, t) => { all.at(-1)?.place === t.place ? all.at(-1).c += t.c : all.push({ ...t }); return all }, [])
    for (const p of pieces) { font(p.place); p.width = c.measureText(p.c).width }
    const width = pieces.reduce((sum, p) => sum + p.width, 0)
    let at = this.X(x) - (anchor === 'center' ? width / 2 : anchor === 'right' ? width : 0)
    c.textAlign = 'left'
    for (const p of pieces) { font(p.place); c.fillText(p.c, at, this.Y(y) + size * (p.place === 'raised' ? -0.24 : p.place === 'lowered' ? 0.24 : 0.04)); at += p.width }
  }
  clipped(x, y, w, h, paint) {
    this.c.save(); this.c.beginPath(); this.c.rect(this.X(x), this.Y(y), w * this.k, h * this.k); this.c.clip()
    paint(); this.c.restore()
  }
}

const left = 10, top = 4, width = 84, height = 54
const tick = span => [0.5, 1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(t => span / t <= 7) ?? 10000
const label = v => v < 0 ? `−${label(-v)}` : v >= 10000 ? `${short(v / 1000)}k` : short(v)
const clamp = (v, [low, high]) => Math.min(Math.max(v, low), high)

/** Maps graph coordinates onto the sketch and draws axes, curves and slope fields. */
export class Graph {
  constructor(sketch, { x, y }) { this.s = sketch; this.x = x; this.y = y }
  point(px, py) {
    const { x, y } = this
    return { x: left + (px - x[0]) / (x[1] - x[0]) * width, y: top + (y[1] - py) / (y[1] - y[0]) * height }
  }
  axes({ labels = true } = {}) {
    const { s, x, y } = this, zero = this.point(clamp(0, x), clamp(0, y)), thin = { width: 0.35, opacity: 0.6 }
    s.line([{ x: left, y: zero.y }, { x: left + width, y: zero.y }], thin)
    s.line([{ x: zero.x, y: top }, { x: zero.x, y: top + height }], thin)
    if (!labels) return
    const sx = tick(x[1] - x[0]), sy = tick((y[1] - y[0]) * 1.4)
    for (const v of stride({ from: Math.ceil(x[0] / sx) * sx, through: x[1], by: sx })) if (Math.abs(v) > 0.01) {
      const p = this.point(v, 0)
      s.line([{ x: p.x, y: zero.y - 0.7 }, { x: p.x, y: zero.y + 0.7 }], thin)
      s.text(label(v), p.x, zero.y + 3.4, 3.6, 'dim')
    }
    for (const v of stride({ from: Math.ceil(y[0] / sy) * sy, through: y[1], by: sy })) if (Math.abs(v) > 0.01) {
      const p = this.point(0, v)
      s.line([{ x: zero.x - 0.7, y: p.y }, { x: zero.x + 0.7, y: p.y }], thin)
      s.text(label(v), zero.x - 1.6, p.y, 3.6, 'dim', { anchor: 'right' })
    }
  }
  curve(...args) {
    const [[color, f], { width: w = 1, drawn, opacity, from = this.x[0], to = this.x[1] }] = sort(args)
    const span = this.y[1] - this.y[0]
    const points = range(0, 161).map(i => { const v = from + (to - from) * i / 160; return this.point(v, clamp(f(v), [this.y[0] - span, this.y[1] + span])) })
    this.s.clipped(left, top - 1, width, height + 2, () => this.s.line(points, color, { width: w, opacity, drawn }))
  }
  area(...args) {
    const [[color, f], { opacity, from, to }] = sort(args)
    this.s.fill([this.point(from, 0), ...range(0, 121).map(i => { const v = from + (to - from) * i / 120; return this.point(v, f(v)) }), this.point(to, 0)], color, { opacity })
  }
  dot(px, py, color, { opacity = 1, size = 1.6 } = {}) {
    const p = this.point(px, py)
    this.s.dot(p.x, p.y, size * (0.4 + 0.6 * opacity), color, { opacity })
  }
  segment(a, b, color, { drawn, opacity, width: w = 0.8 } = {}) {
    this.s.line([this.point(...a), this.point(...b)], color, { width: w, opacity, drawn })
  }
  /** A line through graph coordinates, kept inside the plotting area. */
  path(points, color, options) {
    this.s.clipped(left - 1, top - 1, width + 2, height + 2, () => this.s.line(points.map(p => this.point(p.x, p.y)), color, options))
  }
  field(slope) {
    const { x, y } = this, stretch = (height / (y[1] - y[0])) / (width / (x[1] - x[0]))
    for (const i of range(0, 15)) for (const j of range(0, 10)) {
      const px = x[0] + (i + 0.5) / 15 * (x[1] - x[0]), py = y[0] + (j + 0.5) / 10 * (y[1] - y[0])
      const angle = Math.atan(slope(px, py) * stretch), c = this.point(px, py), dx = Math.cos(angle) * 2, dy = Math.sin(angle) * 2
      this.s.line([{ x: c.x - dx, y: c.y + dy }, { x: c.x + dx, y: c.y - dy }], 'dim', { width: 0.5, opacity: 0.65 })
    }
  }
}

/** A canvas that stays sharp and repaints when its size or the theme changes. Call `.paint()` to redraw. */
export function surface(className, draw) {
  const canvas = document.createElement('canvas')
  canvas.className = className
  canvas.setAttribute('aria-hidden', 'true')
  canvas.paint = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = devicePixelRatio || 1
    if (!w || !h) return
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr) }
    const c = canvas.getContext('2d')
    c.setTransform(dpr, 0, 0, dpr, 0, 0)
    c.clearRect(0, 0, w, h)
    draw(c, w, h)
  }
  sizes.observe(canvas)
  return canvas
}
const sizes = new ResizeObserver(entries => entries.forEach(e => e.target.paint()))
dark.addEventListener('change', () => { colors = null; document.querySelectorAll('canvas').forEach(c => c.paint?.()) })
