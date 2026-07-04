import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  { num: '01', icon: '💬', title: 'Discovery Call', desc: 'Free 30-min call to understand your business, goals, and requirements in detail.' },
  { num: '02', icon: '📋', title: 'Proposal & Plan', desc: 'Detailed proposal with timeline, tech stack, milestones, and transparent pricing.' },
  { num: '03', icon: '⚙️', title: 'Build & Review', desc: 'We build with regular updates and your feedback incorporated at every stage.' },
  { num: '04', icon: '🚀', title: 'Launch & Support', desc: 'We launch your product and provide ongoing support to ensure everything runs perfectly.' },
]

export default function Process() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section style={{ padding: '80px 0', background: 'var(--bg)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3 }} style={{ maxWidth: 720, marginBottom: 40, textAlign: 'center', margin: '0 auto 40px' }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            How it works
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 500, marginBottom: 12, lineHeight: 1.2 }}>
            From idea to launch in 4 steps
          </h2>
        </motion.div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0 }} className="process-row">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.08, duration: 0.3 }}
                className="card" style={{ flex: 1, padding: 24, textAlign: 'center', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ fontSize: 32, fontWeight: 500, color: 'var(--primary)', lineHeight: 1, marginBottom: 12 }}>{s.num}</div>
                <div style={{ width: 48, height: 48, background: 'var(--bg2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, margin: '0 auto 12px' }}>{s.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{s.desc}</p>
              </motion.div>
              {i < steps.length - 1 && (
                <div style={{ width: 32, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 50 }}>
                  <div style={{ width: '100%', height: 2, background: 'var(--border)' }} />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.process-row{flex-direction:column!important;gap:12px!important}.process-row>div[style*="width:32px"]{display:none!important}}`}</style>
    </section>
  )
}
