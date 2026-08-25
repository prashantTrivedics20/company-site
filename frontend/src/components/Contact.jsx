import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import toast from 'react-hot-toast'
import { submitContact } from '../utils/api'

/* ── Constants ────────────────────────────────────────────────────── */
const WA_NUMBER  = '917991666248'
const WA_LINK    = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hi! I found Nexaura IT Solutions and I'd like to discuss a project.")}`
const EMPTY_FORM = { name: '', email: '', company: '', service: '', budget: '', timeline: '', message: '' }

const WA_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
)

const contactDetails = [
  { icon: '📧', label: 'Email',     value: 'nexaaurait@gmail.com',        href: 'mailto:nexaaurait@gmail.com',                  accent: '#1a73e8' },
  { icon: '📞', label: 'Phone',     value: '+91 7991 666 248',            href: 'tel:+917991666248',                            accent: '#1a73e8' },
  { icon: WA_ICON, label: 'WhatsApp', value: 'Chat instantly on WhatsApp', href: WA_LINK, accent: '#25d366', whatsapp: true },
  { icon: '💼', label: 'LinkedIn',  value: 'Nexaura IT Solutions',        href: 'https://www.linkedin.com/company/114344571/', accent: '#0a66c2' },
  { icon: '📍', label: 'Location',  value: 'India — working with clients globally', href: null, accent: '#1a73e8' },
]

const nextSteps = [
  'We review your message and understand the requirement',
  'We respond within 24 hours with an initial assessment',
  'We schedule a discovery call if the project is a fit',
  'You receive a written proposal with scope and pricing',
]

/* ── Styles ───────────────────────────────────────────────────────── */
const baseInput = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 7,
  padding: '10px 14px',
  color: 'var(--text)',
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.18s, box-shadow 0.18s',
}

const labelStyle = {
  fontSize: 13, fontWeight: 600, color: 'var(--text)',
  display: 'block', marginBottom: 6,
}

