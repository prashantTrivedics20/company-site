import { motion } from 'framer-motion'

const WHAT = 'We build custom software, web applications, AI systems, and backend infrastructure.'
const WHO  = 'For startups, SMBs, and product teams that need reliable technical execution.'
const WHY  = 'Engineering-first. Business-focused. Delivered with documentation.'

const metrics = [
  { value: 'AI', sub: 'RAG · Agents · LLMs',       color: '#60a5fa' },
  { value: 'API', sub: 'REST · Webhooks · Queues',  color: '#34d399' },
  { value: 'SaaS', sub: 'Full-stack platforms',     color: '#a78bfa' },
  { value: 'Cloud', sub: 'AWS · Docker · CI/CD',    color: '#fbbf24' },
]

const techStack = ['Node.js', 'React', 'TypeScript', 'Python', 'MongoDB', 'AWS', 'LangChain', 'Docker']

const trustBadges = [
  { icon: '✓', label: '5+ live products' },
  { icon: '✓', label: 'Production AI systems' },
  { icon: '✓', label: '24h response time' },
]

export default function Hero() {
  return (
    <section
      id="home"
      style={{ background: 'var(--bg)', paddingTop: 64, paddingBottom: 0, overflow: 'hidden' }}
    >
      <div
        className="hero-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          minHeight: 'calc(100vh - 64px)',
          maxHeight: 860,
        }}
      >
        {/* ── Left: copy ── */}
        <div
          className="hero-copy"
          style={{
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            padding: '64px 56px 64px 0',
            maxWidth: 640, marginLeft: 'auto',
          }}
        >
          {/* Company type badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--primary-light)',
              border: '1px solid rgba(26,115,232,0.2)',
              padding: '6px 16px', borderRadius: 100, marginBottom: 28,
              fontSize: 12, fontWeight: 600, color: 'var(--primary)',
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: '50%', background: '#34a853',
                animation: 'heroPulse 2.4s ease infinite',
              }} />
              Software & AI Development Company — India
            </div>
          </motion.div>

          {/* Main headline — answers WHAT immediately */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.07 }}
            style={{
              fontSize: 'clamp(32px, 4vw, 58px)',
              fontWeight: 800, marginBottom: 20,
              lineHeight: 1.1, letterSpacing: '-0.025em',
              color: 'var(--text)',
            }}
          >
            We build software &{' '}
            <span style={{ color: 'var(--primary)', position: 'relative', display: 'inline-block' }}>
              AI systems
              <svg viewBox="0 0 200 8" fill="none" aria-hidden="true"
                style={{ position: 'absolute', bottom: -4, left: 0, width: '100%', height: 8 }}>
                <path d="M2 6 C50 2 150 2 198 6" stroke="#1a73e8" strokeWidth="2.5"
                  strokeLinecap="round" opacity="0.4"/>
              </svg>
            </span>
            {' '}that solve real business problems
          </motion.h1>

          {/* WHO + WHY — three crisp lines */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            style={{ marginBottom: 36 }}
          >
            <p style={{ fontSize: 17, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 0 }}>
              {WHAT}
            </p>
            <p style={{ fontSize: 15, color: 'var(--text3)', lineHeight: 1.6, marginTop: 10 }}>
              {WHO}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 40 }}
          >
            <a
              href="#contact"
              className="btn btn-primary"
              style={{ padding: '14px 34px', fontSize: 15, fontWeight: 700 }}
            >
              Start a Project
            </a>
            <a
              href="#projects"
              className="btn btn-secondary"
              style={{ padding: '14px 28px', fontSize: 15, fontWeight: 600 }}
            >
              See Our Work
            </a>
          </motion.div>

          {/* Trust micro-badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}
          >
            {trustBadges.map(b => (
              <div key={b.label} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                fontSize: 13, color: 'var(--text2)', fontWeight: 500,
              }}>
                <span style={{ color: 'var(--secondary)', fontWeight: 700 }}>{b.icon}</span>
                {b.label}
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: dark visual panel ── */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          style={{
            position: 'relative', background: '#070c18',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            padding: '56px 40px', overflow: 'hidden',
          }}
        >
          {/* BG image */}
          <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=70&fit=crop&auto=format"
            alt="" aria-hidden="true" loading="eager"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.12 }}
          />
          {/* Grid overlay */}
          <div aria-hidden="true" style={{
            position: 'absolute', inset: 0,
            backgroundImage: 'linear-gradient(rgba(26,115,232,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(26,115,232,0.05) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }} />
          {/* Glow */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%,-50%)',
            width: 520, height: 520, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(26,115,232,0.12) 0%, transparent 68%)',
          }} />

          <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 400 }}>

            {/* WHY — one clear statement on dark bg */}
            <div style={{
              background: 'rgba(26,115,232,0.1)',
              border: '1px solid rgba(26,115,232,0.22)',
              borderRadius: 10, padding: '16px 18px', marginBottom: 24,
              textAlign: 'center',
            }}>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.65 }}>
                {WHY}
              </p>
            </div>

            {/* Capability tiles */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 22 }}>
              {metrics.map((m, i) => (
                <motion.div key={m.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.38 + i * 0.07, duration: 0.35 }}
                  style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 11, padding: '16px',
                    transition: 'all 0.2s ease', cursor: 'default',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${m.color}16`; e.currentTarget.style.borderColor = `${m.color}40` }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: m.color, marginBottom: 3, letterSpacing: '-0.5px', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                    {m.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', fontWeight: 500, lineHeight: 1.4 }}>
                    {m.sub}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Core stack */}
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 9, padding: '12px 14px', marginBottom: 18 }}>
              <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.28)', fontWeight: 700, letterSpacing: '0.6px', textTransform: 'uppercase', marginBottom: 9 }}>
                Core stack
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {techStack.map(t => (
                  <span key={t} style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.5)', padding: '3px 8px', borderRadius: 4, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)', transition: 'color 0.15s', cursor: 'default' }}
                    onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >{t}</span>
                ))}
              </div>
            </div>

            <div style={{ textAlign: 'center' }}>
              <a href="#contact" style={{ fontSize: 13, fontWeight: 600, color: '#60a5fa', display: 'inline-flex', alignItems: 'center', gap: 6, transition: 'gap 0.15s' }}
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
          0%,100% { box-shadow: 0 0 0 3px rgba(52,168,83,0.18); }
          50%      { box-shadow: 0 0 0 6px rgba(52,168,83,0.06); }
        }
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; max-height: none !important; min-height: auto !important; }
          .hero-copy { padding: 88px 24px 48px !important; max-width: 100% !important; margin-left: 0 !important; }
          .hero-visual { min-height: 340px; padding: 40px 20px !important; }
        }
        @media (max-width: 640px) {
          .hero-copy { padding: 76px 16px 40px !important; }
          .hero-visual { min-height: 280px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-visual img { display: none !important; }
        }
      `}</style>
    </section>
  )
}
