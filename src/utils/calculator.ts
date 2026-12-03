export type Operator = '+' | '\u2212' | '\u00d7' | '\u00f7'

export function calculate(a: number, b: number, op: Operator): number {
  switch (op) {
    case '+': return a + b
    case '\u2212': return a - b
    case '\u00d7': return a * b
    case '\u00f7': return a / b
  }
}

export function cleanNumber(number: number): string {
  if (!Number.isFinite(number)) return 'Error'
  return String(Number(number.toPrecision(12)))
}
