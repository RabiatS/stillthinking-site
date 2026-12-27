// The screens. Each one builds its own elements; text always goes in as text, never as markup.
import { app, load, canSave, LevelFinder } from './state.js'
import { realms, realmNamed, shared, sharedNumber, levelName, maxLevel, sample } from './daily.js'
import { draw } from './picture.js'
import { Sketch, surface, palette, serif } from './sketch.js'
import { printed, handwriting, spoken } from './pen.js'
import { Scrubber } from './scrubber.js'

const main = document.getElementById('main'), bar = document.getElementById('bar'), toast = document.getElementById('toast')

/** h('button.main', { onclick }, 'Start') */
function h(tag, ...rest) {
  const [name, ...classes] = tag.split('.'), el = document.createElement(name || 'div')
  el.className = classes.join(' ')
  for (const item of rest.flat()) {
    if (item == null || item === false) continue
    if (item instanceof Node || typeof item !== 'object') el.append(item)
    else for (const [k, v] of Object.entries(item)) k in el && !k.includes('-') ? el[k] = v : el.setAttribute(k, v)
  }
  return el
}
const icons = {
  back: 'M15 5l-7 7 7 7', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6', replay: 'M4 5v5h5M4.6 14.5A8 8 0 1 0 6 6.3L4 10',
  info: 'M12 11v6M12 7.2v.1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z', delete: 'M8 5h12v14H8l-6-7zM11 9.5l5 5M16 9.5l-5 5',
  erase: 'M8 19l-4-4 10-10 6 6-8 8zM9 10l6 6M8 19h12', share: 'M12 15V3M8 7l4-4 4 4M6 11H5v10h14V11h-1',
}
function icon(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('aria-hidden', 'true'); path.setAttribute('d', icons[name]); svg.append(path)
  return svg
}
const tool = (name, label, onclick, tag = 'button') => h(tag, { onclick, 'aria-label': label, title: label }, icon(name))
let toastTimer
function say(text) { toast.textContent = text; toast.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 2600) }

// Parts shared between screens
const isBright = (id, level) => id === 'numbers' && level <= 2
const promptOf = P => printed(P.prompt, P.isStory ? 'story' : P.isMatrix ? 'matrix' : '', P.isStory)
const askOf = P => printed(P.ask, 'ask', !P.ask.includes('^'))
const figure = (P, bright, progress = () => 0) => P.hasFigure && surface('figure', (c, w, hh) => draw(P, new Sketch(c, w, hh, palette(bright)), progress()))

let lastShown = null
/** The icon, drawn live: it completes as the day's questions get done. */
function daySquare(progress) {
  const pieces = [1, 2, 3, 4, 5].map(() => h('i')), box = h('.square', { 'aria-hidden': 'true' }, pieces, h('b'), h('span', h('u'), h('u'), h('u')))
  const fill = p => { pieces.forEach((el, i) => el.classList.toggle('on', p * 6 >= i + 0.999)); box.classList.toggle('whole', p >= 0.999) }
  if (lastShown === null) box.classList.add('arriving')
  fill(lastShown ?? 0); lastShown = progress
  setTimeout(() => fill(progress), 350)
  return box
}

// Moving between screens. Every subject has its own address, so Back works.
let leave = () => {}, keys = null
const go = path => { if (location.hash === path || (!location.hash && path === '#/')) show(); else location.hash = path }
function screen({ title, content, header = [], onKey = null, onLeave = () => {} }) {
  leave(); leave = onLeave; keys = onKey
  document.title = title ? `${title}, Still Thinking` : 'Still Thinking'
  bar.replaceChildren(...header.filter(Boolean)); main.replaceChildren(content)
  scrollTo(0, 0); main.focus({ preventScroll: true })
}
function show() {
  document.querySelector('dialog')?.close()
  const realm = realmNamed(location.hash.slice(2))
  realm ? new Question(realm).start() : today()
}
addEventListener('hashchange', show)
addEventListener('keydown', e => { if (!e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector('dialog[open]') && keys?.(e)) e.preventDefault() })
// Another tab, or midnight.
addEventListener('storage', e => { if (e.key === app.key || e.key === null) { load(); show() } })
const checkDay = () => { if (app.refreshDay()) { lastShown = null; show() } }
addEventListener('visibilitychange', checkDay); setInterval(checkDay, 30_000)
addEventListener('pageshow', e => { if (e.persisted) { load(); show() } })

