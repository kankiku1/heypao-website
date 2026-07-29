import Reveal from './ui/Reveal'
import PhoneFrame from './ui/PhoneFrame'
import ContourTexture from './ui/ContourTexture'
import { PacingScreen } from './ui/screens/Screens'
import './OnePlace.css'

/**
 * Unifying graphic. Race names only — full official names, no logos or
 * marks of any kind, per the standing asset rule.
 */
const RACES = [
  { name: 'Ultra-Trail du Mont-Blanc', angle: 196 },
  { name: 'Western States Endurance Run', angle: 224 },
  { name: 'Hardrock Hundred Mile Endurance Run', angle: 258 },
  { name: 'Tor des Géants', angle: 296 },
  { name: 'Marathon des Sables', angle: 328 },
  { name: 'Diagonale des Fous', angle: 162 },
]

export default function OnePlace() {
  return (
    <section className="section section--deep oneplace">
      <ContourTexture className="oneplace__contour" opacity={0.2} />

      <div className="container oneplace__container">
        <Reveal className="captitle captitle--ember">All in one app</Reveal>

        <Reveal delay={90} as="h2" className="heading oneplace__heading">
          Every start line,
          <br />
          <span className="ember">one place</span>
        </Reveal>

        <div className="oneplace__stage">
          <div className="oneplace__glow" aria-hidden="true" />
          <div className="oneplace__ring" aria-hidden="true" />
          <div className="oneplace__ring oneplace__ring--2" aria-hidden="true" />

          {RACES.map((r) => {
            const rad = (r.angle * Math.PI) / 180
            return (
              <span
                className="oneplace__chip"
                key={r.name}
                style={{
                  left: `calc(50% + ${Math.cos(rad) * 42}%)`,
                  top: `calc(66% + ${Math.sin(rad) * 42}%)`,
                }}
              >
                {r.name}
              </span>
            )
          })}

          <Reveal delay={180} className="oneplace__device">
            <PhoneFrame width={296} tone="light">
              <PacingScreen />
            </PhoneFrame>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
