import Reveal from './ui/Reveal'
import ElevationProfile from './ui/ElevationProfile'
import { FOUNDERS } from '../data/site'
import './Mission.css'

export default function Mission() {
  return (
    <>
      <section className="section mission">
        <div className="container mission__container">
          <Reveal as="h2" className="heading mission__heading">
            Show up knowing
            <br />
            <span className="ember">what&apos;s coming</span>
          </Reveal>

          <Reveal delay={120} as="p" className="body-large center mission__body">
            Race information lives in scattered PDFs, forum threads and someone
            else&apos;s spreadsheet. We turn it into structured course data you can
            actually plan against, for races from a first 5K to a mountain hundred.
          </Reveal>

          <Reveal delay={200} as="p" className="body-large center mission__body">
            Built by two runners who kept rebuilding the same spreadsheet before
            every start line.
          </Reveal>

          <Reveal delay={280} className="mission__credit">
            {FOUNDERS.map((f) => (
              <span className="mission__founder" key={f.name}>
                {f.name}
                <i>{f.role}</i>
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Full-width motion element — stands in for the reference's video band */}
      <div className="missionband" aria-hidden="true">
        <div className="missionband__inner">
          <ElevationProfile height={260} strokeWidth={2} duration={2600} showMarkers />
        </div>
      </div>
    </>
  )
}
