import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sendChatMessage } from '../utils/api'

const SESSION_ID = 'session_' + Math.random().toString(36).slice(2)

const QUICK_REPLIES = ['💰 Pricing', '🛠️ Services', '📞 Contact', '⏱️ Timeline']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ role: 'bot', text: "Hi! 👋 I'm the Nexaura assistant. I can answer questions about our services, pricing, or how to get started. What can I help you with?" }])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bodyRef = useRef(null)

  useEffect(() => { 
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight 
  }, [msgs])

  const send = async (text) => {
    const msg = text || input
    if (!msg.trim() || loading) return
    
    setInput('')
    setMsgs(m => [...m, { role: 'user', text: msg }])
    setLoading(true)
    
    try {
      const res = await sendChatMessage(msg, SESSION_ID)
      const reply = res.data.reply
      console.log('✅ AI Reply received:', reply)
      console.log('✅ Reply length:', reply?.length)
      console.log('✅ Reply type:', typeof reply)
      setMsgs(m => [...m, { role: 'bot', text: String(reply) }])
    } catch (error) {
      console.error('❌ Chat error:', error)
      // Fallback responses
      const lower = msg.toLowerCase()
      let reply = "Thanks for reaching out. Use the contact form on this page and we'll respond within 24 hours."
      
      if (lower.includes('price') || lower.includes('pricing') || lower.includes('cost')) {
        reply = "Our pricing:\n\nCustom Software: from ₹40,000\nAI Integration: from ₹20,000\nRAG Systems: from ₹45,000\nWeb Application: from ₹35,000\n\nAll projects start with a free written proposal. Use the contact form to get a quote."
      } else if (lower.includes('service') || lower.includes('what do you')) {
        reply = "We build:\n\nCustom Software Development\nAI & Generative AI systems\nWeb Applications\nBackend & API development\nBusiness Process Automation\nCloud & Infrastructure\n\nSee the Services section for full details."
      } else if (lower.includes('contact') || lower.includes('reach') || lower.includes('email')) {
        reply = "You can reach us via:\n\nEmail: nexaaurait@gmail.com\nPhone: +91 7991 666 248\nLinkedIn: linkedin.com/company/114344571\n\nOr use the contact form on this page — we respond within 24 hours."
      } else if (lower.includes('time') || lower.includes('how long') || lower.includes('timeline')) {
        reply = "Typical timelines:\n\nSimple web app: 2–3 weeks\nAI integration: 1–3 weeks\nCustom software MVP: 4–8 weeks\nFull product: 8–16 weeks\n\nTimelines depend on scope. We share detailed estimates in the proposal."
      } else if (lower.includes('ai') || lower.includes('rag') || lower.includes('chatbot')) {
        reply = "We build practical AI systems — RAG knowledge bases, LangGraph agents, LLM-powered features, and AI assistants. These are production-grade integrations, not demo bots.\n\nShare your use case via the contact form and we'll assess it."
      }
      
      console.log('✅ Using fallback reply:', reply)
      setMsgs(m => [...m, { role: 'bot', text: reply }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Toggle button */}
      <button 
        onClick={() => setOpen(!open)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 1000,
          width: '56px',
          height: '56px',
          background: '#1a73e8',
          border: 'none',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          cursor: 'pointer',
          boxShadow: '0 4px 12px rgba(26,115,232,0.3)',
          color: '#fff'
        }}
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat window */}
      {open && (
        <div style={{
          position: 'fixed',
          bottom: '88px',
          right: '24px',
          zIndex: 999,
          width: '360px',
          maxWidth: 'calc(100vw - 48px)',
          background: '#ffffff',
          border: '1px solid #dadce0',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          
          {/* Header */}
          <div style={{
            background: '#1a73e8',
            padding: '16px 20px',
            color: '#fff'
          }}>
            <div style={{ fontWeight: 600, fontSize: '14px' }}>Nexaura Assistant</div>
            <div style={{ fontSize: '11px', opacity: 0.9 }}>Online</div>
          </div>

          {/* Messages */}
          <div ref={bodyRef} style={{
            flex: 1,
            padding: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            overflowY: 'auto',
            maxHeight: '320px',
            background: '#f8f9fa'
          }}>
            {msgs.map((m, i) => (
              <div key={i} style={{
                display: 'flex',
                flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
                gap: '8px'
              }}>
                <div style={{
                  padding: '10px 14px',
                  borderRadius: '12px',
                  fontSize: '14px',
                  lineHeight: '1.5',
                  maxWidth: '80%',
                  whiteSpace: 'pre-wrap',
                  background: m.role === 'bot' ? '#ffffff' : '#1a73e8',
                  color: m.role === 'bot' ? '#202124' : '#ffffff',
                  border: m.role === 'bot' ? '1px solid #dadce0' : 'none',
                  fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Color Emoji", sans-serif',
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word'
                }}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ padding: '10px', color: '#5f6368', fontSize: '13px' }}>Typing...</div>
            )}
          </div>

          {/* Quick replies */}
          <div style={{
            padding: '8px 12px',
            display: 'flex',
            gap: '6px',
            flexWrap: 'wrap',
            borderTop: '1px solid #dadce0',
            background: '#ffffff'
          }}>
            {QUICK_REPLIES.map(r => (
              <button
                key={r}
                onClick={() => send(r.replace(/^[^\s]+\s/, ''))}
                style={{
                  fontSize: '11px',
                  padding: '4px 10px',
                  background: '#f8f9fa',
                  border: '1px solid #dadce0',
                  borderRadius: '16px',
                  cursor: 'pointer',
                  color: '#202124'
                }}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Input */}
          <div style={{
            display: 'flex',
            gap: '8px',
            padding: '12px',
            borderTop: '1px solid #dadce0',
            background: '#ffffff'
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Type a message..."
              style={{
                flex: 1,
                background: '#f8f9fa',
                border: '1px solid #dadce0',
                borderRadius: '8px',
                padding: '10px 12px',
                color: '#202124',
                fontSize: '13px',
                outline: 'none',
                fontFamily: 'system-ui, -apple-system, sans-serif'
              }}
            />
            <button
              onClick={() => send()}
              disabled={loading}
              style={{
                padding: '10px 16px',
                background: '#1a73e8',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                cursor: loading ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                opacity: loading ? 0.6 : 1
              }}
            >
              →
            </button>
          </div>
        </div>
      )}
    </>
  )
}
