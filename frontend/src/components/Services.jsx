import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const services = [
  { icon: '🤖', title: 'AI Integration', color: 'var(--primary)', badge: 'Popular',
    desc: 'Intelligent automation and AI-powered features integrated directly into your products and workflows.',
    features: ['GPT-4 & LangChain Integration','Custom AI Training','Workflow Automation','24/7 Intelligent Support','Analytics & Insights'] },
  { icon: '⚙️', title: 'Backend Development', color: 'var(--secondary)',
    desc: 'Scalable server infrastructure, APIs, and databases built to handle millions of requests reliably.',
    features: ['RESTful API Design','Microservices Architecture','Database Optimization','Real-time Processing','Security & Authentication'] },
  { icon: '🌐', title: 'Web Applications', color: 'var(--primary)',
    desc: 'Modern, responsive web applications with exceptional user experience and performance.',
    features: ['React & TypeScript','Progressive Web Apps','SEO Optimization','Performance Tuning','Cross-browser Support'] },
  { icon: '📱', title: 'Mobile Development', color: 'var(--secondary)',
    desc: 'Native-quality mobile apps for iOS and Android using modern cross-platform frameworks.',
    features: ['React Native & Flutter','App Store Deployment','Push Notifications','Offline Functionality','Native Performance'] },
  { icon: '🔗', title: 'API Integration', color: 'var(--accent)',
    desc: 'Seamless integration with third-party services, payment gateways, and external systems.',
    features: ['Payment Processing','CRM Integration','Cloud Services','Webhook Management','Data Synchronization'] },
  { icon: '☁️', title: 'Cloud & DevOps', color: 'var(--primary)',
    desc: 'Infrastructure setup, deployment automation, and continuous integration for reliable operations.',
    features: ['AWS & Cloud Deployment','CI/CD Pipelines','Docker & Kubernetes','Monitoring & Logging','Auto-scaling'] },
]

function SvcCard({ svc, i }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.05, duration: 0.4 }}
      className="card" style={{ padding: 24, position: 'relative', cursor: 'default', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}>

      {svc.badge && <div style={{ position: 'absolute', top: 16, right: 16, background: 'var(--primary)', color: 'white', fontSize: 10, fontWeight: 600, padding: '4px 10px', borderRadius: 4 }}>{svc.badge}</div>}

      <div style={{ width: 48, height: 48, background: 'var(--bg2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 16 }}>{svc.icon}</div>

      <h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 8, color: 'var(--text)' }}>{svc.title}</h3>
      <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 16 }}>{svc.desc}</p>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
        {svc.features.map(f => (
          <li key={f} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ color: 'var(--secondary)', fontSize: 16 }}>•</span>{f}
          </li>
        ))}
      </ul>

      <a href="#contact" className="btn btn-secondary" style={{ fontSize: 13, padding: '8px 16px' }}>
        Learn more
      </a>
    </motion.div>
  )
}

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section id="services" style={{ padding: '80px 0', background: 'var(--bg)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ maxWidth: 800, marginBottom: 48 }}>
          <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            What we do
          </div>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 400, marginBottom: 16, lineHeight: 1.2 }}>
            Services that scale with your business
          </h2>
          <p style={{ fontSize: 18, color: 'var(--text2)', lineHeight: 1.6 }}>
            From AI integration to cloud infrastructure, we build the technology foundation your business needs to grow.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="services-grid">
          {services.map((s, i) => <SvcCard key={s.title} svc={s} i={i} />)}
        </div>
      </div>
      <style>{`@media(max-width:1024px){.services-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){.services-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
