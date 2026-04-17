import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const plans = {
  website: [
    { name: 'Starter', price: '₹12,000', desc: 'Perfect for small businesses', color: '#00d4aa', features: ['3–5 Pages','Mobile Responsive','Contact Form','Basic SEO','1 Month Support'], no: ['CMS Integration','Custom Animations','E-commerce'] },
    { name: 'Business', price: '₹28,000', desc: 'For growing businesses', color: '#ff6b00', popular: true, features: ['5–10 Pages','Premium UI Design','SEO Optimized','CMS Integration','Custom Animations','3 Months Support'], no: ['E-commerce'] },
    { name: 'E-commerce', price: '₹55,000', desc: 'Full online store', color: '#ffb800', features: ['Unlimited Products','Payment Gateway','Admin Dashboard','Order Management','SEO + Analytics','Custom Animations','6 Months Support'], no: [] },
  ],
  chatbot: [
    { name: 'Basic Bot', price: '₹10,000', desc: 'Simple FAQ chatbot', color: '#00d4aa', features: ['Website Integration','50 FAQ Responses','Lead Form Capture','1 Month Support'], no: ['WhatsApp Integration','Custom AI Training','CRM Sync'] },
    { name: 'Smart AI Bot', price: '₹20,000', desc: 'Full AI-powered bot', color: '#ff6b00', popular: true, features: ['Custom AI Training','WhatsApp Integration','Lead Capture + CRM','Appointment Booking','Analytics Dashboard','3 Months Support'], no: [] },
    { name: 'Enterprise Bot', price: '₹45,000+', desc: 'Full automation suite', color: '#ff4d6d', features: ['Multi-platform (Web+WA+App)','GPT-4 Powered','Full CRM Integration','Custom Workflows','Multi-language','6 Months Support'], no: [] },
  ],
  software: [
    { name: 'MVP Build', price: '₹40,000', desc: 'Launch your idea fast', color: '#ffb800', features: ['Core Features','User Auth System','Basic Dashboard','REST API','2 Months Support'], no: ['Advanced Integrations','Microservices'] },
    { name: 'Full Product', price: '₹75,000', desc: 'Complete solution', color: '#ff6b00', popular: true, features: ['Custom Dashboard','Full API Integration','Database Architecture','Admin Panel','Payment Integration','6 Months Support'], no: [] },
    { name: 'Enterprise', price: '₹1,50,000+', desc: 'Large-scale systems', color: '#ffb800', features: ['Microservices Architecture','AI/ML Integration','Multi-tenant System','DevOps & CI/CD','Security Audit','12 Months Support'], no: [] },
  ],
  mobile: [
    { name: 'Basic App', price: '₹35,000', desc: 'Simple mobile app', color: '#00d4aa', features: ['Android + iOS','Core Features','User Auth','Push Notifications','2 Months Support'], no: ['Custom Animations','Offline Mode'] },
    { name: 'Full App', price: '₹65,000', desc: 'Feature-rich app', color: '#ff6b00', popular: true, features: ['React Native / Flutter','Custom UI/UX','API Integration','Analytics','App Store Publishing','4 Months Support'], no: [] },
    { name: 'Enterprise App', price: '₹1,20,000+', desc: 'Complex enterprise app', color: '#ff4d6d', features: ['Complex Architecture','Offline Mode','Real-time Features','Admin Dashboard','CI/CD Pipeline','6 Months Support'], no: [] },
  ],
}

const tabs = [
  { id: 'website', label: '🌐 Website', color: '#00d4aa' },
  { id: 'chatbot', label: '🤖 AI Chatbot', color: '#ff6b00' },
  { id: 'software', label: '💻 Software', color: '#ffb800' },
  { id: 'mobile', label: '📱 Mobile App', color: '#00d4aa' },
]

export default function Pricing() {
  const [active, setActive] = useState('website')
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="pricing" style={{ padding: '100px 24px', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#00d4aa', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%' }} /> Pricing
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800, marginBottom: 16 }}>
            Transparent <span style={{ background: 'linear-gradient(135deg,#00d4aa,#38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Pricing Plans</span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 500, lineHeight: 1.75 }}>No hidden fees. No surprises. 50% advance, 50% on delivery.</p>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 6, background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 100, padding: 5, width: 'fit-content', marginBottom: 40, flexWrap: 'wrap' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{ padding: '10px 24px', borderRadius: 100, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.25s', background: active === t.id ? `linear-gradient(135deg,${t.color},${t.color}bb)` : 'transparent', border: 'none', color: active === t.id ? '#fff' : 'var(--text2)', boxShadow: active === t.id ? `0 4px 16px ${t.color}40` : 'none' }}>
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="pricing-grid">
            {plans[active].map((p, i) => (
              <div key={p.name} style={{ background: 'var(--card)', border: `1px solid ${p.popular ? p.color + '55' : 'var(--b1)'}`, borderRadius: 20, padding: 32, position: 'relative', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', background: p.popular ? `linear-gradient(135deg,${p.color}12,transparent)` : 'var(--card)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = `0 24px 60px ${p.color}18` }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                {p.popular && <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: `linear-gradient(135deg,${p.color},${p.color}aa)`, color: '#fff', fontSize: 11, fontWeight: 800, padding: '5px 18px', borderRadius: 100, whiteSpace: 'nowrap' }}>⭐ Most Popular</div>}
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: 'var(--text2)', marginBottom: 12 }}>{p.name}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 38, fontWeight: 800, background: `linear-gradient(135deg,${p.color},${p.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 6, display: 'block' }}>{p.price}</div>
                <div style={{ fontSize: 13, color: 'var(--text3)', marginBottom: 24 }}>{p.desc}</div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28, flex: 1 }}>
                  {p.features.map(f => <li key={f} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ color: p.color, fontSize: 11 }}>✓</span>{f}</li>)}
                  {p.no.map(f => <li key={f} style={{ fontSize: 13, color: 'var(--text3)', display: 'flex', alignItems: 'center', gap: 8 }}><span style={{ color: 'var(--text3)', fontSize: 11 }}>✗</span>{f}</li>)}
                </ul>
                <a href={`https://wa.me/917991666248?text=Hi%20Prashant%2C%20I%20want%20the%20${encodeURIComponent(p.name)}%20plan`} target="_blank" rel="noreferrer"
                  style={{ display: 'block', textAlign: 'center', background: `linear-gradient(135deg,${p.color},${p.color}aa)`, color: '#fff', padding: 13, borderRadius: 12, fontWeight: 700, fontSize: 14, transition: 'all 0.2s', boxShadow: `0 4px 16px ${p.color}30` }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = `0 8px 24px ${p.color}50` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = `0 4px 16px ${p.color}30` }}>
                  Get Started →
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
