import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sendChatMessage } from '../utils/api'

const SESSION_ID = 'session_' + Math.random().toString(36).slice(2)

const QUICK_REPLIES = ['💰 Pricing', '🛠️ Services', '📞 Contact', '⏱️ Timeline', '🤖 AI Chatbot', '🌐 Website']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ role: 'bot', text: "Hi! 👋 I'm Nexaura's AI assistant. I can help with services, pricing, or connect you with Prashant. What can I help you with?" }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [unread, setUnread] = useState(1)
  const bodyRef = useRef(null)

  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight }, [msgs])
  useEffect(() => { if (open) setUnread(0) }, [open])

  const send = async (text) => {
    const msg = text || input
    if (!msg.trim() || loading) return
    setInput('')
    setMsgs(m => [...m, { role: 'user', text: msg }])
    setLoading(true)
    try {
      console.log('Sending message to backend:', msg)
      const res = await sendChatMessage(msg, SESSION_ID)
      console.log('Received response:', res.data)
      setMsgs(m => [...m, { role: 'bot', text: res.data.reply }])
      if (!open) setUnread(u => u + 1)
    } catch (error) {
      console.error('Chat error:', error)
      // Fallback local responses
      const lower = msg.toLowerCase()
      let reply = "Thanks for reaching out! 🚀 Please contact Prashant directly at +91 7991 666 248 or fill the contact form below."
      if (lower.includes('price') || lower.includes('cost') || lower.includes('pricing')) reply = "Our pricing:\n\n🌐 Website: from ₹12,000\n🤖 AI Chatbot: from ₹10,000\n💻 Custom Software: from ₹40,000\n📱 Mobile App: from ₹35,000\n\nWant a custom quote?"
      else if (lower.includes('service') || lower.includes('offer')) reply = "We offer:\n\n🤖 AI Chatbot Development\n💻 Custom Software\n🌐 Website Development\n📱 Mobile Apps\n🎨 UI/UX Design\n⚙️ AI Automation\n\nWhich interests you?"
      else if (lower.includes('contact') || lower.includes('call') || lower.includes('prashant')) reply = "📞 +91 7991 666 248\n📧 prashant.trivedi07991@gmail.com\n💬 wa.me/917991666248\n\nOr fill the contact form on this page!"
      else if (lower.includes('time') || lower.includes('long') || lower.includes('days')) reply = "⏱️ Timelines:\n\n🌐 Website: 7–14 days\n🤖 Chatbot: 5–10 days\n💻 Software: 3–8 weeks\n📱 Mobile App: 4–8 weeks"
      setMsgs(m => [...m, { role: 'bot', text: reply }])
      if (!open) setUnread(u => u + 1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button onClick={() => setOpen(o => !o)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000, width: 56, height: 56, background: open ? 'var(--card)' : 'var(--primary)', border: open ? '1px solid var(--border)' : 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, cursor: 'pointer', boxShadow: open ? 'var(--shadow-md)' : 'var(--shadow-lg)', color: '#fff', transition: 'all 0.2s' }}>
        {open ? '✕' : '💬'}
        {!open && unread > 0 && (
          <span style={{ position: 'absolute', top: -2, right: -2, width: 18, height: 18, background: 'var(--danger)', borderRadius: '50%', fontSize: 10, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{unread}</span>
        )}
      </motion.button>

      {/* WhatsApp float */}
      <motion.a href="https://wa.me/917991666248?text=Hi%20Prashant%2C%20I%20am%20interested%20in%20your%20services" target="_blank" rel="noreferrer"
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        style={{ position: 'fixed', bottom: 88, right: 24, zIndex: 1000, width: 48, height: 48, background: '#25d366', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: '#fff', boxShadow: '0 4px 12px rgba(37,211,102,0.3)', textDecoration: 'none', transition: 'all 0.2s' }}>
        <i className="fa-brands fa-whatsapp" />
      </motion.a>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }} transition={{ duration: 0.2 }}
            style={{ position: 'fixed', bottom: 88, right: 24, zIndex: 999, width: 360, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', boxShadow: 'var(--shadow-lg)', display: 'flex', flexDirection: 'column' }}>

            {/* Header */}
            <div style={{ background: 'var(--primary)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>💬</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>Nexaura Assistant</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  <span style={{ width: 6, height: 6, background: '#4ade80', borderRadius: '50%', animation: 'blink 2s infinite' }} /> 
                  Online
                </div>
              </div>
              <a href="https://wa.me/917991666248" target="_blank" rel="noreferrer" style={{ color: 'rgba(255,255,255,0.9)', fontSize: 18, textDecoration: 'none' }} title="Chat on WhatsApp">
                <i className="fa-brands fa-whatsapp" />
              </a>
            </div>

            {/* Messages */}
            <div ref={bodyRef} style={{ flex: 1, padding: 16, display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', maxHeight: 320, background: 'var(--bg)' }}>
              {msgs.map((m, i) => (
                <div key={i} style={{ display: 'flex', flexDirection: m.role === 'user' ? 'row-reverse' : 'row', alignItems: 'flex-start', gap: 8 }}>
                  {m.role === 'bot' && <span style={{ fontSize: 16, flexShrink: 0, marginTop: 2 }}>💬</span>}
                  <div style={{ padding: '10px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.5, maxWidth: '80%', whiteSpace: 'pre-line', background: m.role === 'bot' ? 'var(--card)' : 'var(--primary)', color: m.role === 'bot' ? 'var(--text)' : '#fff', border: m.role === 'bot' ? '1px solid var(--border)' : 'none', borderRadius: m.role === 'bot' ? '2px 12px 12px 12px' : '12px 2px 12px 12px' }}>{m.text}</div>
                </div>
              ))}
              {loading && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 16 }}>💬</span>
                  <div style={{ padding: '10px 14px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '2px 12px 12px 12px', display: 'flex', gap: 4 }}>
                    {[0,1,2].map(i => <span key={i} style={{ width: 6, height: 6, background: 'var(--text3)', borderRadius: '50%', animation: `dotpulse 1.4s ${i*0.2}s infinite` }} />)}
                  </div>
                </div>
              )}
            </div>

            {/* Quick replies */}
            <div style={{ padding: '8px 12px', display: 'flex', gap: 6, flexWrap: 'wrap', borderTop: '1px solid var(--border)', background: 'var(--bg)' }}>
              {QUICK_REPLIES.map(r => (
                <button key={r} onClick={() => send(r.replace(/^[^\s]+\s/, ''))} className="btn btn-secondary" style={{ fontSize: 11, padding: '4px 10px', height: 'auto' }}>
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{ display: 'flex', gap: 8, padding: '12px', borderTop: '1px solid var(--border)', background: 'var(--card)' }}>
              <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Type a message..." style={{ flex: 1, background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 12px', color: 'var(--text)', fontSize: 13, outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s' }}
                onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'} />
              <button onClick={() => send()} disabled={loading} className="btn btn-primary" style={{ padding: '10px 16px', fontSize: 14 }}>→</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
        @keyframes dotpulse{0%,80%,100%{transform:scale(0.6);opacity:0.4}40%{transform:scale(1);opacity:1}}
        @media(max-width:400px){div[style*="width: 360px"]{width:calc(100vw - 32px)!important;right:16px!important}}
      `}</style>
    </>
  )
}