function picker(chosen, onChange) {
  const rows = realms.map(r => {
    const svg = icon('info'); svg.replaceChildren()
    for (const [tag, set] of [['circle', { cx: 12, cy: 12, r: 10 }], ['path', { d: 'M7.5 12.5l3 3 6-6.5', class: 'tick' }]]) {
      const el = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const [k, v] of Object.entries(set)) el.setAttribute(k, v); svg.append(el)
    }
    return h('button.choice', { onclick: () => { chosen.has(r.id) ? chosen.delete(r.id) : chosen.add(r.id); update() } }, h('span', h('strong', r.name), h('span.dim', r.hint)), svg)
  })
  const all = h('button', { onclick: () => { const had = chosen.size === realms.length; chosen.clear(); if (!had) realms.forEach(r => chosen.add(r.id)); update() } })
  const update = () => { rows.forEach((row, i) => row.setAttribute('aria-pressed', chosen.has(realms[i].id))); all.textContent = chosen.size === realms.length ? 'Clear all' : 'Choose all'; onChange() }
  const box = h('.picker.stack', h('h1', 'What do you want to keep?'), h('p.dim', 'One is plenty. Change it any time.'), h('.choices', rows), all)
  update()
  return box
}

function sheet(label, ...content) {
  const box = h('dialog', { 'aria-label': label, onclick: e => { if (e.target === box) box.close() }, onclose: () => box.remove() }, content)
  document.body.append(box); box.showModal()
  return box
}
const warnIfNotSaving = () => { if (!canSave()) say('This browser is not saving. Your streak will not be kept.') }
function subjectsSheet() {
  const chosen = new Set(app.subjects.map(r => r.id)), done = h('button.main', { onclick: () => { app.setSubjects(chosen); box.close(); show(); warnIfNotSaving() } }, 'Done')
  const box = sheet('Choose subjects', h('.stack', picker(chosen, () => { done.disabled = !chosen.size }), h('.pair', h('button', { onclick: () => box.close() }, 'Cancel'), done)))
}
function infoSheet() {
  const about = [
    ['Today’s question', 'A new one every day, the same for everyone. Share how it went and nobody sees the answer.'],
    ['Your subjects', 'For more, choose any of the eight. You get one question a day from each, at your own level. Change them whenever you like.'],
    ['Your streak', 'A day counts once you finish any question. You do not have to finish them all, or get it right first time.'],
    ['Your level', 'Each subject has its own. Two right first time in a row moves you up. Needing the working two days in a row moves you down.'],
    ['The example', 'It is the same kind of problem with different numbers. Drag across it, or use the arrow keys, to move through the working at your own speed.'],
    ['Private', 'There is no account. Your streak and levels stay in this browser and are never sent anywhere. Clearing the browser clears them, and they do not move to the iPhone app.'],
  ]
  const box = sheet('How this works', h('.stack', about.map(([t, text]) => h('div', h('h2', t), h('p.dim', text))),
    h('.foot', h('a', { href: 'privacy.html' }, 'Privacy'), h('a', { href: 'support.html' }, 'Support')), h('button.main', { onclick: () => box.close() }, 'Done')))
}

