import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg2)', borderTop: '1px solid var(--border)', padding: '64px 0 24px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: 48, marginBottom: 48 }} className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: '#fff' }}>N</div>
              <span>Nexaura</span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, maxWidth: 280, marginBottom: 20 }}>Building AI-powered software and scalable systems that help businesses grow.</p>
            <div style={{ display: 'flex', gap: 8 }}>
              {[['💼','https://www.linkedin.com/in/prashant-trivedi-66956b219/'],['🐦','#'],['📧','mailto:prashant.trivedi07991@gmail.com']].map(([ic, href]) => (
                <a key={ic} href={href} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: 36, height: 36, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
                  {ic}
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Services', links: [['AI Integration','#services'],['Backend Development','#services'],['Web Applications','#services'],['Mobile Apps','#services']] },
            { title: 'Company', links: [['About','#about'],['Work','#work'],['Pricing','#pricing'],['Contact','#contact']] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>{col.title}</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map(([label, href]) => (
                  <li key={label}><a href={href} style={{ fontSize: 14, color: 'var(--text2)', transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = 'var(--primary)'}
                    onMouseLeave={e => e.target.style.color = 'var(--text2)'}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 16 }}>Contact</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
              <p style={{ fontSize: 13, color: 'var(--text2)' }}>+91 7991 666 248</p>
              <p style={{ fontSize: 13, color: 'var(--text2)', wordBreak: 'break-all' }}>prashant.trivedi07991@gmail.com</p>
            </div>
            <a href="https://wa.me/917991666248?text=Hi%20Prashant%2C%20I%20am%20interested%20in%20your%20services" target="_blank" rel="noreferrer"
              className="btn btn-primary" style={{ fontSize: 13, padding: '8px 16px', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>© 2026 Nexaura IT Solutions. All rights reserved.</p>
          <p style={{ fontSize: 13, color: 'var(--text3)' }}>Built with care by Prashant Kumar Trivedi</p>
        </div>
      </div>
      <style>{`@media(max-width:1024px){.footer-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:640px){.footer-grid{grid-template-columns:1fr!important}}`}</style>
    </footer>
  )
}
