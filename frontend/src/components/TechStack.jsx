import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * Technology Ecosystem — organized by category, not a wall of logos.
 * Each category has a clear role in the stack.
 */
const ecosystem = [
  {
    category: 'Frontend',
    accent: '#10b981',
    icon: '🖥️',
    desc: 'Modern reactive UIs built for performance and maintainability.',
    technologies: [
      { name: 'React', note: 'Primary' },
      { name: 'TypeScript', note: 'All projects' },
      { name: 'Next.js', note: 'SSR / SEO' },
      { name: 'Vite', note: 'Build tool' },
      { name: 'Tailwind CSS', note: 'Styling' },
    ],
  },
  {
    category: 'Backend',
    accent: '#1a73e8',
    icon: '⚙️',
    desc: 'Secure, scalable server-side systems and API design.',
    technologies: [
      { name: 'Node.js', note: 'Primary runtime' },
      { name: 'Express.js', note: 'API framework' },
      { name: 'TypeScript', note: 'Type safety' },
      { name: 'Python', note: 'Data & AI' },
      { name: 'FastAPI', note: 'Python APIs' },
    ],
  },
  {
    category: 'Data & Storage',
    accent: '#f59e0b',
    icon: '🗄️',
    desc: 'The right database for the right data access pattern.',
    technologies: [
      { name: 'MongoDB', note: 'Document store' },
      { name: 'MySQL', note: 'Relational' },
      { name: 'PostgreSQL', note: 'Advanced relational' },
      { name: 'Redis', note: 'Cache & queues' },
      { name: 'AWS S3', note: 'File storage' },
    ],
  },
  {
    category: 'AI & Machine Learning',
    accent: '#8b5cf6',
    icon: '🧠',
    desc: 'Practical AI that works in production, not just demos.',
    technologies: [
      { name: 'LangChain', note: 'AI orchestration' },
      { name: 'LangGraph', note: 'Agent workflows' },
      { name: 'OpenAI GPT', note: 'LLM provider' },
      { name: 'Google Gemini', note: 'LLM provider' },
      { name: 'Vector DBs', note: 'RAG retrieval' },
    ],
  },
  {
    category: 'Cloud & Infrastructure',
    accent: '#06b6d4',
    icon: '☁️',
    desc: 'Reliable deployment environments with CI/CD automation.',
    technologies: [
      { name: 'AWS', note: 'Primary cloud' },
      { name: 'Docker', note: 'Containerization' },
      { name: 'GitHub Actions', note: 'CI/CD' },
      { name: 'Apache Kafka', note: 'Event streaming' },
      { name: 'WebSockets', note: 'Real-time' },
    ],
  },
  {
    category: 'Architecture Patterns',
    accent: '#f97316',
    icon: '🏗️',
    desc: 'Patterns applied based on scale and operational requirements.',
    technologies: [
      { name: 'Microservices', note: 'Scale' },
      { name: 'Event-driven', note: 'Async systems' },
      { name: 'Queue systems', note: 'Background jobs' },
      { name: 'API Gateway', note: 'Routing layer' },
      { name: 'JWT / OAuth', note: 'Auth patterns' },
    ],
  },
]

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section
      id="tech"
      style={{ padding: '96px 0', background: '#070c18', position: 'relative', overflow: 'hidden' }}
    >
      {/* Background grid */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(26,115,232,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(26,115,232,0.04) 1px, transparent 1px)',
        backgroundSize: '56px 56px',
      }} />
      {/* Glows */}
      <div aria-hidden="true" style={{ position: 'absolute', top: -100, right: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.09) 0%, transparent 65%)', pointerEvents: 'none' }} />
      <div aria-hidden="true" style={{ position: 'absolute', bottom: -100, left: -100, width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle, rgba(26,115,232,0.09) 0%, transparent 65%)', pointerEvents: 'none' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 52 }}
        >
          <div style={{ maxWidth: 560 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,115,232,0.12)', border: '1px solid rgba(26,115,232,0.25)',
              borderRadius: 100, padding: '5px 14px', marginBottom: 18,
              fontSize: 11, fontWeight: 700, color: '#60a5fa', letterSpacing: '0.7px', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#60a5fa' }} />
              Technology ecosystem
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, color: '#f8fafc', marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.022em', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
              Organized by purpose, not by logo
            </h2>
            <p style={{ fontSize: 16, color: 'rgba(248,250,252,0.55)', lineHeight: 1.7 }}>
              Every technology in our stack is production-tested and chosen for a specific role.
              We select tools based on reliability and maintainability, not trends.
            </p>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="tech-grid">
          {ecosystem.map((cat, i) => (
            <motion.div key={cat.category}
              initial={{ opacity: 0, y: 18 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.38 }}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 14, overflow: 'hidden',
                transition: 'all 0.22s ease', cursor: 'default',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background   = `${cat.accent}12`
                e.currentTarget.style.borderColor  = `${cat.accent}40`
                e.currentTarget.style.transform    = 'translateY(-3px)'
                e.currentTarget.style.boxShadow    = `0 12px 32px ${cat.accent}14`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background  = 'rgba(255,255,255,0.04)'
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                e.currentTarget.style.transform   = 'translateY(0)'
                e.currentTarget.style.boxShadow   = 'none'
              }}
            >
              {/* Category header */}
              <div style={{
                padding: '18px 20px 14px',
                borderBottom: `2px solid ${cat.accent}`,
                background: `${cat.accent}10`,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: `${cat.accent}22`, border: `1px solid ${cat.accent}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>
                  {cat.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: cat.accent }}>{cat.category}</h3>
                  <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.4, marginTop: 2 }}>{cat.desc}</p>
                </div>
              </div>

              {/* Technology list */}
              <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 9 }}>
                {cat.technologies.map(tech => (
                  <div key={tech.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.75)' }}>
                      {tech.name}
                    </span>
                    <span style={{ fontSize: 10, fontWeight: 500, color: cat.accent, background: `${cat.accent}14`, border: `1px solid ${cat.accent}25`, padding: '2px 8px', borderRadius: 100, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      {tech.note}
                    </span>
                  </div>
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
