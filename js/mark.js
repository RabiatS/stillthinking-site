// The icon for the day: a square that completes, with its last corner still thinking. Matches the app's DaySquare.swift.
const make = (tag, ...inside) => { const el = document.createElement(tag); el.append(...inside); return el }
export function daySquare() {
  const pieces = [1, 2, 3, 4, 5].map(() => make('i')), box = make('div', ...pieces, make('b'), make('span', make('u'), make('u'), make('u')))
  box.className = 'square'; box.setAttribute('aria-hidden', 'true')
  return { box, fill: p => { pieces.forEach((el, i) => el.classList.toggle('on', p * 6 >= i + 0.999)); box.classList.toggle('whole', p >= 0.999) } }
}
/** The finished icon on the picture that gets shared. `u` is one of the icon's 664 units. */
export function paintMark(c, x0, y0, u, { ink, first, second }, box) {
  for (const [x, y, w, h, color] of [[0, 0, 368, 368, second], [392, 0, 124, 368, first], [540, 0, 124, 368, first], [0, 392, 368, 124, first], [0, 540, 368, 124, first], [392, 392, 272, 272, ink]]) box(x0 + x * u, y0 + y * u, w * u, h * u, 28 * u, color)
}
