// Made by scripts/sister-sites.py. Do not edit by hand.
// How chemistry and physics are written in strings: `H_2O`, `SO_4^{2−}`, `m/s^2`. Matches the apps' Core/Formula.swift.
import { site } from './site.js'
export const isFormula = true
const raised = { '+': '⁺', '−': '⁻', n: 'ⁿ' }, lowered = { a: 'ₐ', p: 'ₚ', n: 'ₙ' }
;[...'⁰¹²³⁴⁵⁶⁷⁸⁹'].forEach((c, i) => { raised[i] = c }); [...'₀₁₂₃₄₅₆₇₈₉'].forEach((c, i) => { lowered[i] = c })

/** Reads `x^2`, `e^{−x}` and `∫_{0}^{3}`. */
export function parse(string) {
  const tokens = []
  let place = 'line', inBraces = false
  for (const c of string) {
    if (c === '^' && !inBraces) place = 'raised'
    else if (c === '_' && !inBraces) place = 'lowered'
    else if (c === '{' && place !== 'line') inBraces = true
    else if (c === '}' && inBraces) { inBraces = false; place = 'line' }
    else { tokens.push({ c, place }); if (!inBraces) place = 'line' }
  }
  return tokens
}

/** For sentences, where the small figures have to sit inside ordinary text. */
export const plain = s => parse(s).map(({ c, place }) => (place === 'raised' ? raised[c] : place === 'lowered' ? lowered[c] : c) ?? c).join('')
const units = new RegExp(`(\\d) (${site.units})(?![\\p{L}\\p{N}_])`, 'gu')
/** A number and its unit stay on one line. */
export const keepUnits = s => s.replace(units, '$1\u00a0$2')
/** For screen readers: charges and powers of ten are said, small figures are simply read. */
export function spoken(string) {
  let words = '', last = null
  for (const t of parse(string)) {
    if (t.place !== (last?.place ?? 'line')) words += t.place === 'raised' && last?.place === 'line' && /\p{N}/u.test(last.c) ? ' to the power ' : ' '
    words += site.said[t.c] ?? (t.c === '□' ? ' blank ' : t.c === '−' ? ' minus ' : t.c === '+' ? ' plus ' : t.c === '=' && t.place === 'line' ? ' equals ' : t.c)
    last = t
  }
  return words.split(' ').filter(Boolean).join(' ')
}
