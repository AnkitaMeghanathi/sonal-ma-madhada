import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import {
  DiyaMatchFlame,
  FloralCornerEdges,
  MacroTempleBell,
  SacredHeroEmblem,
  SacredWindowShutters
} from './components/ReelOrnaments'
import { devotionalAudio } from './utils/devotionalAudio'

const SCENE_LABELS = [
  '01 • The Sacred Detail',
  '02 • The Divine Reveal',
  '03 • A Moment of Devotion',
  '04 • Madhada Magic',
  '05 • Sonal Dham — Madhada'
]

export default function App() {
  const stageRef = useRef(null)
  const timelineRef = useRef(null)
  const soundRef = useRef(false)

  const [soundOn, setSoundOn] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeScene, setActiveScene] = useState(0)
  const [completed, setCompleted] = useState(false)
  const [runKey, setRunKey] = useState(0)

  useEffect(() => {
    soundRef.current = soundOn
  }, [soundOn])

  useEffect(() => {
    return () => {
      devotionalAudio.stopAmbience()
    }
  }, [])

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev
      if (next) {
        devotionalAudio.startAmbience()
        devotionalAudio.playTempleBell()
      } else {
        devotionalAudio.stopAmbience()
      }
      return next
    })
  }, [])

  const handleReplay = useCallback(() => {
    setCompleted(false)
    setProgress(0)
    setActiveScene(0)
    if (soundRef.current) {
      devotionalAudio.playTempleBell()
    }
    setRunKey((k) => k + 1)
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onUpdate: () => {
          const total = tl.duration() || 28
          const p = Math.min(1, tl.time() / total)
          setProgress(p)
        },
        onComplete: () => {
          setCompleted(true)
        }
      })
      timelineRef.current = tl

      // Ensure all scenes start hidden except Scene 1
      gsap.set(['.scene-2', '.scene-3', '.scene-4', '.scene-5'], { autoAlpha: 0 })
      gsap.set('.scene-1', { autoAlpha: 1 })

      // =====================================================
      // SCENE 1 — THE SACRED DETAIL (0.0s -> 5.4s)
      // =====================================================
      tl.call(() => setActiveScene(0), null, 0)

      if (reducedMotion) {
        tl.fromTo('.scene1-bell-wrap', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0)
        tl.fromTo('.scene1-text', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.2)
      } else {
        tl.fromTo(
          '.scene1-bell-wrap',
          { scale: 2.35, yPercent: 16, rotateX: 8 },
          { scale: 0.94, yPercent: -4, rotateX: 0, duration: 4.3, ease: 'power2.inOut' },
          0
        )
        tl.fromTo(
          '.bell-light-sweep',
          { attr: { x: -120 } },
          { attr: { x: 275 }, duration: 2.7, ease: 'power1.inOut' },
          0.35
        )
        tl.fromTo(
          '.scene1-text',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 18, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 1.25, ease: 'power3.out' },
          2.25
        )
      }

      tl.to('.scene-1', { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut' }, 4.6)

      // =====================================================
      // SCENE 2 — THE DIVINE REVEAL (5.1s -> 11.4s)
      // =====================================================
      tl.call(() => setActiveScene(1), null, 5.1)
      tl.set('.scene-2', { autoAlpha: 1 }, 5.1)

      if (reducedMotion) {
        tl.set(['.window-door-left', '.window-door-right'], { opacity: 0 }, 5.1)
        tl.fromTo('.scene2-temple-mask', { opacity: 0 }, { opacity: 1, duration: 1.0 }, 5.2)
        tl.fromTo('.scene2-text', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 6.4)
      } else {
        tl.fromTo('.sacred-window-rig', { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 5.05)
        tl.call(() => {
          if (soundRef.current) devotionalAudio.playTempleBell()
        }, null, 5.35)
        tl.to(
          '.window-door-left',
          { rotateY: -102, opacity: 0.15, duration: 1.45, ease: 'power3.inOut' },
          5.35
        )
        tl.to(
          '.window-door-right',
          { rotateY: 102, opacity: 0.15, duration: 1.45, ease: 'power3.inOut' },
          5.35
        )
        tl.to('.window-arch-crown', { opacity: 0, y: -18, duration: 0.9, ease: 'power2.out' }, 6.3)
        tl.fromTo(
          '.scene2-temple-mask',
          { clipPath: 'inset(14% 18% 14% 18% round 160px 160px 10px 10px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1.75, ease: 'power3.inOut' },
          5.45
        )
        tl.fromTo(
          '.scene2-temple-img',
          { scale: 1.15, yPercent: 2 },
          { scale: 1.03, yPercent: -2, duration: 5.7, ease: 'power1.out' },
          5.4
        )
        tl.fromTo(
          '.scene2-text',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 20, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 1.15, ease: 'power3.out' },
          7.0
        )
      }

      tl.to('.scene-2', { autoAlpha: 0, duration: 0.8, ease: 'power2.inOut' }, 10.6)

      // =====================================================
      // SCENE 3 — A MOMENT OF DEVOTION (11.0s -> 17.5s)
      // =====================================================
      tl.call(() => setActiveScene(2), null, 11.0)
      tl.set('.scene-3', { autoAlpha: 1 }, 11.0)

      if (reducedMotion) {
        tl.set('.matchcut-diya-wrap', { opacity: 0 }, 11.0)
        tl.fromTo('.maa-radial-reveal', { opacity: 0 }, { opacity: 1, duration: 1.0 }, 11.2)
        tl.fromTo('.scene3-text', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 12.2)
      } else {
        // Match cut from golden diya flame into Sonal Maa's golden halo
        tl.fromTo(
          '.matchcut-diya-wrap',
          { scale: 0.65, opacity: 0 },
          { scale: 1.05, opacity: 1, duration: 0.7, ease: 'power2.out' },
          11.05
        )
        tl.to(
          '.matchcut-diya-wrap',
          { scale: 5.4, opacity: 0, duration: 1.05, ease: 'power3.in' },
          11.75
        )
        tl.fromTo(
          '.maa-radial-reveal',
          { clipPath: 'circle(0% at 50% 44%)', opacity: 0.4 },
          { clipPath: 'circle(85% at 50% 44%)', opacity: 1, duration: 1.35, ease: 'power2.out' },
          11.95
        )
        tl.fromTo(
          '.maa-photo-img',
          { scale: 1.02 },
          { scale: 1.065, duration: 5.0, ease: 'none' },
          12.0
        )
        tl.fromTo(
          '.scene3-text',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.05, ease: 'power2.out' },
          13.25
        )
      }

      tl.to('.scene-3', { autoAlpha: 0, duration: 0.85, ease: 'power2.inOut' }, 16.65)

      // =====================================================
      // SCENE 4 — MADHADA MAGIC (17.2s -> 23.4s)
      // =====================================================
      tl.call(() => setActiveScene(3), null, 17.2)
      tl.set('.scene-4', { autoAlpha: 1 }, 17.2)

      if (reducedMotion) {
        tl.fromTo('.scene4-content', { opacity: 0 }, { opacity: 1, duration: 0.9 }, 17.3)
      } else {
        tl.fromTo(
          '.scene4-arch-wrap',
          { clipPath: 'inset(10% 8% 10% 8% round 180px 180px 14px 14px)', y: 24, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0% round 180px 180px 14px 14px)', y: 0, opacity: 1, duration: 1.35, ease: 'power3.out' },
          17.35
        )
        tl.fromTo(
          '.scene4-bij-img',
          { scale: 1.12 },
          { scale: 1.02, duration: 5.4, ease: 'power1.out' },
          17.4
        )
        tl.fromTo(
          '.scene4-devotees-strip',
          { xPercent: -4, opacity: 0, y: 16 },
          { xPercent: 3, opacity: 1, y: 0, duration: 5.2, ease: 'power1.inOut' },
          17.7
        )
        tl.fromTo(
          '.floral-edges',
          { opacity: 0, scale: 1.06 },
          { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' },
          17.6
        )
        tl.fromTo(
          '.scene4-text',
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.0, ease: 'power2.out' },
          18.5
        )
      }

      tl.to('.scene-4', { autoAlpha: 0, duration: 0.85, ease: 'power2.inOut' }, 22.55)

      // =====================================================
      // SCENE 5 — THE FINAL HERO MOMENT (23.2s -> 28.0s)
      // =====================================================
      tl.call(() => setActiveScene(4), null, 23.2)
      tl.set('.scene-5', { autoAlpha: 1 }, 23.2)

      if (reducedMotion) {
        tl.fromTo('.scene5-inner > *', { opacity: 0 }, { opacity: 1, stagger: 0.2, duration: 0.6 }, 23.4)
      } else {
        tl.call(() => {
          if (soundRef.current) devotionalAudio.playTempleBell()
        }, null, 23.5)
        tl.fromTo(
          '.emblem-stroke',
          { strokeDashoffset: 404, opacity: 0.4 },
          { strokeDashoffset: 0, opacity: 1, duration: 1.55, stagger: 0.12, ease: 'power2.out' },
          23.4
        )
        tl.fromTo(
          '.scene5-title-en',
          { y: 20, opacity: 0, letterSpacing: '0.36em' },
          { y: 0, opacity: 1, letterSpacing: '0.24em', duration: 1.15, ease: 'power3.out' },
          24.2
        )
        tl.fromTo(
          '.scene5-title-gu',
          { clipPath: 'inset(0% 0% 100% 0%)', y: 14, opacity: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' },
          24.9
        )
        tl.fromTo(
          '.scene5-subtitle',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' },
          25.6
        )
        tl.fromTo(
          '.scene5-replay-wrap',
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.95, ease: 'power2.out' },
          26.4
        )
      }
    }, stageRef)

    return () => ctx.revert()
  }, [runKey])

  return (
    <main className="reel-cinema-viewport">
      {/* Ambient blurred desktop backdrop */}
      <div className="desktop-ambient" aria-hidden="true" />
      <div className="film-grain" aria-hidden="true" />

      {/* 9:16 Mobile-First Reel Stage */}
      <section ref={stageRef} className="reel-stage" aria-label="Sonal Dham Madhada Devotional Reel">
        {/* Progress Hairline & Minimal Top Bar */}
        <div className="reel-progress-track" aria-hidden="true">
          <span className="reel-progress-fill" style={{ transform: `scaleX(${progress})` }} />
        </div>

        <header className="reel-top-bar">
          <span className="reel-scene-tag">{SCENE_LABELS[activeScene]}</span>
          <div className="reel-top-actions">
            <button
              type="button"
              className={`reel-icon-btn ${soundOn ? 'is-active' : ''}`}
              onClick={toggleSound}
              aria-label={soundOn ? 'Mute devotional sound' : 'Enable devotional sound'}
              title={soundOn ? 'Mute sound' : 'Play devotional sound'}
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>
            <button
              type="button"
              className="reel-icon-btn"
              onClick={handleReplay}
              aria-label="Replay film"
              title="Replay"
            >
              <RotateCcw size={15} />
            </button>
          </div>
        </header>

        {/* SCENE 1 — THE SACRED DETAIL */}
        <article className="reel-scene scene-1" aria-hidden={activeScene !== 0}>
          <div className="scene1-bg" />
          <div className="safe-area scene1-safe">
            <div className="scene1-bell-wrap">
              <MacroTempleBell />
            </div>
            <p className="scene1-text" lang="gu">
              એક નામ... અનંત શ્રદ્ધા
            </p>
          </div>
        </article>

        {/* SCENE 2 — THE DIVINE REVEAL */}
        <article className="reel-scene scene-2" aria-hidden={activeScene !== 1}>
          <div className="scene2-temple-mask">
            <img
              src="/images/sonal-dham/dham.jpg"
              alt="Sonal Dham Temple, Madhada"
              className="scene2-temple-img"
            />
            <div className="scene2-vignette" aria-hidden="true" />
          </div>

          <SacredWindowShutters />

          <div className="safe-area scene2-safe">
            <h2 className="scene2-text" lang="gu">
              જય સોનલ માં
            </h2>
          </div>
        </article>

        {/* SCENE 3 — A MOMENT OF DEVOTION */}
        <article className="reel-scene scene-3" aria-hidden={activeScene !== 2}>
          <div className="scene3-bg" />

          <DiyaMatchFlame />

          <div className="safe-area scene3-safe">
            <div className="maa-radial-reveal">
              <div className="maa-halo-glow" aria-hidden="true" />
              <div className="maa-gold-mat">
                <img
                  src="/images/sonal-maa/sonal.jpg"
                  alt="Aai Shree Sonal Maa"
                  className="maa-photo-img"
                />
              </div>
            </div>

            <p className="scene3-text" lang="gu">
              શ્રદ્ધા • ભક્તિ • વિશ્વાસ
            </p>
          </div>
        </article>

        {/* SCENE 4 — MADHADA MAGIC */}
        <article className="reel-scene scene-4" aria-hidden={activeScene !== 3}>
          <div className="scene4-bg" />
          <FloralCornerEdges />

          <div className="safe-area scene4-safe scene4-content">
            <div className="scene4-arch-wrap">
              <img
                src="/images/sonal-bij/bij.jpg"
                alt="Sonal Bij Sanctum Shringar at Sonal Dham, Madhada"
                className="scene4-bij-img"
              />
              <div className="scene4-arch-shade" aria-hidden="true" />
            </div>

            <div className="scene4-devotees-strip">
              <img
                src="/images/devotees/1.jpg"
                alt="Devotees arriving in faith at Madhada"
                className="scene4-devotees-img"
              />
            </div>

            <div className="scene4-text">
              <span className="scene4-kicker">MADHADA DHAM</span>
              <p lang="gu">દિવ્ય ઉત્સવ • અખંડ ભક્તિ</p>
            </div>
          </div>
        </article>

        {/* SCENE 5 — THE FINAL HERO MOMENT */}
        <article className="reel-scene scene-5" aria-hidden={activeScene !== 4}>
          <div className="scene5-bg" />
          <div className="safe-area scene5-safe scene5-inner">
            <div className="scene5-emblem">
              <SacredHeroEmblem />
            </div>

            <div className="scene5-title-en">
              <span>SONAL DHAM</span>
              <strong>MADHADA</strong>
            </div>

            <h1 className="scene5-title-gu" lang="gu">
              જય સોનલ માં
            </h1>

            <p className="scene5-subtitle">
              A DIVINE CELEBRATION OF SONAL MAA
            </p>

            <div className="scene5-replay-wrap">
              <button
                type="button"
                className="experience-again-btn"
                onClick={handleReplay}
                tabIndex={completed ? 0 : -1}
              >
                <RotateCcw size={14} />
                <span>Experience Again</span>
              </button>
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}
