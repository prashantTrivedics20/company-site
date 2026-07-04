import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  { name: 'Rahul Kumar', role: 'Founder, ShopEasy India', av: 'RK', stars: 5, text: 'Nexaura Tech built us an AI chatbot that handles 80% of our customer queries automatically. Our team is now free to focus on real work. Absolutely game-changing for our business.' },
  { name: 'Priya Sharma', role: 'CEO, GrowthFirst Agency', av: 'PS', stars: 5, text: 'The website they built increased our leads by 220% in just 6 weeks. The design is stunning, loads super fast, and ranks on Google. Best investment we made this year.' },
  { name: 'Amit Mishra', role: 'Director, TechVentures Pvt Ltd', av: 'AM', stars: 5, text: 'Prashant delivered our custom CRM on time and within budget. The quality is top-notch and the support has been excellent throughout. Highly professional team.' },
  { name: 'Neha Kapoor', role: 'Co-founder, FitTrack App', av: 'NK', stars: 5, text: 'Our mobile app was delivered in 3 weeks and the quality blew us away. The team was responsive, professional, and genuinely cared about our success.' },
  { name: 'Vikram Joshi', role: 'Owner, StyleHub Store', av: 'VJ', stars: 5, text: 'The AI automation they built for our e-commerce store saves us 20+ hours per week. ROI was achieved within the first month. I recommend Nexaura Tech to everyone.' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="testimonials" style={{ padding: '80px 0', background: 'var(--bg)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3 }} style={{ maxWidth: 720, marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            Client reviews
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 500, marginBottom: 12, lineHeight: 1.2 }}>
            What our clients say
          </h2>
        </motion.div>

        {/* Featured */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="testi-main-grid">
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.3 }}
              className="card" style={{ padding: 28 }}>
              <div style={{ color: 'var(--accent)', fontSize: 16, marginBottom: 16 }}>{'★'.repeat(testimonials[current].stars)}</div>
              <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 20 }}>"{testimonials[current].text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: '#fff', flexShrink: 0 }}>{testimonials[current].av}</div>
                <div><strong style={{ display: 'block', fontSize: 14, fontWeight: 500 }}>{testimonials[current].name}</strong><span style={{ fontSize: 13, color: 'var(--text3)' }}>{testimonials[current].role}</span></div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {testimonials.filter((_, i) => i !== current).slice(0, 3).map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, x: 12 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.05, duration: 0.3 }}
                onClick={() => setCurrent(testimonials.indexOf(t))} className="card"
                style={{ padding: 16, cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 32, height: 32, background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#fff', flexShrink: 0 }}>{t.av}</div>
                  <div><strong style={{ fontSize: 13, fontWeight: 500 }}>{t.name}</strong><div style={{ fontSize: 11, color: 'var(--text3)' }}>{t.role}</div></div>
                  <div style={{ marginLeft: 'auto', color: 'var(--accent)', fontSize: 11 }}>★★★★★</div>
                </div>
                <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24 }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 20 : 6, height: 6, borderRadius: 3, background: i === current ? 'var(--primary)' : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }} />
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.testi-main-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
