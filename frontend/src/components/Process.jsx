import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const steps = [
  { num: '01', icon: '💬', title: 'Discovery Call', desc: 'Free 30-min call to understand your business, goals, and requirements in detail.', color: '#ff6b00' },
  { num: '02', icon: '📋', title: 'Proposal & Plan', desc: 'Detailed proposal with timeline, tech stack, milestones, and transparent pricing.', color: '#ffb800' },
  { num: '03', icon: '⚙️', title: 'Build & Review', desc: 'We build with regular updates and your feedback incorporated at every stage.', color: '#00d4aa' },
  { num: '04', icon: '🚀', title: 'Launch & Support', desc: 'We launch your product and provide ongoing support to ensure everything runs perfectly.', color: '#a3e635' },
]

export default function Process() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 56, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#00d4aa', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%' }} /> How It Works
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800 }}>
            From Idea to <span style={{ background: 'linear-gradient(135deg,#00d4aa,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Launch</span> in 4 Steps
          </h2>
        </motion.div>

        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 0 }} className="process-row">
          {steps.map((s, i) => (
            <React.Fragment key={s.num}>
              <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.12 }}
                style={{ flex: 1, background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 20, padding: 28, textAlign: 'center', transition: 'all 0.3s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = s.color + '44'; e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 24px 60px ${s.color}15` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 44, fontWeight: 800, background: `linear-gradient(135deg,${s.color},${s.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, marginBottom: 12, display: 'block' }}>{s.num}</div>
                <div style={{ width: 52, height: 52, background: s.color + '18', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, margin: '0 auto 16px' }}>{s.icon}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8 }}>{s.title}</h3>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</p>
              </motion.div>
              {i < steps.length - 1 && (
                <div style={{ width: 40, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 60 }}>
                  <div style={{ width: '100%', height: 2, background: `linear-gradient(90deg,${steps[i].color},${steps[i+1].color})`, position: 'relative' }}>
                    <span style={{ position: 'absolute', right: -6, top: '50%', transform: 'translateY(-50%)', color: steps[i+1].color, fontSize: 10 }}>▶</span>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:900px){.process-row{flex-direction:column!important;gap:16px!important}.process-row>div[style*="width:40px"]{display:none!important}}`}</style>
    </section>
  )
}
