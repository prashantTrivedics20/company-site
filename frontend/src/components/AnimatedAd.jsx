import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'

function AdCard({ grad, icon, title, sub, cta, delay, stats }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })
  return (
    <motion.div ref={ref} initial={{ opacity: 0, scale: 0.92 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay, duration: 0.5 }}
      style={{ background: grad, borderRadius: 24, padding: 36, position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <div style={{ position: 'absolute', top: -30, right: -30, width: 180, height: 180, background: 'rgba(255,255,255,0.08)', borderRadius: '50%' }} />
      <div style={{ position: 'absolute', bottom: -40, left: -20, width: 140, height: 140, background: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
      <div style={{ fontSize: 40, marginBottom: 16 }}>{icon}</div>
      <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{title}</h3>
      <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, marginBottom: 20 }}>{sub}</p>
      {stats && (
        <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
          {stats.map(s => (
            <div key={s.label} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '8px 14px', textAlign: 'center' }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: '#fff' }}>{s.val}</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}
      <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)', color: '#fff', padding: '10px 22px', borderRadius: 100, fontSize: 13, fontWeight: 700, border: '1px solid rgba(255,255,255,0.3)', transition: 'background 0.2s' }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>
        {cta} <i className="fa-solid fa-arrow-right" />
      </a>
    </motion.div>
  )
}

function CounterAd() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [counts, setCounts] = useState([0, 0, 0, 0])
  const targets = [5, 2, 100, 10]
  const labels = ['Live Products', 'Years Experience', 'Daily Active Users', 'API Integrations']
  const colors = ['#ff6b00', '#00d4aa', '#ffb800', '#00d4aa']

  useEffect(() => {
    if (!inView) return
    targets.forEach((target, i) => {
      let current = 0
      const step = target / 60
      const timer = setInterval(() => {
        current = Math.min(current + step, target)
        setCounts(prev => { const n = [...prev]; n[i] = Math.floor(current); return n })
        if (current >= target) clearInterval(timer)
      }, 25)
    })
  }, [inView])

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 }}
      style={{ background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 24, padding: 36, display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 24 }}>
      <div style={{ gridColumn: '1/-1', marginBottom: 8 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#00d4aa', marginBottom: 8 }}>📊 Our Numbers</div>
        <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 22, fontWeight: 800 }}>Results That Speak</h3>
      </div>
      {targets.map((_, i) => (
        <div key={i} style={{ textAlign: 'center', padding: '16px', background: 'var(--bg3)', borderRadius: 14, border: `1px solid ${colors[i]}22` }}>
          <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 36, fontWeight: 800, background: `linear-gradient(135deg,${colors[i]},${colors[(i+1)%4]})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>
            {counts[i]}{i === 0 ? '+' : i === 1 ? '%' : i === 2 ? 'x' : '+'}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 600, marginTop: 4 }}>{labels[i]}</div>
        </div>
      ))}
    </motion.div>
  )
}

export default function AnimatedAd() {
  return (
    <section style={{ padding: '0 24px 100px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }} className="ad-grid">
          <AdCard delay={0} grad="linear-gradient(135deg,#ff6b00,#ff4d6d)" icon="🤖" title="Launch Your AI Chatbot" sub="Handle 100+ customer queries automatically. Never miss a lead again." cta="Build My Bot" stats={[{val:'80%',label:'Less Support'},{val:'24/7',label:'Active'},{val:'3x',label:'More Leads'}]} />
          <AdCard delay={0.1} grad="linear-gradient(135deg,#ffb800,#00d4aa)" icon="🌐" title="Get a Website That Sells" sub="Mobile-first, SEO-ready, blazing fast. Delivered in 7–14 days." cta="Start Now" stats={[{val:'95+',label:'PageSpeed'},{val:'220%',label:'More Leads'},{val:'14d',label:'Delivery'}]} />
          <CounterAd />
        </div>
      </div>
      <style>{`@media(max-width:1024px){.ad-grid{grid-template-columns:1fr 1fr!important}}@media(max-width:640px){.ad-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
