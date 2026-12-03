import { describe, expect, it } from 'vitest'
import { calculate, cleanNumber } from './calculator'

describe('Calculator', () => {
  it('penjumlahan', () => {
    expect(calculate(10, 5, '+')).toBe(15)
  })

  it('pengurangan', () => {
    expect(calculate(10, 5, '\u2212')).toBe(5)
  })

  it('perkalian', () => {
    expect(calculate(10, 5, '\u00d7')).toBe(50)
  })

  it('pembagian', () => {
    expect(calculate(10, 5, '\u00f7')).toBe(2)
  })

  it('bilangan negatif', () => {
    expect(calculate(-10, 5, '+')).toBe(-5)
  })

  it('bilangan desimal', () => {
    expect(cleanNumber(calculate(0.1, 0.2, '+'))).toBe('0.3')
  })

  it('pembagian dengan nol', () => {
    expect(cleanNumber(calculate(10, 0, '\u00f7'))).toBe('Error')
  })

  it('hasil tidak valid', () => {
    expect(cleanNumber(NaN)).toBe('Error')
  })

  it('hasil infinity', () => {
    expect(cleanNumber(Infinity)).toBe('Error')
  })
})
