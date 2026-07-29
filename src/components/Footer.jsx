import Logo from './ui/Logo'
import { APP_STORE_URL } from '../data/site'
import './Footer.css'

const COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About', href: '#about' },
      { label: 'Race database', href: '#features' },
      { label: 'Get the app', href: APP_STORE_URL, external: true },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'info@pao-app.com', href: 'mailto:info@pao-app.com' },
    ],
  },
]

const SOCIALS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/heypao.app/',
    path: 'M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2m0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6m6.4-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0M21 8.3c0-1.5-.4-2.8-1.5-3.8C18.5 3.4 17.2 3 15.7 3H8.3C6.8 3 5.5 3.4 4.5 4.5 3.4 5.5 3 6.8 3 8.3v7.4c0 1.5.4 2.8 1.5 3.8 1 1.1 2.3 1.5 3.8 1.5h7.4c1.5 0 2.8-.4 3.8-1.5 1.1-1 1.5-2.3 1.5-3.8zm-1.9 9.4c-.3.8-.9 1.4-1.7 1.7-1.2.5-3.9.4-5.4.4s-4.2.1-5.4-.4c-.8-.3-1.4-.9-1.7-1.7-.5-1.2-.4-3.9-.4-5.4s-.1-4.2.4-5.4c.3-.8.9-1.4 1.7-1.7 1.2-.5 3.9-.4 5.4-.4s4.2-.1 5.4.4c.8.3 1.4.9 1.7 1.7.5 1.2.4 3.9.4 5.4s.1 4.2-.4 5.4',
  },
  {
    label: 'X',
    href: '#social',
    path: 'M18.9 2H22l-6.77 7.73L23.2 22h-6.23l-4.88-6.38L6.5 22H3.4l7.24-8.27L2.8 2h6.4l4.41 5.83zm-1.09 18.2h1.72L8.27 3.7H6.42z',
  },
  {
    label: 'Strava',
    href: '#social',
    path: 'M11.4 2 5 14.3h3.8L11.4 9l2.6 5.3h3.7zm3.7 12.3-1.8 3.6-1.9-3.6H8.8l4.5 8.7 4.4-8.7z',
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brandcol">
            <a href="#top" aria-label="HeyPao home">
              <Logo tone="dark" size={20} />
            </a>

            <div className="footer__socials">
              {SOCIALS.map((s) => (
                <a key={s.label} className="footer__social" href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav className="footer__col" key={col.title}>
              <h4 className="footer__coltitle">{col.title}</h4>
              {col.links.map((l) => (
                <a
                  className="footer__link"
                  href={l.href}
                  key={l.label}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {l.label}
                </a>
              ))}
            </nav>
          ))}
        </div>

        <div className="footer__fine">
          <p>
            HeyPao is a planning tool, not a substitute for official race
            documentation. Always check the current race manual and rules with the
            organiser before you start.
          </p>
          <p className="num">© {new Date().getFullYear()} HeyPao</p>
        </div>
      </div>
    </footer>
  )
}
