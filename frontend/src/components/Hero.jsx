import { motion } from 'framer-motion'

const capabilities = [
  { label: 'Custom Software', icon: '⚙️' },
  { label: 'AI & Generative AI', icon: '🤖' },
  { label: 'Web Applications', icon: '🌐' },
  { label: 'Backend & APIs', icon: '🔗' },
  { label: 'SaaS Platforms', icon: '☁️' },
  { label: 'Business Automation', icon: '⚡' },
]

const techLogos = ['Node.js', 'React', 'TypeScript', 'Python', 'MongoDB', 'AWS', 'LangChain', 'Docker']

// Metric tiles shown in the dark visual panel
const metrics = [
  { value: 'AI', sub: 'RAG · Agents · LLMs', color: '#60a5fa' },
  { value: 'API', sub: 'REST · Webhooks · Queues', color: '#34d399' },
  { value: 'SaaS', sub: 'Full-stack platforms', color: '#a78bfa' },
  { value: 'Cloud', sub: 'AWS · Docker · CI/CD', color: '#fbbf24' },
]

export default function Hero() {
  return (
    <section
      id="home"
      style={{ background: 'var(--bg)', paddingTop: 80, paddingBottom: 0, overflow: 'hidden' }}
    >
      {/* ── Two-column split ── */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        minHeight: 'calc(100vh - 64px)',
        maxHeight: 780,
      }} className="hero-grid">

        {/* ── Left column — copy ── */}
        <div style={{
          display: 'flex', flexDirection: 'column',
          justifyContent: 'center', padding: '60px 48px 60px 0',
          maxWidth: 600, marginLeft: 'auto',
        }} className="hero-copy">

          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--primary-light)',
              border: '1px solid rgba(26,115,232,0.18)',
              padding: '6px 16px', borderRadius: 100,
              marginBottom: 24, fontSize: 12, fontWeight: 600,
              color: 'var(--primary)', letterSpacing: '0.3px',
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#34a853',
                boxShadow: '0 0 0 3px rgba(52,168,83,0.2)',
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
              fontSize: 'clamp(34px, 4vw, 58px)',
              fontWeight: 800,
              marginBottom: 20,
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              color: 'var(--text)',
            }}
          >
            Scalable Software &{' '}
            <span style={{
              color: 'var(--primary)',
              position: 'relative',
              display: 'inline-block',
            }}>
              AI Solutions
              {/* Underline accent */}
              <svg
                viewBox="0 0 220 8" fill="none"
                style={{
                  position: 'absolute', bottom: -6, left: 0,
                  width: '100%', height: 8, overflow: 'visible',
                }}
                aria-hidden="true"
              >
                <path d="M2 6 C55 2 165 2 218 6" stroke="#1a73e8" strokeWidth="2.5" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </span>
            {' '}for Modern Businesses
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            style={{
              fontSize: 17,
              color: 'var(--text2)',
              marginBottom: 36,
              lineHeight: 1.7,
              fontWeight: 400,
              maxWidth: 520,
            }}
          >
            We design and build reliable software — from custom web applications and backend systems
            to AI-powered workflows and SaaS platforms — that solve real business problems.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 48 }}
          >
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ padding: '13px 30px', fontSize: 15, fontWeight: 600 }}
            >
              Start a Project
            </a>
            <a
              href="#services"
              className="btn btn-secondary"
              style={{ padding: '13px 30px', fontSize: 15, fontWeight: 600 }}
            >
              Explore Services
            </a>
          </motion.div>

          {/* Capability pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.32 }}
          >
            <p style={{
              fontSize: 11, color: 'var(--text3)', fontWeight: 600,
              letterSpacing: '0.6px', textTransform: 'uppercase', marginBottom: 12,
            }}>
              What we build
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {capabilities.map(c => (
                <div
                  key={c.label}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: 'var(--bg2)', border: '1px solid var(--border)',
                    borderRadius: 100, padding: '6px 13px',
                    fontSize: 12, fontWeight: 500, color: 'var(--text2)',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--primary)'
                    e.currentTarget.style.color = 'var(--primary)'
                    e.currentTarget.style.background = 'var(--primary-light)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.color = 'var(--text2)'
                    e.currentTarget.style.background = 'var(--bg2)'
                  }}
                >
                  <span style={{ fontSize: 13 }}>{c.icon}</span>
                  {c.label}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Right column — dark visual panel ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          style={{
            position: 'relative',
            background: '#0a0f1e',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            padding: '60px 40px',
            overflow: 'hidden',
          }}
          className="hero-visual"
        >
          {/* Background image with overlay */}
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80&fit=crop"
            alt="Technology network visualization"
            style={{
              position: 'absolute', inset: 0,
              width: '100%', height: '100%',
              objectFit: 'cover', opacity: 0.18,
            }}
            aria-hidden="true"
          />

          {/* Subtle grid lines */}
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `
              linear-gradient(rgba(26,115,232,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(26,115,232,0.06) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            opacity: 0.7,
          }} aria-hidden="true" />

          {/* Radial glow */}
          <div style={{
            position: 'absolute',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 520, height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(26,115,232,0.12) 0%, transparent 70%)',
          }} aria-hidden="true" />

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 420 }}>

            {/* Top label */}
            <p style={{
              fontSize: 11, color: 'rgba(255,255,255,0.35)',
              fontWeight: 600, letterSpacing: '0.7px',
              textTransform: 'uppercase', marginBottom: 28, textAlign: 'center',
            }}>
              Our Technical Capabilities
            </p>

            {/* Metric grid */}
            <div style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14,
              marginBottom: 28,
            }}>
              {metrics.map((m, i) => (
                <motion.div
                  key={m.value}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.07, duration: 0.4 }}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 12, padding: '18px 20px',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = `${m.color}18`
                    e.currentTarget.style.borderColor = `${m.color}44`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  }}
                >
                  <div style={{
                    fontSize: 24, fontWeight: 800,
                    color: m.color, marginBottom: 4,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    letterSpacing: '-0.5px',
                  }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 500, lineHeight: 1.4 }}>
                    {m.sub}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tech stack row */}
            <div style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 10, padding: '14px 16px',
            }}>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.3)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 10 }}>
                Stack
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {techLogos.map(t => (
                  <span key={t} style={{
                    fontSize: 11, fontWeight: 500,
                    color: 'rgba(255,255,255,0.55)',
                    padding: '3px 8px', borderRadius: 4,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    transition: 'color 0.15s',
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                  onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA nudge */}
            <div style={{
              marginTop: 20,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}>
              <a
                href="#contact"
                style={{
                  fontSize: 13, fontWeight: 600,
                  color: '#60a5fa',
                  display: 'flex', alignItems: 'center', gap: 6,
                  transition: 'gap 0.15s',
                }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Discuss your project
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { box-shadow: 0 0 0 3px rgba(52,168,83,0.2); }
          50%       { box-shadow: 0 0 0 6px rgba(52,168,83,0.08); }
        }

        /* Responsive hero */
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            max-height: none !important;
          }
          .hero-copy {
            padding: 80px 24px 48px !important;
            max-width: 100% !important;
            margin-left: 0 !important;
          }
          .hero-visual {
            min-height: 380px;
            padding: 40px 24px !important;
          }
        }
        @media (max-width: 640px) {
          .hero-copy { padding: 72px 16px 40px !important; }
          .hero-visual { min-height: 320px; }
        }
      `}</style>
    </section>
  )
}
