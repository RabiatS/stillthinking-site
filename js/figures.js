// Made by scripts/web-from-swift.py from the app. Do not edit by hand.
import { Problem, div, range, short } from './problem.js'
import { Graph, during, mix, stride } from './sketch.js'
function drawAdd(P, s, p, a, b) { let u = 80 / (a + b), gap = (10 - a % 10), x = 10
        let move = during(1, p), join = during(2, p)
        let wa = (a) * u, wg = gap * u, wb = (b) * u
        let y1 = 18, y2 = mix(38, y1, join)
        s.box(x, y1, wa, 11, s.first)
        s.box(mix(x, x + wa, move) + 0.2, mix(38, y1, move), wg - 0.4, 11, s.second)
        s.box(mix(x + wg, x + wa + wg, join), y2, wb - wg, 11, s.second)
        s.text(`${a}`, x + wa / 2, 12, 7, {opacity: 1 - during(1, p)})
        s.text(`${a + 10 - a % 10}`, x + (wa + wg) / 2, 12, 7, {opacity: move - during(2, p)})
        s.text(`${b}`, x + wb / 2, 56, 7, {opacity: 1 - during(0, p)})
        s.text(`${b - Math.trunc(gap)}`, x + (wg + wb) / 2, 56, 7, {opacity: during(0, p) - join})
        s.text(`${Math.trunc(gap)}`, x + wg / 2, 56, 7, {opacity: during(0, p) - move})
        s.text(`${a + b}`, 50, 46, 15, {opacity: join}) }
function drawTimes(P, s, p, a, b) { let o = a - 10, rows = div(a * b + 9, 10)
        let u = Math.min(5.4, 76 / (a), 42 / (b)), e = during(2, p), v = Math.min(u, 58 / rows)
        let gap = 6 * (during(0, p) - e), x = 12, y = 14
        let topY = (66 - rows * v) / 2
        for (const r of range(0, b)) {
            let size = mix(u, v, e)
            s.box(x, mix(y + (r) * u, topY + (r) * v, e), 10 * size - 0.4, size - 0.4, s.first, {round: 0.9})
        }
        for (const i of range(0, (o * b))) {
            let r = div(i, o), c = i % o, t = during(0, Math.min(Math.max(p - 2, 0), 1) * 1.6 - (i) / (o * b) * 0.6)
            let size = mix(u, v, t)
            s.box(mix(x + (10 + c) * u + gap, x + (i % 10) * v, t),
                  mix(y + (r) * u, topY + (b + div(i, 10)) * v, t), size - 0.4, size - 0.4, s.second, {round: 0.9})
        }
        let split = during(0, p) - e, mid2 = x + (10 + (o) / 2) * u + 6
        s.text(`${a}`, x + (a) * u / 2, 8, 6.5, {opacity: 1 - during(0, p)})
        s.text(`${b}`, 6, y + (b) * u / 2, 6.5, {opacity: 1 - e})
        s.text(`10`, x + 5 * u, 8, 6.5, {opacity: split})
        s.text(`${o}`, mid2, 8, 6.5, {opacity: split})
        let below = y + (b) * u + 5.5
        s.text(`${10 * b}`, x + 5 * u, below, 9, {opacity: during(1, p) - e})
        s.text(`${o * b}`, mid2, below, 9, {opacity: during(1, p) - e})
        s.text(`${a * b}`, (x + 10 * v + 100) / 2, 33, 15, {opacity: e}) }
function drawPercent(P, s, p, q, whole) { let last = (P.steps.length - 1), x = 8, w = 84, y = 24, h = 16
        s.box(x, y, w, h, s.first, {opacity: 0.22})
        let ten = during(0, p), fill = during(Math.trunc(last) - 1, p), tens = div(q, 10)
        s.box(x, y, w / 10 * ten, h, s.first)
        for (const i of range(1, 10)) { if (!(i < tens)) continue; s.box(x + (i) * w / 10, y, w / 10 * Math.min(Math.max(fill * (tens) - (i), 0), 1), h, s.first) }
        if (q % 10 == 5) {
            let at = x + (tens) * w / 10
            s.box(at, y, w / 20, h, s.second, {opacity: during(1, p)})
            s.text(`${whole / 20}`, at + w / 40, y + h + 6, 5.5, {opacity: during(1, p) - fill})
        }
        for (const i of range(1, 10)) { s.box(x + (i) * w / 10 - 0.2, y, 0.4, h, 'paper', {opacity: ten}) }
        s.text(`${whole}`, x + w, y - 5, 7, {anchor: 'right'})
        s.text(`${whole / 10}`, x + w / 20, y - 5, 6, {opacity: ten - fill})
        s.text(`${q}% is ${q * whole / 100}`, x, y + h + 11, 11, {opacity: fill, anchor: 'left'}) }
function drawEuclid(P, s, p, a, b) { let u = Math.min(82 / (a), 50 / (b)), left = (100 - (a) * u) / 2 + 3, top = (66 - (b) * u) / 2 + 3
        let x = left, y = top, wide = true
        s.box(x, y, (a) * u, (b) * u, s.first, {opacity: 0.18})
        s.text(`${a}`, x + (a) * u / 2, top - 5, 6.5)
        s.text(`${b}`, x - 5, top + (b) * u / 2, 6.5)
        let rounds = Problem.euclid(a, b)
        for (const [k, round] of rounds.entries()) {
            let side = (round.b) * u, t = Math.min(Math.max(p - (k), 0), 1), isLast = k == rounds.length - 1
            for (const i of range(0, round.times)) {
                let show = Math.min(Math.max(t * (round.times) - (i), 0), 1)
                s.box(x + 0.2, y + 0.2, side - 0.4, side - 0.4, isLast ? s.second : s.first, {opacity: show * (isLast ? 1 : 0.45 + 0.2 * (k))})
                if (side > 6) { s.text(`${round.b}`, x + side / 2, y + side / 2, Math.min(side * 0.45, 9), isLast ? 'paper' : 'ink', {opacity: show}) }
                if (wide) { x += side } else { y += side }
            }
            wide = !wide
        } }
function drawCycle(P, s, p, base, power, prime) { let n = prime - 1, r = 24, cx = 50, cy = 33
        let turn = during(1, p) * div(power, n) + during(2, p) * (power % n) / (n)
        let trail = range(0, 90 + 1).map((i) => { let a = -Math.PI / 2 + 2 * Math.PI * (turn % 1.000001) * (i) / 90
            return ({x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r}) })
        s.line(range(0, 90 + 1).map(($0, $1) => { let a = 2 * Math.PI * ($0) / 90; return ({x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r}) }), 'dim', {width: 0.4, opacity: 0.6})
        s.line(trail, s.first, {width: 1.6, opacity: p > 1 ? 1 : 0})
        for (const i of range(0, n)) {
            let a = -Math.PI / 2 + 2 * Math.PI * (i) / (n), x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r
            let hit = i == power % n ? during(2, p) : 0
            s.dot(x, y, 3.9, 'surface')
            s.dot(x, y, 3.9, s.second, {opacity: hit})
            let show = Math.min(Math.max(p * (n) - (i), 0), 1)
            s.text(`${Problem.power(base, i) % prime}`, x, y, 4.4, hit > 0.5 ? 'paper' : 'ink', {opacity: show})
        }
        s.text(`${div(power, n)}×`, cx, cy, 11, {opacity: during(1, p) - during(2, p)})
        s.text(`${P.answer}`, cx, cy, 16, {opacity: during(2, p)}) }
