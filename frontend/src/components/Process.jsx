import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * How We Work — 7-stage repeatable delivery process
 * This communicates that we are a company with a professional process,
 * not someone who simply writes code on request.
 */
const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We understand your business requirements, constraints, and goals. We define what success looks like — before a single line of code is written.',
    deliverable: 'Requirements document',
    accent: '#1a73e8',
  },
  {
    num: '02',
    title: 'Planning',
    desc: 'We design the right architecture and technology choices. We produce a written proposal with scope, timeline, milestones, and transparent pricing.',
    deliverable: 'Written proposal',
    accent: '#6366f1',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'For user-facing products, we establish the UI structure, component hierarchy, and interaction patterns before development begins.',
    deliverable: 'UI wireframes / design system',
    accent: '#8b5cf6',
  },
  {
    num: '04',
    title: 'Development',
    desc: 'We build iteratively with regular check-ins. You see real progress throughout — not a single large delivery at the end.',
    deliverable: 'Working increments',
    accent: '#0ea5e9',
  },
  {
    num: '05',
    title: 'Testing',
    desc: 'We validate functionality, edge cases, security, and performance before any code reaches production. Issues are fixed before delivery.',
    deliverable: 'QA sign-off',
    accent: '#f59e0b',
  },
  {
    num: '06',
    title: 'Deployment',
    desc: 'We deploy to production with full environment configuration, documented setup instructions, and handover of all credentials and assets.',
    deliverable: 'Live deployment + docs',
    accent: '#10b981',
  },
  {
    num: '07',
    title: 'Support',
    desc: 'All projects include a post-delivery support window. We address bugs, answer technical questions, and help your team onboard to the codebase.',
    deliverable: 'Support window',
    accent: '#f97316',
  },
]

export default function Process() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="process" style={{ padding: '96px 0', background: 'var(--bg2)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 56 }}
        >
          <div style={{ maxWidth: 560 }}>
            <span className="section-label">How we work</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              A repeatable delivery process
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Every project follows the same structured process. This keeps work on track,
              keeps you informed at every stage, and means you always know what to expect next.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            Start the process
          </a>
        </motion.div>

        {/* Step grid — 7 steps in a 4+3 layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 16 }} className="process-grid-top">
          {steps.slice(0, 4).map((s, i) => (
            <StepCard key={s.num} s={s} i={i} inView={inView} />
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }} className="process-grid-bottom">
          {steps.slice(4).map((s, i) => (
            <StepCard key={s.num} s={s} i={i + 4} inView={inView} />
          ))}
        </div>

        {/* What you always receive */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.38 }}
          style={{ marginTop: 40, padding: '24px 28px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14 }}
        >
          <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            What you receive on every project
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {[
              'Written scope & proposal',
              'Milestone-based delivery',
              'Regular progress updates',
              'Source code ownership',
              'API documentation (Swagger)',
              'Environment setup guide',
              'Post-delivery support',
            ].map(item => (
              <div key={item} style={{
                display: 'flex', alignItems: 'center', gap: 7,
                fontSize: 13, fontWeight: 500, color: 'var(--text2)',
                padding: '6px 13px', borderRadius: 100,
                background: 'var(--primary-light)',
                border: '1px solid rgba(26,115,232,0.14)',
              }}>
                <span style={{ color: 'var(--primary)', fontWeight: 800, fontSize: 11 }}>✓</span>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          .process-grid-top    { grid-template-columns: repeat(2,1fr) !important; }
          .process-grid-bottom { grid-template-columns: repeat(2,1fr) !important; }
        }
        @media (max-width: 640px) {
          .process-grid-top    { grid-template-columns: 1fr !important; }
          .process-grid-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function StepCard({ s, i, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.07, duration: 0.38 }}
      style={{
        background: 'var(--card)', border: '1px solid var(--border)',
        borderRadius: 13, padding: '22px 20px',
        position: 'relative', overflow: 'hidden',
        transition: 'all 0.2s ease', cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = s.accent + '50'
        e.currentTarget.style.boxShadow   = `0 12px 32px ${s.accent}12`
        e.currentTarget.style.transform   = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.boxShadow   = 'none'
        e.currentTarget.style.transform   = 'translateY(0)'
      }}
    >
      {/* Top accent */}
      <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: s.accent, borderRadius: '13px 13px 0 0' }} />

      {/* Number */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        width: 30, height: 30, borderRadius: '50%',
        background: `${s.accent}18`, border: `1.5px solid ${s.accent}44`,
        fontSize: 11, fontWeight: 800, color: s.accent, marginBottom: 14,
        fontFamily: "'Plus Jakarta Sans',sans-serif",
      }}>
        {s.num}
      </div>

      <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>{s.title}</h3>
      <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>{s.desc}</p>

      {/* Deliverable */}
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 5,
        fontSize: 11, fontWeight: 600, color: s.accent,
        background: `${s.accent}10`, border: `1px solid ${s.accent}25`,
        padding: '3px 10px', borderRadius: 100,
      }}>
        📄 {s.deliverable}
      </div>
    </motion.div>
  )
}
