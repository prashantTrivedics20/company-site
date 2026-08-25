import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const services = [
  {
    icon: '⚙️',
    title: 'Custom Software Development',
    accent: '#1a73e8',
    visual: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=75&fit=crop',
    visualAlt: 'Software development code environment',
    desc: 'Build web-based business applications, internal tools, and SaaS platforms tailored to specific operational requirements — designed to scale as your business grows.',
    points: ['Web application development', 'SaaS product development', 'Admin dashboards & portals', 'Database design & optimization', 'Multi-tenant architecture'],
  },
  {
    icon: '🤖',
    title: 'AI & Generative AI',
    badge: 'In Demand',
    accent: '#6366f1',
    visual: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=75&fit=crop',
    visualAlt: 'AI neural network visualization',
    desc: 'Integrate practical AI into your products and workflows. From RAG-based knowledge systems and AI assistants to intelligent automation pipelines and LLM-powered features.',
    points: ['RAG & knowledge base systems', 'AI assistants & chatbots', 'LangChain / LangGraph workflows', 'LLM API integration (OpenAI, Gemini)', 'Agentic automation systems'],
  },
  {
    icon: '🔗',
    title: 'Backend & API Development',
    accent: '#0ea5e9',
    visual: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=75&fit=crop',
    visualAlt: 'Server infrastructure and network connections',
    desc: 'Design and build secure, scalable server-side systems — RESTful APIs, microservices, third-party integrations, and reliable data pipelines.',
    points: ['RESTful API design & development', 'Microservices architecture', 'Third-party API integration', 'Authentication & authorization', 'Queue systems & background jobs'],
  },
  {
    icon: '🌐',
    title: 'Web Application Development',
    accent: '#10b981',
    visual: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&q=75&fit=crop',
    visualAlt: 'Modern web application interface design',
    desc: 'Modern, responsive web applications built with React and TypeScript. Fast, accessible, and optimized for real user interaction.',
    points: ['React & TypeScript frontends', 'Performance optimization', 'SEO-ready architecture', 'Progressive Web Apps (PWA)', 'Cross-browser compatibility'],
  },
  {
    icon: '☁️',
    title: 'Cloud & Infrastructure',
    accent: '#f59e0b',
    visual: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=75&fit=crop',
    visualAlt: 'Cloud computing infrastructure',
    desc: 'Set up and manage reliable cloud infrastructure, containerized deployments, and CI/CD pipelines that keep your product running smoothly.',
    points: ['AWS infrastructure setup', 'Docker containerization', 'CI/CD pipeline configuration', 'Environment management', 'Monitoring & uptime alerts'],
  },
  {
    icon: '⚡',
    title: 'Business Process Automation',
    accent: '#f97316',
    visual: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=75&fit=crop',
    visualAlt: 'Automation workflow diagram',
    desc: 'Identify manual, repetitive workflows and automate them — reducing operational overhead and freeing your team for higher-value work.',
    points: ['Workflow automation design', 'Cron jobs & scheduled tasks', 'Webhook processing systems', 'Report generation pipelines', 'CRM & tool integrations'],
  },
]

function ServiceCard({ svc, i }) {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.06, duration: 0.4 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 14,
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        position: 'relative',
        transition: 'all 0.22s ease',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(0,0,0,0.1)'
        e.currentTarget.style.borderColor = svc.accent + '55'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
      }}
    >
      {/* Visual image strip */}
      <div style={{
        position: 'relative', height: 140, overflow: 'hidden',
        background: 'var(--bg3)',
        flexShrink: 0,
      }}>
        <img
          src={svc.visual}
          alt={svc.visualAlt}
          loading="lazy"
          style={{
            width: '100%', height: '100%', objectFit: 'cover',
            transition: 'transform 0.5s ease',
          }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          onError={e => {
            e.currentTarget.parentElement.style.background = `linear-gradient(135deg, ${svc.accent}18, ${svc.accent}08)`
            e.currentTarget.style.display = 'none'
          }}
        />
        {/* Dark overlay on image */}
        <div style={{
          position: 'absolute', inset: 0,
          background: `linear-gradient(to bottom, rgba(0,0,0,0.05), rgba(0,0,0,0.35))`,
        }} aria-hidden="true" />

        {/* Icon badge on image */}
        <div style={{
          position: 'absolute', bottom: 14, left: 20,
          width: 42, height: 42, borderRadius: 10,
          background: `${svc.accent}ee`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20,
          boxShadow: `0 4px 12px ${svc.accent}55`,
        }}>
          {svc.icon}
        </div>

        {/* Accent top bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: svc.accent }} aria-hidden="true" />

        {svc.badge && (
          <div style={{
            position: 'absolute', top: 12, right: 14,
            background: svc.accent, color: '#fff',
            fontSize: 10, fontWeight: 700, padding: '3px 10px',
            borderRadius: 100, letterSpacing: '0.3px',
          }}>
            {svc.badge}
          </div>
        )}
      </div>

      {/* Card body */}
      <div style={{ padding: '20px 22px 22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{
          fontSize: 16, fontWeight: 700,
          marginBottom: 9, color: 'var(--text)', lineHeight: 1.3,
        }}>
          {svc.title}
        </h3>

        <p style={{ fontSize: 13.5, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 16 }}>
          {svc.desc}
        </p>

        <ul style={{ display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
          {svc.points.map(pt => (
            <li key={pt} style={{
              display: 'flex', alignItems: 'flex-start',
              gap: 8, fontSize: 13, color: 'var(--text2)',
            }}>
              <span style={{ color: svc.accent, flexShrink: 0, marginTop: 1, fontSize: 12, fontWeight: 700 }}>✓</span>
              {pt}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            marginTop: 18, fontSize: 13, fontWeight: 600, color: svc.accent,
            transition: 'gap 0.15s',
          }}
          onMouseEnter={e => e.currentTarget.style.gap = '10px'}
          onMouseLeave={e => e.currentTarget.style.gap = '6px'}
        >
          Discuss this service →
        </a>
      </div>
    </motion.article>
  )
}

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section id="services" style={{ padding: '96px 0', background: 'var(--bg)' }}>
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
            <span className="section-label">What we do</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
              Services that scale with your business
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              From a well-structured API to a full AI-powered product — we cover the technical
              surface area your business needs, without unnecessary complexity.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            Get a proposal
          </a>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }} className="services-grid">
          {services.map((s, i) => <ServiceCard key={s.title} svc={s} i={i} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .services-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
