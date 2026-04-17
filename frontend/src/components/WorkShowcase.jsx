import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const tabs = [
  { id: 'chatbot', label: '🤖 AI Chatbot', color: '#ff6b00' },
  { id: 'web', label: '🌐 Web Dev', color: '#ffb800' },
  { id: 'software', label: '💻 Software', color: '#00d4aa' },
  { id: 'mobile', label: '📱 Mobile App', color: '#00d4aa' },
]

function ChatbotDemo() {
  const [msgs, setMsgs] = useState([{ role: 'bot', text: "Hi! 👋 I'm Nexaura's AI. Ask me anything!" }])
  const [input, setInput] = useState('')
  const replies = {
    'pricing': 'Our AI chatbots start at ₹10,000. Smart AI Bot at ₹20,000 includes WhatsApp integration + CRM sync. Enterprise from ₹45,000. 💰',
    'services': 'We offer: 🤖 AI Chatbots, 💻 Custom Software, 🌐 Websites, 📱 Mobile Apps, 🎨 UI/UX, ⚙️ AI Automation.',
    'contact': 'Reach Prashant at 📞 +91 7991 666 248 or 📧 prashant.trivedi07991@gmail.com',
    'default': "Great question! Let me connect you with Prashant. You can also fill the contact form below for a free consultation. 🚀"
  }
  const send = () => {
    if (!input.trim()) return
    const userMsg = input
    setMsgs(m => [...m, { role: 'user', text: userMsg }])
    setInput('')
    setTimeout(() => {
      const key = Object.keys(replies).find(k => userMsg.toLowerCase().includes(k)) || 'default'
      setMsgs(m => [...m, { role: 'bot', text: replies[key] }])
    }, 800)
  }
  return (
    <div style={{ background: 'var(--card)', border: '1px solid rgba(255,107,0,0.25)', borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ background: 'var(--card2)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--b1)' }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginLeft: 8 }}>🤖 Nexaura AI — Live Demo</span>
        <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: '#00d4aa', display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%', animation: 'blink 1.5s infinite' }} />ONLINE</span>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10, height: 260, overflowY: 'auto' }}>
        {msgs.map((m, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: m.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start', gap: 8 }}>
            {m.role === 'bot' && <span style={{ fontSize: 16, flexShrink: 0, marginTop: 2 }}>🤖</span>}
            <span style={{ 
              padding: '9px 13px', 
              borderRadius: 12, 
              fontSize: '13px', 
              lineHeight: 1.5, 
              maxWidth: '80%', 
              background: m.role === 'bot' ? 'var(--card2)' : 'linear-gradient(135deg,#ff6b00,#ffb800)', 
              color: m.role === 'bot' ? 'var(--text)' : '#fff',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
              fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Color Emoji", sans-serif'
            }}>{m.text}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '10px 14px', borderTop: '1px solid var(--b1)' }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Try: pricing, services, contact..." style={{ flex: 1, background: 'var(--bg3)', border: '1px solid var(--b1)', borderRadius: 8, padding: '8px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'inherit' }} />
        <button onClick={send} style={{ background: 'linear-gradient(135deg,#ff6b00,#ffb800)', border: 'none', borderRadius: 8, padding: '8px 16px', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 700 }}>Send</button>
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '8px 14px 12px', flexWrap: 'wrap' }}>
        {['pricing','services','contact'].map(c => (
          <button key={c} onClick={() => { setInput(c); }} style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', color: '#ff6b00', fontSize: 12, fontWeight: 600, padding: '4px 12px', borderRadius: 100, cursor: 'pointer' }}>💬 {c}</button>
        ))}
      </div>
    </div>
  )
}