function today() {
  const { subjects, next, doneToday: done, streak, today: all } = app, left = all.length - done
  const count = n => n === 1 ? '1 question' : `${n} questions`
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'], weekday = new Date().getDay()
  const cards = [shared, ...subjects].map(r => {
    const P = app.question(r.id), level = app.level(r.id), outcome = app.outcome(r.id), bright = isBright(r.id, level)
    return h(r === shared ? 'a.card.shared' : 'a.card', { href: `#/${r.id}` }, h('div', h('span.name', r.name, r === shared && h('span', ', the same for everyone')), P ? promptOf(P) : h('span.math.story', 'Choose your level'), outcome && h('span.said', 'Done')),
      P && (outcome ? handwriting([`=${P.answer}`], bright) : figure(P, bright)))
  })
  screen({
    header: [h('span.title', ''), Object.assign(tool('info', 'How this works', infoSheet), { className: 'round right' })],
    content: h('.today',
      h('section.hero', daySquare(done / all.length),
        h('.words', h('h1', !next ? 'Done for today' : done ? 'Still thinking' : 'Ready to think?'), h('p.dim', !next ? app.hasChosen ? 'New questions tomorrow.' : 'A new question tomorrow.' : `${count(left)} ${done ? 'to go' : 'today'}`)),
        next ? h('button.main', { onclick: () => go(`#/${next.id}`) }, `${done ? 'Continue' : 'Start'} with ${next === shared ? 'today’s question' : next.name}`) : shareButton(app.result, 'Share today'),
        h('.streak', h('div', streak.length ? [h('.count', streak.length), h('.dim', streak.length === 1 ? 'day in a row' : 'days in a row')] : h('.soon', 'Starts today')),
          h('.week', { 'aria-hidden': 'true' }, streak.week.map((on, i) => h(on ? '.on' : 'div', h('i'), days[(weekday + 1 + i) % 7]))))),
      h('section.cards', cards, !app.hasChosen && h('p.more', 'Want more? Pick the subjects you want to keep, each at your own level.'), h('button.wide-button', { onclick: subjectsSheet }, 'Choose subjects'))),
  })
}

// One subject's question: level, example, answer, working
const digits = '1234567890'
class Question {
  typed = ''
  get tries() { return app.tries(this.id) }
  set tries(n) { app.setTries(this.id, n) }
  constructor(realm) { this.realm = realm; this.id = realm.id; this.isShared = realm === shared }
  start() {
    if (!app.level(this.id)) this.levels()
    else if (app.outcome(this.id)) this.worked(app.question(this.id), true)
    else app.hasSeenExample(this.id) ? this.solve() : this.example()
  }
  screen(options, canChange = true) {
    const level = app.level(this.id)
    screen({ title: this.realm.name, ...options, header: [
      Object.assign(tool('back', 'Back to today', () => go('#/')), { className: 'round' }),
      this.isShared ? h('span.title.two', h('span', 'Still Thinking'), h('span.dim', `Today’s question, day ${sharedNumber(app.day)}`)) : h('span.title', this.realm.name),
      this.isShared ? Object.assign(tool('info', 'How this works', infoSheet), { className: 'round right' }) : canChange && level && !app.outcome(this.id) && h('button.right', { onclick: () => this.levels() }, levelName(level))] })
  }
  pick(level) { this.typed = ''; this.tries = 0; app.setLevel(this.id, level); this.example() }
  levels() {
    const now = app.level(this.id)
    this.screen({ content: h('.narrow.stack.levels', h('h1', 'Which feels comfortable?'), Array.from({ length: maxLevel }, (_, i) => {
      const P = sample(this.id, i + 1)
      return h('button.level', { 'aria-current': String(i + 1 === now), onclick: () => this.pick(i + 1) }, h('span.name', levelName(i + 1)), promptOf(P), askOf(P))
    }), h('button', { onclick: () => this.find() }, 'Not sure? Find my level')) }, false)
  }
  find(finder = new LevelFinder()) {
    if (!finder.next) return this.screen({ content: h('.narrow.stack.found', h('h1', `${levelName(finder.best)} fits you.`), h('p.dim', 'It moves with you from here.'), h('button.main', { onclick: () => this.pick(finder.best) }, 'See an example')) }, false)
    const P = sample(this.id, finder.next), next = ok => { finder.answer(ok); this.find(finder) }
    const entry = answerEntry({ onCheck: n => next(n === P.answer) })
    this.desk(P, isBright(this.id, finder.next), [entry.box, h('button', { onclick: () => next(false) }, 'Not sure')], entry.onKey, false)
  }
  desk(P, bright, side, onKey, canChange) {
    this.screen({ onKey, content: h('.desk', h('.left', promptOf(P), askOf(P), figure(P, bright), scratchPad(bright)), h('.side', side)) }, canChange)
  }
  example() { app.markExampleSeen(this.id); this.worked(app.example(this.id), false) }
  solve() {
    const P = app.question(this.id), side = h('.row')
    const showSide = () => side.replaceChildren(...(app.outcome(this.id) ? [h('button', { onclick: () => this.worked(P, true) }, 'See it worked'), this.isShared && this.onward()].filter(Boolean)
      : [h('button', { onclick: () => this.example() }, 'Example'), this.tries && h('button', { onclick: () => { app.finish(this.id, this.tries, false); this.worked(P, true) } }, 'See it worked')].filter(Boolean)))
    const entry = answerEntry({
      typed: this.typed, onType: t => { this.typed = t },
      onCheck: n => {
        this.tries++
        if (n !== P.answer) { showSide(); return 'Not yet.' }
        app.finish(this.id, this.tries, true); showSide(); if (this.isShared) warnIfNotSaving()
        const next = this.nextButton(); side.after(next); if (!this.isShared) bar.querySelector('.right')?.remove(); next.focus({ preventScroll: true })
        entry.finish(); return `Yes, ${this.typed}.`
      },
    })
    showSide()
    this.desk(P, isBright(this.id, app.level(this.id)), [entry.box, side], entry.onKey)
  }
  onward() { return h('button', { onclick: () => go(app.next ? `#/${app.next.id}` : '#/') }, app.next ? 'Next' : 'Finish') }
  /** After the question everyone shares, sending it comes first. */
  nextButton() { if (this.isShared) return shareButton(app.sharedResult, 'Share'); const next = app.next; return h('button.main', { onclick: () => go(next ? `#/${next.id}` : '#/') }, next ? `Next: ${next.name}` : 'Finish') }

