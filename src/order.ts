import { useSyncExternalStore } from 'react'
import { courses, slotsFor, type Course } from './data/courses'

export type Format = 'In-person' | 'Online'
/** One class in the order. An order is for one student, so a class appears once. */
export type Line = { id: string; slot: string; format: Format }
export type PlacedOrder = { number: string; total: number; payment: string; lines: Line[] }

const ORDER_KEY = 'happyeducation-order'
const PLACED_KEY = 'happyeducation-placed-order'

function isLine(l: Line) {
  const c = courses.find((x) => x.id === l?.id)
  return !!c && slotsFor(c).some((s) => s.id === l.slot) && (l.format === 'In-person' || (l.format === 'Online' && !!c.onlinePrice))
}

// Skips classes or times that have left the site since the order was saved.
function parse(json: string | null): Line[] {
  try {
    const saved = JSON.parse(json ?? '[]')
    return Array.isArray(saved) ? saved.filter(isLine) : []
  } catch {
    return []
  }
}

// Storage can be switched off in the browser. The order then lasts until the page closes.
function read(kind: 'localStorage' | 'sessionStorage', key: string) {
  try { return window[kind].getItem(key) } catch { return null }
}
function write(kind: 'localStorage' | 'sessionStorage', key: string, value: unknown) {
  try { window[kind].setItem(key, JSON.stringify(value)) } catch { /* see above */ }
}

let lines = parse(read('localStorage', ORDER_KEY))
const listeners = new Set<() => void>()

function set(next: Line[]) {
  lines = next
  write('localStorage', ORDER_KEY, next)
  listeners.forEach((f) => f())
}

window.addEventListener('storage', (e) => {
  if (e.key !== ORDER_KEY && e.key !== null) return
  lines = parse(e.newValue)
  listeners.forEach((f) => f())
})

export function useOrder() {
  return useSyncExternalStore((f) => {
    listeners.add(f)
    return () => listeners.delete(f)
  }, () => lines)
}

export function putLine(line: Line) {
  set(lines.some((l) => l.id === line.id) ? lines.map((l) => (l.id === line.id ? line : l)) : [...lines, line])
}
export const removeLine = (id: string) => set(lines.filter((l) => l.id !== id))

// Kept for this tab only, without names or contact details, so the payment
// instructions survive a refresh.
let placed: PlacedOrder | null = null
export function finishOrder(order: PlacedOrder) {
  placed = order
  write('sessionStorage', PLACED_KEY, order)
  set([])
}
export function lastOrder(): PlacedOrder | null {
  if (placed) return placed
  try {
    const saved = JSON.parse(read('sessionStorage', PLACED_KEY) ?? 'null')
    return saved && Array.isArray(saved.lines) && saved.lines.every(isLine) ? saved : null
  } catch {
    return null
  }
}

export const priceOf = (c: Course, format: Format) => (format === 'Online' && c.onlinePrice ? c.onlinePrice : c.price)
export const money = (n: number) => `$${n}`

/** "2:00PM – 4:00PM" as minutes after midnight. */
function minutes(time: string) {
  return [...time.matchAll(/(\d+):(\d+)(AM|PM)/g)].map(([, h, m, half]) => (Number(h) % 12) * 60 + Number(m) + (half === 'PM' ? 720 : 0))
}

/** Lines with their class, time and price, in the order they happen each week. */
export function detail(order: Line[]) {
  const items = order.map((line) => {
    const course = courses.find((c) => c.id === line.id)!
    const slot = slotsFor(course).find((s) => s.id === line.slot)!
    const [start, end] = minutes(slot.time)
    const price = priceOf(course, line.format)
    return { line, course, slot, start, end, price, amount: Number(price.replace(/[^\d.]/g, '')) }
  })
  return items
    .map((a) => ({ ...a, clash: items.find((b) => b !== a && a.slot.label === b.slot.label && a.start < b.end && b.start < a.end)?.course.name }))
    .sort((a, b) => a.slot.label.localeCompare(b.slot.label) || a.start - b.start)
}
export type Item = ReturnType<typeof detail>[number]
export const totalOf = (items: Item[]) => items.reduce((sum, i) => sum + i.amount, 0)

/** Such as HE-261229-7KQ4. Leaves out letters and digits that look alike. */
export function newOrderNumber() {
  const letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
  const d = new Date()
  const date = [d.getFullYear() % 100, d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('')
  const code = Array.from(crypto.getRandomValues(new Uint8Array(4)), (n) => letters[n % letters.length]).join('')
  return `HE-${date}-${code}`
}
