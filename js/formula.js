// How math is written in strings. The chemistry and physics sites have their own, sites/formula.js.
export const isFormula = false
export const plain = s => s
export const keepUnits = s => s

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

export const spoken = s => s.replaceAll('}^{', ' to ').replaceAll('^2', ' squared').replaceAll('^3', ' cubed').replaceAll('^', ' to the power ')
  .replaceAll('∫', 'integral from ').replaceAll('_', '').replace(/[{}]/g, ' ').replaceAll('−', 'minus ').replaceAll('′', ' prime')

