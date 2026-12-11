// Pure Web Audio API synthesizer for user-controlled temple bell and warm devotional drone.
// Never autoplays; gracefully degrades if AudioContext is unavailable.

class DevotionalAudioEngine {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.droneNodes = []
    this.isPlaying = false
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    if (!this.ctx) {
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.value = 0.0001
      this.masterGain.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  startAmbience() {
    const ctx = this.ensureContext()
    if (!ctx || this.isPlaying) return false

    const now = ctx.currentTime
    // Warm tanpura-style Sa-Pa-Sa harmonic drone in D3 (146.83 Hz)
    const freqs = [146.83, 220.0, 293.66, 294.3]
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(620, now)
    filter.Q.setValueAtTime(1.2, now)
    filter.connect(this.masterGain)

    // Slow breath LFO on filter for organic warmth
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.setValueAtTime(0.14, now)
    lfoGain.gain.setValueAtTime(180, now)
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)
    lfo.start(now)

    const oscNodes = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.setValueAtTime(freq, now)
      gain.gain.setValueAtTime(idx === 0 ? 0.16 : 0.08, now)
      osc.connect(gain)
      gain.connect(filter)
      osc.start(now)
      return { osc, gain }
    })

    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.24, now + 1.8)

    this.droneNodes = [{ osc: lfo, gain: lfoGain }, ...oscNodes, { filter }]
    this.isPlaying = true
    return true
  }

  stopAmbience() {
    if (!this.ctx || !this.isPlaying) return
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8)

    const nodesToClean = this.droneNodes
    this.droneNodes = []
    this.isPlaying = false

    setTimeout(() => {
      nodesToClean.forEach((item) => {
        try {
          if (item.osc) item.osc.stop()
          if (item.osc) item.osc.disconnect()
          if (item.gain) item.gain.disconnect()
          if (item.filter) item.filter.disconnect()
        } catch {
          // Ignore already disconnected nodes
        }
      })
    }, 900)
  }

  playTempleBell() {
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const fundamental = 528 // Serene brass bell tone
    const partials = [
      { ratio: 1.0, amp: 0.22, decay: 3.4 },
      { ratio: 2.0, amp: 0.14, decay: 2.6 },
      { ratio: 2.756, amp: 0.09, decay: 1.9 },
      { ratio: 4.07, amp: 0.05, decay: 1.3 },
      { ratio: 5.4, amp: 0.03, decay: 0.85 }
    ]

    partials.forEach(({ ratio, amp, decay }) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(fundamental * ratio, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(amp, now + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay)

      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now)
      osc.stop(now + decay + 0.05)
    })
  }
}

export const devotionalAudio = new DevotionalAudioEngine()
