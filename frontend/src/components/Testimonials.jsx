import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * TrustSignals — replaces the previous Testimonials section that contained
 * unverifiable reviews. This section communicates credibility through
 * factual capability statements and transparent approach.
 */
const trustPoints = [
  {
    icon: '⚡',
    title: 'Fast turnaround',
    desc: 'Defined timelines with milestone-based delivery. We communicate early if anything changes.',
  },
  {
    icon: '🔍',
    title: 'Transparent process',
    desc: 'You\'ll see progress at every stage — no black-box development, no surprises at delivery.',
  },
  {
    icon: '🛡️',
    title: 'Post-delivery support',
    desc: 'All projects include a support window after delivery to address bugs and initial adjustments.',
  },
  {
    icon: '📄',
    title: 'Clean handover',
    desc: 'Code, documentation, environment setup — everything you need to run and maintain independently.',
  },
]

const workingWith = [
  { label: 'Startups', desc: 'Building their first product or MVP' },
  { label: 'SMBs', desc: 'Replacing manual processes with software' },
  { label: 'Product teams', desc: 'Needing technical execution capacity' },
  { label: 'Enterprises', desc: 'Adding AI capabilities to existing systems' },
]

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section id="trust" style={{ padding: '88px 0', background: 'var(--bg)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ maxWidth: 640, marginBottom: 52 }}
        >
          <span className="section-label">How we work</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.2 }}>
            What you can expect working with us
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.65 }}>
            We keep things straightforward — clear scope, honest timelines, and software
            that's built to last beyond the initial delivery.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'start' }} className="trust-grid">

          {/* Left — trust points */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {trustPoints.map((tp, i) => (
              <motion.div
                key={tp.title}
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.35 }}
                className="card"
                style={{ padding: 22, transition: 'all 0.18s ease', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <div style={{
                  fontSize: 22, marginBottom: 12,
                  width: 42, height: 42, borderRadius: 8,
                  background: 'var(--primary-light)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {tp.icon}
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>{tp.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{tp.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Right — who we work with */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.38 }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)', marginBottom: 20 }}>
              Who we typically work with
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {workingWith.map((w, i) => (
                <motion.div
                  key={w.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.3 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 14,
                    padding: '14px 18px',
                    background: 'var(--bg2)', border: '1px solid var(--border)',
                    borderRadius: 10, transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-light)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg2)' }}
                >
                  <div style={{
                    width: 8, height: 8, borderRadius: '50%',
                    background: 'var(--primary)', flexShrink: 0,
                  }} />
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{w.label}</span>
                    <span style={{ fontSize: 13, color: 'var(--text2)', marginLeft: 8 }}>— {w.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div style={{
              padding: '20px 24px',
              background: 'var(--bg2)', border: '1px solid var(--border)',
              borderRadius: 12,
            }}>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16 }}>
                If you have a technical problem and need a reliable team to build the solution —
                we'd like to hear about it.
              </p>
              <a href="#contact" className="btn btn-primary" style={{ fontSize: 13, fontWeight: 600 }}>
                Tell us about your project
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .trust-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 540px) {
          .trust-grid > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