function WebDemo() {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid rgba(255,184,0,0.25)', borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ background: 'var(--card2)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--b1)' }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginLeft: 8 }}>🌐 nexauratech.com — Preview</span>
        <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: '#00d4aa' }}>⚡ 98</span>
      </div>
      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'var(--bg3)', borderRadius: 10, padding: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ width: 80, height: 8, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', borderRadius: 4 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            {[60,50,55].map((w,i) => <div key={i} style={{ width: w, height: 6, background: 'var(--b1)', borderRadius: 3 }} />)}
            <div style={{ width: 60, height: 22, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', borderRadius: 6 }} />
          </div>
        </div>
        <div style={{ background: 'var(--bg3)', borderRadius: 10, padding: 16 }}>
          <div style={{ width: '75%', height: 12, background: 'linear-gradient(90deg,var(--card2),rgba(255,107,0,0.3),var(--card2))', backgroundSize: '200% 100%', borderRadius: 6, marginBottom: 8, animation: 'shimmer 2s infinite' }} />
          <div style={{ width: '55%', height: 8, background: 'var(--card2)', borderRadius: 4, marginBottom: 12 }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 90, height: 28, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', borderRadius: 14 }} />
            <div style={{ width: 90, height: 28, border: '1px solid rgba(255,107,0,0.3)', borderRadius: 14 }} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
          {['#ff6b00','#ffb800','#00d4aa'].map((c,i) => (
            <div key={i} style={{ background: 'var(--bg3)', borderRadius: 10, padding: 12, border: `1px solid ${c}22` }}>
              <div style={{ width: 28, height: 28, background: c + '22', borderRadius: 8, marginBottom: 8 }} />
              <div style={{ width: '80%', height: 6, background: 'var(--card2)', borderRadius: 3, marginBottom: 5 }} />
              <div style={{ width: '60%', height: 5, background: 'var(--card2)', borderRadius: 3 }} />
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 20 }}>
          {[['98','Performance','#00d4aa'],['95','SEO','#ffb800'],['97','Best Practices','#ff4d6d']].map(([v,l,c]) => (
            <div key={l} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: c }}>{v}</div>
              <div style={{ fontSize: 10, color: 'var(--text3)', fontWeight: 600 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}`}</style>
    </div>
  )
}

function SoftwareDemo() {
  const [activeRoute, setActiveRoute] = useState(0)
  const routes = [{ m: 'GET', p: '/users', c: '#00d4aa' }, { m: 'POST', p: '/orders', c: '#ffb800' }, { m: 'PUT', p: '/update', c: '#ffb800' }, { m: 'DEL', p: '/remove', c: '#ff4d6d' }]
  const code = `// Response: 200 OK\n{\n  "status": "success",\n  "data": [\n    { "id": 1, "name": "Alex" },\n    { "id": 2, "name": "Sarah" }\n  ],\n  "total": 1284,\n  "latency": "42ms"\n}`
  return (
    <div style={{ background: 'var(--card)', border: '1px solid rgba(0,212,170,0.25)', borderRadius: 16, overflow: 'hidden' }}>
      <div style={{ background: 'var(--card2)', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: '1px solid var(--b1)' }}>
        {['#ff5f57','#febc2e','#28c840'].map(c => <span key={c} style={{ width: 10, height: 10, borderRadius: '50%', background: c }} />)}
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text2)', marginLeft: 8 }}>💻 Nexaura API Dashboard</span>
        <span style={{ marginLeft: 'auto', fontSize: 10, fontWeight: 700, color: '#00d4aa', display: 'flex', alignItems: 'center', gap: 4 }}><span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%', animation: 'blink 1.5s infinite' }} />RUNNING</span>
      </div>
      <div style={{ display: 'flex', height: 320 }}>
        <div style={{ width: 120, background: 'var(--bg3)', borderRight: '1px solid var(--b1)', padding: '10px 0', display: 'flex', flexDirection: 'column', gap: 2 }}>
          {routes.map((r, i) => (
            <div key={i} onClick={() => setActiveRoute(i)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 10px', cursor: 'pointer', background: activeRoute === i ? 'rgba(255,107,0,0.1)' : 'transparent', transition: 'background 0.2s' }}>
              <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 5px', borderRadius: 3, background: r.c + '22', color: r.c }}>{r.m}</span>
              <span style={{ fontSize: 11, color: 'var(--text2)' }}>{r.p}</span>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, padding: 12, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bg3)', borderRadius: 6, padding: '7px 10px' }}>
            <span style={{ fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 3, background: '#00d4aa22', color: '#00d4aa' }}>{routes[activeRoute].m}</span>
            <span style={{ flex: 1, fontSize: 11, color: 'var(--text2)', fontFamily: 'monospace', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>https://api.nexaura.tech/v1{routes[activeRoute].p}</span>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 4, background: '#00d4aa22', color: '#00d4aa' }}>200 OK</span>
          </div>
          <pre style={{ flex: 1, background: 'var(--bg3)', borderRadius: 8, padding: 10, fontSize: 11, color: '#00d4aa', fontFamily: "'JetBrains Mono',monospace", lineHeight: 1.6, overflow: 'auto', margin: 0 }}>{code}</pre>
          <div style={{ display: 'flex', gap: 8 }}>
            {[['⚡','42ms','Response'],['🔒','JWT','Auth'],['🗄️','PG','Database'],['📈','1.2k','Req/min']].map(([ic,v,l]) => (
              <div key={l} style={{ flex: 1, background: 'var(--bg3)', borderRadius: 8, padding: '8px 6px', textAlign: 'center' }}>
                <div style={{ fontSize: 12 }}>{ic}</div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text)' }}>{v}</div>
                <div style={{ fontSize: 9, color: 'var(--text3)' }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileDemo() {
  return (
    <div style={{ background: 'var(--card)', border: '1px solid rgba(0,212,170,0.25)', borderRadius: 16, overflow: 'hidden', padding: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
      <div style={{ width: 160, background: 'var(--bg3)', borderRadius: 28, border: '2px solid rgba(0,212,170,0.3)', overflow: 'hidden', boxShadow: '0 16px 48px rgba(0,0,0,0.4)' }}>
        <div style={{ width: 50, height: 14, background: 'var(--bg3)', borderRadius: '0 0 10px 10px', margin: '0 auto', border: '2px solid rgba(0,212,170,0.3)', borderTop: 'none' }} />
        <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 9, fontWeight: 700 }}>Good morning, Alex 👋</span>
            <div style={{ width: 22, height: 22, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700, color: '#fff' }}>A</div>
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {[['$12,450','Revenue','#ff6b00'],['1,284','Users','#00d4aa']].map(([v,l,c]) => (
              <div key={l} style={{ flex: 1, background: c + '18', border: `1px solid ${c}30`, borderRadius: 8, padding: 7 }}>
                <div style={{ fontSize: 9, fontWeight: 800, color: 'var(--text)' }}>{v}</div>
                <div style={{ fontSize: 7, color: 'var(--text3)' }}>{l}</div>
                <div style={{ fontSize: 7, fontWeight: 700, color: '#00d4aa' }}>↑ 24%</div>
              </div>
            ))}
          </div>
          <div style={{ background: 'var(--card2)', borderRadius: 8, padding: 8 }}>
            <div style={{ fontSize: 8, fontWeight: 600, color: 'var(--text2)', marginBottom: 6 }}>Weekly Sales</div>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 40 }}>
              {[45,70,55,90,75,60,40].map((h,i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: i === 3 ? 'linear-gradient(135deg,#ff6b00,#ffb800)' : 'rgba(255,107,0,0.25)', borderRadius: '2px 2px 0 0' }} />
              ))}
            </div>
          </div>
          <div style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', borderRadius: 6, padding: '5px 7px', display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 9 }}>🔔</span>
            <span style={{ fontSize: 8, color: 'var(--text2)', flex: 1 }}>New order — $340</span>
            <span style={{ fontSize: 7, color: 'var(--text3)' }}>now</span>
          </div>
        </div>
        <div style={{ width: 40, height: 3, background: 'var(--b1)', borderRadius: 2, margin: '6px auto 8px' }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {[['🤖','React Native'],['🍎','iOS Ready'],['🤖','Android Ready'],['⚡','60fps Smooth']].map(([ic,l]) => (
          <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--card2)', border: '1px solid var(--b1)', borderRadius: 10, padding: '10px 14px', fontSize: 13, fontWeight: 600, color: 'var(--text2)' }}>
            <span>{ic}</span>{l}
          </div>
        ))}
      </div>
    </div>
  )
}

const panels = { chatbot: <ChatbotDemo />, web: <WebDemo />, software: <SoftwareDemo />, mobile: <MobileDemo /> }
const infos = {
  chatbot: { tag: 'AI Chatbot', title: 'AI That Handles 100+ Queries Automatically', desc: 'See our live AI chatbot in action. Type a message and watch it respond intelligently — capturing leads, answering FAQs, and booking appointments 24/7.', points: ['80% reduction in support tickets','24/7 lead capture automation','WhatsApp + website integration'], cta: 'Build My Chatbot' },
  web: { tag: 'Web Development', title: 'Websites Built to Rank & Convert', desc: 'We build mobile-first, SEO-optimized websites that load in under 2 seconds and turn visitors into customers from day one.', points: ['Google PageSpeed 95+ guaranteed','220% average lead increase','Delivered in 7–14 days'], cta: 'Build My Website' },
  software: { tag: 'Custom Software', title: 'Enterprise Software That Scales', desc: 'From CRMs to SaaS platforms — we engineer software with Node.js, React, PostgreSQL, Redis, and Kafka that handles millions of requests.', points: ['Microservices architecture','JWT secured APIs','Redis queue processing'], cta: 'Start My Project' },
  mobile: { tag: 'Mobile App', title: 'Cross-Platform Apps for Android & iOS', desc: 'Beautiful, fast mobile apps using React Native that work seamlessly on both platforms with a single codebase.', points: ['Single codebase, both platforms','App Store & Play Store publishing','Push notifications & analytics'], cta: 'Build My App' },
}

export default function WorkShowcase() {
  const [active, setActive] = useState('chatbot')
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const info = infos[active]
  const tabColors = { chatbot: '#ff6b00', web: '#ffb800', software: '#00d4aa', mobile: '#00d4aa' }

  return (
    <section id="work" style={{ padding: '100px 24px', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 48 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#00d4aa', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%' }} /> Live Demos
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800, marginBottom: 16 }}>
            Watch How We <span style={{ background: 'linear-gradient(135deg,#ffb800,#00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Transform</span> Businesses
          </h2>
        </motion.div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setActive(t.id)} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 22px', borderRadius: 100, fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s', background: active === t.id ? `linear-gradient(135deg,${t.color},${t.color}aa)` : 'var(--card)', border: active === t.id ? 'none' : '1px solid var(--b1)', color: active === t.id ? '#fff' : 'var(--text2)', boxShadow: active === t.id ? `0 4px 20px ${t.color}40` : 'none' }}>
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          <AnimatePresence mode="wait">
            <motion.div key={active + 'info'} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
              <div style={{ display: 'inline-block', background: `rgba(${active === 'chatbot' ? '255,107,0' : active === 'web' ? '255,184,0' : active === 'software' ? '0,212,170' : '0,212,170'},0.12)`, color: tabColors[active], fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', padding: '5px 14px', borderRadius: 100, marginBottom: 16 }}>{info.tag}</div>
              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(24px, 4vw, 36px)', fontWeight: 800, marginBottom: 16, lineHeight: 1.2 }}>{info.title}</h3>
              <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 24 }}>{info.desc}</p>
            </motion.div>
          </AnimatePresence>

          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 48, alignItems: 'start' }} className="work-grid">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.4 }}>
                {panels[active]}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div key={active + 'features'} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                <div>
                  <h4 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16, color: 'var(--text)' }}>Key Features</h4>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {info.points.map(p => (
                      <li key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 15, color: 'var(--text2)', lineHeight: 1.6 }}>
                        <span style={{ color: tabColors[active], fontSize: 18, flexShrink: 0 }}>✓</span>
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10, background: `linear-gradient(135deg,${tabColors[active]},${tabColors[active]}aa)`, color: '#fff', padding: '14px 32px', borderRadius: 100, fontWeight: 700, fontSize: 15, boxShadow: `0 8px 24px ${tabColors[active]}40`, transition: 'transform 0.2s', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  {info.cta} <i className="fa-solid fa-arrow-right" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:1024px){.work-grid{grid-template-columns:1fr!important;gap:32px!important}}`}</style>
    </section>
  )
}
