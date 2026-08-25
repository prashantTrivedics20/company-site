import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stacks = [
  {
    label: 'AI & Machine Learning',
    icon: '🧠',
    accent: '#8b5cf6',
    items: ['OpenAI GPT-4', 'LangChain', 'LangGraph', 'Google Gemini', 'Hugging Face', 'Vector DBs'],
  },
  {
    label: 'Backend',
    icon: '⚙️',
    accent: '#0ea5e9',
    items: ['Node.js', 'Express.js', 'TypeScript', 'Python', 'FastAPI', 'REST APIs'],
  },
  {
    label: 'Frontend',
    icon: '🖥️',
    accent: '#10b981',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite'],
  },
  {
    label: 'Databases',
    icon: '🗄️',
    accent: '#f59e0b',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'AWS S3'],
  },
  {
    label: 'Cloud & DevOps',
    icon: '☁️',
    accent: '#06b6d4',
    items: ['AWS', 'Docker', 'GitHub Actions', 'Apache Kafka', 'WebSockets'],
  },
  {
    label: 'Architecture',
    icon: '🏗️',
    accent: '#f97316',
    items: ['Microservices', 'Event-driven', 'API Gateway', 'Queue systems', 'Background jobs'],
  },
]

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section
      id="tech"
      style={{
        padding: '96px 0',
        background: '#0a0f1e',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(26,115,232,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(26,115,232,0.05) 1px, transparent 1px)
        `,
        backgroundSize: '56px 56px',
      }} aria-hidden="true" />

      {/* Radial glow — top right */}
      <div style={{
        position: 'absolute', top: -120, right: -120,
        width: 600, height: 600, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />
      {/* Radial glow — bottom left */}
      <div style={{
        position: 'absolute', bottom: -120, left: -120,
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(26,115,232,0.1) 0%, transparent 65%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            marginBottom: 56,
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,115,232,0.12)',
              border: '1px solid rgba(26,115,232,0.25)',
              borderRadius: 100, padding: '5px 14px',
              marginBottom: 16,
              fontSize: 11, fontWeight: 700,
              color: '#60a5fa', letterSpacing: '0.7px', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#60a5fa' }} />
              Technology
            </div>
            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800, color: '#f8fafc',
              marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Built with production-grade technologies
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(248,250,252,0.55)', lineHeight: 1.7 }}>
              Every tool in our stack is chosen for reliability, ecosystem maturity,
              and long-term maintainability — not because it's trending.
            </p>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="tech-grid">
          {stacks.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.38 }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, padding: '22px 20px',
                transition: 'all 0.22s ease',
                cursor: 'default',
                position: 'relative',
                overflow: 'hidden',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `${s.accent}14`
                e.currentTarget.style.borderColor = `${s.accent}44`
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = `0 12px 32px ${s.accent}18`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Subtle corner accent */}
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: 2,
                background: `linear-gradient(90deg, ${s.accent}, transparent)`,
                opacity: 0.6,
                borderRadius: '14px 14px 0 0',
              }} aria-hidden="true" />

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{
                  width: 38, height: 38,
                  background: `${s.accent}22`,
                  border: `1px solid ${s.accent}33`,
                  borderRadius: 9, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 18,
                }}>
                  {s.icon}
                </div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: '#e2e8f0' }}>{s.label}</h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {s.items.map(item => (
                  <span
                    key={item}
                    style={{
                      background: 'rgba(255,255,255,0.07)',
                      color: 'rgba(255,255,255,0.55)',
                      fontSize: 12, fontWeight: 500,
                      padding: '4px 10px', borderRadius: 5,
                      border: '1px solid rgba(255,255,255,0.08)',
                      transition: 'all 0.15s',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = `${s.accent}33`
                      e.currentTarget.style.color = '#fff'
                      e.currentTarget.style.borderColor = `${s.accent}55`
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.07)'
                      e.currentTarget.style.color = 'rgba(255,255,255,0.55)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .tech-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .tech-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
