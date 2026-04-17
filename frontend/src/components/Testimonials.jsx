import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  { name: 'Rahul Kumar', role: 'Founder, ShopEasy India', av: 'RK', color: '#ff6b00', stars: 5, text: 'Nexaura Tech built us an AI chatbot that handles 80% of our customer queries automatically. Our team is now free to focus on real work. Absolutely game-changing for our business.' },
  { name: 'Priya Sharma', role: 'CEO, GrowthFirst Agency', av: 'PS', color: '#ffb800', stars: 5, text: 'The website they built increased our leads by 220% in just 6 weeks. The design is stunning, loads super fast, and ranks on Google. Best investment we made this year.' },
  { name: 'Amit Mishra', role: 'Director, TechVentures Pvt Ltd', av: 'AM', color: '#00d4aa', stars: 5, text: 'Prashant delivered our custom CRM on time and within budget. The quality is top-notch and the support has been excellent throughout. Highly professional team.' },
  { name: 'Neha Kapoor', role: 'Co-founder, FitTrack App', av: 'NK', color: '#00d4aa', stars: 5, text: 'Our mobile app was delivered in 3 weeks and the quality blew us away. The team was responsive, professional, and genuinely cared about our success.' },
  { name: 'Vikram Joshi', role: 'Owner, StyleHub Store', av: 'VJ', color: '#ff4d6d', stars: 5, text: 'The AI automation they built for our e-commerce store saves us 20+ hours per week. ROI was achieved within the first month. I recommend Nexaura Tech to everyone.' },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  useEffect(() => {
    const t = setInterval(() => setCurrent(c => (c + 1) % testimonials.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="testimonials" style={{ padding: '100px 24px', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#ffb800', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#ffb800', borderRadius: '50%' }} /> Client Reviews
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800 }}>
            What Our <span style={{ background: 'linear-gradient(135deg,#ffb800,#ff4d6d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Clients Say</span>
          </h2>
        </motion.div>

        {/* Featured */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 24 }} className="testi-main-grid">
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
              style={{ background: `linear-gradient(135deg,${testimonials[current].color}18,transparent)`, border: `1px solid ${testimonials[current].color}33`, borderRadius: 20, padding: 36 }}>
              <div style={{ color: '#ffb800', fontSize: 20, letterSpacing: 3, marginBottom: 20 }}>{'★'.repeat(testimonials[current].stars)}</div>
              <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.8, fontStyle: 'italic', marginBottom: 24 }}>"{testimonials[current].text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 48, height: 48, background: `linear-gradient(135deg,${testimonials[current].color},${testimonials[current].color}aa)`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{testimonials[current].av}</div>
                <div><strong style={{ display: 'block', fontSize: 15, fontWeight: 700 }}>{testimonials[current].name}</strong><span style={{ fontSize: 13, color: 'var(--text3)' }}>{testimonials[current].role}</span></div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {testimonials.filter((_, i) => i !== current).slice(0, 3).map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1 }}
                onClick={() => setCurrent(testimonials.indexOf(t))}
                style={{ background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 14, padding: '16px 20px', cursor: 'pointer', transition: 'all 0.2s' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = t.color + '44'; e.currentTarget.style.transform = 'translateX(4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'translateX(0)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 36, height: 36, background: `linear-gradient(135deg,${t.color},${t.color}aa)`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', flexShrink: 0 }}>{t.av}</div>
                  <div><strong style={{ fontSize: 13, fontWeight: 700 }}>{t.name}</strong><div style={{ fontSize: 11, color: 'var(--text3)' }}>{t.role}</div></div>
                  <div style={{ marginLeft: 'auto', color: '#ffb800', fontSize: 12 }}>★★★★★</div>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>"{t.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} style={{ width: i === current ? 24 : 8, height: 8, borderRadius: 100, background: i === current ? 'linear-gradient(135deg,#ff6b00,#ffb800)' : 'var(--b1)', border: 'none', cursor: 'pointer', transition: 'all 0.3s' }} />
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){.testi-main-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
