const year = new Date().getFullYear()

const navCols = [
  {
    title: 'Services',
    links: [
      ['Custom Software', '#services'],
      ['AI & Generative AI', '#services'],
      ['Web Applications', '#services'],
      ['Backend & API', '#services'],
      ['Cloud & DevOps', '#services'],
      ['Business Automation', '#services'],
    ],
  },
  {
    title: 'Company',
    links: [
      ['About', '#about'],
      ['Solutions', '#solutions'],
      ['Work', '#work'],
      ['Projects', '#projects'],
      ['Pricing', '#pricing'],
      ['FAQ', '#faq'],
    ],
  },
]

export default function Footer() {
  return (
    <footer
      role="contentinfo"
      style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '56px 0 24px' }}
    >
      <div className="container">
        <div
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.4fr', gap: 40, marginBottom: 40 }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <div style={{
                width: 32, height: 32, background: 'var(--primary)',
                borderRadius: 7, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 15, fontWeight: 700, color: '#fff',
              }}>N</div>
              <div>
                <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Nexaura
                </span>
                <span style={{ display: 'block', fontSize: 10, color: 'var(--text3)', fontWeight: 500, letterSpacing: '0.3px' }}>
                  IT Solutions
                </span>
              </div>
            </div>

            <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 260, marginBottom: 20 }}>
              Custom software, AI applications, and scalable backend systems
              for businesses that need reliable technical execution.
            </p>

            <div style={{ display: 'flex', gap: 8 }}>
              <a
                href="https://www.linkedin.com/company/114344571/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                style={{
                  width: 34, height: 34, background: 'var(--card)',
                  border: '1px solid var(--border)', borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15, transition: 'all 0.18s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'inherit' }}
              >
                <i className="fab fa-linkedin-in" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                style={{
                  width: 34, height: 34, background: 'var(--card)',
                  border: '1px solid var(--border)', borderRadius: 6,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 15, transition: 'all 0.18s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'inherit' }}
              >
                <i className="fab fa-github" />
              </a>
            </div>
          </div>

          {/* Nav columns */}
          {navCols.map(col => (
            <div key={col.title}>
              <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 14 }}>
                {col.title}
              </h3>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      style={{ fontSize: 14, color: 'var(--text2)', transition: 'color 0.15s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                      onMouseLeave={e => e.target.style.color = 'var(--text2)'}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 14 }}>
              Contact
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18 }}>
              <a
                href="https://wa.me/917991666248?text=Hi%20Nexaura%20IT%20Solutions%2C%20I%27d%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: 13, color: '#25d366', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, transition: 'opacity 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp — +91 7991 666 248
              </a>
              <a
                href="mailto:nexaaurait@gmail.com"
                style={{ fontSize: 13, color: 'var(--text2)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >
                nexaaurait@gmail.com
              </a>
              <a
                href="tel:+917991666248"
                style={{ fontSize: 13, color: 'var(--text2)', transition: 'color 0.15s' }}
                onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                onMouseLeave={e => e.target.style.color = 'var(--text2)'}
              >
                +91 7991 666 248
              </a>
              <span style={{ fontSize: 13, color: 'var(--text3)' }}>
                India — serving clients globally
              </span>
            </div>
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ fontSize: 13, padding: '8px 16px', fontWeight: 600 }}
            >
              Start a project
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border)', paddingTop: 20,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 10,
        }}>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>
            © {year} Nexaura IT Solutions. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <span style={{ fontSize: 13, color: 'var(--text3)' }}>India</span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
