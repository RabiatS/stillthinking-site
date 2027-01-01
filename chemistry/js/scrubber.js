// Made by scripts/sister-sites.py. Do not edit by hand.
// Moves a worked example. It can be held, reversed or thrown, and always carries on from where it is.
import { stillness } from './sketch.js'
const clamp = (v, low, high) => Math.min(Math.max(v, low), high)

export class Scrubber {
  position = 0; step = 0; velocity = 0; target = 0; isPlaying = false; hold = 0; grabbed = null; frame = 0; then = 0
  constructor(last, onChange) { this.last = last; this.onChange = onChange }
  play() {
    this.jump(0)
    if (stillness.matches) return this.jump(this.last)
    this.isPlaying = true; this.hold = 0.9; this.run()
  }
  go(step) {
    this.isPlaying = false
    this.step = clamp(step, 0, this.last)
    if (stillness.matches) return this.jump(this.step)
    this.target = this.step; this.run(); this.onChange()
  }
  /** `offset` is in steps, from where the pointer went down. */
  drag(offset) {
    if (this.grabbed === null) { this.isPlaying = false; this.stop(); this.grabbed = this.position }
    const raw = this.grabbed + offset, over = raw < 0 ? raw : Math.max(raw - this.last, 0)
    // Soft ends: it keeps following, less and less.
    this.position = clamp(raw, 0, this.last) + over / (1 + Math.abs(over) * 5) * 0.2
    this.step = Math.round(clamp(this.position, 0, this.last))
    this.onChange()
  }
  /** `speed` is in steps per second. */
  release(speed) {
    this.grabbed = null
    this.velocity = stillness.matches ? 0 : clamp(speed, -4, 4)
    this.go(Math.round(this.position + clamp(speed * 0.25, -1, 1)))
  }
  stop() { cancelAnimationFrame(this.frame); this.frame = 0; this.velocity = 0 }
  jump(to) { this.stop(); this.isPlaying = false; this.position = this.target = to; this.step = Math.round(to); this.onChange() }
  run() {
    if (this.frame) return
    this.then = 0
    const tick = now => {
      this.frame = requestAnimationFrame(tick)
      const dt = this.then ? Math.min((now - this.then) / 1000, 1 / 20) : 1 / 60
      this.then = now; this.advance(dt); this.onChange()
    }
    this.frame = requestAnimationFrame(tick)
  }
  /** A spring with no bounce, solved exactly, so the frame rate does not change the motion. */
  advance(dt) {
    if (this.isPlaying && this.hold > 0) {
      this.hold -= dt
      if (this.hold > 0) return
      this.target = Math.min(this.target + 1, this.last)
    }
    const omega = 2 * Math.PI / (this.isPlaying ? 1.5 : 1.05), offset = this.position - this.target
    const b = this.velocity + omega * offset, decay = Math.exp(-omega * dt)
    this.position = this.target + (offset + b * dt) * decay
    this.velocity = (this.velocity - omega * b * dt) * decay
    if (this.isPlaying) this.step = Math.trunc(this.target)
    if (Math.abs(this.position - this.target) >= 0.002 || Math.abs(this.velocity) >= 0.02) return
    this.position = this.target; this.velocity = 0
    if (this.isPlaying && this.target < this.last) this.hold = 0.7
    else { this.isPlaying = false; this.stop() }
  }
}