  /** A problem solved big. Drag anywhere on it to move through the working. */
  worked(P, isFinal) {
    const bright = isBright(this.id, app.level(this.id)), last = P.steps.length - 1
    let showsWords = false
    const picture = figure(P, bright, () => scrubber.position), pen = handwriting(P.steps.map(s => s.line), bright, () => scrubber.position)
    const words = h('.words-of-step', { hidden: true }, P.steps.map(s => h('p', s.why))), row = h('.row')
    const stage = h('.left.stage', { tabIndex: 0, role: 'slider', 'aria-label': `Worked example, ${spoken(P.prompt)}`, 'aria-valuemin': 1, 'aria-valuemax': last + 1 }, promptOf(P), picture, pen)
    let step = -1
    const update = () => {
      if (picture) picture.paint(); pen.paint()
      if (step === scrubber.step) return
      step = scrubber.step
      stage.setAttribute('aria-valuenow', step + 1); stage.setAttribute('aria-valuetext', P.steps[step].why)
      ;[...words.children].forEach((p, i) => { p.classList.toggle('on', i === step); p.setAttribute('aria-hidden', i !== step) })
      if (showsWords) { row.children[0].disabled = step === 0; row.children[1].disabled = step === last }
    }
    const scrubber = new Scrubber(last, update)
    const controls = () => {
      const small = el => Object.assign(el, { className: 'small' })
      row.replaceChildren(...(showsWords ? [small(tool('left', 'Previous step', () => scrubber.go(step - 1))), small(tool('right', 'Next step', () => scrubber.go(step + 1)))] : [small(tool('replay', 'Replay', () => scrubber.play()))]),
        h('button', { onclick: () => { showsWords = !showsWords; words.hidden = !showsWords; controls(); if (showsWords) scrubber.go(0) } }, showsWords ? 'Hide steps' : 'Step by step'))
      step = -1; update()
    }
    // Follows the pointer one to one, then carries on at the speed it was let go.
    let from = null, isDragging = false, trail = []
    const travel = 95
    stage.onpointerdown = e => { if (e.button === 0) { from = e.clientX; isDragging = false; trail = [] } }
    stage.onpointermove = e => {
      if (from === null) return
      if (!isDragging) { if (Math.abs(e.clientX - from) < 8) return; isDragging = true; from = e.clientX; stage.setPointerCapture(e.pointerId) }
      trail = [...trail.slice(-5), [e.timeStamp, e.clientX]]
      scrubber.drag((e.clientX - from) / travel)
    }
    stage.onpointerup = stage.onpointercancel = e => {
      if (isDragging) {
        const [t, x] = trail[0], [t2, x2] = trail.at(-1)
        scrubber.release(e.timeStamp - t2 > 80 || t2 === t ? 0 : (x2 - x) / (t2 - t) * 1000 / travel)
      }
      from = null; isDragging = false
    }
    const action = isFinal ? this.isShared ? h('.pair', this.onward(), this.nextButton()) : this.nextButton() : h('button.main', { onclick: () => this.solve() }, 'Your turn')
    this.screen({
      content: h('.desk', stage, h('.side', words, row, action)), onLeave: () => scrubber.stop(),
      onKey: e => { if (e.key === 'ArrowRight') scrubber.go(step + 1); else if (e.key === 'ArrowLeft') scrubber.go(step - 1); else return false; return true },
    })
    controls(); scrubber.play()
  }
}

