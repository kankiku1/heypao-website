import { useEffect, useRef, useState } from 'react'
import PhoneFrame from './ui/PhoneFrame'
import { CourseScreen, AlertScreen, PacingScreen, TravelScreen } from './ui/screens/Screens'
import { FEATURES } from '../data/site'
import './Features.css'

const SCREENS = {
  Course: CourseScreen,
  Alert: AlertScreen,
  Pacing: PacingScreen,
  Travel: TravelScreen,
}

const TONES = { Course: 'dark', Alert: 'dark', Pacing: 'light', Travel: 'light' }

export default function Features() {
  const [active, setActive] = useState(0)
  const panels = useRef([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number(e.target.dataset.index))
        })
      },
      { threshold: 0.55 },
    )
    panels.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section className="features" id="features">
      {/* Scrolling copy column */}
      <div className="features__copy">
        {FEATURES.map((f, i) => {
          const Screen = SCREENS[f.screen]
          return (
            <div
              key={f.id}
              className={`features__panel ${active === i ? 'is-active' : ''}`}
              data-index={i}
              ref={(el) => (panels.current[i] = el)}
            >
              <div className="features__text">
                {f.status === 'soon' && <span className="tag-soon">In development</span>}

                <h3 className={`feature-title feat-accent-${f.accent}`}>
                  {f.title[0]}
                  <br />
                  <span>{f.title[1]}</span>
                </h3>

                <p className="feature-description">{f.body}</p>
              </div>

              {/* Inline device for narrow viewports */}
              <div className="features__inline">
                <PhoneFrame width={268} tone={TONES[f.screen]}>
                  <Screen />
                </PhoneFrame>
              </div>
            </div>
          )
        })}
      </div>

      {/* Sticky device column */}
      <div className="features__sticky">
        <div className="features__glow" aria-hidden="true" />
        {FEATURES.map((f, i) => {
          const Screen = SCREENS[f.screen]
          return (
            <div
              key={f.id}
              className={`features__slide ${active === i ? 'is-active' : ''}`}
              aria-hidden={active !== i}
            >
              <PhoneFrame width={320} tone={TONES[f.screen]}>
                <Screen />
              </PhoneFrame>
            </div>
          )
        })}
      </div>
    </section>
  )
}
