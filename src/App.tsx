import { useCallback, useEffect, useRef, useState } from 'react'
import Scene from './scene/Scene'
import { STAGES } from './content'

export default function App() {
  const [step, setStep] = useState(0)
  const total = STAGES.length
  const stage = STAGES[step]
  const isFirst = step === 0
  const isLast = step === total - 1

  const next = useCallback(() => setStep((s) => Math.min(s + 1, total - 1)), [total])
  const prev = useCallback(() => setStep((s) => Math.max(s - 1, 0)), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev])

  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const t = touch.current
    touch.current = null
    if (!t) return
    const dx = e.changedTouches[0].clientX - t.x
    const dy = e.changedTouches[0].clientY - t.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next()
      else prev()
    }
  }

  return (
    <div className="app" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <Scene stage={step} />
      <div className="vignette" />

      <header className="topbar">
        <span className="brand">
          beyond<em>prompts</em>
        </span>
        <span className="counter">
          {String(step + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </header>

      <section className="panel" aria-live="polite">
        <div className="panel-inner" key={step}>
          <p className="eyebrow">{stage.eyebrow}</p>
          <h1 className={isFirst ? 'hero-title' : undefined}>{stage.title}</h1>
          <p className="tagline">{stage.tagline}</p>
          <p className="body">{stage.body}</p>

          {stage.example && (
            <div className="example">
              <span className="chip">{stage.example.role}</span>
              <p>{stage.example.text}</p>
            </div>
          )}

          {stage.tech && (
            <details className="tech">
              <summary>{stage.tech.label}</summary>
              <ul>
                {stage.tech.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          )}

          {isFirst && (
            <button className="cta" onClick={next}>
              Start the journey →
            </button>
          )}
          {isLast && (
            <a
              className="cta"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              Let&apos;s talk on LinkedIn →
            </a>
          )}

          <div className="stepnav">
            <button className="navbtn" onClick={prev} disabled={isFirst} aria-label="Previous">
              ←
            </button>
            <div className="dots">
              {STAGES.map((s, i) => (
                <button
                  key={s.title}
                  className={`dot${i === step ? ' active' : ''}`}
                  onClick={() => setStep(i)}
                  aria-label={`Go to ${s.title}`}
                />
              ))}
            </div>
            <button className="navbtn" onClick={next} disabled={isLast} aria-label="Next">
              →
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