/** The typed number and its keys. The keyboard works too. */
function answerEntry({ typed = '', onType = () => {}, onCheck }) {
  let startsOver = false, isDone = false
  const out = h('output', { 'aria-label': 'Your answer' }), message = h('span.dim', { role: 'status' }), line = h('.entry', out, message)
  const check = () => {
    if (isDone || !/\d/.test(typed)) return
    startsOver = true
    message.textContent = onCheck(Number(typed.replace('−', '-'))) ?? ''
  }
  const press = key => {
    if (startsOver && digits.includes(key)) typed = ''
    startsOver = false
    if (key === 'delete') typed = typed.slice(0, -1)
    else if (key === '−') typed = typed.startsWith('−') ? typed.slice(1) : '−' + typed
    else if (typed.replace('−', '').length < 6) typed += key
    update()
  }
  const update = () => { out.textContent = typed || '\u00a0'; go.disabled = !/\d/.test(typed); onType(typed) }
  const go = h('button.main', { onclick: check }, 'Check')
  const pad = h('.keys', [...'123456789'].map(k => h('button', { onclick: () => press(k) }, k)), h('button', { onclick: () => press('−'), 'aria-label': 'Plus or minus' }, '±'), h('button', { onclick: () => press('0') }, '0'), tool('delete', 'Delete', () => press('delete')))
  update()
  return {
    box: h('.stack', line, pad, go),
    finish() { isDone = true; line.classList.add('done'); pad.remove(); go.remove() },
    onKey(e) {
      if (isDone) return false
      if (e.key.length === 1 && digits.includes(e.key)) press(e.key)
      else if (e.key === '-' || e.key === '−') press('−')
      else if (e.key === 'Backspace') press('delete')
      else if (e.key === 'Enter' && !e.repeat && (!e.target.closest('button, a') || e.target.closest('.keys'))) check()
      else return false
      return true
    },
  }
}

/** Space to work it out with a mouse, a finger or a pen. Nothing is saved. */
function scratchPad(bright) {
  let strokes = [], current = null
  const canvas = surface('', c => {
    c.strokeStyle = palette(bright).pen; c.lineCap = c.lineJoin = 'round'
    for (const stroke of strokes) stroke.forEach((p, i) => { const q = stroke[i - 1] ?? p; c.lineWidth = p.w; c.beginPath(); c.moveTo(q.x, q.y); c.lineTo(p.x, p.y); c.stroke() })
  })
  const box = h('.pad.empty', canvas, h('p', 'Work it out here'), tool('erase', 'Clear', () => { strokes = []; box.classList.add('empty'); canvas.paint() }))
  const add = e => { const r = canvas.getBoundingClientRect(); current.push({ x: e.clientX - r.left, y: e.clientY - r.top, w: e.pointerType === 'pen' ? 1.5 + e.pressure * 4 : 3 }) }
  canvas.onpointerdown = e => { if (e.button !== 0) return; canvas.setPointerCapture(e.pointerId); strokes.push(current = []); add(e); box.classList.remove('empty'); canvas.paint() }
  canvas.onpointermove = e => { if (!current) return; for (const each of e.getCoalescedEvents?.() ?? [e]) add(each); canvas.paint() }
  canvas.onpointerup = canvas.onpointercancel = () => { current = null }
  return box
}

