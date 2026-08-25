import { motion } from 'framer-motion'

const capabilities = [
  { label: 'Custom Software', icon: '⚙️' },
  { label: 'AI & Generative AI', icon: '🤖' },
  { label: 'Web Applications', icon: '🌐' },
  { label: 'Backend & APIs', icon: '🔗' },
  { label: 'SaaS Platforms', icon: '☁️' },
  { label: 'Automation', icon: '⚡' },
]

const techLogos = ['Node.js', 'React', 'TypeScript', 'Python', 'MongoDB', 'AWS', 'LangChain', 'Docker']

const panels = [
  { value: 'AI',    sub: 'RAG · Agents · LLMs',       color: '#60a5fa' },
  { value: 'API',   sub: 'REST · Webhooks · Queues',   color: '#34d399' },
  { value: 'SaaS',  sub: 'Full-stack platforms',       color: '#a78bfa' },
  { value: 'Cloud', sub: 'AWS · Docker · CI/CD',       color: '#fbbf24' },
]

export default function Hero() {
  return (
    <section
      id="home"
      style={{ background: 'var(--bg)', paddingTop: 64, paddingBottom: 0, overflow: 'hidden' }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 'calc(100vh - 64px)',
          maxHeight: 820,
        }}
        className="hero-grid"
      >
        {/* ── Left: copy ── */}
        <div
          style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '64px 52px 64px 0',
            maxWidth: 620, marginLeft: 'auto',
          }}
          className="hero-copy"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--primary-light)',
              border: '1px solid rgba(26,115,232,0.18)',
              padding: '6px 16px', borderRadius: 100, marginBottom: 24,
              fontSize: 12, fontWeight: 600, color: 'var(--primary)', letterSpacing: '0.3px',
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%', background: '#34a853',
                boxShadow: '0 0 0 3px rgba(52,168,83,0.18)',
                animation: 'heroPulse 2.4s ease infinite',
              }} />
              Software & AI Development Company
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{
              fontSize: 'clamp(34px, 4vw, 60px)',
              fontWeight: 800, marginBottom: 22,
              lineHeight: 1.1, letterSpacing: '-0.026em',
              color: 'var(--text)',
            }}
          >
            Scalable Software &{' '}
            <span style={{ color: 'var(--primary)', position: 'relative', display: 'inline-block' }}>
              AI Solutions
              <svg
                viewBox="0 0 220 8" fill="none"
                aria-hidden="true"
                style={{
                  position: 'absolute', bottom: -5, left: 0,
                  width: '100%', height: 8, overflow: 'visible',
                }}
              >
                <path
                  d="M2 6 C55 2 165 2 218 6"
                  stroke="#1a73e8" strokeWidth="2.5"
                  strokeLinecap="round" opacity="0.45"
                />
              </svg>
            </span>
            {' '}for Modern Businesses
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            style={{
              fontSize: 17, color: 'var(--text2)',
              marginBottom: 36, lineHeight: 1.72,
              fontWeight: 400, maxWidth: 520,
            }}
          >
            We design and build reliable software — from custom web applications
            and backend systems to AI-powered workflows and SaaS platforms —
            that solve real business problems.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 44 }}
          >
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ padding: '13px 32px', fontSize: 15, fontWeight: 700 }}
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="btn btn-secondary"
              style={{ padding: '13px 32px', fontSize: 15, fontWeight: 600 }}
            >
              Explore Services
            </a>
          </motion.div>

          {/* Capability pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p style={{
              fontSize: 10, color: 'var(--text3)', fontWeight: 700,
              letterSpacing: '0.7px', textTransform: 'uppercase', marginBottom: 12,
            }}>
              What we build
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {capabilities.map(c => (
                <div
                  key={c.label}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: 'var(--bg2)', border: '1px solid var(--border)',
                    borderRadius: 100, padding: '6px 13px',
                    fontSize: 12, fontWeight: 500, color: 'var(--text2)',
                    transition: 'all 0.15s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--primary)'
                    e.currentTarget.style.color       = 'var(--primary)'
                    e.currentTarget.style.background  = 'var(--primary-light)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color       = 'var(--text2)'
                    e.currentTarget.style.background  = 'var(--bg2)'
                  }}
                >
                  <span style={{ fontSize: 13 }}>{c.icon}</span>
                  {c.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Right: dark visual panel ── */}
        <motion.div
          initial={{ opacity: 0, x: 48 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="hero-visual"
          style={{
            position: 'relative',
            background: '#070c18',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            padding: '56px 40px',
            overflow: 'hidden',
          }}
        >
          {/* Background photo — very low opacity */}
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=70&fit=crop&auto=format"
            alt=""
            aria-hidden="true"
            loading="eager"
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover', opacity: 0.14,
            }}
          />

          {/* Grid lines */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute', inset: 0,
              backgroundImage: `
                linear-gradient(rgba(26,115,232,0.055) 1px, transparent 1px),
                linear-gradient(90deg, rgba(26,115,232,0.055) 1px, transparent 1px)
              `,
              backgroundSize: '48px 48px',
            }}
          />

          {/* Radial glow */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '50%', left: '50%',
              transform: 'translate(-50%,-50%)',
              width: 540, height: 540, borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(26,115,232,0.13) 0%, transparent 68%)',
            }}
          />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 400 }}>

            <p style={{
              fontSize: 10, fontWeight: 700, letterSpacing: '0.7px',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.32)',
              marginBottom: 24, textAlign: 'center',
            }}>
              Technical Capabilities
            </p>

            {/* Capability panels */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 13, marginBottom: 22 }}>
              {panels.map((p, i) => (
                <motion.div
                  key={p.value}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.07, duration: 0.38 }}
                  style={{
                    background: 'rgba(255,255,255,0.048)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12, padding: '18px 18px',
                    transition: 'all 0.2s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background   = `${p.color}18`
                    e.currentTarget.style.borderColor  = `${p.color}44`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background  = 'rgba(255,255,255,0.048)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >
                  <div style={{
                    fontSize: 22, fontWeight: 800, color: p.color,
                    marginBottom: 4, letterSpacing: '-0.5px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}>
                    {p.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.42)', fontWeight: 500, lineHeight: 1.4 }}>
                    {p.sub}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stack row */}
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 10, padding: '13px 15px', marginBottom: 20,
            }}>
              <p style={{
                fontSize: 10, color: 'rgba(255,255,255,0.28)', fontWeight: 700,
                letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 9,
              }}>
                Core Stack
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {techLogos.map(t => (
                  <span
                    key={t}
                    style={{
                      fontSize: 11, fontWeight: 500,
                      color: 'rgba(255,255,255,0.52)',
                      padding: '3px 8px', borderRadius: 4,
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.07)',
                      transition: 'color 0.15s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.52)'}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA nudge */}
            <div style={{ textAlign: 'center' }}>
              <a
                href="#contact"
                style={{
                  fontSize: 13, fontWeight: 600, color: '#60a5fa',
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  transition: 'gap 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Discuss your project
                <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%,100% { box-shadow: 0 0 0 3px rgba(52,168,83,0.2); }
          50%      { box-shadow: 0 0 0 6px rgba(52,168,83,0.07); }
        }

        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            max-height: none !important;
            min-height: auto !important;
          }
          .hero-copy {
            padding: 88px 24px 52px !important;
            max-width: 100% !important;
            margin-left: 0 !important;
          }
          .hero-visual {
            min-height: 360px;
            padding: 44px 24px !important;
          }
        }
        @media (max-width: 640px) {
          .hero-copy   { padding: 76px 16px 44px !important; }
          .hero-visual { min-height: 300px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-visual img { display: none; }
        }
      `}</style>
    </section>
  )
}
