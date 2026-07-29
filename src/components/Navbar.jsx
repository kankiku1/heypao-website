import { useEffect, useState } from 'react'
import Logo from './ui/Logo'
import AppStoreBadge from './ui/AppStoreBadge'
import './Navbar.css'

export default function Navbar() {
  const [stuck, setStuck] = useState(false)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${stuck ? 'nav--stuck' : ''}`}>
      <div className="nav__inner">
        <a className="nav__brand" href="#top" aria-label="HeyPao home">
          <Logo tone="dark" size={22} />
        </a>

        <AppStoreBadge compact />
      </div>
    </header>
  )
}
