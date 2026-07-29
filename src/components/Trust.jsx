import Reveal from './ui/Reveal'
import { TRUST } from '../data/site'
import './Trust.css'

const ICONS = [
  // verified document
  <svg viewBox="0 0 52 52" key="doc" aria-hidden="true">
    <rect width="52" height="52" rx="14" className="ticon__bg" />
    <path d="M18 15h12l6 6v16a1 1 0 0 1-1 1H18a1 1 0 0 1-1-1V16a1 1 0 0 1 1-1" className="ticon__ln" />
    <path d="M21.5 29.5l3 3 6.5-6.5" className="ticon__ln" />
  </svg>,
  // offline / signal off
  <svg viewBox="0 0 52 52" key="off" aria-hidden="true">
    <rect width="52" height="52" rx="14" className="ticon__bg" />
    <path d="M16 24a14 14 0 0 1 20 0" className="ticon__ln" />
    <path d="M20.5 29a8 8 0 0 1 11 0" className="ticon__ln" />
    <circle cx="26" cy="34.5" r="1.8" className="ticon__fill" />
    <path d="M15 15l22 22" className="ticon__ln" />
  </svg>,
  // free / open
  <svg viewBox="0 0 52 52" key="free" aria-hidden="true">
    <rect width="52" height="52" rx="14" className="ticon__bg" />
    <circle cx="26" cy="26" r="10" className="ticon__ln" />
    <path d="M22 26h8M26 22v8" className="ticon__ln" />
  </svg>,
  // runner / built by
  <svg viewBox="0 0 52 52" key="run" aria-hidden="true">
    <rect width="52" height="52" rx="14" className="ticon__bg" />
    <path d="M15 37l6-6 4 3 5-8 3 4h4" className="ticon__ln" />
    <circle cx="30" cy="17.5" r="2.6" className="ticon__fill" />
  </svg>,
]

export default function Trust() {
  return (
    <section className="section trust">
      <div className="container trust__container">
        <Reveal as="h2" className="heading trust__heading">
          Data you can
          <br />
          <span className="ember">actually trust</span>
        </Reveal>

        <div className="trust__grid">
          {TRUST.map((claim, i) => (
            <Reveal key={claim} delay={i * 90} className="tcell">
              <span className="ticon">{ICONS[i]}</span>
              <p className="tcell__text">{claim}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