function drawBalance(P, s, p, a, x, b) { let total = a * x + b, u = 84 / (total), left = 8, rod = (x) * u, h = 13
        let off = during(0, p), share = a > 1 ? during(1, p) : 0
        for (const i of range(0, a)) {
            let fade = i == 0 ? 1 : 1 - share * 0.75, at = left + (i) * rod
            s.box(at + 0.2, 16, rod - 0.4, h, s.second, {opacity: fade})
            s.text(`x`, at + rod / 2, 16 + h / 2, 7, 'paper', {opacity: fade, italic: true})
            s.box(at + 0.2, 37, rod - 0.4, h, s.first, {opacity: share * fade})
            s.text(`${x}`, at + rod / 2, 37 + h / 2, 7, 'paper', {opacity: share * fade})
        }
        let bx = left + (a) * rod
        s.box(bx + 0.2, 16 - off * 12, (b) * u - 0.4, h, s.first, {opacity: 1 - off})
        s.text(`${b}`, bx + (b) * u / 2, 22.5 - off * 12, 6.5, 'paper', {opacity: 1 - off})
        s.box(left, 37, (off > 0 ? a * x : total) * u, h, s.first, {opacity: 1 - share})
        s.box(bx, 37 + off * 12, (b) * u, h, s.first, {opacity: off > 0 ? 1 - off : 0})
        s.text(`${total}`, left + 42, 43.5, 7.5, 'paper', {opacity: 1 - during(0, p * 2)})
        s.text(`${a * x}`, left + (a * x) * u / 2, 43.5, 7.5, 'paper', {opacity: Math.min(Math.max(p * 2 - 1, 0), 1) * (1 - share)}) }
function drawSquare(P, s, p, half, x) { let u = Math.min(8, 48 / (2 * half), 26 / (half)), side = 28, left = 14, top = 8
        s.box(left, top, side - 0.4, side - 0.4, s.second)
        s.text(`x²`, left + side / 2, top + side / 2, 9, 'paper', {italic: true})
        for (const i of range(0, half)) { s.box(left + side + (i) * u, top, u - 0.4, side - 0.4, s.first) }
        let t = during(0, p)
        for (const j of range(0, half)) {
            
            let from = ({x: left + side + ((half + j) + 0.5) * u, y: top + side / 2})
            let to = ({x: left + side / 2, y: top + side + ((j) + 0.5) * u})
            let c = ({x: mix(from.x, to.x, t), y: mix(from.y, to.y, t) + Math.sin(t * Math.PI) * 6}), a = Math.PI / 2 * (1 - t)
            let hw = (side - 0.4) / 2, hh = (u - 0.4) / 2
            let corners = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(($0, $1) => (({x: c.x + $0[0] * Math.cos(a) - $0[1] * Math.sin(a), y: c.y + $0[0] * Math.sin(a) + $0[1] * Math.cos(a)})))
            s.fill(corners, s.first)
        }
        let corner = (half) * u
        s.frame(left + side, top + side, corner - 0.4, corner - 0.4, {opacity: Math.max(during(0, p) * 2 - 1, 0) - during(1, p), dashed: true})
        for (const i of range(0, (half * half))) {
            s.box(left + side + (i % half) * u, top + side + div(i, half) * u, u - 0.4, u - 0.4, 'ink', {opacity: Math.min(Math.max((p - 1) * (half * half) - (i), 0), 1)})
        }
        let whole = side + corner
        s.line([[0, 0], [1, 0], [1, 1], [0, 1], [0, 0]].map(($0, $1) => (({x: left - 1.2 + $0[0] * (whole + 2), y: top - 1.2 + $0[1] * (whole + 2)}))),
               'pen', {width: 0.8, drawn: during(2, p)})
        s.text(`x`, 8, top + side / 2, 7, {opacity: 1 - during(2, p), italic: true})
        s.text(`${(x + half) * (x + half)}`, (left + whole + 100) / 2, 33, 14, {opacity: during(2, p)}) }
function drawPerimeter(P, s, p, w, h) { let u = Math.min(68 / (w), 42 / (h)), x = 50 - (w) * u / 2, y = 34 - (h) * u / 2
        let W = (w) * u, H = (h) * u
        s.box(x, y, W, H, s.first, {opacity: 0.2})
        s.line([({x: x, y: y}), ({x: x + W, y: y}), ({x: x + W, y: y + H}), ({x: x, y: y + H})], s.first, {width: 1.2, close: true})
        s.line([({x: x, y: y}), ({x: x + W, y: y}), ({x: x + W, y: y + H}), ({x: x, y: y + H}), ({x: x, y: y})],
               s.second, {width: 2, drawn: Math.min(p / (P.steps.length - 1), 1)})
        s.text(`${w}`, 50, y - 5, 7)
        s.text(`${h}`, x - 6, 34, 7)
        s.text(`${2 * (w + h)}`, 50, 34, 14, {opacity: during(P.steps.length - 2, p)}) }
function drawAngles(P, s, p, a, b) { let ra = a * Math.PI / 180, rb = b * Math.PI / 180, rc = Math.PI - ra - rb
        
        let apex = ({x: Math.sin(rb) * Math.cos(ra) / Math.sin(rc), y: Math.sin(rb) * Math.sin(ra) / Math.sin(rc)})
        let minX = Math.min(0, apex.x), maxX = Math.max(1, apex.x), k = Math.min(64 / (maxX - minX), 36 / apex.y)
        let ox = 50 - (minX + maxX) / 2 * k, base = 44
        let A = ({x: ox, y: base}), B = ({x: ox + k, y: base}), C = ({x: ox + apex.x * k, y: base - apex.y * k})
        s.fill([A, B, C], s.first, {opacity: 0.18})
        s.line([A, B, C], 'ink', {width: 0.8, close: true})
        let t = during(0, p), r = 9, line = ({x: 50, y: 61})
        
        function wedge(from, start, size, goal, color, label, shown) { let c = ({x: mix(from.x, line.x, t), y: mix(from.y, line.y, t)}), begin = start + (goal - start) * t
            let arc = range(0, 20 + 1).map((i) => { let v = begin + size * (i) / 20; return ({x: c.x + Math.cos(v) * r, y: c.y - Math.sin(v) * r}) })
            s.fill([c].concat(arc), color)
            let v = begin + size / 2, far = r + 5.5
            s.text(label, c.x + Math.cos(v) * far, c.y - Math.sin(v) * far * (t > 0.5 ? 0.9 : 1), 5, {opacity: shown}) }
        wedge(A, 0, ra, 0, s.first, `${Math.trunc(a)}°`, 1)
        wedge(C, Math.PI + ra, rc, ra, s.second, p < 2.5 ? `x` : `${P.answer}°`, 1)
        wedge(B, Math.PI - rb, rb, ra + rc, 'penSoft', `${Math.trunc(b)}°`, 1)
        s.line([({x: 34, y: 61.3}), ({x: 66, y: 61.3})], {width: 0.6, drawn: t}) }
