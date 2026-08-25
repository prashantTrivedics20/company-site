import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * WhyUs — specific, non-marketing differentiators.
 * No generic "we are passionate" claims.
 * Each point is backed by a concrete, verifiable practice.
 */
const differentiators = [
  {
    icon: '🏗️',
    title: 'Architecture before code',
    body: 'We design the data model, API contract, and module boundaries before writing implementation. This prevents the structural rewrites that kill long-term projects.',
    accent: '#1a73e8',
    evidence: 'Avoids expensive rework later',
  },
  {
    icon: '📋',
    title: 'Everything is documented',
    body: 'Every project is delivered with Swagger API docs, a clear README, and environment setup instructions. Your team should be able to run and extend the codebase independently.',
    accent: '#10b981',
    evidence: 'Swagger docs on every API project',
  },
  {
    icon: '🔒',
    title: 'Security is built in, not bolted on',
    body: 'JWT authentication, input validation and sanitization, rate limiting, environment variable management, and security headers are applied on every project by default.',
    accent: '#f59e0b',
    evidence: 'Applied on every project, not on request',
  },
  {
    icon: '🤖',
    title: 'Production-grade AI, not demos',
    body: 'Our AI implementations use RAG pipelines, LangGraph for multi-step agents, and proper prompt engineering. Not a wrapper around ChatGPT with no context management.',
    accent: '#8b5cf6',
    evidence: 'LangChain, LangGraph, vector DBs in production',
  },
  {
    icon: '🔌',
    title: 'Real integration experience',
    body: 'We have built integrations with healthcare data systems (Crelio Health, MyLabBox), logistics APIs (ShipHero), communication platforms (Twilio, Fax), and payment gateways.',
    accent: '#0ea5e9',
    evidence: '8+ third-party API integrations delivered',
  },
  {
    icon: '📞',
    title: 'Direct access, no middlemen',
    body: 'You communicate directly with the engineer building your product — not an account manager relaying messages. Faster decisions, fewer misunderstandings, better outcomes.',
    accent: '#f97316',
    evidence: 'No account managers or project coordinators',
  },
]

const whoWeWorkWith = [
  { label: 'Startups', desc: 'Building a first product or MVP that needs to work in production' },
  { label: 'SMBs', desc: 'Replacing manual workflows with reliable software' },
  { label: 'Product teams', desc: 'Needing additional engineering capacity for a specific build' },
  { label: 'Enterprises', desc: 'Adding AI capabilities to an existing product or workflow' },
]

export default function WhyUs() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="why-us" style={{ padding: '96px 0', background: 'var(--bg)', overflow: 'hidden' }}>
      <div className="container">

        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 56 }}
        >
          <div style={{ maxWidth: 580 }}>
            <span className="section-label">Why work with us</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Specific reasons, not marketing claims
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Here are the concrete practices that distinguish how we work —
              each one backed by something real, not a slogan.
            </p>
          </div>
        </motion.div>

        {/* Differentiator cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 56 }} className="why-grid">
          {differentiators.map((d, i) => (
            <motion.div
              key={d.title}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.38 }}
              style={{
                padding: '22px 20px',
                background: 'var(--card)', border: '1px solid var(--border)',
                borderRadius: 13, borderLeft: `3px solid ${d.accent}`,
                transition: 'all 0.2s ease', cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.boxShadow = `0 12px 32px ${d.accent}12`
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.borderColor = `${d.accent}40`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.borderLeftColor = d.accent
              }}
            >
              <div style={{ width: 38, height: 38, borderRadius: 9, background: `${d.accent}16`, border: `1px solid ${d.accent}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 14 }}>
                {d.icon}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', marginBottom: 8, lineHeight: 1.3 }}>
                {d.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 12 }}>
                {d.body}
              </p>
              {/* Evidence tag */}
              <span style={{ fontSize: 11, fontWeight: 600, color: d.accent, background: `${d.accent}10`, border: `1px solid ${d.accent}22`, padding: '3px 9px', borderRadius: 100 }}>
                {d.evidence}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Who we work with + CTA */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'start' }} className="who-grid">

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.38 }}
          >
            <h3 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text)', marginBottom: 20 }}>
              Who we typically work with
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {whoWeWorkWith.map((w, i) => (
                <motion.div key={w.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.3 }}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 16px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, transition: 'all 0.18s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.background = 'var(--primary-light)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--bg2)' }}
                >
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 5 }} />
                  <div>
                    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>{w.label}</span>
                    <span style={{ fontSize: 13, color: 'var(--text2)', marginLeft: 8 }}>— {w.desc}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.38 }}
            style={{
              background: '#0a0f1e', border: '1px solid rgba(26,115,232,0.2)',
              borderRadius: 16, padding: '28px', position: 'relative', overflow: 'hidden',
            }}
          >
            <div aria-hidden="true" style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,115,232,0.14) 0%, transparent 70%)', pointerEvents: 'none' }} />
            <p style={{ fontSize: 11, fontWeight: 700, color: '#60a5fa', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 14 }}>
              Core technology stack
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { cat: 'Frontend',       techs: 'React · TypeScript · Next.js · Vite' },
                { cat: 'Backend',        techs: 'Node.js · Express.js · TypeScript · Python · FastAPI' },
                { cat: 'Data',           techs: 'MongoDB · MySQL · PostgreSQL · Redis' },
                { cat: 'Cloud & DevOps', techs: 'AWS · Docker · GitHub Actions · CI/CD' },
                { cat: 'AI',             techs: 'LangChain · LangGraph · OpenAI · Gemini · Vector DBs' },
              ].map(({ cat, techs }) => (
                <div key={cat}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{cat}</span>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginTop: 2 }}>{techs}</p>
                </div>
              ))}
            </div>
            <a href="#contact" className="btn btn-primary"
              style={{ marginTop: 24, width: '100%', justifyContent: 'center', fontSize: 14, fontWeight: 700 }}>
              Start a conversation
            </a>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .why-grid  { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 680px)  { .why-grid  { grid-template-columns: 1fr !important; } }
        @media (max-width: 900px)  { .who-grid  { grid-template-columns: 1fr !important; gap: 32px !important; } }
      `}</style>
    </section>
  )
}
