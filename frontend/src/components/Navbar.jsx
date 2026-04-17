import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Founder', href: '#founder' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '12px 0',
        background: scrolled ? 'rgba(255,255,255,0.95)' : 'var(--bg)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : 'none',
        boxShadow: scrolled ? 'var(--shadow-sm)' : 'none',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 600 }}>
          <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#fff' }}>N</div>
          <span style={{ color: 'var(--text)' }}>Nexaura</span>
        </a>

        {/* Desktop links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 24, listStyle: 'none' }} className="nav-desktop">
          {links.map(l => (
            <li key={l.label}>
              <a href={l.href} style={{ fontSize: 14, fontWeight: 500, color: 'var(--text2)', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className="btn btn-primary" style={{ fontSize: 14, padding: '8px 20px' }}>
              Contact
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button onClick={() => setOpen(!open)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }} className="nav-hamburger" aria-label="Menu">
          <div style={{ width: 20, height: 2, background: 'var(--text)', borderRadius: 2, marginBottom: 4, transition: 'all 0.2s', transform: open ? 'translateY(6px) rotate(45deg)' : 'none' }} />
          <div style={{ width: 20, height: 2, background: 'var(--text)', borderRadius: 2, marginBottom: 4, opacity: open ? 0 : 1, transition: 'all 0.2s' }} />
          <div style={{ width: 20, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', transform: open ? 'translateY(-6px) rotate(-45deg)' : 'none' }} />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '16px 0' }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {links.map(l => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} style={{ padding: '12px 16px', fontSize: 14, fontWeight: 500, color: 'var(--text2)', borderRadius: 4, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.target.style.background = 'var(--bg2)'; e.target.style.color = 'var(--text)' }}
                  onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = 'var(--text2)' }}>
                  {l.label}
                </a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary" style={{ marginTop: 8, fontSize: 14, padding: '10px 20px', textAlign: 'center' }}>
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-hamburger { display: block !important; }
        }
      `}</style>
    </motion.nav>
  )
}