function drawRight(P, s, p, a, b, c) { let all = [[0, 0], [a, 0], [0, b], [a, -a], [0, -a], [-b, 0], [-b, b], [a + b, a], [b, a + b]]
        let minX = Math.min(...all.map(($0, $1) => ($0[0]))), maxX = Math.max(...all.map(($0, $1) => ($0[0]))), minY = Math.min(...all.map(($0, $1) => ($0[1]))), maxY = Math.max(...all.map(($0, $1) => ($0[1])))
        let k = Math.min(92 / (maxX - minX), 62 / (maxY - minY))
        function at(x, y) { return ({x: 50 + (x - (minX + maxX) / 2) * k, y: 33 - (y - (minY + maxY) / 2) * k}) }
        let show = during(0, p), big = during(1, p)
        s.fill([at(0, 0), at(a, 0), at(a, -a), at(0, -a)], s.first, {opacity: 0.25 + 0.6 * show})
        s.fill([at(0, 0), at(0, b), at(-b, b), at(-b, 0)], s.first, {opacity: 0.25 + 0.6 * show})
        s.fill([at(a, 0), at(a + b, a), at(b, a + b), at(0, b)], s.second, {opacity: 0.2 + 0.8 * big})
        s.fill([at(0, 0), at(a, 0), at(0, b)], 'paper')
        s.line([at(0, 0), at(a, 0), at(0, b)], {width: 0.9, close: true})
        let m = Math.min(a, b) * 0.16
        s.line([at(m, 0), at(m, m), at(0, m)], {width: 0.4})
        let f = Math.min(7, Math.min(a, b) * k * 0.45)
        function name(x, y, plain, squared, t, color, size) { let c = at(x, y)
            s.text(plain, c.x, c.y, size, color, {opacity: 1 - t})
            s.text(squared, c.x, c.y, size, color, {opacity: t}) }
        name(a / 2, -a / 2, `${Math.trunc(a)}`, `${Math.trunc(a * a)}`, during(1, p), 'ink', f)
        name(-b / 2, b / 2, `${Math.trunc(b)}`, `${Math.trunc(b * b)}`, during(1, p), 'ink', f)
        name((a + b) / 2, (a + b) / 2, `c`, `${Math.trunc(c * c)}`, during(1, p) , big > 0.5 ? 'paper' : 'ink', 9) }
function drawBox(P, s, p, a, b, c) { let ax = ({x: (a), y: 0.22 * (a)}), bx = ({x: 0.62 * (b), y: -0.42 * (b)})
        let w = ax.x + bx.x, h = (c) + ax.y - bx.y, k = Math.min(70 / w, 50 / h)
        let o = ({x: 50 - w * k / 2, y: 33 + h * k / 2 - ax.y * k})
        function at(i, j, u) { return ({x: o.x + (ax.x * i + bx.x * j) * k, y: o.y + (ax.y * i + bx.y * j - (c) * u) * k}) }
        s.fill([at(0, 0, 0), at(1, 0, 0), at(1, 1, 0), at(0, 1, 0)], s.first, {opacity: 0.3})
        for (const e of [[[0.0, 0.0], [1.0, 0.0]], [[1, 0], [1, 1]], [[1, 1], [0, 1]], [[0, 1], [0, 0]]]) {
            for (const u of [0.0, 1.0]) {
                let hidden = u == 0 && (e[0][1] == 1)
                s.line([at(e[0][0], e[0][1], u), at(e[1][0], e[1][1], u)], {width: 0.7, opacity: hidden ? 0.3 : 1})
            }
            s.line([at(e[0][0], e[0][1], 0), at(e[0][0], e[0][1], 1)], {width: 0.7, opacity: e[0][0] == 0 && e[0][1] == 1 ? 0.3 : 1})
        }
        s.line([at(0, 0, 0), at(1, 1, 0)], s.first, {width: 1.4, drawn: during(0, p)})
        s.line([at(1, 1, 0), at(1, 1, 1)], s.first, {width: 1.4, drawn: during(1, p)})
        s.line([at(0, 0, 0), at(1, 1, 1)], s.second, {width: 1.8, drawn: during(1, p)})
        let A = at(0.5, 0, 0), B = at(1, 0.5, 0), C = at(0, 0, 0.5)
        s.text(`${a}`, A.x, A.y + 5, 6.5); s.text(`${b}`, B.x + 5, B.y + 3, 6.5); s.text(`${c}`, C.x - 5, C.y, 6.5)
        let D = at(1, 1, 1)
        s.text(`${P.answer}`, D.x + 7, D.y, 11, s.second, {opacity: during(2, p)}) }
function drawCosine(P, s, p, a, b, c) { let tip = ({x: b / 2, y: b * Math.sqrt(3) / 2}), w = Math.max(a, tip.x), k = Math.min(72 / w, 44 / tip.y)
        let o = ({x: 50 - w * k / 2, y: 33 + tip.y * k / 2})
        let A = o, B = ({x: o.x + a * k, y: o.y}), C = ({x: o.x + tip.x * k, y: o.y - tip.y * k})
        s.fill([A, B, C], s.first, {opacity: 0.22})
        s.line([C, A, B], {width: 0.9})
        s.line([B, C], s.second, {width: 1.4, opacity: 0.4})
        s.line([B, C], s.second, {width: 2, drawn: during(2, p)})
        s.line(range(0, 20 + 1).map(($0, $1) => { let v = Math.PI / 3 * ($0) / 20; return ({x: A.x + Math.cos(v) * 7, y: A.y - Math.sin(v) * 7}) }), s.first, {width: 1.2})
        s.text(`60°`, A.x + 13, A.y - 5, 5)
        s.text(`${Math.trunc(a)}`, (A.x + B.x) / 2, A.y + 5, 7)
        s.text(`${Math.trunc(b)}`, (A.x + C.x) / 2 - 5, (A.y + C.y) / 2 - 2, 7)
        let m = ({x: (B.x + C.x) / 2 + 6, y: (B.y + C.y) / 2 - 3})
        s.text(`c`, m.x, m.y, 7, {opacity: 1 - during(2, p), italic: true})
        s.text(`${c}`, m.x, m.y, 9, s.second, {opacity: during(2, p)}) }
