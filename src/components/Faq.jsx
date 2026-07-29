import { useRef, useState } from 'react'
import Reveal from './ui/Reveal'
import { FAQ } from '../data/site'
import './Faq.css'

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M6.7 9.4a1 1 0 0 1 1.42 0L12 13.3l3.88-3.9a1 1 0 1 1 1.42 1.42l-4.59 4.6a1 1 0 0 1-1.42 0L6.7 10.82a1 1 0 0 1 0-1.42"
        fill="currentColor"
      />
    </svg>
  )
}

function Row({ item, isOpen, onToggle }) {
  const inner = useRef(null)

  return (
    <div className={`faq__item ${isOpen ? 'is-open' : ''}`}>
      <button type="button" className="faq__toggle" aria-expanded={isOpen} onClick={onToggle}>
        <span className="faq__q">{item.q}</span>
        <span className="faq__arrow">
          <Chevron />
        </span>
      </button>

      <div className="faq__body" style={{ height: isOpen ? inner.current?.scrollHeight ?? 'auto' : 0 }}>
        <div className="faq__inner" ref={inner}>
          <p className="faq__a">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

export default function Faq() {
  const [open, setOpen] = useState(null)

  return (
    <section className="section faq">
      <div className="container faq__container">
        <div className="faq__grid">
          <div className="faq__left">
            <Reveal as="h2" className="heading faq__heading">
              Questions?
              <br />
              <span className="ember">Answers</span>
            </Reveal>

            <Reveal delay={110} as="p" className="faq__contact">
              Anything else, email us at{' '}
              <a className="faq__link" href="mailto:info@pao-app.com">
                info@pao-app.com
              </a>
            </Reveal>
          </div>

          <Reveal delay={150} className="faq__list">
            {FAQ.map((item, i) => (
              <Row
                key={item.q}
                item={item}
                isOpen={open === i}
                onToggle={() => setOpen(open === i ? null : i)}
              />
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
