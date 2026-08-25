import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'Services',    href: '#services' },
  { label: 'Solutions',   href: '#solutions' },
  { label: 'Industries',  href: '#industries' },
  { label: 'Work',        href: '#work' },
  { label: 'About',       href: '#about' },
  { label: 'FAQ',         href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      role="navigation"
      aria-label="Main navigation"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0',
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'var(--bg)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
        boxShadow: scrolled ? '0 1px 8px rgba(0,0,0,.06)' : 'none',
        transition: 'all 0.25s ease',
      }}
    >
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 64,
      }}>
        {/* Logo */}
        <a
          href="#home"
          aria-label="Nexaura IT Solutions home"
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
        >
          <div style={{
            width: 34, height: 34,
            background: 'var(--primary)',
            borderRadius: 8,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 700, color: '#fff',
            letterSpacing: '-0.5px',
          }}>N</div>
          <div>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.3px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Nexaura
            </span>
            <span style={{ display: 'block', fontSize: 10, color: 'var(--text3)', fontWeight: 500, letterSpacing: '0.3px', marginTop: -2 }}>
              IT Solutions
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="nav-desktop" style={{ display: 'flex', alignItems: 'center', gap: 4, listStyle: 'none' }}>
          {links.map(l => (
            <li key={l.label}>
              <a
                href={l.href}
                style={{
                  display: 'block',
                  padding: '6px 12px',
                  fontSize: 14,
                  fontWeight: 500,
                  color: 'var(--text2)',
                  borderRadius: 6,
                  transition: 'color 0.15s, background 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--text)'; e.currentTarget.style.background = 'var(--bg2)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text2)'; e.currentTarget.style.background = 'transparent' }}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li style={{ marginLeft: 8 }}>
            <a href="#contact" className="btn btn-primary" style={{ fontSize: 14, padding: '8px 20px' }}>
              Get in Touch
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="nav-hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8, flexDirection: 'column', gap: 5 }}
        >
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', transform: open ? 'translateY(7px) rotate(45deg)' : 'none' }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', opacity: open ? 0 : 1 }} />
          <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', transform: open ? 'translateY(-7px) rotate(-45deg)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)' }}
          >
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 2, padding: '12px 16px' }}>
              {links.map(l => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{
                    padding: '12px 16px',
                    fontSize: 15,
                    fontWeight: 500,
                    color: 'var(--text2)',
                    borderRadius: 8,
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg2)'; e.currentTarget.style.color = 'var(--text)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text2)' }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn btn-primary"
                style={{ marginTop: 8, fontSize: 14, justifyContent: 'center' }}
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 840px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        @media (prefers-color-scheme: dark) {
          nav[role="navigation"] {
            background: ${scrolled ? 'rgba(15,17,23,0.96)' : 'var(--bg)'} !important;
          }
        }
      `}</style>
    </motion.nav>
  )
}
