import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const faqs = [
  { q: 'How long does it take to build a website?', a: 'A starter website takes 5–7 days. A business website takes 10–14 days. E-commerce projects typically take 3–4 weeks depending on complexity and features required.' },
  { q: 'Do you work with international clients?', a: 'Absolutely! We work with clients worldwide. We communicate in English and can work across time zones. Payments accepted via international bank transfer, PayPal, and Wise.' },
  { q: 'What is your payment process?', a: 'We work on a 50% advance, 50% on delivery model. For larger projects, we split into 3 milestones. Payments via UPI, bank transfer, Razorpay, PayPal, or Wise.' },
  { q: 'Can you integrate the AI chatbot with WhatsApp?', a: 'Yes! Our AI chatbots integrate with WhatsApp Business API, your website, and other platforms. We handle the full setup, configuration, and training on your business data.' },
  { q: 'Do you provide support after delivery?', a: 'Yes, all plans include post-delivery support ranging from 1 to 12 months. We also offer extended maintenance packages and SLA agreements for enterprise clients.' },
  { q: 'What technologies do you use?', a: 'Node.js, Express, TypeScript, Python, FastAPI, React.js, React Native, Flutter, PostgreSQL, MongoDB, Redis, AWS, Docker, Apache Kafka, LangChain, LangGraph, OpenAI GPT-4, and more.' },
  { q: 'Can you build a SaaS product from scratch?', a: 'Yes! We specialize in SaaS development — from MVP to full enterprise platforms. We handle architecture, backend APIs, frontend, database design, authentication, payments, and deployment.' },
  { q: 'How do you ensure code quality and security?', a: 'We follow industry best practices: JWT authentication, input validation, rate limiting, helmet.js security headers, environment variables for secrets, and thorough code reviews before delivery.' },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="faq" style={{ padding: '100px 24px', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,77,109,0.08)', border: '1px solid rgba(255,77,109,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#ff4d6d', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#ff4d6d', borderRadius: '50%' }} /> FAQ
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800 }}>
            Frequently Asked <span style={{ background: 'linear-gradient(135deg,#ff4d6d,#ffb800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Questions</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14 }} className="faq-grid">
          {faqs.map((f, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.06 }}
              style={{ background: 'var(--card)', border: `1px solid ${open === i ? 'rgba(255,107,0,0.3)' : 'var(--b1)'}`, borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s' }}>
              <button onClick={() => setOpen(open === i ? null : i)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '18px 22px', background: 'none', border: 'none', color: 'var(--text)', fontSize: 15, fontWeight: 600, cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                {f.q}
                <span style={{ color: '#ff6b00', flexShrink: 0, fontSize: 18, transition: 'transform 0.3s', transform: open === i ? 'rotate(45deg)' : 'rotate(0)' }}>+</span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p style={{ padding: '0 22px 18px', fontSize: 14, color: 'var(--text2)', lineHeight: 1.75 }}>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.faq-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
