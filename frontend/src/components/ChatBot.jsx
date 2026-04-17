import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sendChatMessage } from '../utils/api'

const SESSION_ID = 'session_' + Math.random().toString(36).slice(2)

const QUICK_REPLIES = ['💰 Pricing', '🛠️ Services', '📞 Contact', '⏱️ Timeline']

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState([{ role: 'bot', text: "Hi! 👋 I'm Nexaura's AI assistant. I can help with services, pricing, or connect you with Prashant. What can I help you with?" }])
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
      let reply = "Thanks for reaching out! Please contact Prashant at +91 7991 666 248"
      
      if (lower.includes('price') || lower.includes('pricing')) {
        reply = "Our pricing:\n\nWebsite: from ₹12,000\nAI Chatbot: from ₹10,000\nCustom Software: from ₹40,000\nMobile App: from ₹35,000\n\nWant a custom quote?"
      } else if (lower.includes('service')) {
        reply = "We offer:\n\nAI Chatbot Development\nCustom Software\nWebsite Development\nMobile Apps\nUI/UX Design\nAI Automation\n\nWhich interests you?"
      } else if (lower.includes('contact')) {
        reply = "Contact:\n\nPhone: +91 7991 666 248\nEmail: prashant.trivedi07991@gmail.com\nWhatsApp: wa.me/917991666248"
      } else if (lower.includes('time')) {
        reply = "Timelines:\n\nWebsite: 7-14 days\nChatbot: 5-10 days\nSoftware: 3-8 weeks\nMobile App: 4-8 weeks"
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
