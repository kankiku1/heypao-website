import Reveal from './ui/Reveal'
import AppStoreBadge from './ui/AppStoreBadge'
import PhoneFrame from './ui/PhoneFrame'
import ContourTexture from './ui/ContourTexture'
import { AlertScreen } from './ui/screens/Screens'
import './FinalCta.css'

export default function FinalCta() {
  return (
    <section className="section section--deep finalcta" id="get">
      <ContourTexture className="finalcta__contour" opacity={0.18} />
      <div className="finalcta__glow" aria-hidden="true" />

      <div className="container finalcta__container">
        <Reveal as="h2" className="title-hero finalcta__title">
          Know the
          <br />
          course.
        </Reveal>

        <Reveal delay={110} as="p" className="body-large finalcta__sub">
          Free to browse every race. On iPhone.
        </Reveal>

        <Reveal delay={200} className="finalcta__cta">
          <AppStoreBadge />
        </Reveal>

        <Reveal delay={290} className="finalcta__device">
          <PhoneFrame width={340} tone="dark">
            <AlertScreen />
          </PhoneFrame>
        </Reveal>
      </div>
    </section>
  )
}
