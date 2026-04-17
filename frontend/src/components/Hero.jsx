import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section style={{ background: 'var(--bg)', paddingTop: 120, paddingBottom: 80 }}>
      <div className="container">
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
          {/* Eyebrow - Google Style */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--bg2)', padding: '6px 16px', borderRadius: 100, marginBottom: 24, fontSize: 13, fontWeight: 500, color: 'var(--text2)' }}>
              <span style={{ width: 6, height: 6, background: 'var(--secondary)', borderRadius: '50%' }} />
              Trusted by businesses worldwide
            </div>
          </motion.div>

          {/* Main Headline - Clean & Bold */}
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} 
            style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 400, marginBottom: 24, lineHeight: 1.2, color: 'var(--text)', letterSpacing: '-0.5px' }}>
            Build better products with{' '}
            <span style={{ fontWeight: 700, color: 'var(--primary)' }}>AI-powered solutions</span>
          </motion.h1>

          {/* Subheadline - Simple & Clear */}
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} 
            style={{ fontSize: 20, color: 'var(--text2)', marginBottom: 40, lineHeight: 1.6, fontWeight: 400 }}>
            Enterprise-grade software development, AI integration, and scalable backend systems. Trusted by restaurants, startups, and growing businesses.
          </motion.p>

          {/* CTA Buttons - Google Style */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }} 
            style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <a href="#contact" className="btn btn-primary" style={{ padding: '12px 32px', fontSize: 15, fontWeight: 500 }}>
              Get started
            </a>
            <a href="https://restaurent-qrcode.vercel.app/" target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '12px 32px', fontSize: 15, fontWeight: 500 }}>
              View live product
            </a>
          </motion.div>

          {/* Product Screenshot/Visual - Like Google/Microsoft */}
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
            <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: 32, boxShadow: 'var(--shadow-lg)', position: 'relative', overflow: 'hidden' }}>
              {/* Browser Chrome */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
                  <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#28c840' }} />
                </div>
                <div style={{ flex: 1, background: 'var(--bg2)', borderRadius: 6, padding: '6px 12px', fontSize: 12, color: 'var(--text3)', textAlign: 'left' }}>
                  restaurent-qrcode.vercel.app
                </div>
              </div>

              {/* Product Stats - Clean Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, textAlign: 'center' }}>
                {[
                  { value: '5+', label: 'Live Products', color: 'var(--primary)' },
                  { value: '100+', label: 'Daily Users', color: 'var(--secondary)' },
                  { value: '2+ Years', label: 'Experience', color: 'var(--accent)' }
                ].map((stat, i) => (
                  <div key={i}>
                    <div style={{ fontSize: 36, fontWeight: 700, color: stat.color, marginBottom: 8, fontFamily: 'Roboto' }}>{stat.value}</div>
                    <div style={{ fontSize: 14, color: 'var(--text2)', fontWeight: 500 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Trust Indicators - Like Amazon */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.6 }} 
            style={{ marginTop: 64, paddingTop: 48, borderTop: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 24, fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Built with enterprise technologies
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, flexWrap: 'wrap' }}>
              {['Node.js', 'React', 'MongoDB', 'AWS', 'Docker', 'TypeScript'].map((tech, i) => (
                <div key={i} style={{ fontSize: 14, fontWeight: 500, color: 'var(--text2)', opacity: 0.7, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.opacity = 1; e.currentTarget.style.color = 'var(--text)' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = 0.7; e.currentTarget.style.color = 'var(--text2)' }}>
                  {tech}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
