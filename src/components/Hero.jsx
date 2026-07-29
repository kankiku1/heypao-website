import AnnouncementBar from './AnnouncementBar'
import Navbar from './Navbar'
import Reveal from './ui/Reveal'
import AppStoreBadge from './ui/AppStoreBadge'
import PhoneFrame from './ui/PhoneFrame'
import ContourTexture from './ui/ContourTexture'
import { CourseScreen } from './ui/screens/Screens'
import './Hero.css'

export default function Hero() {
  return (
    <div className="hero" id="top">
      <AnnouncementBar />
      <Navbar />

      <ContourTexture className="hero__contour" opacity={0.2} />
      <div className="hero__glow" aria-hidden="true" />

      <div className="hero__inner">
        <Reveal as="h1" className="title-hero hero__title">
          Know the
          <br />
          course.
        </Reveal>

        <Reveal delay={110} as="p" className="body-large hero__sub">
          Every checkpoint, before you get there.
        </Reveal>

        <Reveal delay={210} className="hero__cta">
          <AppStoreBadge />
        </Reveal>

        <Reveal delay={300} className="hero__device">
          <PhoneFrame width={352} tone="dark">
            <CourseScreen />
          </PhoneFrame>
        </Reveal>
      </div>
    </div>
  )
}
