import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const areas = [
  {
    id: 'backend',
    icon: '⚙️',
    accent: '#0ea5e9',
    title: 'Backend Systems & APIs',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700&q=75&fit=crop',
    imageAlt: 'Server infrastructure and network connections',
    desc: 'We build the server-side foundation your product relies on — from cleanly designed RESTful APIs to background job processors and real-time WebSocket services.',
    details: [
      'JWT-secured RESTful API design',
      'Redis queue management & async processing',
      'Third-party API integration (payments, logistics, health data)',
      'Webhook design and event-driven architecture',
      'MongoDB, MySQL, PostgreSQL schema optimization',
    ],
    tech: ['Node.js', 'TypeScript', 'Express.js', 'Redis', 'MySQL', 'MongoDB'],
  },
  {
    id: 'ai',
    icon: '🤖',
    accent: '#8b5cf6',
    title: 'AI & Generative AI',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=700&q=75&fit=crop',
    imageAlt: 'AI neural network visualization',
    desc: 'We integrate practical AI into real products — RAG knowledge bases, LangGraph agents, and LLM-powered features that work in production environments.',
    details: [
      'RAG pipelines with vector database retrieval',
      'LangGraph multi-step agent workflows',
      'LLM integration — OpenAI, Google Gemini',
      'Context-aware business assistants',
      'AI-powered document processing',
    ],
    tech: ['LangChain', 'LangGraph', 'OpenAI', 'Gemini', 'Python', 'FastAPI'],
  },
  {
    id: 'web',
    icon: '🌐',
    accent: '#10b981',
    title: 'Web Applications',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=700&q=75&fit=crop',
    imageAlt: 'Modern web application interface',
    desc: 'Modern React applications built for performance, accessibility, and maintainability. We focus on real user experience backed by solid architecture.',
    details: [
      'React + TypeScript frontend architecture',
      'State management and data fetching patterns',
      'Real-time updates via WebSocket / polling',
      'Accessibility and keyboard navigation',
      'SEO and Core Web Vitals optimization',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'data',
    icon: '📊',
    accent: '#f59e0b',
    title: 'Data & Automation',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=75&fit=crop',
    imageAlt: 'Data pipeline and analytics visualization',
    desc: 'Automate repetitive operational work — from ETL pipelines and PDF extraction to scheduled synchronization and report generation.',
    details: [
      'PDF data extraction and processing',
      'Geospatial data analysis (QGIS integration)',
      'ETL pipelines for data transformation',
      'Cron jobs and scheduled synchronization',
      'Reporting automation and data exports',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'QGIS', 'AWS S3'],
  },
]

function AreaCard({ area, i, inView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.09, duration: 0.42 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 16, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'all 0.22s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = `0 20px 48px rgba(0,0,0,0.1)`
        e.currentTarget.style.borderColor = area.accent + '55'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {/* Image strip */}
      <div style={{ position: 'relative', height: 160, overflow: 'hidden', background: 'var(--bg3)', flexShrink: 0 }}>
        <img
          src={area.image}
          alt={area.imageAlt}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          onError={e => {
            e.currentTarget.parentElement.style.background = `linear-gradient(135deg, ${area.accent}18, ${area.accent}08)`
            e.currentTarget.style.display = 'none'
          }}
        />
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, rgba(0,0,0,0.02), rgba(0,0,0,0.5))`,
        }} aria-hidden="true" />
        {/* Accent top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: area.accent }} aria-hidden="true" />
        {/* Icon badge */}
        <div style={{
          position: 'absolute', bottom: 14, left: 18,
          width: 40, height: 40, borderRadius: 10,
          background: `${area.accent}ee`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 18, boxShadow: `0 4px 12px ${area.accent}55`,
        }}>
          {area.icon}
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: 17, fontWeight: 700, color: 'var(--text)', marginBottom: 10, lineHeight: 1.3 }}>
          {area.title}
        </h3>

        <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 16 }}>
          {area.desc}
        </p>

        <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 18, flex: 1 }}>
          {area.details.map(d => (
            <li key={d} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
              <span style={{ color: area.accent, flexShrink: 0, marginTop: 1, fontSize: 12, fontWeight: 700 }}>✓</span>
              {d}
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 'auto' }}>
          {area.tech.map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 500,
              padding: '3px 9px', borderRadius: 4,
              background: 'var(--bg2)', color: 'var(--text3)',
              border: '1px solid var(--border)',
            }}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default function WorkShowcase() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="work" style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            marginBottom: 52,
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <span className="section-label">Technical depth</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
              Technical areas we cover
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Each area below represents real production work — not theoretical capability.
              We've shipped these types of systems and know the problems that come with them.
            </p>
          </div>
          <a href="#projects" className="btn btn-secondary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            View projects
          </a>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22 }} className="work-grid">
          {areas.map((area, i) => (
            <AreaCard key={area.id} area={area} i={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.35 }}
          style={{
            marginTop: 36,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '22px 28px',
            background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12,
            flexWrap: 'wrap', gap: 14,
          }}
        >
          <p style={{ fontSize: 15, color: 'var(--text2)' }}>
            See the actual products we've built in production →
          </p>
          <a href="#projects" className="btn btn-primary" style={{ fontSize: 13, fontWeight: 600 }}>
            View selected projects
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 1200px) { .work-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .work-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
