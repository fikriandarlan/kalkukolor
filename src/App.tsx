import { useCallback, useEffect, useState } from 'react'
import './App.css'

type Operator = '+' | '−' | '×' | '÷'
type Calculation = { id: string; expression: string; result: string }
const HISTORY_KEY = 'kalkulator-pintar-history-v1'
const operators: Operator[] = ['+', '−', '×', '÷']
const keypad = ['AC', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '⌫', '0', '.', '=']

function calculate(a: number, b: number, op: Operator): number {
  switch (op) {
    case '+': return a + b
    case '−': return a - b
    case '×': return a * b
    case '÷': return a / b
  }
}
function pretty(value: string): string {
  if (value === 'Error') return value
  const [integer, fraction] = value.split('.')
  const isNegative = integer.startsWith('-')
  const digits = isNegative ? integer.slice(1) : integer
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${isNegative ? '−' : ''}${grouped}${fraction === undefined ? '' : ',' + fraction}`
}
function cleanNumber(number: number): string {
  if (!Number.isFinite(number)) return 'Error'
  return String(Number(number.toPrecision(12)))
}
function loadHistory(): Calculation[] {
  try {
    const stored = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
    return Array.isArray(stored) ? stored.slice(0, 30) : []
  } catch { return [] }
}

function App() {
  const [display, setDisplay] = useState('0')
  const [previous, setPrevious] = useState<string | null>(null)
  const [operator, setOperator] = useState<Operator | null>(null)
  const [waiting, setWaiting] = useState(false)
  const [expression, setExpression] = useState('')
  const [history, setHistory] = useState<Calculation[]>(loadHistory)
  const [showHistory, setShowHistory] = useState(false)

  const press = useCallback((key: string) => {
    if (/^\d$/.test(key)) {
      if (display === 'Error' || waiting) { setDisplay(key); setWaiting(false) }
      else setDisplay(old => old === '0' ? key : old.length < 18 ? old + key : old)
      return
    }
    if (key === '.') {
      if (waiting || display === 'Error') { setDisplay('0.'); setWaiting(false) }
      else if (!display.includes('.')) setDisplay(old => old + '.')
      return
    }
    if (key === 'AC') {
      setDisplay('0'); setPrevious(null); setOperator(null); setWaiting(false); setExpression('')
      return
    }
    if (key === '⌫') {
      if (waiting || display === 'Error') { setDisplay('0'); setWaiting(false) }
      else setDisplay(old => old.length <= 1 || (old.length === 2 && old.startsWith('-')) ? '0' : old.slice(0, -1))
      return
    }
    if (key === '±') {
      if (display !== 'Error' && Number(display) !== 0) setDisplay(old => old.startsWith('-') ? old.slice(1) : '-' + old)
      return
    }
    if (key === '%') {
      if (display !== 'Error') setDisplay(cleanNumber(Number(display) / 100))
      return
    }
    if (operators.includes(key as Operator)) {
      if (display === 'Error') return
      if (previous !== null && operator && !waiting) {
        const value = cleanNumber(calculate(Number(previous), Number(display), operator))
        setDisplay(value)
        setPrevious(value === 'Error' ? null : value)
      } else setPrevious(display)
      setOperator(key as Operator)
      setWaiting(true)
      setExpression('')
      return
    }
    if (key === '=' && previous !== null && operator && !waiting && display !== 'Error') {
      const statement = `${pretty(previous)} ${operator} ${pretty(display)}`
      const result = cleanNumber(calculate(Number(previous), Number(display), operator))
      setDisplay(result)
      setExpression(statement + ' =')
      setPrevious(null); setOperator(null); setWaiting(true)
      if (result !== 'Error') {
        const entry = { id: `${Date.now()}-${Math.random()}`, expression: statement, result }
        setHistory(old => [entry, ...old].slice(0, 30))
      }
    }
  }, [display, operator, previous, waiting])

  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  }, [history])

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.altKey || event.metaKey) return
      const translate: Record<string, string> = { '*': '×', '/': '÷', '-': '−', 'Enter': '=', 'Backspace': '⌫', 'Escape': 'AC', ',': '.', '=': '=' }
      const key = translate[event.key] ?? event.key
      if (/^\d$/.test(key) || operators.includes(key as Operator) || ['.', '=', '⌫', 'AC', '%'].includes(key)) {
        event.preventDefault(); press(key)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [press])

  return (
    <main className="page">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="layout">
        <aside className="intro">
          <div className="brand"><span className="brand-icon" aria-hidden="true">F</span><span>Thefikside</span></div>
          
          <h1>Kalkulator<br/><em>Pintar.</em></h1>
          <p className="subtitle">Hitung lebih mudah. Antarmuka bersih, hasil presisi, dan riwayat yang selalu siap saat dibutuhkan.</p>
          <div className="features"><span>↗ RESPONSIVE</span><span>⌘ KEYBOARD READY</span><span>◷ RIWAYAT LOKAL</span></div>
          <footer className="intro-foot">Fikside - © 2026</footer>
        </aside>
        <section className="phone-wrap" aria-label="Kalkulator Pintar">
          <div className="calculator">
            <header className="calc-top"><span className="logo-mark" aria-hidden="true">F</span><div><strong>Kalkulator Pintar</strong><small>by Fikside</small></div><button className={`history-toggle ${showHistory ? 'selected' : ''}`} onClick={() => setShowHistory(v => !v)} title="Buka riwayat" aria-label="Buka riwayat">◷</button></header>
            {showHistory ? (
              <div className="history-panel">
                <div className="history-heading"><div><span className="eyebrow">AKTIVITAS</span><h2>Riwayat hitung</h2></div><button className="text-button" onClick={() => setHistory([])} disabled={history.length === 0}>Hapus semua</button></div>
                <div className="history-list">{history.length ? history.map(item => <button key={item.id} className="history-entry" onClick={() => { setDisplay(item.result); setPrevious(null); setOperator(null); setWaiting(true); setExpression(item.expression + ' ='); setShowHistory(false) }}><span>{item.expression}</span><strong>{pretty(item.result)}</strong></button>) : <div className="history-empty">Belum ada riwayat.<br/>Mulai hitung untuk melihat hasil di sini.</div>}</div>
                <button className="back-button" onClick={() => setShowHistory(false)}>← Kembali ke kalkulator</button>
              </div>
            ) : (
              <>
                <div className="display" aria-live="polite"><span className="eyebrow">HASIL PERHITUNGAN</span><div className="expression">{expression || (previous !== null && operator ? `${pretty(previous)} ${operator}` : 'Siap menghitung')}</div><output className="result">{pretty(display)}</output></div>
                <div className="divider-line" />
                <div className="keypad">{keypad.map((key, index) => <button key={index} className={`key ${['AC','±','%','⌫'].includes(key) ? 'utility' : ''} ${operators.includes(key as Operator) ? 'operator' : ''} ${key === '=' ? 'equal' : ''}`} onClick={() => press(key)} aria-label={key === '⌫' ? 'Hapus satu karakter' : key}>{key}</button>)}</div>
                <div className="calc-bottom"><span><span className="tiny-dot" /> SISTEM SIAP</span><span>ESC untuk reset</span></div>
              </>
            )}
          </div>
          <p className="helper">TIP: Gunakan keyboard untuk menghitung lebih cepat.</p>
        </section>
      </div>
    </main>
  )
}
export default App