function drawIntegral(P, s, p, a, b) { let B = (b), top = (a) * B * B, x0 = 10.0, y0 = 58.0, sx = 76 / B, sy = 50 / top
        function f(x) { return (a) * x * x }
        
        let level = p <= 2 ? p : p <= 3 ? 2 + 3 * (p - 2) : 5
        let k = Math.min(Math.trunc(level), 4), t = during(0, level - (k)), n = 3 * 2 ** k, w = B / (n)
        let exact = Math.min(Math.max(p - 3, 0), 1)
        let sum = 0.0
        for (const i of range(0, (2 * n))) {
            let l = div(i, 2) * w, h = i % 2 == 0 ? f(l) : mix(f(l), f(l + w / 2), t)
            sum += h * w / 2
            let gap = Math.min(0.5, w * sx * 0.08), cut = i % 2 == 1 ? gap : gap * t
            s.box(x0 + (l + (i % 2 == 1 ? w / 2 : 0)) * sx, y0 - h * sy, Math.max(w / 2 * sx - cut, 0.05), h * sy, s.first)
        }
        let points = range(0, 80 + 1).map((i) => { let v = B * (i) / 80; return ({x: x0 + v * sx, y: y0 - f(v) * sy}) })
        s.fill(points.concat([({x: x0 + B * sx, y: y0})]), s.first, {opacity: Math.max(exact * 1.5 - 0.5, 0)})
        s.line(points, {width: 0.9})
        s.line([({x: x0 - 3, y: y0}), ({x: 92, y: y0})], {width: 0.4})
        s.line([({x: x0, y: y0 + 3}), ({x: x0, y: 5})], {width: 0.4})
        s.text(`0`, x0 - 3, y0 + 4, 5); s.text(`${b}`, x0 + B * sx, y0 + 4, 5)
        
        let shown = Math.min(p * 4, 1)
        let value = exact >= 0.98 ? `${P.answer}` : short(mix(sum, (P.answer), exact))
        s.text(value, x0 + 4, 13, 12, {opacity: shown, anchor: 'left'})
        s.text(exact > 0.5 ? `exactly` : `${t > 0.5 ? 2 * n : n} rods`, x0 + 4, 22, 5, 'dim', {opacity: shown, anchor: 'left'}) }
function drawDot(P, s, p, a, b, x, y) { let u = Math.min(60 / (a + b), 32 / (Math.max(x, y))), base = 46
        let wide = (a + b) * u + 14, left = (100 - wide) / 2
        for (const [i, [w, h]] of [[a, x], [b, y]].entries()) {
            let l = i == 0 ? left : left + (a) * u + 14, W = (w) * u, H = (h) * u
            let color = i == 0 ? s.first : s.second
            s.box(l, base - H, W, H, color, {opacity: 0.2})
            let fill = Math.min(Math.max(during(0, p) * (w * h) , 0), (w * h))
            for (const k of range(0, (w * h))) {
                s.box(l + (k % w) * u + 0.2, base - (div(k, w) + 1) * u + 0.2, u - 0.4, u - 0.4, color, {opacity: Math.min(Math.max(fill - (k), 0), 1), round: 0.4})
            }
            s.text(`${w}`, l + W / 2, base + 5, 6)
            s.text(`${h}`, l - 4, base - H / 2, 6)
        }
        s.text(`${P.answer}`, 50, 59, 10, {opacity: during(1, p)}) }
function drawMove(P, s, p, a, b, c, d, x, y) { let t = during(0, p / (P.steps.length - 1))
        let toX = (a * x + b * y), toY = (c * x + d * y)
        
        let near = Math.min(84 / (x + 1), 54 / (y + 1)) * 0.8, u = near + (Math.min(84 / (toX + 1), 54 / (toY + 1)) - near) * t
        function at(px, py) { let mx = px + ((a) * px + (b) * py - px) * t, my = py + ((c) * px + (d) * py - py) * t
            return ({x: 10 + mx * u, y: 58 - my * u}) }
        for (const i of range(0, x + 1)) { s.line([at((i), 0), at((i), (y))], 'dim', {width: 0.4, opacity: 0.6}) }
        for (const i of range(0, y + 1)) { s.line([at(0, (i)), at((x), (i))], 'dim', {width: 0.4, opacity: 0.6}) }
        s.fill([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], s.first, {opacity: 0.85})
        let tip = at((x), (y)), done = during(P.steps.length - 2, p)
        s.line([at(0, 0), tip], s.second, {width: 1.2})
        s.dot(tip.x, tip.y, 1.9, s.second)
        s.line([({x: 10, y: 58}), ({x: 10 + toX * u, y: 58})], {width: 0.8, opacity: done, drawn: done})
        s.line([({x: 10 + toX * u, y: 58}), tip], {width: 0.4, opacity: done * 0.6})
        s.text(`${P.answer}`, 10 + toX * u / 2, 62.5, 6.5, {opacity: done}) }
function drawArea(P, s, p, a, b, c, d) { let t = during(0, p), u = 30 + (Math.min(84 / (a + b), 56 / (c + d)) - 30) * t
        
        let wide = (a + b) * Math.min(84 / (a + b), 56 / (c + d)), left = 35 + ((100 - wide) / 2 - 35) * t
        function at(px, py) { let mx = px + ((a) * px + (b) * py - px) * t, my = py + ((c) * px + (d) * py - py) * t
            return ({x: left + mx * u, y: 61 - my * u}) }
        s.fill([at(0, 0), at(1, 0), at(1, 1), at(0, 1)], s.first, {opacity: 1})
        
        s.frame(left, 61 - u, u, u, 'ink')
        s.line([at(0, 0), at(1, 0)], s.second, {width: 1.2})
        s.line([at(0, 0), at(0, 1)], s.second, {width: 1.2})
        let middle = at(0.5, 0.5)
        s.text(`${P.answer}`, middle.x, middle.y, 11, 'paper', {opacity: during(1, p)}) }
function drawStretch(P, s, p, a, b) { let t = during(0, p / (P.steps.length - 1)), u = 20 + (40 / (a + b) - 20) * t, x0 = 50.0, y0 = 33.0
        let ring = range(0, 72).map((i) => { let c = Math.cos((i) / 36 * Math.PI), v = Math.sin((i) / 36 * Math.PI)
            return ({x: x0 + (c + (a * c + b * v - c) * t) * u, y: y0 - (v + (b * c + a * v - v) * t) * u}) })
        let circle = range(0, 72).map((i) => (({x: x0 + Math.cos((i) / 36 * Math.PI) * u, y: y0 - Math.sin((i) / 36 * Math.PI) * u})))
        s.line([({x: 8, y: y0}), ({x: 92, y: y0})], {width: 0.35, opacity: 0.4})
        s.line([({x: x0, y: 4}), ({x: x0, y: 62})], {width: 0.35, opacity: 0.4})
        s.fill(ring, s.first, {opacity: 0.45})
        s.line(ring, s.first, {width: 0.9, close: true})
        s.line(circle, {width: 0.6, close: true})
        let reach = (1 + (a + b - 1) * t) * u / Math.SQRT2, done = during(P.steps.length - 2, p)
        s.line([({x: x0, y: y0}), ({x: x0 + reach, y: y0 - reach})], s.second, {width: 1.3})
        s.dot(x0 + reach, y0 - reach, 1.7, s.second)
        s.text(`× ${Math.trunc(a + b)}`, x0 + reach + 4, y0 - reach + 2, 8, {opacity: done, anchor: 'left'}) }
