import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * TrustSignals — what you can actually verify about us.
 * No fake testimonials. Credibility built through specifics.
 */

const signals = [
  {
    icon: '📐',
    title: 'Architecture before code',
    desc: 'We design database schemas, API contracts, and module boundaries before implementation starts. This prevents the rewrites that kill projects.',
    accent: '#1a73e8',
  },
  {
    icon: '⚡',
    title: 'Milestone-based delivery',
    desc: 'Work is delivered in defined increments with check-ins, not in one large drop at the end. You see progress and can give feedback throughout.',
    accent: '#10b981',
  },
  {
    icon: '🛡️',
    title: 'Security applied by default',
    desc: 'JWT authentication, input validation, rate limiting, and environment variable management are standard on every backend — not an optional extra.',
    accent: '#f59e0b',
  },
  {
    icon: '📄',
    title: 'Full code handover',
    desc: 'You receive complete source code, Swagger API documentation, a README, and environment setup instructions. No lock-in, no black box.',
    accent: '#8b5cf6',
  },
]

const responseCommitments = [
  { label: 'Initial response', value: '< 24 hours' },
  { label: 'Proposal delivery', value: '2–3 business days' },
  { label: 'First milestone', value: '1–2 weeks' },
  { label: 'Progress updates', value: 'Every 2–3 days' },
]

export default function TrustSignals() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="trust" style={{ padding: '96px 0', background: 'var(--bg2)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 52 }}
        >
          <div style={{ maxWidth: 580 }}>
            <span className="section-label">What to expect</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              How we work with clients
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              No vague promises. Here's what every engagement includes —
              as a commitment, not a marketing statement.
            </p>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, alignItems: 'start' }} className="trust-layout">

          {/* Left: delivery commitments */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 32 }}>
              {signals.map((s, i) => (
                <motion.div key={s.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.08, duration: 0.36 }}
                  style={{ padding: '20px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, borderLeft: `3px solid ${s.accent}`, transition: 'all 0.2s ease', cursor: 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 8px 24px ${s.accent}10`; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
                >
                  <div style={{ fontSize: 20, marginBottom: 10 }}>{s.icon}</div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 7 }}>{s.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* Guarantee statement */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35, duration: 0.35 }}
              style={{ padding: '20px 24px', background: 'var(--primary-light)', border: '1px solid rgba(26,115,232,0.14)', borderRadius: 12 }}
            >
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7 }}>
                <strong style={{ color: 'var(--primary)' }}>Our commitment:</strong>
                {' '}We never disappear mid-project. If scope changes or a problem arises, we communicate it early and propose a resolution. Every project ends with a working handover, not a dropped inbox.
              </p>
            </motion.div>
          </div>

          {/* Right: timeline + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.18, duration: 0.38 }}
          >
            <div style={{ padding: '24px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, marginBottom: 20 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>
                Typical response times
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                {responseCommitments.map((r, i) => (
                  <div key={r.label} style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
                    padding: '13px 0',
                    borderBottom: i < responseCommitments.length - 1 ? '1px solid var(--border)' : 'none',
                  }}>
                    <span style={{ fontSize: 14, color: 'var(--text2)' }}>{r.label}</span>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--primary)', background: 'var(--primary-light)', padding: '3px 10px', borderRadius: 100, whiteSpace: 'nowrap' }}>
                      {r.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: '22px 24px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>
                Have a project in mind?
              </p>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 20 }}>
                Describe the problem you're trying to solve — even if you don't have full requirements yet. We'll help you figure out the right approach.
              </p>
              <a href="#contact" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontWeight: 700 }}>
                Start a project discussion
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .trust-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 560px) {
          .trust-layout > div:first-child > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