// Sharing a finished day: how it went, never what the answers were
const shareButton = (result, label) => h('button.main', { onclick: () => share(result) }, icon('share'), label)
export function shareCard({ entries, line }) {
  const canvas = document.createElement('canvas'); canvas.width = 1080; canvas.height = 1350
  const c = canvas.getContext('2d'), [paper, ink, dim, first, second] = ['#F8F9FA', '#15171C', '#5B606B', '#C98416', '#2946C4']
  const box = (x, y, w, hh, r, color) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, hh, r); c.fill() }
  c.scale(3, 3); c.fillStyle = paper; c.fillRect(0, 0, 360, 450)
  const rowHeight = 24, y0 = (450 - (104 + 18 + 42 + 22 + 20 + entries.length * rowHeight)) / 2, u = 104 / 664
  for (const [x, y, w, hh, color] of [[0, 0, 368, 368, second], [392, 0, 124, 368, first], [540, 0, 124, 368, first], [0, 392, 368, 124, first], [0, 540, 368, 124, first], [392, 392, 272, 272, ink]]) box(128 + x * u, y0 + y * u, w * u, hh * u, 28 * u, color)
  c.textAlign = 'center'; c.fillStyle = ink; c.font = `34px ${serif}`; c.fillText('Still thinking', 180, y0 + 154)
  c.fillStyle = dim; c.font = '14px system-ui, sans-serif'; c.fillText(line, 180, y0 + 178)
  c.textAlign = 'left'
  c.font = `15px ${serif}`
  // A single line sits in the middle.
  const x = entries.length > 1 ? 75 : (360 - 44 - c.measureText(entries[0].name).width) / 2
  entries.forEach(({ name, mark }, i) => {
    const y = y0 + 206 + i * rowHeight
    if (mark === 'shown') { c.strokeStyle = dim; c.lineWidth = 1.5; c.beginPath(); c.roundRect(x + .75, y + .75, 32.5, 11.5, 2.5); c.stroke() } else box(x, y, 34, 13, 3, mark === 'first' ? second : first)
    c.fillStyle = ink; c.font = `15px ${serif}`; c.fillText(name, x + 44, y + 12)
  })
  return canvas
}
async function share(result) {
  const text = `${result.text}\n${location.origin}${location.pathname}`
  const blob = await new Promise(done => shareCard(result).toBlob(done, 'image/png'))
  const files = blob ? [new File([blob], 'Still Thinking.png', { type: 'image/png' })] : []
  // Phones and tablets have a share sheet. A laptop gets the picture, a copy button and a save button.
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files, text })) {
    try { return await navigator.share({ files, text }) } catch (e) { if (e.name === 'AbortError') return }
  }
  const url = blob && URL.createObjectURL(blob)
  const copy = async () => { try { await navigator.clipboard.writeText(text); say('Copied. Paste it anywhere.') } catch { say('This browser would not copy it.') } }
  const box = sheet('Share today', h('.stack.share', url && h('img', { src: url, alt: text }), h('.pair', url && h('a.button', { href: url, download: 'Still Thinking.png' }, 'Save picture'), h('button.main', { onclick: copy }, 'Copy result'))))
  box.addEventListener('close', () => url && URL.revokeObjectURL(url))
}

// Someone new lands on the question itself, not on a page about it.
if (app.isNew && !location.hash) history.replaceState(null, '', `#/${shared.id}`)
show()
