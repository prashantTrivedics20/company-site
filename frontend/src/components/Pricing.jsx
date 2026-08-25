import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const plans = {
  software: [
    {
      name: 'MVP',
      price: '₹40,000',
      priceNote: 'starting',
      desc: 'Launch a focused product with core functionality',
      features: ['Core feature set', 'User authentication', 'Basic dashboard', 'REST API', '2 months support'],
      excludes: ['Advanced integrations', 'Microservices'],
    },
    {
      name: 'Full Product',
      price: '₹75,000',
      priceNote: 'starting',
      popular: true,
      desc: 'Complete software solution with all integrations',
      features: ['Custom dashboard & UI', 'Full API integration', 'Database architecture', 'Admin panel', 'Payment integration', '6 months support'],
      excludes: [],
    },
    {
      name: 'Enterprise',
      price: '₹1,50,000+',
      priceNote: 'custom quote',
      desc: 'Large-scale systems with complex requirements',
      features: ['Microservices architecture', 'AI/ML integration', 'Multi-tenant system', 'DevOps & CI/CD', 'Security review', '12 months support'],
      excludes: [],
    },
  ],
  ai: [
    {
      name: 'AI Integration',
      price: '₹20,000',
      priceNote: 'starting',
      desc: 'Add AI capabilities to your existing product',
      features: ['LLM API integration', 'Prompt engineering', 'Response formatting', 'Basic chat interface', '1 month support'],
      excludes: ['RAG pipeline', 'Custom training'],
    },
    {
      name: 'RAG System',
      price: '₹45,000',
      priceNote: 'starting',
      popular: true,
      desc: 'AI that understands your business knowledge base',
      features: ['Document ingestion pipeline', 'Vector database setup', 'Context-aware retrieval', 'Chat or API interface', '3 months support'],
      excludes: [],
    },
    {
      name: 'AI Agent / Automation',
      price: '₹75,000+',
      priceNote: 'custom quote',
      desc: 'Autonomous AI workflows for your business processes',
      features: ['LangGraph agent design', 'Multi-step reasoning', 'Tool & API integration', 'Monitoring & logging', '6 months support'],
      excludes: [],
    },
  ],
  web: [
    {
      name: 'Business Website',
      price: '₹15,000',
      priceNote: 'starting',
      desc: 'Professional web presence for your company',
      features: ['5–8 pages', 'Mobile responsive', 'Contact form', 'SEO optimization', '1 month support'],
      excludes: ['CMS', 'E-commerce'],
    },
    {
      name: 'Web Application',
      price: '₹35,000',
      priceNote: 'starting',
      popular: true,
      desc: 'Interactive app with user accounts and backend',
      features: ['Custom React frontend', 'Node.js backend', 'Database integration', 'Authentication', '3 months support'],
      excludes: [],
    },
    {
      name: 'E-commerce / SaaS',
      price: '₹65,000+',
      priceNote: 'custom quote',
      desc: 'Full-featured online platform',
      features: ['Product / subscription management', 'Payment gateway', 'Admin dashboard', 'Analytics', '6 months support'],
      excludes: [],
    },
  ],
  api: [
    {
      name: 'API Development',
      price: '₹18,000',
      priceNote: 'starting',
      desc: 'Clean, documented REST API for your application',
      features: ['RESTful endpoint design', 'JWT authentication', 'Input validation', 'Swagger documentation', '1 month support'],
      excludes: ['Third-party integrations', 'Queue systems'],
    },
    {
      name: 'API + Integrations',
      price: '₹35,000',
      priceNote: 'starting',
      popular: true,
      desc: 'API with external service integrations',
      features: ['Full API design', '3rd-party integrations', 'Webhooks & callbacks', 'Background job processing', '3 months support'],
      excludes: [],
    },
    {
      name: 'Backend System',
      price: '₹60,000+',
      priceNote: 'custom quote',
      desc: 'Complete backend with queues, caching, and monitoring',
      features: ['Microservices architecture', 'Redis queues & caching', 'Monitoring & alerting', 'CI/CD pipeline', '6 months support'],
      excludes: [],
    },
  ],
}

const tabs = [
  { id: 'software', label: 'Software' },
  { id: 'ai', label: 'AI Solutions' },
  { id: 'web', label: 'Web Apps' },
  { id: 'api', label: 'Backend & API' },
]

export default function Pricing() {
  const [active, setActive] = useState('software')
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section id="pricing" style={{ padding: '88px 0', background: 'var(--bg)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ maxWidth: 640, marginBottom: 48 }}
        >
          <span className="section-label">Pricing</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.2 }}>
            Transparent pricing
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.65 }}>
            Starting prices are shown below. Final cost depends on scope complexity.
            Every project begins with a free consultation and a written proposal.
          </p>
        </motion.div>

        {/* Tab bar */}
        <div style={{
          display: 'flex', gap: 6, flexWrap: 'wrap',
          background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 8, padding: 4, width: 'fit-content', marginBottom: 36,
        }}>
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              style={{
                padding: '8px 20px', borderRadius: 6,
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.18s ease',
                background: active === t.id ? 'var(--primary)' : 'transparent',
                border: 'none',
                color: active === t.id ? '#fff' : 'var(--text2)',
                boxShadow: active === t.id ? 'var(--shadow-sm)' : 'none',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}
            className="pricing-grid"
          >
            {plans[active].map((p) => (
              <div
                key={p.name}
                className="card"
                style={{
                  padding: '28px 24px',
                  position: 'relative', display: 'flex', flexDirection: 'column',
                  transition: 'all 0.18s ease',
                  border: p.popular ? '2px solid var(--primary)' : '1px solid var(--border)',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                {p.popular && (
                  <div style={{
                    position: 'absolute', top: -12, left: 20,
                    background: 'var(--primary)', color: '#fff',
                    fontSize: 11, fontWeight: 600, padding: '3px 12px',
                    borderRadius: 100,
                  }}>
                    Most requested
                  </div>
                )}

                <div style={{ marginBottom: 20 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
                    {p.name}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: 30, fontWeight: 700, color: 'var(--text)' }}>{p.price}</span>
                    <span style={{ fontSize: 12, color: 'var(--text3)' }}>{p.priceNote}</span>
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text2)', marginTop: 6 }}>{p.desc}</p>
                </div>

                <ul style={{ display: 'flex', flexDirection: 'column', gap: 9, flex: 1, marginBottom: 24 }}>
                  {p.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
                      <span style={{ color: 'var(--secondary)', flexShrink: 0, marginTop: 1 }}>✓</span>{f}
                    </li>
                  ))}
                  {p.excludes.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text3)' }}>
                      <span style={{ flexShrink: 0, marginTop: 1 }}>–</span>{f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={p.popular ? 'btn btn-primary' : 'btn btn-secondary'}
                  style={{ width: '100%', justifyContent: 'center', fontSize: 14, fontWeight: 600 }}
                >
                  Get a proposal
                </a>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Payment note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: 28, fontSize: 13, color: 'var(--text3)', textAlign: 'center',
          }}
        >
          Payment terms: 50% advance, 50% on delivery. Larger projects use milestone-based billing.
          All prices are in INR and exclude applicable taxes.
        </motion.p>
      </div>

      <style>{`
        @media (max-width: 900px) { .pricing-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
