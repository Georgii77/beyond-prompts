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

      <footer className="contact-bar">
        <span className="contact-copy">
          <strong>Built by Georgy Khoder</strong>
          <span>Open to opportunities in AI &amp; software engineering</span>
        </span>
        <a
          className="linkedin-cta"
          href="https://www.linkedin.com/in/georgy-khoder/"
          target="_blank"
          rel="noreferrer"
          aria-label="Connect with Georgy Khoder on LinkedIn"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5.1 3.5a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.3 9.2h3.6V21H3.3V9.2Zm5.8 0h3.4v1.6h.1c.5-.9 1.7-2 3.5-2 3.8 0 4.5 2.5 4.5 5.7V21H17v-5.8c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.1V9.2Z" />
          </svg>
          Connect on LinkedIn
          <span aria-hidden="true">↗</span>
        </a>
      </footer>
    </div>
  )
}
