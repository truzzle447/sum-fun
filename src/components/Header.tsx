import { useState } from 'react'
import { BrandLockup } from './Logo'
import { whatsappUrl } from '../lib/site'

const LINKS = [
  { href: '#tutoring', label: 'Tutoring' },
  { href: '#how-we-teach', label: 'How we teach' },
  { href: '#grades', label: 'Grades' },
  { href: '#about', label: 'About' },
  { href: '#faq', label: 'FAQ' },
]

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="header-brand" href="#home" aria-label="SumFun Academy home">
        <BrandLockup />
      </a>
      <nav aria-label="Primary navigation" className={open ? 'is-open' : undefined}>
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <a
          className="button button--small button--dark"
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer noopener"
        >
          Book a lesson
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4 10h11M11 5l5 5-5 5" />
          </svg>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
