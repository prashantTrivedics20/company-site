import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const plans = {
  website: [
    { name: 'Starter', price: '₹12,000', desc: 'Perfect for small businesses', features: ['3–5 Pages','Mobile Responsive','Contact Form','Basic SEO','1 Month Support'], no: ['CMS Integration','Custom Animations','E-commerce'] },
    { name: 'Business', price: '₹28,000', desc: 'For growing businesses', popular: true, features: ['5–10 Pages','Premium UI Design','SEO Optimized','CMS Integration','Custom Animations','3 Months Support'], no: ['E-commerce'] },
    { name: 'E-commerce', price: '₹55,000', desc: 'Full online store', features: ['Unlimited Products','Payment Gateway','Admin Dashboard','Order Management','SEO + Analytics','Custom Animations','6 Months Support'], no: [] },
  ],
  chatbot: [
    { name: 'Basic Bot', price: '₹10,000', desc: 'Simple FAQ chatbot', features: ['Website Integration','50 FAQ Responses','Lead Form Capture','1 Month Support'], no: ['WhatsApp Integration','Custom AI Training','CRM Sync'] },
    { name: 'Smart AI Bot', price: '₹20,000', desc: 'Full AI-powered bot', popular: true, features: ['Custom AI Training','WhatsApp Integration','Lead Capture + CRM','Appointment Booking','Analytics Dashboard','3 Months Support'], no: [] },
    { name: 'Enterprise Bot', price: '₹45,000+', desc: 'Full automation suite', features: ['Multi-platform (Web+WA+App)','GPT-4 Powered','Full CRM Integration','Custom Workflows','Multi-language','6 Months Support'], no: [] },
  ],
  software: [
    { name: 'MVP Build', price: '₹40,000', desc: 'Launch your idea fast', features: ['Core Features','User Auth System','Basic Dashboard','REST API','2 Months Support'], no: ['Advanced Integrations','Microservices'] },
    { name: 'Full Product', price: '₹75,000', desc: 'Complete solution', popular: true, features: ['Custom Dashboard','Full API Integration','Database Architecture','Admin Panel','Payment Integration','6 Months Support'], no: [] },
    { name: 'Enterprise', price: '₹1,50,000+', desc: 'Large-scale systems', features: ['Microservices Architecture','AI/ML Integration','Multi-tenant System','DevOps & CI/CD','Security Audit','12 Months Support'], no: [] },
  ],
  mobile: [
    { name: 'Basic App', price: '₹35,000', desc: 'Simple mobile app', features: ['Android + iOS','Core Features','User Auth','Push Notifications','2 Months Support'], no: ['Custom Animations','Offline Mode'] },
    { name: 'Full App', price: '₹65,000', desc: 'Feature-rich app', popular: true, features: ['React Native / Flutter','Custom UI/UX','API Integration','Analytics','App Store Publishing','4 Months Support'], no: [] },
    { name: 'Enterprise App', price: '₹1,20,000+', desc: 'Complex enterprise app', features: ['Complex Architecture','Offline Mode','Real-time Features','Admin Dashboard','CI/CD Pipeline','6 Months Support'], no: [] },
  ],
}

const tabs = [
  { id: 'website', label: '🌐 Website' },
  { id: 'chatbot', label: '🤖 AI Chatbot' },
  { id: 'software', label: '💻 Software' },
  { id: 'mobile', label: '📱 Mobile App' },
]

export default function Pricing() {
  const [active, setActive] = useState('website')
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="pricing" style={{ padding: '80px 0', background: 'var(--bg2)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3 }} style={{ maxWidth: 720, marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            Pricing
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 500, marginBottom: 12, lineHeight: 1.2 }}>
            Simple, transparent pricing
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6 }}>No hidden fees. No surprises. 50% advance, 50% on delivery.</p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 8, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 8, padding: 4, width: 'fit-content', marginBottom: 32, flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{ padding: '8px 16px', borderRadius: 4, fontSize: 14, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', background: active === t.id ? 'var(--primary)' : 'transparent', border: 'none', color: active === t.id ? '#fff' : 'var(--text2)' }}>
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="pricing-grid">
            {plans[active].map((p, i) => (
              <div key={p.name} className="card" style={{ padding: 24, position: 'relative', display: 'flex', flexDirection: 'column', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', border: p.popular ? '2px solid var(--primary)' : '1px solid var(--border)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                {p.popular && <div style={{ position: 'absolute', top: -10, left: 20, background: 'var(--primary)', color: '#fff', fontSize: 11, fontWeight: 500, padding: '3px 10px', borderRadius: 4 }}>Most Popular</div>}
                <div style={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.5px', textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 8 }}>{p.name}</div>
                <div style={{ fontSize: 32, fontWeight: 500, color: 'var(--text)', marginBottom: 4 }}>{p.price}</div>
                <div style={{ fontSize: 14, color: 'var(--text2)', marginBottom: 20 }}>{p.desc}</div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24, flex: 1 }}>
                  {p.features.map(f => <li key={f} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ color: 'var(--primary)', fontSize: 16 }}>✓</span>{f}</li>)}
                  {p.no.map(f => <li key={f} style={{ fontSize: 13, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ color: 'var(--text3)', fontSize: 16 }}>−</span>{f}</li>)}
                </ul>
                <a href={`https://wa.me/917991666248?text=Hi%20Prashant%2C%20I%20want%20the%20${encodeURIComponent(p.name)}%20plan`} target="_blank" rel="noreferrer"
                  className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 14 }}>
                  Get Started
                </a>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      <style>{`@media(max-width:900px){.pricing-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
