import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sendChatMessage } from '../utils/api'

const SESSION_ID = 'session_' + Math.random().toString(36).slice(2)
const QUICK_REPLIES = ['Pricing', 'Services', 'Contact', 'Timeline']

const fallback = (msg) => {
  const lower = msg.toLowerCase()
  if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost'))
    return 'Our pricing:\n\nCustom Software: from ₹40,000\nAI Integration: from ₹20,000\nRAG Systems: from ₹45,000\nWeb Application: from ₹35,000\n\nAll projects start with a free written proposal — use the contact form to get a quote.'
  if (lower.includes('service') || lower.includes('what do you'))
    return 'We build:\n\nCustom Software Development\nAI & Generative AI systems\nWeb Applications\nBackend & API development\nBusiness Process Automation\nCloud & Infrastructure\n\nSee the Services section for full details.'
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('email') || lower.includes('phone'))
    return 'You can reach us via:\n\nEmail: nexaaurait@gmail.com\nPhone: +91 7991 666 248\nLinkedIn: linkedin.com/company/114344571\n\nOr use the contact form — we respond within 24 hours.'
  if (lower.includes('time') || lower.includes('how long') || lower.includes('timeline'))
    return 'Typical timelines:\n\nSimple web app: 2–3 weeks\nAI integration: 1–3 weeks\nCustom software MVP: 4–8 weeks\nFull product: 8–16 weeks\n\nFinal estimates are given in the written proposal.'
  if (lower.includes('ai') || lower.includes('rag') || lower.includes('chatbot') || lower.includes('agent'))
    return 'We build production-grade AI systems — RAG knowledge bases, LangGraph agents, LLM-powered features, and AI assistants.\n\nShare your use case via the contact form and we\'ll assess it.'
  return "Thanks for your message. Use the contact form on this page and we'll respond within 24 hours."
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([
    { role: 'bot', text: "Hi! 👋 I'm the Nexaura assistant. Ask me about our services, pricing, or timelines." },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight
  }, [msgs])

  const send = async (text) => {
    const msg = (text || input).trim()
    if (!msg || loading) return
    setInput('')
    setMsgs(m => [...m, { role: 'user', text: msg }])
    setLoading(true)
    try {
      const res = await sendChatMessage(msg, SESSION_ID)
      setMsgs(m => [...m, { role: 'bot', text: String(res.data.reply) }])
    } catch {
      setMsgs(m => [...m, { role: 'bot', text: fallback(msg) }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 1000,
          width: 52, height: 52,
          background: 'var(--primary)',
          border: 'none', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 22, cursor: 'pointer',
          boxShadow: '0 4px 16px rgba(26,115,232,0.35)',
          color: '#fff',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.08)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(26,115,232,0.45)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(26,115,232,0.35)' }}
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Chat assistant"
            style={{
              position: 'fixed', bottom: 88, right: 24, zIndex: 999,
              width: 360, maxWidth: 'calc(100vw - 32px)',
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 14, overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              display: 'flex', flexDirection: 'column',
            }}
          >
            {/* Header */}
            <div style={{
              background: 'var(--primary)',
              padding: '14px 18px',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16,
              }}>💬</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14, color: '#fff' }}>Nexaura Assistant</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)', display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4ade80', display: 'inline-block' }} />
                  Online
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={bodyRef}
              style={{
                flex: 1, padding: 14,
                display: 'flex', flexDirection: 'column', gap: 10,
                overflowY: 'auto', maxHeight: 300,
                background: 'var(--bg2)',
              }}
            >
              {msgs.map((m, i) => (
                <div key={i} style={{
                  display: 'flex',
                  flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
                  gap: 8,
                }}>
                  <div style={{
                    padding: '10px 13px', borderRadius: 12,
                    fontSize: 13, lineHeight: 1.55,
                    maxWidth: '82%',
                    whiteSpace: 'pre-wrap', wordBreak: 'break-word',
                    background: m.role === 'bot' ? 'var(--card)' : 'var(--primary)',
                    color: m.role === 'bot' ? 'var(--text)' : '#fff',
                    border: m.role === 'bot' ? '1px solid var(--border)' : 'none',
                    boxShadow: m.role === 'bot' ? 'var(--shadow-sm)' : 'none',
                  }}>
                    {m.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div style={{
                  padding: '10px 13px', borderRadius: 12,
                  background: 'var(--card)', border: '1px solid var(--border)',
                  fontSize: 13, color: 'var(--text3)',
                  width: 60, display: 'flex', gap: 4, alignItems: 'center',
                }}>
                  <span style={{ animation: 'pulse 1s infinite 0s' }}>•</span>
                  <span style={{ animation: 'pulse 1s infinite 0.2s' }}>•</span>
                  <span style={{ animation: 'pulse 1s infinite 0.4s' }}>•</span>
                </div>
              )}
            </div>

            {/* Quick replies */}
            <div style={{
              padding: '8px 12px',
              display: 'flex', gap: 6, flexWrap: 'wrap',
              borderTop: '1px solid var(--border)',
              background: 'var(--card)',
            }}>
              {QUICK_REPLIES.map(r => (
                <button
                  key={r}
                  onClick={() => send(r)}
                  style={{
                    fontSize: 11, fontWeight: 500,
                    padding: '4px 11px',
                    background: 'var(--bg2)',
                    border: '1px solid var(--border)',
                    borderRadius: 100,
                    cursor: 'pointer', color: 'var(--text2)',
                    transition: 'all 0.15s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)' }}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Input */}
            <div style={{
              display: 'flex', gap: 8, padding: '10px 12px',
              borderTop: '1px solid var(--border)',
              background: 'var(--card)',
            }}>
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
                placeholder="Type a message…"
                aria-label="Chat message"
                style={{
                  flex: 1,
                  background: 'var(--bg2)',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '9px 12px',
                  color: 'var(--text)',
                  fontSize: 13, outline: 'none',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary)'}
                onBlur={e => e.target.style.borderColor = 'var(--border)'}
              />
              <button
                onClick={() => send()}
                disabled={loading || !input.trim()}
                aria-label="Send message"
                style={{
                  padding: '9px 14px',
                  background: 'var(--primary)',
                  color: '#fff', border: 'none', borderRadius: 8,
                  cursor: loading || !input.trim() ? 'not-allowed' : 'pointer',
                  fontSize: 16, opacity: loading || !input.trim() ? 0.5 : 1,
                  transition: 'opacity 0.15s',
                }}
              >
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
