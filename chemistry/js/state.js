// Made by scripts/sister-sites.py. Do not edit by hand.
// What is remembered, in this browser only. Same rules as the app's AppModel.swift.
import { realms, realmNamed, shared, sharedNumber, sharedLevel, sharedQuestion, sharedExample, maxLevel, dayNumber, question, example, kindName, dateOf } from './daily.js'
import { site } from './site.js'
const { key, squares } = site
const isShared = id => id === shared.id
const isWhole = (n, low, high) => Number.isInteger(n) && n >= low && n <= high

/** Anything stored could have been edited or half written, so only what makes sense is kept. */
export function clean(raw) {
  const out = { levels: {}, outcomes: {}, examplesSeen: [], subjects: null, tries: {} }
  if (!raw || typeof raw !== 'object') return out
  for (const { id } of realms) {
    const l = raw.levels?.[id]
    if (isWhole(l?.level, 1, maxLevel)) out.levels[id] = { level: l.level, run: isWhole(l.run, -1, 1) ? l.run : 0 }
  }
  for (const [day, all] of Object.entries(raw.outcomes ?? {})) {
    if (!/^-?\d{1,6}$/.test(day) || !all || typeof all !== 'object') continue
    for (const { id } of [shared, ...realms]) {
      const o = Object.hasOwn(all, id) ? all[id] : null
      if (o && isWhole(o.level, 1, maxLevel) && isWhole(o.tries, 0, 1e6) && typeof o.isSolved === 'boolean') (out.outcomes[day] ??= {})[id] = { level: o.level, tries: o.tries, isSolved: o.isSolved }
    }
  }
  if (Number.isInteger(raw.tries?.day)) {
    out.tries.day = raw.tries.day
    for (const { id } of [shared, ...realms]) if (Object.hasOwn(raw.tries, id) && isWhole(raw.tries[id], 1, 1e6)) out.tries[id] = raw.tries[id]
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
  /** True until the first question is finished or a subject is chosen. */
  get isNew() { return !app.hasChosen && !Object.keys(saved.outcomes).length },
  get subjects() { return (saved.subjects ?? []).map(realmNamed) },
  setSubjects(ids) { if (ids.size) { sync(); saved.subjects = realms.map(r => r.id).filter(id => ids.has(id)); save() } },
  outcome: id => saved.outcomes[day]?.[id] ?? null,
  level: id => isShared(id) ? sharedLevel(day) : app.outcome(id)?.level ?? saved.levels[id]?.level ?? null,
  setLevel(id, level) { sync(); saved.levels[id] = { level, run: 0 }; save() },
  question: id => isShared(id) ? sharedQuestion(day) : app.level(id) && question(id, app.level(id), day),
  example: id => isShared(id) ? sharedExample(day) : app.level(id) && example(id, app.level(id), day),
  hasSeenExample: id => isShared(id) || saved.examplesSeen.includes(kindName(id, app.level(id), day)),
  markExampleSeen(id) { sync(); if (!app.hasSeenExample(id)) { saved.examplesSeen.push(kindName(id, app.level(id), day)); save() } },
  /** What makes up the day. The shared question comes first, but someone who went straight to their own subjects is not held to it. */
  get today() {
    const { subjects } = app, asksShared = app.outcome(shared.id) || !subjects.some(r => app.outcome(r.id))
    return asksShared ? [shared, ...subjects] : subjects
  },
  get doneToday() { return app.today.filter(r => app.outcome(r.id)).length },
  get next() { return app.today.find(r => !app.outcome(r.id)) ?? null },
  /** Tries at a question that is not finished, so leaving and coming back does not make the next one the first. */
  tries: id => saved.tries.day === day ? saved.tries[id] ?? 0 : 0,
  setTries(id, n) { if (app.tries(id) === n) return; sync(); if (saved.tries.day !== day) saved.tries = { day }; saved.tries[id] = n; save() },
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
    if (app.next) return null
    if (!app.hasChosen) return app.sharedResult
    const date = dateOf(day).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })
    const entries = app.today.map(r => ({ name: r.name, mark: markOf(app.outcome(r.id)) }))
    return { entries, line: `${date}, ${streakText()}`, text: `${site.name}, ${date}\n${entries.map(e => squares[e.mark]).join('')}\n${streakText()}` }
  },
  /** How the question everyone shares went, to compare with friends. Never the answer. */
  get sharedResult() {
    const o = app.outcome(shared.id)
    if (!o) return null
    const name = !o.isSolved ? 'Saw it worked' : o.tries === 1 ? 'Got it first try' : `Got it in ${o.tries} tries`, mark = markOf(o), number = sharedNumber(day)
    return { entries: [{ name, mark }], line: `${shared.name}, day ${number}`, text: `${site.name}, day ${number}\n${squares[mark]} ${name}\n${streakText()}` }
  },
}

const markOf = o => !o.isSolved ? 'shown' : o.tries === 1 ? 'first' : 'later'
const streakText = () => { const n = app.streak.length; return n === 1 ? '1 day in a row' : `${n} days in a row` }

/** Finds a level in at most three questions by halving the range. */
export class LevelFinder {
  low = 1; high = maxLevel; best = 1
  get next() { return this.low <= this.high ? Math.trunc((this.low + this.high) / 2) : null }
  answer(isCorrect) { const at = this.next; if (isCorrect) { this.best = at; this.low = at + 1 } else this.high = at - 1 }
}
