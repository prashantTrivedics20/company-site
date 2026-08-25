import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const strengths = [
  {
    icon: '🏗️',
    title: 'Production-grade architecture',
    desc: 'Systems designed for real load — proper indexing, caching, async processing, and security from the start.',
    accent: '#1a73e8',
  },
  {
    icon: '🔌',
    title: 'Complex API integrations',
    desc: 'Experience connecting payment gateways, lab systems, logistics APIs, and health data providers at production scale.',
    accent: '#0ea5e9',
  },
  {
    icon: '🤖',
    title: 'Practical AI implementation',
    desc: 'RAG pipelines, LangGraph agents, and LLM-powered features that work in real environments — not just demos.',
    accent: '#8b5cf6',
  },
  {
    icon: '📋',
    title: 'Documented delivery',
    desc: 'Swagger API docs, clear README, environment setup guides — so your team can maintain and extend what we build.',
    accent: '#10b981',
  },
  {
    icon: '🔒',
    title: 'Security as standard',
    desc: 'JWT auth, input validation, rate limiting, environment secrets, and security headers — applied by default.',
    accent: '#f59e0b',
  },
  {
    icon: '📞',
    title: 'Direct communication',
    desc: 'You work directly with the engineers building your product. No account managers, no overhead.',
    accent: '#f97316',
  },
]

export default function WhyUs() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })
  const [imgRef, imgInView] = useInView({ threshold: 0.04, triggerOnce: true })

  return (
    <section id="why-us" style={{ padding: '96px 0', background: 'var(--bg2)', overflow: 'hidden' }}>
      <div className="container">

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.55fr', gap: 72, alignItems: 'start' }} className="why-grid">

          {/* ── Left: sticky copy + dark visual ── */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.42 }}
            style={{ position: 'sticky', top: 96 }}
          >
            <span className="section-label">Why work with us</span>
            <h2 style={{
              fontSize: 'clamp(26px, 3.5vw, 38px)',
              fontWeight: 800, marginBottom: 18, lineHeight: 1.15,
              letterSpacing: '-0.02em',
            }}>
              Engineering experience that shows in the result
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 20 }}>
              We've built production backend systems at scale, integrated dozens of third-party APIs,
              and shipped AI-powered products that real users rely on daily. That experience
              informs every architectural decision we make for clients.
            </p>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 28 }}>
              We take ownership of the technical problem — not just the task list.
            </p>

            {/* Dark stack callout */}
            <motion.div
              ref={imgRef}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={imgInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.45, delay: 0.15 }}
              style={{
                background: '#0a0f1e',
                border: '1px solid rgba(26,115,232,0.2)',
                borderRadius: 14,
                padding: '22px 24px',
                marginBottom: 28,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle glow */}
              <div style={{
                position: 'absolute', top: -40, right: -40,
                width: 160, height: 160, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(26,115,232,0.15) 0%, transparent 70%)',
                pointerEvents: 'none',
              }} aria-hidden="true" />
              <p style={{
                fontSize: 11, fontWeight: 700, color: '#60a5fa',
                textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 12,
              }}>
                Core technology experience
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {[
                  'Node.js', 'TypeScript', 'Python', 'FastAPI', 'React',
                  'LangChain', 'LangGraph', 'MongoDB', 'MySQL', 'Redis',
                  'AWS', 'Docker', 'Apache Kafka', 'WebSockets',
                ].map(t => (
                  <span key={t} style={{
                    fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.55)',
                    padding: '3px 9px', borderRadius: 4,
                    background: 'rgba(255,255,255,0.07)',
                    border: '1px solid rgba(255,255,255,0.09)',
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>

            <a href="#contact" className="btn btn-primary" style={{ fontWeight: 600, fontSize: 14 }}>
              Start a conversation
            </a>
          </motion.div>

          {/* ── Right: strength cards ── */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.42, delay: 0.1 }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {strengths.map((s, i) => (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.14 + i * 0.07, duration: 0.36 }}
                  style={{
                    padding: '20px 18px',
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    borderLeft: `3px solid ${s.accent}`,
                    transition: 'all 0.2s ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 12px 32px ${s.accent}14`
                    e.currentTarget.style.transform = 'translateY(-3px)'
                    e.currentTarget.style.borderColor = s.accent + '44'
                    e.currentTarget.style.borderLeftColor = s.accent
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.borderLeftColor = s.accent
                  }}
                >
                  <div style={{
                    width: 38, height: 38, borderRadius: 9,
                    background: `${s.accent}18`, border: `1px solid ${s.accent}28`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 18, marginBottom: 12,
                  }}>
                    {s.icon}
                  </div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 7, lineHeight: 1.35 }}>
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .why-grid { grid-template-columns: 1fr !important; gap: 44px !important; }
          .why-grid > div:first-child { position: relative !important; top: 0 !important; }
        }
        @media (max-width: 540px) {
          .why-grid > div:last-child > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