function drawGraph(P, s, p) { let end = during(P.steps.length - 2, p)
        switch (P.k) {
case 'system': { const [x, y, a] = P.v; let S = (x + y), T = (a * x - y)
            let g = new Graph(s, {x: [0, Math.max(S, 6)], y: [0, Math.max(S, 6)]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, ($0, $1) => (S - $0), {width: 1.4})
            g.curve(s.second, ($0, $1) => ((a) * $0 - T), {width: 1.4})
            g.segment([(x), (y)], [(x), 0], 'ink', {drawn: end, width: 0.5})
            g.dot((x), (y), 'ink', {opacity: end})
break }
case 'cubic': { const [a, b] = P.v; let A = (a), B = (b), f = ($0, $1) => (($0 - 1) * ($0 - A) * ($0 - B))
            let samples = stride( {from: 1.0, through: B, by: 0.02}).map(f)
            let reach = Math.max(Math.max(...samples), -Math.min(...samples)) * 1.5
            let g = new Graph(s, {x: [0, (B + 1)], y: [-reach, reach]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, f, {width: 1.4})
            for (const [i, root] of [1, A, B].entries()) {
                g.dot(root, 0, s.second, {opacity: i == 0 ? during(0, p) : end, size: i == 2 ? 2.2 : 1.6})
            }
break }
case 'bestFit': { const [m, e1, e2, e3] = P.v; let M = (m), y = Problem.fitPoints(m, e1, e2, e3)
            let g = new Graph(s, {x: [0, 3.6], y: [0, (3.6 * M + 1)]})
            g.axes()
            
            let slope = M * (0.45 + 0.55 * during(0, p / (P.steps.length - 1))), shown = during(0, p * 2)
            g.curve(s.first, ($0, $1) => (slope * $0), {width: 1.4, opacity: shown})
            for (const [i, v] of y.entries()) {
                let x = (i + 1)
                g.segment([x, v], [x, slope * x], s.second, {opacity: shown, width: 1})
                g.dot(x, v, 'ink')
            }
break }
case 'readLine': { const [m, b, x] = P.v; let f = ($0, $1) => ((m) * $0 + (b)), X = (x)
            let g = new Graph(s, {x: [0, (X + 1)], y: [Math.min(0, f(0) - 1), (f(X + 1))]})
            g.axes()
            g.curve(s.first, f, {width: 1.4})
            g.segment([X, 0], [X, f(X)], s.second, {drawn: during(0, p)})
            g.segment([X, f(X)], [0, f(X)], s.second, {drawn: during(1, p)})
            g.dot(X, f(X), s.second, {opacity: during(1, p)})
break }
case 'slope': { const [m, x, y, dx] = P.v; let y2 = y + m * dx, X = (x), Y = (y), X2 = (x + dx), Y2 = (y2)
            let g = new Graph(s, {x: [Math.min(0, X - 1), Math.max(1, X2 + 1)], y: [Math.min(0, Math.min(Y, Y2) - 1), Math.max(1, Math.max(Y, Y2) + 1)]})
            g.axes()
            g.curve(s.first, ($0, $1) => ((m) * ($0 - X) + Y), {width: 1.4})
            g.segment([X, Y], [X2, Y], s.second, {drawn: during(0, p), width: 1.2})
            g.segment([X2, Y], [X2, Y2], s.second, {drawn: during(1, p), width: 1.2})
            g.dot(X, Y, 'ink'); g.dot(X2, Y2, 'ink')
break }
case 'roots': { const [a, b] = P.v; let A = (a), B = (b), low = -(B - A) * (B - A) / 4
            let g = new Graph(s, {x: [Math.min(0, A - 1), Math.max(0, B + 1)], y: [(low * 1.25), (Math.max(-low * 0.8, 3))]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, ($0, $1) => (($0 - A) * ($0 - B)), {width: 1.4})
            g.dot(A, 0, s.second, {opacity: end}); g.dot(B, 0, s.second, {opacity: end, size: 2.2})
break }
case 'vertex': { const [h, k] = P.v; let H = (h), K = (k)
            let g = new Graph(s, {x: [Math.min(0, H - 3.4), (H + 3.4)], y: [Math.min(0, K - 2), Math.max(K + 10, 2)]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, ($0, $1) => (($0 - H) * ($0 - H) + K), {width: 1.4})
            g.segment([H, Math.max(K + 9, 1)], [H, K], s.second, {drawn: during(1, p), width: 0.6})
            g.dot(H, K, s.second, {opacity: end, size: 2.2})
break }
case 'sineZeros': { const [k] = P.v; let g = new Graph(s, {x: [0, (2 * Math.PI)], y: [-1.6, 1.6]})
            g.axes( {labels: false})
            g.curve(s.first, ($0, $1) => (Math.sin($0)), {width: 1.2, opacity: 1 - during(0, p) * 0.8})
            
            g.curve(s.second, ($0, $1) => (Math.sin((k) * $0)), {width: 1.4, drawn: during(0, p)})
            for (const i of range(1, (2 * k))) { g.dot((i) * Math.PI / (k), 0, 'ink', {opacity: Math.min(Math.max((p - 2) * (2 * k) - (i) + 1, 0), 1)}) }
            s.text(`0`, 7, 31, 4.5); s.text(`2π`, 97, 31, 4.5)
break }
case 'limit': { const [a] = P.v; let A = (a)
            let g = new Graph(s, {x: [0, (2 * A)], y: [0, (3.3 * A)]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, ($0, $1) => ($0 + A), {width: 1.4})
            let slide = during(2, p)
            for (const side of [-1.0, 1.0]) { let v = A + side * A * 0.7 * (1 - slide); g.dot(v, v + A, s.second, {opacity: Math.min(p, 1)}) }
            let c = g.point(A, 2 * A)
            s.ring(c.x, c.y, 1.9)
            g.segment([A, 2 * A], [0, 2 * A], s.second, {drawn: slide, width: 0.6})
break }
case 'derivative': { const [a, b, x] = P.v; let f = ($0, $1) => ((a) * $0 * $0 + (b) * $0), X = (x), m = (P.answer)
            let g = new Graph(s, {x: [0, (X + 1.5)], y: [0, f(X + 1.5)]})
            g.axes()
            g.curve(s.first, f, {width: 1.4})
            
            let h = Math.max(1.3 * (1 - during(1, p)), 0.0005), secant = (f(X + h) - f(X)) / h
            g.curve(s.second, ($0, $1) => (f(X) + (p > 2 ? m : secant) * ($0 - X)), {width: 1, opacity: during(0, p)})
            g.dot(X + h, f(X + h), s.second, {opacity: during(0, p) * (1 - end)})
            g.dot(X, f(X), 'ink')
break }
case 'factorialIntegral': { const [, n] = P.v; let N = (n), f = ($0, $1) => (Math.pow($0, N) * Math.exp(-$0))
            let g = new Graph(s, {x: [0, (N * 3 + 2)], y: [0, (f(N) * 1.12)]})
            g.axes()
            g.area(s.first, f, {opacity: 0.25 + 0.75 * end, from: 0, to: (N * 3 + 2)})
            g.curve('ink', f, {width: 0.9})
            s.text(`${P.answer}`, g.point(N * 1.15, 0).x, 40, 14, 'paper', {opacity: end})
break }
case 'breakEven': { const [fee, member, guest] = P.v; let x = (P.answer), cost = x * (guest)
            let g = new Graph(s, {x: [0, (x * 1.7)], y: [0, (cost * 1.7)]})
            g.axes( {labels: p > 0.5})
            g.curve(s.first, ($0, $1) => ((guest) * $0), {width: 1.4})
            g.curve(s.second, ($0, $1) => ((fee) + (member) * $0), {width: 1.4})
            s.text(`pay each time`, 58, 10, 4.6, s.first, {anchor: 'right'})
            s.text(`member`, 92, 34, 4.6, s.second, {anchor: 'right'})
            g.segment([x, cost], [x, 0], 'ink', {drawn: end, width: 0.5})
            g.dot(x, cost, 'ink', {opacity: end})
break }
case 'fence': { const [length] = P.v; let L = (length)
            let w = p <= 1 ? mix(0.12, 0.4, during(0, p)) : mix(0.4, 0.25, during(1, p))
            
            let k = 62 / L, depth = w * L * k, across = (1 - 2 * w) * L * k
            s.box(50 - 40, 4, 80, 3, 'dim', {opacity: 0.5})
            s.box(50 - across / 2, 7, across, depth, s.first, {opacity: 0.28})
            s.line([({x: 50 - across / 2, y: 7}), ({x: 50 - across / 2, y: 7 + depth}), ({x: 50 + across / 2, y: 7 + depth}), ({x: 50 + across / 2, y: 7})], s.first, {width: 1.4})
            s.text(`x`, 50 - across / 2 - 4, 7 + depth / 2, 5.5, {opacity: 1, italic: true})
            s.text(`y`, 50, 7 + depth + 3.5, 5.5, {italic: true})
            function hill(v) { return ({x: 12 + v / 0.5 * 76, y: 63 - 8 * v * (1 - 2 * v) * 21}) }
            s.line(range(0, 60 + 1).map(($0, $1) => (hill(($0) / 120))), s.second, {width: 1, drawn: during(0, p)})
            let d = hill(w)
            s.dot(d.x, d.y, 1.7, 'ink', {opacity: during(0, p)})
            s.text(`${P.answer}`, 50, 7 + depth / 2, 8, {opacity: end})
break }
} }
function drawField(P, s, p) { let slope, path, g
        let until
        switch (P.k) {
case 'constantRate': { const [k, start, x] = P.v; slope = (_0, _1) => ((k)); path = ($0, $1) => ((k) * $0 + (start)); until = (x)
            g = new Graph(s, {x: [0, ((x) + 0.5)], y: [0, (path((x)) * 1.12)]})
break }
case 'linearRate': { const [a, start, x] = P.v; slope = (t, _1) => (2 * (a) * t); path = ($0, $1) => ((a) * $0 * $0 + (start)); until = (x)
            g = new Graph(s, {x: [0, ((x) + 0.4)], y: [0, (path((x)) * 1.12)]})
break }
case 'separable': { const [start, x, ] = P.v; slope = (t, y) => (t / Math.max(y, 0.01)); path = ($0, $1) => (Math.sqrt($0 * $0 + (start * start))); until = (x)
            g = new Graph(s, {x: [0, ((x) * 1.1)], y: [0, (path((x)) * 1.2)]})
break }
case 'settle': { const [value, rate] = P.v; let v = (value), r = (rate)
            slope = (_0, y) => (v * r - r * y); path = (_0) => (v)
            g = new Graph(s, {x: [0, (4 / r)], y: [0, (v * 2)]})
            g.field(slope)
            g.axes( {labels: p > 0.5})
            for (const from of [0.05, 0.45, 1.5, 1.95]) {
                g.curve(s.first, ($0, $1) => (v + (from - 1) * v * Math.exp(-r * $0)), {width: 1.4, drawn: during(0, p)})
            }
            g.curve(s.second, path, {width: 1.6, drawn: during(1, p)})
            return
break }
}
        g.field(slope)
        g.axes()
        let last = P.steps.length - 1, end = until
        g.curve(s.first, path, {width: 1.6, drawn: Math.min(Math.max((p - (last - 2)) / 1.5, 0), 1), from: 0, to: end})
        g.dot(0, path(0), s.first, {size: 1.9})
        g.dot(end, path(end), s.second, {opacity: during(last - 1, p), size: 2.2}) }
function drawEggs(P, s, p, n1, e1, n2, e2) { for (const [row, n, each, wins] of [[0, n1, e1, e1 < e2], [1, n2, e2, e2 < e1]]) {
            let y = 9 + (row) * 30, show = during(row + 1, p), won = wins ? during(2, p) : 0
            for (const i of range(0, n)) {
                let x = 9 + (i % 10) * 6, yy = y + div(i, 10) * 7.4
                s.dot(x, yy, 2.4, s.first, {opacity: i == 0 || p < (row) ? 1 : 1 - 0.6 * show})
            }
            let total = n * each
            s.text(`$${div(total, 100)}.${total % 100 < 10 ? `0` : ``}${total % 100}`, 94, y, 6.5, {opacity: 1 - show, anchor: 'right'})
            s.text(`${each}¢`, 94, y, mix(9, 12, won), won > 0.5 ? s.second : 'ink', {opacity: show * (wins ? 1 : 1 - 0.6 * during(2, p)), anchor: 'right'})
        } }
function drawDiscount(P, s, p, price, off, extra) { let x = 8, w = 84, y = 22, h = 17
        let sale = w * (100 - off) / 100, final = sale * (100 - extra) / 100
        let a = during(0, p), b = during(1, p)
        s.box(x, y, w, h, s.first, {opacity: 0.18})
        s.box(x, y, mix(w, sale, a), h, s.first, {opacity: 1 - 0.65 * b})
        s.box(x, y, mix(sale, final, b), h, s.second, {opacity: b})
        s.text(`$${price}`, x + w, y - 6, 7, {anchor: 'right'})
        s.text(`$${price * (100 - off) / 100}`, x + sale, y + h + 6, 7, {opacity: a, anchor: 'right'})
        s.text(`$${P.answer}`, x, y + h + 13, 13, {opacity: b, anchor: 'left'}) }
function drawPeople(P, s, p, sick, alarms) { let flagged = sick + alarms, gather = during(0, p), only = during(1, p)
        for (const i of range(0, 1000)) {
            let x = 6 + (i % 50) * 1.8, y = 6 + div(i, 50) * 2.6
            let isSick = i < sick, isFlagged = i < flagged
            let color = isSick ? s.second : isFlagged && gather > 0 ? s.first : 'dim'
            let quiet = isFlagged ? (isSick ? 1 : 0.35 + 0.65 * gather) : 0.35 - 0.23 * gather
            s.dot(x, y, isFlagged ? 0.8 + 0.12 * gather : 0.62, color, {opacity: quiet})
        }
        s.text(`${sick} ill`, 6, 62, 5.4, s.second, {anchor: 'left'})
        s.text(`${alarms} false alarms`, 28, 62, 5.4, s.first, {opacity: gather, anchor: 'left'})
        s.text(`${P.answer}%`, 96, 61, 8, {opacity: only, anchor: 'right'}) }
function drawLattice(P, s, p, n) { let r = Math.sqrt(n), u = 29 / r, x0 = 50.0, y0 = 33.0, reach = Math.trunc(r)
        if (reach <= 15) {
            for (const i of range(-reach, reach + 1)) {
                let v = (i) * u
                s.line([({x: x0 + v, y: y0 - 31}), ({x: x0 + v, y: y0 + 31})], 'dim', {width: 0.25, opacity: i == 0 ? 0.8 : 0.3})
                s.line([({x: x0 - 31, y: y0 + v}), ({x: x0 + 31, y: y0 + v})], 'dim', {width: 0.25, opacity: i == 0 ? 0.8 : 0.3})
            }
        }
        s.line(circle(x0, y0, 29), s.first, {width: 0.9, close: true})
        let shown = during(0, p / (P.steps.length - 1))
        let points = range(-reach, reach + 1).flatMap((a) => (range(-reach, reach + 1).filter(($0, $1) => (a * a + $0 * $0 == n)).map(($0, $1) => ([(a), ($0)]))))
            .toSorted((m, n) => Math.atan2(m[1], m[0]) - Math.atan2(n[1], n[0]))
        for (const [i, q] of points.entries()) {
            s.dot(x0 + q[0] * u, y0 - q[1] * u, 1.5, s.second, {opacity: Math.min(Math.max(shown * (points.length) - (i), 0), 1)})
        }
        s.text(`${P.answer}`, 90, 33, 11, {opacity: during(P.steps.length - 2, p)}) }
function drawNecklace(P, s, p, beads, colors) { let shades = [[s.second, 1], [s.first, 1], ['ink', 1], [s.second, 0.35], [s.first, 0.35]]
        let turn = during(0, p) + during(1, p)
        s.line(circle(50, 33, 21), 'dim', {width: 0.6, close: true})
        for (const i of range(0, beads)) {
            let angle = ((i) + turn) / (beads) * 2 * Math.PI - Math.PI / 2, shade = shades[(i * i + div(i, 2)) % colors]
            s.dot(50 + 21 * Math.cos(angle), 33 + 21 * Math.sin(angle), 6, 'paper')
            s.dot(50 + 21 * Math.cos(angle), 33 + 21 * Math.sin(angle), 6, shade[0], {opacity: shade[1]})
        }
        s.text(`${P.answer}`, 50, 33, 11, {opacity: during(P.steps.length - 2, p)}) }
function drawSphere(P, s, p, angles) { s.fill(circle(50, 33, 29), s.first, {opacity: 0.18})
        s.line(circle(50, 33, 29), s.first, {width: 0.7, close: true})
        for (const tilt of [0.32, 0.68]) {
            s.line(range(0, 40 + 1).map(($0, $1) => { let t = ($0) / 40 * Math.PI; return ({x: 50 - 29 * Math.cos(t), y: 33 + 29 * tilt * Math.sin(t) - 6}) }).filter(($0, $1) => (Math.hypot($0.x - 50, $0.y - 33) <= 29)), s.first, {width: 0.3, opacity: 0.6})
        }
        let corners = [({x: 50, y: 11}), ({x: 31, y: 42}), ({x: 70, y: 43})]
        let outline = range(0, 3).flatMap((i) => { let a = corners[i], b = corners[(i + 1) % 3], mid = ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2})
            let pull = ({x: mid.x + (mid.x - 50) * 0.62, y: mid.y + (mid.y - 32) * 0.62})
            return range(0, 20).map((k) => { let t = (k) / 20, u = 1 - t
                return ({x: u * u * a.x + 2 * u * t * pull.x + t * t * b.x, y: u * u * a.y + 2 * u * t * pull.y + t * t * b.y}) }) })
        s.fill(outline, s.second, {opacity: 0.25 + 0.65 * during(P.steps.length - 2, p)})
        s.line(outline, s.second, {width: 0.9, close: true})
        let faded = 1 - during(P.steps.length - 2, p)
        s.text(`${angles[0]}°`, 50, 18, 4.6, {opacity: faded}); s.text(`${angles[1]}°`, 38, 40, 4.6, {opacity: faded}); s.text(`${angles[2]}°`, 63, 41, 4.6, {opacity: faded})
        s.text(`${P.answer}`, 50, 33, 9, 'paper', {opacity: 1 - faded}) }
function drawLissajous(P, s, p, a, b) { let shift = Math.PI / (2 * a)
        function at(t) { return ({x: 50 + 42 * Math.cos(a * t), y: 33 - 28 * Math.cos(b * t + shift)}) }
        s.line(range(0, 720).map(($0, $1) => (at(($0) / 360 * Math.PI))), s.first, {width: 0.9, close: true})
        
        for (const m of range(1, Math.max(Math.trunc(a), 2))) { for (const n of range(0, Math.trunc(2 * b))) {
            let q = at((Math.PI * (n) - shift) / b + Math.PI * (m) / a)
            s.dot(q.x, q.y, 1.5, s.second, {opacity: during(0, p)})
        } }
        for (const m of range(1, Math.max(Math.trunc(b), 2))) { if (!(b > 1)) continue; for (const n of range(0, Math.trunc(2 * a))) {
            let q = at(Math.PI * (n) / a + Math.PI * (m) / b)
            s.dot(q.x, q.y, 1.5, 'ink', {opacity: during(1, p)})
        } } }
function drawEvenMatrix(P, s, p, n, d, r) { let side = 46.0, u = side / (n), left = 27.0 - 21 * during(0, p), top = 10.0
        for (const i of range(0, n)) { for (const j of range(0, n)) {
            let x = left + (j) * u, y = top + (i) * u
            s.box(x + 0.4, y + 0.4, u - 0.8, u - 0.8, i == j ? s.second : s.first, {opacity: i == j ? 1 : 0.28, round: 0.6})
            s.text(`${i == j ? d : r}`, x + u / 2, y + u / 2, u * 0.42, i == j ? 'paper' : 'ink')
        } }
        let big = (d + (n - 1) * r), small = (d - r), w = 34 / (n), scale = 42 / big
        for (const i of range(0, n)) {
            let value = i == 0 ? big : small, seen = i == 0 ? during(0, p) : during(1, p)
            let h = value * scale * seen, x = 60 + (i) * w
            s.box(x, 56 - h, w - 1.2, h, i == 0 ? s.second : s.first, {round: 0.5})
            s.text(`${Math.trunc(value)}`, x + (w - 1.2) / 2, 60.5, 4.4, {opacity: seen})
        } }
function drawPoles(P, s, p, pole, both) { let R = both ? pole + 2 : pole + 0.5, u = 27 / Math.max(R, pole + 1.4), x0 = 50.0, y0 = 33.0
        s.line([({x: 12, y: y0}), ({x: 88, y: y0})], {width: 0.35, opacity: 0.5})
        s.line([({x: x0, y: 3}), ({x: x0, y: 63})], {width: 0.35, opacity: 0.5})
        let caught = during(1, p)
        s.fill(circle(x0, y0, R * u), s.first, {opacity: 0.35 * caught})
        s.line(circle(x0, y0, R * u), s.first, {width: 0.6, opacity: 0.45, close: true})
        s.line(circle(x0, y0, R * u), s.first, {width: 1.3, drawn: during(0, p), close: true})
        for (const q of [pole, pole + 1]) {
            let isIn = q < R
            s.dot(x0 + q * u, y0, 1.7, 'ink')
            s.dot(x0 + q * u, y0, 2.2, s.second, {opacity: isIn ? caught : 0})
            s.text(`${Math.trunc(q)}`, x0 + q * u, y0 + 5, 5)
        } }
function drawString(P, s, p, n, k) { let x0 = 12.0, w = 76.0, y0 = 33.0
        let at = Math.min(Math.max(p / (P.steps.length - 1), 0), 1) * (n)
        s.line([({x: x0, y: y0}), ({x: x0 + w, y: y0})], {width: 0.35, opacity: 0.5})
        for (const j of range(1, n + 1)) {
            let seen = Math.min(Math.max(at - (j - 1), 0), 1), isLast = j == n
            s.line(range(0, 120 + 1).map(($0, $1) => { let t = ($0) / 120; return ({x: x0 + w * t, y: y0 - 20 * seen * Math.sin((j) * Math.PI * t)}) }),
                   isLast ? s.second : s.first, {width: isLast ? 1.4 : 0.7, opacity: seen * (isLast ? 1 : 0.4)})
        }
        s.dot(x0, y0, 1.6); s.dot(x0 + w, y0, 1.6)
        s.text(`0`, x0, y0 + 6, 5); s.text(k == 1 ? `π` : `π/${k}`, x0 + w, y0 + 6, 5) }
function drawQueue(P, s, p, arrive, serve) { let time = (x) => (60 / (serve - x)), top = 60 / (serve - arrive) * 1.9
        let g = new Graph(s, {x: [0, (serve * 1.06)], y: [0, top]})
        g.axes( {labels: p > 0.5})
        g.curve(s.first, time, {width: 1.4, to: serve - 60 / (top * 1.05)})
        g.segment([serve, 0], [serve, top], 'dim', {opacity: 0.6, width: 0.4})
        let end = during(P.steps.length - 2, p)
        g.segment([arrive, 0], [arrive, time(arrive)], s.second, {drawn: end})
        g.segment([arrive, time(arrive)], [0, time(arrive)], s.second, {drawn: end})
        g.dot(arrive, time(arrive), s.second, {opacity: end, size: 2}) }
function circle(x, y, r) { return range(0, 90).map(($0, $1) => (({x: x + r * Math.cos(($0) / 45 * Math.PI), y: y + r * Math.sin(($0) / 45 * Math.PI)}))) }
export function draw(P, s, p) { switch (P.k) {
case 'add': { const [a, b] = P.v; drawAdd(P, s, p, a, b)
break }
case 'times': { const [a, b] = P.v; drawTimes(P, s, p, a, b)
break }
case 'percent': { const [q, whole] = P.v; drawPercent(P, s, p, q, whole)
break }
case 'gcd': { const [a, b] = P.v; drawEuclid(P, s, p, a, b)
break }
case 'remainder': { const [base, power, prime] = P.v; drawCycle(P, s, p, base, power, prime)
break }
case 'addEquation': { const [x, b] = P.v; drawBalance(P, s, p, 1, x, b)
break }
case 'linear': { const [a, x, b] = P.v; drawBalance(P, s, p, a, x, b)
break }
case 'square': { const [half, x] = P.v; drawSquare(P, s, p, half, x)
break }
case 'perimeter': { const [w, h] = P.v; drawPerimeter(P, s, p, w, h)
break }
case 'angle': { const [a, b] = P.v; drawAngles(P, s, p, (a), (b))
break }
case 'right': { const [a, b, c] = P.v; drawRight(P, s, p, (a), (b), (c))
break }
case 'box': { const [a, b, c, ] = P.v; drawBox(P, s, p, a, b, c)
break }
case 'cosine': { const [a, b, c] = P.v; drawCosine(P, s, p, (a), (b), c)
break }
case 'integral': { const [a, b] = P.v; drawIntegral(P, s, p, a, b)
break }
case 'constantRate': { drawField(P, s, p)
break }
case 'linearRate': { drawField(P, s, p)
break }
case 'settle': { drawField(P, s, p)
break }
case 'separable': { drawField(P, s, p)
break }
case 'betterDeal': { const [n1, e1, n2, e2] = P.v; drawEggs(P, s, p, n1, e1, n2, e2)
break }
case 'discount': { const [price, off, extra] = P.v; drawDiscount(P, s, p, price, off, extra)
break }
case 'positiveTest': { const [sick, alarms] = P.v; drawPeople(P, s, p, sick, alarms)
break }
case 'system': { drawGraph(P, s, p)
break }
case 'cubic': { drawGraph(P, s, p)
break }
case 'bestFit': { drawGraph(P, s, p)
break }
case 'readLine': { drawGraph(P, s, p)
break }
case 'slope': { drawGraph(P, s, p)
break }
case 'roots': { drawGraph(P, s, p)
break }
case 'vertex': { drawGraph(P, s, p)
break }
case 'sineZeros': { drawGraph(P, s, p)
break }
case 'limit': { drawGraph(P, s, p)
break }
case 'derivative': { drawGraph(P, s, p)
break }
case 'factorialIntegral': { drawGraph(P, s, p)
break }
case 'breakEven': { drawGraph(P, s, p)
break }
case 'fence': { drawGraph(P, s, p)
break }
case 'dot': { const [a, b, x, y] = P.v; drawDot(P, s, p, a, b, x, y)
break }
case 'matrixTimes': { const [a, b, c, d, x, y] = P.v; drawMove(P, s, p, a, b, c, d, x, y)
break }
case 'determinant': { const [a, b, c, d] = P.v; drawArea(P, s, p, a, b, c, d)
break }
case 'eigen': { const [a, b] = P.v; drawStretch(P, s, p, (a), (b))
break }
case 'twoSquares': { const [n] = P.v; drawLattice(P, s, p, n)
break }
case 'necklace': { const [beads, colors] = P.v; drawNecklace(P, s, p, beads, colors)
break }
case 'sphereTriangle': { const [a, b, c, ] = P.v; drawSphere(P, s, p, [a, b, c])
break }
case 'lissajous': { const [a, b] = P.v; drawLissajous(P, s, p, (a), (b))
break }
case 'evenMatrix': { const [size, d, r] = P.v; drawEvenMatrix(P, s, p, size, d, r)
break }
case 'residue': { const [, pole, both] = P.v; drawPoles(P, s, p, (pole), both)
break }
case 'standingWave': { const [n, k] = P.v; drawString(P, s, p, n, k)
break }
case 'queue': { const [arrive, serve] = P.v; drawQueue(P, s, p, (arrive), (serve))
break }
case 'chain': { break }
case 'secondOrder': { break }
} }
