import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const faqs = [
  {
    q: 'What types of projects do you take on?',
    a: 'We work on custom software (web apps, internal tools, SaaS platforms), AI integrations (RAG systems, LLM-powered features, agents), backend API development, and business process automation. Both greenfield projects and adding features to existing systems.',
  },
  {
    q: 'How does the project engagement process work?',
    a: 'It starts with a discovery call to understand your requirements. We then provide a written proposal with scope, timeline, milestones, and pricing. Work begins after you approve the proposal and the advance payment is received.',
  },
  {
    q: 'What are your payment terms?',
    a: 'We work on a 50% advance, 50% on delivery model. Larger projects use milestone-based billing (typically 3 milestones). Payment via UPI, bank transfer, Razorpay, PayPal, or Wise for international clients.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We work with clients globally, communicate in English, and accommodate different time zones for calls and reviews. International payments accepted via PayPal or Wise.',
  },
  {
    q: 'What does post-delivery support include?',
    a: 'All projects include a support window after delivery (1–12 months depending on plan) for bug fixes and adjustments. We can discuss ongoing maintenance or SLA arrangements for production systems that need higher uptime guarantees.',
  },
  {
    q: 'Will I own the source code?',
    a: 'Yes. You receive full ownership of all code developed for your project. We hand over the repository, documentation, and environment configuration. There are no lock-in dependencies.',
  },
  {
    q: 'How do you handle security in the applications you build?',
    a: 'Security is built in by default — JWT authentication, input validation and sanitization, rate limiting, environment-variable management for secrets, helmet security headers, and parameterized database queries. We don\'t add security as an afterthought.',
  },
  {
    q: 'Can you integrate AI into an existing application?',
    a: 'Yes. We can add AI capabilities to existing products — whether that\'s an LLM-powered feature, a RAG knowledge base over your content, or an automation workflow triggered by your existing systems.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section id="faq" style={{ padding: '88px 0', background: 'var(--bg2)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.35 }}
          style={{ maxWidth: 640, marginBottom: 48 }}
        >
          <span className="section-label">FAQ</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.2 }}>
            Common questions
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.65 }}>
            Anything not answered here — ask us directly via the contact form.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }} className="faq-grid">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              style={{
                background: 'var(--card)',
                border: open === i ? '1px solid var(--primary)' : '1px solid var(--border)',
                borderRadius: 10, overflow: 'hidden',
                transition: 'border-color 0.18s ease',
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                style={{
                  width: '100%', display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between', gap: 12,
                  padding: '16px 20px',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--text)', fontSize: 14, fontWeight: 500,
                  textAlign: 'left', fontFamily: 'inherit', lineHeight: 1.45,
                }}
              >
                {f.q}
                <span style={{
                  color: 'var(--primary)', flexShrink: 0, fontSize: 12,
                  transition: 'transform 0.2s ease',
                  transform: open === i ? 'rotate(180deg)' : 'rotate(0)',
                  display: 'flex', alignItems: 'center',
                }}>▼</span>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p style={{
                      padding: '0 20px 18px',
                      fontSize: 14, color: 'var(--text2)', lineHeight: 1.65,
                    }}>
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .faq-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
