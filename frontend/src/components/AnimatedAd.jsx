import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const columns = [
  {
    category: 'Web & Mobile',
    accent: '#10b981',
    icon: '🌐',
    items: [
      {
        title: 'Web Applications',
        desc: 'React-based SPAs and multi-page apps built for performance, SEO, and long-term maintainability.',
      },
      {
        title: 'SaaS Platforms',
        desc: 'Multi-tenant platforms with user management, subscription flows, and admin controls.',
      },
      {
        title: 'Internal Tools',
        desc: 'Custom dashboards, CRMs, and operational tools that replace spreadsheet-based workflows.',
      },
    ],
  },
  {
    category: 'AI & Automation',
    accent: '#8b5cf6',
    icon: '🤖',
    items: [
      {
        title: 'RAG Applications',
        desc: 'Retrieval-augmented generation systems that let users query your business knowledge base.',
      },
      {
        title: 'AI Assistants',
        desc: 'Context-aware assistants trained on your products, documentation, or internal processes.',
      },
      {
        title: 'Agentic Systems',
        desc: 'LangGraph-based agents that can reason, plan, and execute multi-step tasks autonomously.',
      },
    ],
  },
  {
    category: 'Backend & Infrastructure',
    accent: '#0ea5e9',
    icon: '⚙️',
    items: [
      {
        title: 'APIs & Integrations',
        desc: 'Secure REST APIs and third-party integrations with payment gateways, CRMs, and data providers.',
      },
      {
        title: 'Data Pipelines',
        desc: 'Background processing, ETL workflows, and scheduled data synchronization systems.',
      },
      {
        title: 'Cloud Infrastructure',
        desc: 'AWS-based environments with Docker containers, CI/CD pipelines, and monitoring.',
      },
    ],
  },
]

export default function Solutions() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="solutions" style={{ padding: '96px 0', background: 'var(--bg)', overflow: 'hidden' }}>
      <div className="container">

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
            <span className="section-label">Capabilities</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
              Solutions we deliver
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Whether you need a standalone feature or an end-to-end product,
              here's what we regularly build and deploy in production.
            </p>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="solutions-grid">
          {columns.map((col, ci) => (
            <motion.div
              key={col.category}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: ci * 0.1, duration: 0.42 }}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                overflow: 'hidden',
                transition: 'all 0.22s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = col.accent + '44'
                e.currentTarget.style.boxShadow = `0 16px 40px ${col.accent}10`
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              {/* Column header */}
              <div style={{
                padding: '20px 22px 18px',
                borderBottom: `2px solid ${col.accent}`,
                background: `${col.accent}08`,
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 9,
                  background: `${col.accent}20`, border: `1px solid ${col.accent}33`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18,
                }}>
                  {col.icon}
                </div>
                <h3 style={{
                  fontSize: 13, fontWeight: 700, color: col.accent,
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                }}>
                  {col.category}
                </h3>
              </div>

              {/* Items */}
              <div style={{ padding: '18px 22px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                {col.items.map((item, ii) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: ci * 0.1 + ii * 0.07 + 0.12, duration: 0.32 }}
                    style={{
                      padding: '14px 16px',
                      background: 'var(--bg2)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      transition: 'all 0.18s ease',
                      cursor: 'default',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.borderColor = col.accent + '44'
                      e.currentTarget.style.background = `${col.accent}08`
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.background = 'var(--bg2)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: col.accent, flexShrink: 0 }} />
                      <h4 style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>
                        {item.title}
                      </h4>
                    </div>
                    <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.55, paddingLeft: 14 }}>
                      {item.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.35, duration: 0.35 }}
          style={{
            marginTop: 40, padding: '26px 32px',
            background: 'var(--primary-light)',
            border: '1px solid rgba(26,115,232,0.15)',
            borderRadius: 12,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 20,
          }}
        >
          <div>
            <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--text)', marginBottom: 4 }}>
              Not sure which solution fits your need?
            </p>
            <p style={{ fontSize: 14, color: 'var(--text2)' }}>
              Describe your problem and we'll help you figure out the right approach.
            </p>
          </div>
          <a href="#contact" className="btn btn-primary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            Let's talk
          </a>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px)  { .solutions-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 620px)  { .solutions-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
