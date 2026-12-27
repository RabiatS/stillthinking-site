// What is remembered, in this browser only. Same rules as the app's AppModel.swift.
import { realms, realmNamed, maxLevel, dayNumber, question, example, kindName, dateOf } from './daily.js'
const key = 'stillthinking.v1'
const isWhole = (n, low, high) => Number.isInteger(n) && n >= low && n <= high

/** Anything stored could have been edited or half written, so only what makes sense is kept. */
export function clean(raw) {
  const out = { levels: {}, outcomes: {}, examplesSeen: [], subjects: null }
  if (!raw || typeof raw !== 'object') return out
  for (const { id } of realms) {
    const l = raw.levels?.[id]
    if (isWhole(l?.level, 1, maxLevel)) out.levels[id] = { level: l.level, run: isWhole(l.run, -1, 1) ? l.run : 0 }
  }
  for (const [day, all] of Object.entries(raw.outcomes ?? {})) {
    if (!/^-?\d{1,6}$/.test(day) || !all || typeof all !== 'object') continue
    for (const { id } of realms) {
      const o = Object.hasOwn(all, id) ? all[id] : null
      if (o && isWhole(o.level, 1, maxLevel) && isWhole(o.tries, 0, 1e6) && typeof o.isSolved === 'boolean') (out.outcomes[day] ??= {})[id] = { level: o.level, tries: o.tries, isSolved: o.isSolved }
    }
  }
  if (Array.isArray(raw.examplesSeen)) out.examplesSeen = raw.examplesSeen.filter(s => typeof s === 'string' && /^[a-z]+\.[1-6](\.[a-zA-Z0-9]+)?$/.test(s))
  if (Array.isArray(raw.subjects)) { const s = realms.map(r => r.id).filter(id => raw.subjects.includes(id)); if (s.length) out.subjects = s }
  return out
}

let saved, day = dayNumber(), isRefused = false
export const canSave = () => { try { localStorage.setItem(key + '.test', '1'); localStorage.removeItem(key + '.test'); return true } catch { return false } }
export function load() { if (isRefused) return; try { saved = clean(JSON.parse(localStorage.getItem(key))) } catch { saved = clean() } }
/** Read before each change, in case another tab moved on. Keeps what is in memory where storage is refused. */
function sync() { if (isRefused) return; try { const raw = localStorage.getItem(key); if (raw) saved = clean(JSON.parse(raw)) } catch { /* keep memory */ } }
function save() { try { localStorage.setItem(key, JSON.stringify(saved)) } catch { isRefused = true /* Private windows may refuse. The day still works. */ } }
load()

export const app = {
  key,
  get day() { return day },
  /** True when midnight has passed since the last look. */
  refreshDay() { const now = dayNumber(); if (now === day) return false; day = now; return true },
  get hasChosen() { return saved.subjects !== null },
  get subjects() { return (saved.subjects ?? []).map(realmNamed) },
  setSubjects(ids) { if (ids.size) { sync(); saved.subjects = realms.map(r => r.id).filter(id => ids.has(id)); save() } },
  outcome: id => saved.outcomes[day]?.[id] ?? null,
  level: id => app.outcome(id)?.level ?? saved.levels[id]?.level ?? null,
  setLevel(id, level) { sync(); saved.levels[id] = { level, run: 0 }; save() },
  question: id => app.level(id) && question(id, app.level(id), day),
  example: id => app.level(id) && example(id, app.level(id), day),
  hasSeenExample: id => saved.examplesSeen.includes(kindName(id, app.level(id), day)),
  markExampleSeen(id) { sync(); if (!app.hasSeenExample(id)) { saved.examplesSeen.push(kindName(id, app.level(id), day)); save() } },
  get doneToday() { return app.subjects.filter(r => app.outcome(r.id)).length },
  get next() { return app.subjects.find(r => !app.outcome(r.id)) ?? null },
  /** Counts once a day. Two clean days in a row move the level up, two that needed the working move it down. */
  finish(id, tries, isSolved) {
    sync()
    const level = app.level(id)
    if (app.outcome(id) || !level) return
    ;(saved.outcomes[day] ??= {})[id] = { level, tries, isSolved }
    const state = saved.levels[id]
    if (state && (!isSolved || tries === 1)) {
      state.run = isSolved ? Math.max(state.run, 0) + 1 : Math.min(state.run, 0) - 1
      if (Math.abs(state.run) >= 2) saved.levels[id] = { level: Math.min(Math.max(level + Math.sign(state.run), 1), maxLevel), run: 0 }
    }
    save()
  },
  get streak() {
    const has = d => Object.keys(saved.outcomes[d] ?? {}).length > 0
    let d = has(day) ? day : day - 1, length = 0
    while (has(d)) { length++; d-- }
    return { length, hasToday: has(day), week: [6, 5, 4, 3, 2, 1, 0].map(n => has(day - n)) }
  },
  get result() {
    if (!app.hasChosen || app.next) return null
    const n = app.streak.length
    return {
      entries: app.subjects.map(r => { const o = app.outcome(r.id); return { name: r.name, mark: !o.isSolved ? 'shown' : o.tries === 1 ? 'first' : 'later' } }),
      date: dateOf(day).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
      streak: n === 1 ? '1 day in a row' : `${n} days in a row`,
    }
  },
}

/** Finds a level in at most three questions by halving the range. */
export class LevelFinder {
  low = 1; high = maxLevel; best = 1
  get next() { return this.low <= this.high ? Math.trunc((this.low + this.high) / 2) : null }
  answer(isCorrect) { const at = this.next; if (isCorrect) { this.best = at; this.low = at + 1 } else this.high = at - 1 }
}
