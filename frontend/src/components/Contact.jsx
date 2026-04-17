import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import toast from 'react-hot-toast'
import { submitContact } from '../utils/api'

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', budget: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handle = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await submitContact(form)
      toast.success('Message sent! We\'ll contact you within 24 hours. 🚀')
      // Also open WhatsApp
      const text = `Hi Prashant! I found you on Nexaura Tech.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Service:* ${form.service}\n*Budget:* ${form.budget || 'Not specified'}\n*Message:* ${form.message || 'N/A'}`
      window.open(`https://wa.me/917991666248?text=${encodeURIComponent(text)}`, '_blank')
      setForm({ name: '', phone: '', email: '', service: '', budget: '', message: '' })
    } catch {
      // Fallback: just open WhatsApp
      const text = `Hi Prashant! I found you on Nexaura Tech.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Service:* ${form.service}\n*Budget:* ${form.budget || 'Not specified'}\n*Message:* ${form.message || 'N/A'}`
      window.open(`https://wa.me/917991666248?text=${encodeURIComponent(text)}`, '_blank')
      toast.success('Opening WhatsApp with your details! 💬')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = { background: 'var(--bg3)', border: '1px solid var(--b1)', borderRadius: 10, padding: '12px 16px', color: 'var(--text)', fontSize: 14, fontFamily: 'inherit', outline: 'none', width: '100%', transition: 'border-color 0.2s, box-shadow 0.2s' }

  return (
    <section id="contact" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 64, alignItems: 'start' }} className="contact-grid">
          <motion.div ref={ref} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#ff6b00', marginBottom: 16 }}>
              <span style={{ width: 6, height: 6, background: '#ff6b00', borderRadius: '50%' }} /> Let's Build Together
            </div>
            <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, marginBottom: 16 }}>
              Ready to Start Your <span style={{ background: 'linear-gradient(135deg,#ff6b00,#ffb800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Project?</span>
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.75, marginBottom: 36 }}>Tell us about your idea and we'll get back within 24 hours with a free proposal and consultation.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              {[
                { icon: '📞', label: 'Call Us', val: '+91 7991 666 248', href: 'tel:+917991666248', color: '#ff6b00' },
                { icon: '📧', label: 'Email Us', val: 'prashant.trivedi07991@gmail.com', href: 'mailto:prashant.trivedi07991@gmail.com', color: '#ffb800' },
                { icon: '💬', label: 'WhatsApp', val: 'Chat Instantly', href: 'https://wa.me/917991666248', color: '#25d366' },
              ].map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                  style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '16px 20px', background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 14, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = c.color + '44'; e.currentTarget.style.transform = 'translateX(4px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'translateX(0)' }}>
                  <div style={{ width: 44, height: 44, background: c.color + '18', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{c.icon}</div>
                  <div><span style={{ fontSize: 12, color: 'var(--text3)', display: 'block' }}>{c.label}</span><strong style={{ fontSize: 14, fontWeight: 600 }}>{c.val}</strong></div>
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              {[['💼','https://www.linkedin.com/in/prashant-trivedi-66956b219/'],['📸','#'],['🐦','#'],['💻','#']].map(([ic, href]) => (
                <a key={ic} href={href} target="_blank" rel="noreferrer" style={{ width: 40, height: 40, background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,107,0,0.4)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'translateY(0)' }}>{ic}</a>
              ))}
            </div>
          </motion.div>

          <motion.form onSubmit={submit} initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }}
            style={{ background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 20, padding: 40 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="cf-row">
              {[['name','Full Name *','Your full name','text'],['phone','Phone Number *','+1 or +91 XXXXX','tel']].map(([id,label,ph,type]) => (
                <div key={id}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 8 }}>{label}</label>
                  <input id={id} type={type} placeholder={ph} value={form[id]} onChange={handle} required style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = '#ff6b00'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,0,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.boxShadow = 'none' }} />
                </div>
              ))}
            </div>
            {[['email','Email Address *','your@email.com','email']].map(([id,label,ph,type]) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 8 }}>{label}</label>
                <input id={id} type={type} placeholder={ph} value={form[id]} onChange={handle} required style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = '#ff6b00'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,0,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.boxShadow = 'none' }} />
              </div>
            ))}
            {[['service','Service Needed *',['','AI Chatbot Development','Custom Software Development','Website Development','Mobile App Development','UI/UX Design','AI Automation']],
              ['budget','Budget Range',['','Under $500','$500–$1,000','$1,000–$3,000','$3,000–$10,000','$10,000+']]].map(([id,label,opts]) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 8 }}>{label}</label>
                <select id={id} value={form[id]} onChange={handle} required={id === 'service'} style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => { e.target.style.borderColor = '#ff6b00'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,0,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.boxShadow = 'none' }}>
                  {opts.map((o, i) => <option key={i} value={o} style={{ background: 'var(--bg3)' }}>{o || `Select ${label.replace(' *','').toLowerCase()}...`}</option>)}
                </select>
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text2)', display: 'block', marginBottom: 8 }}>Project Details</label>
              <textarea id="message" rows={4} placeholder="Tell us about your project, goals, and timeline..." value={form.message} onChange={handle} style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => { e.target.style.borderColor = '#ff6b00'; e.target.style.boxShadow = '0 0 0 3px rgba(255,107,0,0.1)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--b1)'; e.target.style.boxShadow = 'none' }} />
            </div>
            <button type="submit" disabled={loading} style={{ width: '100%', background: 'linear-gradient(135deg,#ff6b00,#ffb800)', color: '#fff', padding: '15px', borderRadius: 12, fontWeight: 700, fontSize: 16, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: '0 8px 28px rgba(255,107,0,0.35)', transition: 'all 0.2s', opacity: loading ? 0.7 : 1 }}>
              {loading ? '⏳ Sending...' : <><i className="fa-brands fa-whatsapp" /> Send via WhatsApp</>}
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text3)', marginTop: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>🔒 Your info is safe. Opens WhatsApp with details pre-filled.</p>
          </motion.form>
        </div>
      </div>
      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important;gap:40px!important}.cf-row{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
