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
      toast.success('Message sent! We\'ll contact you within 24 hours.')
      // Also open WhatsApp
      const text = `Hi Prashant! I found you on Nexaura Tech.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Service:* ${form.service}\n*Budget:* ${form.budget || 'Not specified'}\n*Message:* ${form.message || 'N/A'}`
      window.open(`https://wa.me/917991666248?text=${encodeURIComponent(text)}`, '_blank')
      setForm({ name: '', phone: '', email: '', service: '', budget: '', message: '' })
    } catch {
      // Fallback: just open WhatsApp
      const text = `Hi Prashant! I found you on Nexaura Tech.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email}\n*Service:* ${form.service}\n*Budget:* ${form.budget || 'Not specified'}\n*Message:* ${form.message || 'N/A'}`
      window.open(`https://wa.me/917991666248?text=${encodeURIComponent(text)}`, '_blank')
      toast.success('Opening WhatsApp with your details!')
    } finally {
      setLoading(false)
    }
  }

  const inputStyle = { background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 4, padding: '10px 12px', color: 'var(--text)', fontSize: 14, fontFamily: 'inherit', outline: 'none', width: '100%', transition: 'border-color 0.2s, box-shadow 0.2s' }

  return (
    <section id="contact" style={{ padding: '80px 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 48, alignItems: 'start' }} className="contact-grid">
          <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              Let's build together
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 36px)', fontWeight: 500, marginBottom: 12, lineHeight: 1.2 }}>
              Ready to start your project?
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 28 }}>Tell us about your idea and we'll get back within 24 hours with a free proposal and consultation.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 28 }}>
              {[
                { icon: '📞', label: 'Call Us', val: '+91 7991 666 248', href: 'tel:+917991666248' },
                { icon: '📧', label: 'Email Us', val: 'prashant.trivedi07991@gmail.com', href: 'mailto:prashant.trivedi07991@gmail.com' },
                { icon: '💬', label: 'WhatsApp', val: 'Chat Instantly', href: 'https://wa.me/917991666248' },
              ].map(c => (
                <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="card"
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 14, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}>
                  <div style={{ width: 40, height: 40, background: 'var(--bg2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{c.icon}</div>
                  <div><span style={{ fontSize: 12, color: 'var(--text3)', display: 'block' }}>{c.label}</span><strong style={{ fontSize: 14, fontWeight: 500 }}>{c.val}</strong></div>
                </a>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              {[['💼','https://www.linkedin.com/in/prashant-trivedi-66956b219/'],['📸','#'],['🐦','#'],['💻','#']].map(([ic, href]) => (
                <a key={ic} href={href} target="_blank" rel="noreferrer" style={{ width: 36, height: 36, background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}>{ic}</a>
              ))}
            </div>
          </motion.div>

          <motion.form onSubmit={submit} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1, duration: 0.3 }}
            className="card" style={{ padding: 32 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="cf-row">
              {[['name','Full Name','Your full name','text'],['phone','Phone Number','+91 XXXXX','tel']].map(([id,label,ph,type]) => (
                <div key={id}>
                  <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>{label}</label>
                  <input id={id} type={type} placeholder={ph} value={form[id]} onChange={handle} required style={inputStyle}
                    onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(26, 115, 232, 0.1)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }} />
                </div>
              ))}
            </div>
            {[['email','Email Address','your@email.com','email']].map(([id,label,ph,type]) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>{label}</label>
                <input id={id} type={type} placeholder={ph} value={form[id]} onChange={handle} required style={inputStyle}
                  onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(26, 115, 232, 0.1)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }} />
              </div>
            ))}
            {[['service','Service Needed',['','AI Chatbot Development','Custom Software Development','Website Development','Mobile App Development','UI/UX Design','AI Automation']],
              ['budget','Budget Range',['','Under $500','$500–$1,000','$1,000–$3,000','$3,000–$10,000','$10,000+']]].map(([id,label,opts]) => (
              <div key={id} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>{label}</label>
                <select id={id} value={form[id]} onChange={handle} required={id === 'service'} style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(26, 115, 232, 0.1)' }}
                  onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}>
                  {opts.map((o, i) => <option key={i} value={o} style={{ background: 'var(--bg)' }}>{o || `Select ${label.toLowerCase()}...`}</option>)}
                </select>
              </div>
            ))}
            <div style={{ marginBottom: 20 }}>
              <label style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Project Details</label>
              <textarea id="message" rows={4} placeholder="Tell us about your project, goals, and timeline..." value={form.message} onChange={handle} style={{ ...inputStyle, resize: 'vertical' }}
                onFocus={e => { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(26, 115, 232, 0.1)' }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }} />
            </div>
            <button type="submit" disabled={loading} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 14, opacity: loading ? 0.6 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>
              {loading ? 'Sending...' : 'Send Message'}
            </button>
            <p style={{ textAlign: 'center', fontSize: 12, color: 'var(--text3)', marginTop: 12 }}>We'll respond within 24 hours</p>
          </motion.form>
        </div>
      </div>
      <style>{`@media(max-width:900px){.contact-grid{grid-template-columns:1fr!important;gap:32px!important}.cf-row{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