/* ── Component ────────────────────────────────────────────────────── */
export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })
  const [form, setForm]           = useState(EMPTY_FORM)
  const [loading, setLoading]     = useState(false)
  const [fieldErrors, setErrors]  = useState({})

  const handle = e => {
    setForm(f => ({ ...f, [e.target.id]: e.target.value }))
    if (fieldErrors[e.target.id]) setErrors(fe => ({ ...fe, [e.target.id]: null }))
  }

  const buildWaText = () => {
    const lines = [
      "Hi! I found Nexaura IT Solutions and I'd like to discuss a project.", '',
      `*Name:* ${form.name || '—'}`,
      `*Email:* ${form.email || '—'}`,
      form.company  ? `*Company:* ${form.company}`         : null,
      form.service  ? `*Project type:* ${form.service}`    : null,
      form.budget   ? `*Budget:* ${form.budget}`           : null,
      form.timeline ? `*Timeline:* ${form.timeline}`       : null,
      form.message  ? `*Details:* ${form.message}`         : null,
    ].filter(Boolean).join('\n')
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())                        errs.name    = 'Required'
    if (!form.email.trim())                       errs.email   = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email))   errs.email   = 'Enter a valid email'
    if (!form.service)                            errs.service = 'Please select a type'
    if (form.message.trim().length < 10)          errs.message = 'Minimum 10 characters'
    setErrors(errs)
    if (Object.keys(errs).length) { toast.error('Please fill in all required fields.'); return false }
    return true
  }

  const submit = async e => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await submitContact(form)
      toast.success("Message sent — we'll respond within 24 hours.")
      setForm(EMPTY_FORM)
      setErrors({})
    } catch (apiErr) {
      const msg = apiErr?.response?.data?.errors?.[0]?.msg || apiErr?.response?.data?.error
      if (msg) {
        toast.error(msg)
      } else {
        const waUrl = buildWaText()
        toast(t => (
          <span style={{ fontSize: 13, lineHeight: 1.5 }}>
            Couldn't reach server.{' '}
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              style={{ color: '#25d366', fontWeight: 700 }}
              onClick={() => toast.dismiss(t.id)}>
              Send via WhatsApp →
            </a>
          </span>
        ), { duration: 10000 })
      }
    } finally {
      setLoading(false)
    }
  }

  const fs = id => ({
    ...baseInput,
    borderColor: fieldErrors[id] ? '#ea4335' : 'var(--border)',
    boxShadow:   fieldErrors[id] ? '0 0 0 3px rgba(234,67,53,0.1)' : 'none',
  })
  const err = id => fieldErrors[id]
    ? <span style={{ fontSize: 11, color: '#ea4335', marginTop: 4, display: 'block' }}>{fieldErrors[id]}</span>
    : null

  const onFocus = e => { if (!fieldErrors[e.target.id]) { e.target.style.borderColor = 'var(--primary)'; e.target.style.boxShadow = '0 0 0 3px rgba(26,115,232,0.1)' } }
  const onBlur  = e => { if (!fieldErrors[e.target.id]) { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' } }

  return (
    <>
      {/* ── Floating WhatsApp ── */}
      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"
        style={{
          position: 'fixed', bottom: 92, right: 24, zIndex: 999,
          width: 52, height: 52, borderRadius: '50%', background: '#25d366',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(37,211,102,0.4)', color: '#fff',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.1)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,0.55)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)';   e.currentTarget.style.boxShadow = '0 4px 16px rgba(37,211,102,0.4)' }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="26" height="26" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* ── Section ── */}
      <section id="contact" style={{ padding: '96px 0', background: 'var(--bg2)' }}>
        <div className="container">

          {/* Header */}
          <motion.div ref={ref}
            initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.38 }}
            style={{ maxWidth: 640, marginBottom: 52 }}
          >
            <span className="section-label">Start a conversation</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Tell us about your project
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Describe the problem you need to solve — even if you don't have full requirements yet.
              We respond within 24 hours with an honest initial assessment.
            </p>
          </motion.div>

          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 56, alignItems: 'start' }}>

            {/* ── Left column ── */}
            <motion.div
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.38, delay: 0.05 }}
            >
              {/* Contact methods */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9, marginBottom: 28 }}>
                {contactDetails.map(c => (
                  c.href ? (
                    <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 13, padding: '12px 15px',
                        background: 'var(--card)', border: `1px solid ${c.whatsapp ? 'rgba(37,211,102,0.3)' : 'var(--border)'}`,
                        borderRadius: 10, textDecoration: 'none',
                        borderLeft: c.whatsapp ? '3px solid #25d366' : undefined,
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = c.accent; e.currentTarget.style.transform = 'translateX(3px)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = c.whatsapp ? 'rgba(37,211,102,0.3)' : 'var(--border)'; e.currentTarget.style.transform = 'translateX(0)'; e.currentTarget.style.boxShadow = 'none' }}
                    >
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: c.whatsapp ? 'rgba(37,211,102,0.1)' : 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0, color: c.whatsapp ? '#25d366' : 'inherit' }}>
                        {c.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <span style={{ fontSize: 10, color: 'var(--text3)', display: 'block', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 1 }}>{c.label}</span>
                        <strong style={{ fontSize: 13, fontWeight: 600, color: c.whatsapp ? '#25d366' : 'var(--text)' }}>{c.value}</strong>
                      </div>
                      {c.whatsapp && (
                        <span style={{ fontSize: 10, fontWeight: 700, color: '#25d366', background: 'rgba(37,211,102,0.1)', padding: '3px 8px', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#25d366', animation: 'ctaPulse 2s infinite' }} />
                          Online
                        </span>
                      )}
                    </a>
                  ) : (
                    <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '12px 15px', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{c.icon}</div>
                      <div>
                        <span style={{ fontSize: 10, color: 'var(--text3)', display: 'block', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: 1 }}>{c.label}</span>
                        <strong style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{c.value}</strong>
                      </div>
                    </div>
                  )
                ))}
              </div>

              {/* What happens next */}
              <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 12, padding: '20px 22px' }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 20, height: 20, borderRadius: '50%', background: 'var(--primary-light)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'var(--primary)', fontWeight: 800 }}>→</span>
                  What happens next
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {nextSteps.map((step, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text2)', alignItems: 'flex-start' }}>
                      <span style={{ width: 20, height: 20, borderRadius: '50%', background: `${i === 0 ? 'var(--primary)' : 'var(--bg3)'}`, color: `${i === 0 ? '#fff' : 'var(--text3)'}`, fontSize: 10, fontWeight: 800, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                      {step}
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34a853', flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 500 }}>We respond to all inquiries within 24 hours</span>
                </div>
              </div>
            </motion.div>

            {/* ── Right: premium consultation form ── */}
            <motion.form
              onSubmit={submit} noValidate aria-label="Project consultation form"
              initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.38, delay: 0.1 }}
              style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: '32px 32px 28px' }}
            >
              {/* Name + Email */}
              <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label htmlFor="name" style={labelStyle}>Full Name <span style={{ color: '#ea4335' }}>*</span></label>
                  <input id="name" type="text" placeholder="Your full name" value={form.name} onChange={handle} required style={fs('name')} onFocus={onFocus} onBlur={onBlur} autoComplete="name" />
                  {err('name')}
                </div>
                <div>
                  <label htmlFor="email" style={labelStyle}>Business Email <span style={{ color: '#ea4335' }}>*</span></label>
                  <input id="email" type="email" placeholder="you@company.com" value={form.email} onChange={handle} required style={fs('email')} onFocus={onFocus} onBlur={onBlur} autoComplete="email" />
                  {err('email')}
                </div>
              </div>

              {/* Company */}
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="company" style={labelStyle}>Company / Organisation</label>
                <input id="company" type="text" placeholder="Your company or startup name (optional)" value={form.company} onChange={handle} style={{ ...baseInput }} onFocus={onFocus} onBlur={onBlur} autoComplete="organization" />
              </div>

              {/* Service + Budget */}
              <div className="cf-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label htmlFor="service" style={labelStyle}>What do you need? <span style={{ color: '#ea4335' }}>*</span></label>
                  <select id="service" value={form.service} onChange={handle} required style={{ ...fs('service'), cursor: 'pointer' }} onFocus={onFocus} onBlur={onBlur}>
                    <option value="">Select...</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="AI / Generative AI">AI / Generative AI</option>
                    <option value="Web Application">Web Application</option>
                    <option value="Backend & API Development">Backend & API Development</option>
                    <option value="SaaS Platform">SaaS Platform</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                    <option value="Not sure yet — let's talk">Not sure yet — let's talk</option>
                  </select>
                  {err('service')}
                </div>
                <div>
                  <label htmlFor="budget" style={labelStyle}>Estimated Budget</label>
                  <select id="budget" value={form.budget} onChange={handle} style={{ ...baseInput, cursor: 'pointer' }} onFocus={onFocus} onBlur={onBlur}>
                    <option value="">Prefer not to say</option>
                    <option value="Under ₹25,000">Under ₹25,000</option>
                    <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
                    <option value="₹75,000 – ₹2,00,000">₹75,000 – ₹2,00,000</option>
                    <option value="₹2,00,000 – ₹5,00,000">₹2,00,000 – ₹5,00,000</option>
                    <option value="₹5,00,000+">₹5,00,000+</option>
                    <option value="To be discussed">To be discussed</option>
                  </select>
                </div>
              </div>

              {/* Timeline */}
              <div style={{ marginBottom: 16 }}>
                <label htmlFor="timeline" style={labelStyle}>Project Timeline</label>
                <select id="timeline" value={form.timeline} onChange={handle} style={{ ...baseInput, cursor: 'pointer' }} onFocus={onFocus} onBlur={onBlur}>
                  <option value="">When do you need this?</option>
                  <option value="ASAP / Immediately">ASAP / Immediately</option>
                  <option value="Within 1 month">Within 1 month</option>
                  <option value="1–3 months">1–3 months</option>
                  <option value="3–6 months">3–6 months</option>
                  <option value="6+ months / No rush">6+ months / No rush</option>
                  <option value="Flexible / Not decided">Flexible / Not decided</option>
                </select>
              </div>

              {/* Message */}
              <div style={{ marginBottom: 22 }}>
                <label htmlFor="message" style={labelStyle}>
                  Project Description <span style={{ color: '#ea4335' }}>*</span>
                  <span style={{ fontSize: 11, fontWeight: 400, color: 'var(--text3)', marginLeft: 6 }}>(What problem are you solving?)</span>
                </label>
                <textarea
                  id="message" rows={5}
                  placeholder="Describe the problem, what you want to build, any existing systems, and key requirements. The more context you give, the more useful our response will be."
                  value={form.message} onChange={handle} required
                  style={{ ...fs('message'), resize: 'vertical', lineHeight: 1.65 }}
                  onFocus={onFocus} onBlur={onBlur}
                />
                {err('message')}
              </div>

              {/* Primary CTA */}
              <button type="submit" disabled={loading} className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', fontSize: 15, fontWeight: 700, padding: '14px', opacity: loading ? 0.65 : 1, cursor: loading ? 'not-allowed' : 'pointer', marginBottom: 12, letterSpacing: '0.01em' }}
              >
                {loading ? 'Sending…' : 'Discuss Your Project →'}
              </button>

              {/* WhatsApp secondary */}
              <a href={buildWaText()} target="_blank" rel="noopener noreferrer"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, width: '100%', padding: '11px', background: 'rgba(37,211,102,0.07)', border: '1.5px solid rgba(37,211,102,0.3)', borderRadius: 8, fontSize: 14, fontWeight: 600, color: '#1a9e4a', transition: 'all 0.18s', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(37,211,102,0.13)'; e.currentTarget.style.borderColor = '#25d366' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(37,211,102,0.07)'; e.currentTarget.style.borderColor = 'rgba(37,211,102,0.3)' }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Or chat on WhatsApp
              </a>

              <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text3)', marginTop: 10 }}>
                We respond to every inquiry within 24 hours.
              </p>
            </motion.form>
          </div>
        </div>

        <style>{`
          @keyframes ctaPulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
          @media (max-width: 900px) {
            .contact-grid { grid-template-columns: 1fr !important; gap: 36px !important; }
            .cf-row        { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  )
}
