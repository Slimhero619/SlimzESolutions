import { useRef, useState } from 'react'
import { companyName, navItems } from '../data/siteContent'
import Icon from './Icon'

export function Brand() {
  return (
    <a className="brand" href="/" aria-label={companyName + ' home'}>
      <span className="brand-mark"><img src="/wolf.png" alt="" width="34" height="37" /></span>
      <span>SLIMZZ<small>Enterprise Solutions</small></span>
    </a>
  )
}

export default function Header({ isDemos }: { isDemos: boolean }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)

  function toggleMenu() {
    const next = !open
    setOpen(next)
    if (next) {
      window.requestAnimationFrame(() => {
        nav.current?.querySelector<HTMLAnchorElement>('a')?.focus()
      })
    }
  }

  return (
    <header className="header" onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        toggle.current?.focus()
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
    }}>
      <div className="container header-inner">
        <Brand />
        <nav ref={nav} id="navigation" className={open ? 'open' : ''} aria-label="Primary">
          {navItems.map(({ label, href }) =>
            <a key={label} href={href} onClick={() => setOpen(false)}
              aria-current={isDemos && href === '/demos/' ? 'page' : undefined}>{label}</a>
          )}
        </nav>
        <a href="#contact" className="button outline" onClick={() => setOpen(false)}>Get in Touch</a>
        <button ref={toggle} type="button" className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open} aria-controls="navigation" onClick={toggleMenu}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </div>
    </header>
  )
}
