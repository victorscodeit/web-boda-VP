import { useEffect, useState } from 'react'

/** Ceremonia: 12 junio 2026, 12:00 (Europa/Madrid) */
const WEDDING_START = new Date('2026-06-12T12:00:00+02:00')

export function HeroSection() {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const diff = WEDDING_START.getTime() - now
  const done = diff <= 0
  let d = 0
  let h = 0
  let m = 0
  let s = 0
  if (!done) {
    d = Math.floor(diff / 86_400_000)
    h = Math.floor((diff % 86_400_000) / 3_600_000)
    m = Math.floor((diff % 3_600_000) / 60_000)
    s = Math.floor((diff % 60_000) / 1000)
  }

  const countdownLabel = done
    ? '¡Llegó el gran día!'
    : `${d} d · ${h} h · ${m} m · ${s} s`

  return (
    <section className="panel panel--hero" id="inicio" aria-label="Invitación">
      <img className="hero__crop hero__crop--candles" src="/crops/transparent/hero-candles_transparent.png" alt="" />
      <img className="hero__crop hero__crop--coupe" src="/crops/transparent/hero-coupe_transparent.png" alt="" />
      <div className="hero__content">
        <div className="hero__names">
          <span className="hero__name">Patri</span>
          <span className="hero__amp" aria-hidden="true">
            &
          </span>
          <span className="hero__name">Victor</span>
        </div>
        <p className="hero__date hero__date--nums" aria-label="12 de junio de 2026">
          12 | 06 | 26
        </p>
        <p
          className={`hero__countdown${done ? ' hero__countdown--done' : ''}`}
          role="timer"
          aria-live="polite"
          aria-atomic="true"
        >
          {countdownLabel}
        </p>
      </div>
    </section>
  )
}
