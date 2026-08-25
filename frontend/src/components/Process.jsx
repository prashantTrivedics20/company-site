import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  {
    num: '01',
    icon: '💬',
    title: 'Discover',
    desc: 'Understand your business requirements, constraints, and goals. Define success criteria before any code is written.',
    accent: '#1a73e8',
  },
  {
    num: '02',
    icon: '📋',
    title: 'Plan',
    desc: 'Propose the right architecture, technology choices, and implementation sequence. Align on timeline, milestones, and pricing.',
    accent: '#8b5cf6',
  },
  {
    num: '03',
    icon: '⚙️',
    title: 'Build',
    desc: 'Develop iteratively with regular check-ins. You see real progress throughout — not just at the end.',
    accent: '#0ea5e9',
  },
  {
    num: '04',
    icon: '🧪',
    title: 'Test',
    desc: 'Validate functionality, edge cases, performance, and security before delivery. Issues get fixed before production.',
    accent: '#f59e0b',
  },
  {
    num: '05',
    icon: '🚀',
    title: 'Launch',
    desc: 'Deploy to production with documented code, environment setup, and post-launch support included.',
    accent: '#10b981',
  },
]

export default function Process() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="process" style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ maxWidth: 640, marginBottom: 60, textAlign: 'center', margin: '0 auto 60px' }}
        >
          <span className="section-label" style={{ justifyContent: 'center' }}>How it works</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
            From discovery to deployment
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
            A clear, repeatable process that keeps projects on track
            and clients informed at every stage.
          </p>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0, position: 'relative' }} className="process-row">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.09, duration: 0.38 }}
                style={{
                  flex: 1,
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: '28px 22px 24px',
                  textAlign: 'center',
                  position: 'relative',
                  transition: 'all 0.22s ease',
                  cursor: 'default',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = s.accent + '55'
                  e.currentTarget.style.boxShadow = `0 16px 40px ${s.accent}14`
                  e.currentTarget.style.transform = 'translateY(-4px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.boxShadow = 'none'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {/* Top accent bar */}
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: s.accent, borderRadius: '14px 14px 0 0',
                }} aria-hidden="true" />

                {/* Step number */}
                <div style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  width: 32, height: 32, borderRadius: '50%',
                  background: `${s.accent}18`, border: `1.5px solid ${s.accent}44`,
                  fontSize: 12, fontWeight: 800, color: s.accent,
                  marginBottom: 14, fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}>
                  {s.num}
                </div>

                {/* Icon */}
                <div style={{
                  width: 48, height: 48,
                  background: `${s.accent}14`, border: `1px solid ${s.accent}28`,
                  borderRadius: 12, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 22, margin: '0 auto 16px',
                }}>
                  {s.icon}
                </div>

                <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>

              {/* Connector */}
              {i < steps.length - 1 && (
                <div style={{
                  width: 20, flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  paddingTop: 56,
                }} aria-hidden="true">
                  <div style={{ width: '100%', height: 1.5, background: 'var(--border)' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTA nudge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.48, duration: 0.35 }}
          style={{
            marginTop: 40, textAlign: 'center',
            padding: '24px', background: 'var(--bg2)',
            border: '1px solid var(--border)', borderRadius: 12,
          }}
        >
          <p style={{ fontSize: 15, color: 'var(--text2)', marginBottom: 0 }}>
            Ready to start the discovery process?{' '}
            <a href="#contact" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Get in touch →
            </a>
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .process-row {
            flex-direction: column !important;
            gap: 14px !important;
          }
          .process-row > div[style*="width:20px"] { display: none !important; }
        }
      `}</style>
    </section>
  )
}
