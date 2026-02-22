// Pure utility functions — no side effects, no state

export function getLocalDateStr(d = new Date()) {
  const year = d.getFullYear()
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function getYesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return getLocalDateStr(d)
}

export function daysBetween(dateStrA, dateStrB) {
  const a = new Date(dateStrA + 'T00:00:00')
  const b = new Date(dateStrB + 'T00:00:00')
  return Math.round(Math.abs(b - a) / (1000 * 60 * 60 * 24))
}

export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// Color palette for habits (cycles through on add)
export const HABIT_COLORS = [
  '#FF6B35', // orange
  '#A855F7', // purple
  '#06B6D4', // cyan
  '#F59E0B', // amber
  '#EC4899', // pink
  '#10B981', // emerald
  '#EF4444', // red
  '#3B82F6', // blue
]

// Interpolate mountain color from blood-red (0%) → spring-green (100%)
const COLOR_KEYFRAMES = [
  { p: 0,   h: 0,   s: 70, l: 25 },
  { p: 20,  h: 15,  s: 75, l: 30 },
  { p: 40,  h: 30,  s: 80, l: 40 },
  { p: 60,  h: 45,  s: 85, l: 50 },
  { p: 80,  h: 55,  s: 90, l: 55 },
  { p: 100, h: 95,  s: 70, l: 50 },
]

function lerp(a, b, t) {
  return a + (b - a) * t
}

export function getMountainColor(progress) {
  // progress: 0-100 (100 = mountain fully eroded = habit broken)
  const lower = [...COLOR_KEYFRAMES].reverse().find(k => k.p <= progress) || COLOR_KEYFRAMES[0]
  const upper = COLOR_KEYFRAMES.find(k => k.p >= progress) || COLOR_KEYFRAMES[COLOR_KEYFRAMES.length - 1]
  if (lower === upper) return `hsl(${lower.h}, ${lower.s}%, ${lower.l}%)`
  const t = (progress - lower.p) / (upper.p - lower.p)
  return `hsl(${Math.round(lerp(lower.h, upper.h, t))}, ${Math.round(lerp(lower.s, upper.s, t))}%, ${Math.round(lerp(lower.l, upper.l, t))}%)`
}

export function getMountainProgress(remainingDays) {
  return Math.round(((66 - remainingDays) / 66) * 100)
}

export const MILESTONES = [7, 14, 21, 30, 50, 66]

export const MILESTONE_MESSAGES = {
  7:  { title: 'One Week Strong!',     sub: 'Your mountain is trembling.',        emoji: '🔥' },
  14: { title: 'Two Weeks!',           sub: 'The peak is starting to crack.',     emoji: '⚡' },
  21: { title: 'Three Weeks!',         sub: 'The habit loop is breaking down.',   emoji: '💪' },
  30: { title: 'One Month!',           sub: 'Halfway up the sky.',                emoji: '🌟' },
  50: { title: '50 Days!',             sub: 'Almost nothing left to climb.',      emoji: '🚀' },
  66: { title: 'MOUNTAIN DESTROYED!',  sub: 'You broke the habit. For real.',     emoji: '🏔️' },
}

export const CATEGORIES = [
  { id: 'phone',     label: 'Phone',     icon: '📱' },
  { id: 'smoking',   label: 'Smoking',   icon: '🚬' },
  { id: 'alcohol',   label: 'Alcohol',   icon: '🍺' },
  { id: 'food',      label: 'Food',      icon: '🍕' },
  { id: 'gambling',  label: 'Gambling',  icon: '🎰' },
  { id: 'shopping',  label: 'Shopping',  icon: '🛍️' },
  { id: 'other',     label: 'Other',     icon: '✨' },
]
