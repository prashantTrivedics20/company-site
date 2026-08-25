import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const pillars = [
  {
    icon: '⚙️',
    title: 'Engineering First',
    desc: 'Solid architecture, scalable patterns, and production-ready code from day one.',
    accent: '#1a73e8',
  },
  {
    icon: '🤝',
    title: 'Business Focused',
    desc: 'Every technical decision is tied to a business outcome — we solve problems, not just write code.',
    accent: '#10b981',
  },
  {
    icon: '🔒',
    title: 'Reliable & Secure',
    desc: 'Security, validation, and reliability are built in by default — not patched on afterwards.',
    accent: '#f59e0b',
  },
  {
    icon: '📦',
    title: 'Clear Delivery',
    desc: 'Defined milestones, transparent communication, and documented deliverables on every project.',
    accent: '#8b5cf6',
  },
]

const stats = [
  { value: '5+', label: 'Products live in production' },
  { value: '8+', label: 'Third-party API integrations built' },
  { value: '3+', label: 'AI systems deployed' },
  { value: '24h', label: 'Response time on inquiries' },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })
  const [imgRef, imgInView] = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="about" style={{ padding: '96px 0', background: 'var(--bg2)', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 72, alignItems: 'center' }} className="about-grid">

          {/* ── Left: visual panel ── */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, x: -32 }}
            animate={imgInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ position: 'relative' }}
          >
            {/* Main image */}
            <div style={{
              borderRadius: 18, overflow: 'hidden',
              aspectRatio: '4/3',
              boxShadow: '0 32px 72px rgba(0,0,0,0.14)',
              position: 'relative',
            }}>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&fit=crop"
                alt="Engineering team collaborating on software project"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {/* Dark overlay for depth */}
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(135deg, rgba(26,115,232,0.18) 0%, rgba(0,0,0,0.25) 100%)',
              }} aria-hidden="true" />
            </div>

            {/* Stats overlay card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={imgInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: 0.25 }}
              style={{
                position: 'absolute', bottom: -24, right: -24,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 14,
                padding: '20px 24px',
                boxShadow: '0 16px 40px rgba(0,0,0,0.12)',
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 20px',
                minWidth: 260,
              }}
              className="about-stats-card"
            >
              {stats.map(s => (
                <div key={s.label}>
                  <div style={{
                    fontSize: 22, fontWeight: 800, color: 'var(--primary)',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    letterSpacing: '-0.5px', lineHeight: 1, marginBottom: 4,
                  }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 500, lineHeight: 1.4 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Decorative accent ring */}
            <div style={{
              position: 'absolute', top: -16, left: -16,
              width: 80, height: 80, borderRadius: '50%',
              border: '2px solid rgba(26,115,232,0.15)',
              pointerEvents: 'none',
            }} aria-hidden="true" />
            <div style={{
              position: 'absolute', top: -8, left: -8,
              width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(26,115,232,0.08)',
              pointerEvents: 'none',
            }} aria-hidden="true" />
          </motion.div>

          {/* ── Right: copy ── */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <span className="section-label">About the company</span>

            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800, marginBottom: 20, lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}>
              Software built to solve<br />real problems
            </h2>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 16 }}>
              Nexaura IT Solutions is a software and technology consultancy that designs and builds
              custom applications, AI-powered systems, and scalable backend infrastructure for
              startups, SMBs, and growing enterprises.
            </p>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 32 }}>
              Our approach is straightforward: understand the business problem first,
              design the right solution, then build it cleanly and document it properly —
              so your team can maintain and extend what we deliver.
            </p>

            {/* Pillars grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 32 }}>
              {pillars.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.35 }}
                  style={{
                    padding: '16px 18px',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 10,
                    transition: 'all 0.18s ease',
                    cursor: 'default',
                    borderLeft: `3px solid ${p.accent}`,
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ fontSize: 18, marginBottom: 8 }}>{p.icon}</div>
                  <h3 style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 5 }}>{p.title}</h3>
                  <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{p.desc}</p>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary" style={{ fontSize: 14, fontWeight: 600 }}>
              Discuss your project
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 56px !important; }
          .about-stats-card { right: 0 !important; bottom: -16px !important; }
        }
        @media (max-width: 520px) {
          .about-stats-card { position: static !important; margin-top: 16px; }
        }
      `}</style>
    </section>
  )
}
