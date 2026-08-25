import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import toast from 'react-hot-toast'
import { submitContact } from '../utils/api'

const WA_NUMBER  = '917991666248'
const WA_MESSAGE = encodeURIComponent("Hi! I found Nexaura IT Solutions and I'd like to discuss a project.")
const WA_LINK    = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`

const inputStyle = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  padding: '10px 14px',
  color: 'var(--text)',
  fontSize: 14,
  fontFamily: 'inherit',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.18s, box-shadow 0.18s',
}

const contactDetails = [
  {
    icon: '📧',
    label: 'Email',
    value: 'nexaaurait@gmail.com',
    href: 'mailto:nexaaurait@gmail.com',
    accent: '#1a73e8',
  },
  {
    icon: '📞',
    label: 'Phone',
    value: '+91 7991 666 248',
    href: 'tel:+917991666248',
    accent: '#1a73e8',
  },
  {
    // WhatsApp — green brand color
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    label: 'WhatsApp',
    value: 'Chat instantly on WhatsApp',
    href: WA_LINK,
    accent: '#25d366',
    whatsapp: true,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'Nexaura IT Solutions',
    href: 'https://www.linkedin.com/company/114344571/',
    accent: '#0a66c2',
  },
  {
    icon: '📍',
    label: 'Location',
    value: 'India — working with clients globally',
    href: null,
    accent: '#1a73e8',
  },
]

export default function Contact() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })
  const [form, setForm] = useState({
    name: '', email: '', company: '', service: '', budget: '', message: '',
  })
  const [loading, setLoading] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})

  const handle = e => {
    setForm(f => ({ ...f, [e.target.id]: e.target.value }))
    // Clear field error on change
    if (fieldErrors[e.target.id]) setFieldErrors(fe => ({ ...fe, [e.target.id]: null }))
  }

  const buildWaText = () => {
    const lines = [
      `Hi! I found Nexaura IT Solutions and I'd like to discuss a project.`,
      ``,
      `*Name:* ${form.name || '—'}`,
      `*Email:* ${form.email || '—'}`,
      form.company ? `*Company:* ${form.company}` : null,
      form.service ? `*Project type:* ${form.service}` : null,
      form.budget  ? `*Budget:* ${form.budget}` : null,
      form.message ? `*Details:* ${form.message}` : null,
    ].filter(Boolean).join('\n')
    return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines)}`
  }

  const validate = () => {
    const errs = {}
    if (!form.name.trim())                  errs.name    = 'Required'
    if (!form.email.trim())                 errs.email   = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email'
    if (!form.service)                      errs.service = 'Please select a type'
    if (form.message.trim().length < 10)    errs.message = 'Must be at least 10 characters'
    setFieldErrors(errs)
    if (Object.keys(errs).length > 0) {
      toast.error('Please fill in all required fields correctly.')
      return false
    }
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setLoading(true)
    try {
      await submitContact(form)
      toast.success("Message sent — we'll get back to you within 24 hours.")
      setForm({ name: '', email: '', company: '', service: '', budget: '', message: '' })
      setFieldErrors({})
    } catch (apiErr) {
      const serverMsg = apiErr?.response?.data?.errors?.[0]?.msg
        || apiErr?.response?.data?.error
        || null

      if (serverMsg) {
        toast.error(serverMsg)
      } else {
        const waUrl = buildWaText()
        toast(
          (t) => (
            <span style={{ fontSize: 13, lineHeight: 1.5 }}>
              Couldn't reach server.{' '}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#25d366', fontWeight: 700 }}
                onClick={() => toast.dismiss(t.id)}
              >
                Send via WhatsApp →
              </a>
            </span>
          ),
          { duration: 10000 }
        )
      }
    } finally {
      setLoading(false)
    }
  }

  const fieldStyle = (id) => ({
    ...inputStyle,
    borderColor: fieldErrors[id] ? '#ea4335' : 'var(--border)',
    boxShadow: fieldErrors[id] ? '0 0 0 3px rgba(234,67,53,0.1)' : 'none',
  })

  const errMsg = (id) => fieldErrors[id]
    ? <span style={{ fontSize: 11, color: '#ea4335', marginTop: 4, display: 'block' }}>{fieldErrors[id]}</span>
    : null

  return (
    <>
      {/* ── Floating WhatsApp button ── */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        style={{
          position: 'fixed',
          bottom: 92,          /* sits above ChatBot toggle */
          right: 24,
          zIndex: 999,
          width: 52, height: 52,
          borderRadius: '50%',
          background: '#25d366',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 4px 16px rgba(37,211,102,0.4)',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          color: '#fff',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform  = 'scale(1.1)'
          e.currentTarget.style.boxShadow  = '0 6px 24px rgba(37,211,102,0.55)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform  = 'scale(1)'
          e.currentTarget.style.boxShadow  = '0 4px 16px rgba(37,211,102,0.4)'
        }}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>

      {/* ── Contact section ── */}
      <section id="contact" style={{ padding: '96px 0', background: 'var(--bg)' }}>
        <div className="container">
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 64, alignItems: 'start' }}
            className="contact-grid"
          >

            {/* ── Left ── */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.38 }}
            >
              <span className="section-label">Get in touch</span>
              <h2 style={{ fontSize: 'clamp(26px, 4vw, 38px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
                Tell us about your project
              </h2>
              <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 32 }}>
                Share the problem you're trying to solve and we'll respond within 24 hours
                with an initial assessment and next steps.
              </p>

              {/* Contact detail cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 32 }}>
                {contactDetails.map(c => (
                  c.href ? (
                    <a
                      key={c.label}
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card"
                      style={{
                        display: 'flex', alignItems: 'center', gap: 14,
                        padding: '13px 16px',
                        transition: 'all 0.18s ease', textDecoration: 'none',
                        borderLeft: c.whatsapp ? '3px solid #25d366' : undefined,
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.borderColor   = c.accent
                        e.currentTarget.style.boxShadow     = 'var(--shadow-sm)'
                        e.currentTarget.style.transform     = 'translateX(3px)'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.borderColor   = c.whatsapp ? '#25d366' : 'var(--border)'
                        e.currentTarget.style.boxShadow     = 'none'
                        e.currentTarget.style.transform     = 'translateX(0)'
                      }}
                    >
                      <div style={{
                        width: 38, height: 38,
                        background: c.whatsapp ? 'rgba(37,211,102,0.1)' : 'var(--primary-light)',
                        borderRadius: 8,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: 18, flexShrink: 0,
                        color: c.whatsapp ? '#25d366' : 'inherit',
                      }}>
                        {c.icon}
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: 'var(--text3)', display: 'block', marginBottom: 1, fontWeight: 500 }}>
                          {c.label}
                        </span>
                        <strong style={{
                          fontSize: 13, fontWeight: 600,
                          color: c.whatsapp ? '#25d366' : 'var(--text)',
                        }}>
                          {c.value}
                        </strong>
                      </div>
                      {c.whatsapp && (
                        <span style={{
                          marginLeft: 'auto', fontSize: 10, fontWeight: 700,
                          color: '#25d366', background: 'rgba(37,211,102,0.1)',
                          padding: '3px 8px', borderRadius: 100,
                          display: 'flex', alignItems: 'center', gap: 4,
                          flexShrink: 0,
                        }}>
                          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#25d366', animation: 'pulse 2s infinite' }} />
                          Online
                        </span>
                      )}
                    </a>
                  ) : (
                    <div
                      key={c.label}
                      className="card"
                      style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '13px 16px' }}
                    >
                      <div style={{
                        width: 38, height: 38, background: 'var(--primary-light)',
                        borderRadius: 8, display: 'flex', alignItems: 'center',
                        justifyContent: 'center', fontSize: 18, flexShrink: 0,
                      }}>
                        {c.icon}
                      </div>
                      <div>
                        <span style={{ fontSize: 11, color: 'var(--text3)', display: 'block', marginBottom: 1, fontWeight: 500 }}>
                          {c.label}
                        </span>
                        <strong style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>
                          {c.value}
                        </strong>
                      </div>
                    </div>
                  )
                ))}
              </div>

              {/* Process steps */}
              <div style={{
                padding: '18px 20px',
                background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10,
              }}>
                <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', marginBottom: 10 }}>
                  What happens after you submit
                </p>
                {[
                  'We review your message and understand the requirement',
                  'We respond within 24 hours with initial thoughts',
                  'We schedule a discovery call if the project is a good fit',
                  'You receive a written proposal with scope and pricing',
                ].map((step, i) => (
                  <div key={i} style={{ display: 'flex', gap: 10, fontSize: 13, color: 'var(--text2)', marginBottom: i < 3 ? 7 : 0 }}>
                    <span style={{ color: 'var(--primary)', fontWeight: 700, flexShrink: 0, minWidth: 14 }}>{i + 1}.</span>
                    {step}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── Right: form ── */}
            <motion.form
              onSubmit={submit}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.38 }}
              className="card"
              style={{ padding: 32 }}
              aria-label="Project inquiry form"
              noValidate
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="cf-row">
                <div>
                  <label htmlFor="name" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                    Full Name <span style={{ color: '#ea4335' }}>*</span>
                  </label>
                  <input
                    id="name" type="text" placeholder="Your full name"
                    value={form.name} onChange={handle} required
                    style={fieldStyle('name')}
                    autoComplete="name"
                  />
                  {errMsg('name')}
                </div>
                <div>
                  <label htmlFor="email" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                    Work Email <span style={{ color: '#ea4335' }}>*</span>
                  </label>
                  <input
                    id="email" type="email" placeholder="you@company.com"
                    value={form.email} onChange={handle} required
                    style={fieldStyle('email')}
                    autoComplete="email"
                  />
                  {errMsg('email')}
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label htmlFor="company" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                  Company / Organisation
                </label>
                <input
                  id="company" type="text" placeholder="Your company name (optional)"
                  value={form.company} onChange={handle}
                  style={inputStyle}
                  autoComplete="organization"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }} className="cf-row">
                <div>
                  <label htmlFor="service" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                    Project Type <span style={{ color: '#ea4335' }}>*</span>
                  </label>
                  <select
                    id="service" value={form.service} onChange={handle} required
                    style={{ ...fieldStyle('service'), cursor: 'pointer' }}
                  >
                    <option value="">Select...</option>
                    <option value="Custom Software Development">Custom Software Development</option>
                    <option value="AI / Generative AI">AI / Generative AI</option>
                    <option value="Web Application">Web Application</option>
                    <option value="Backend & API">Backend & API</option>
                    <option value="Business Automation">Business Automation</option>
                    <option value="Cloud & Infrastructure">Cloud & Infrastructure</option>
                    <option value="Other / Not sure yet">Other / Not sure yet</option>
                  </select>
                  {errMsg('service')}
                </div>
                <div>
                  <label htmlFor="budget" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                    Budget Range
                  </label>
                  <select
                    id="budget" value={form.budget} onChange={handle}
                    style={{ ...inputStyle, cursor: 'pointer' }}
                  >
                    <option value="">Prefer not to say</option>
                    <option value="Under ₹25,000">Under ₹25,000</option>
                    <option value="₹25,000 – ₹75,000">₹25,000 – ₹75,000</option>
                    <option value="₹75,000 – ₹2,00,000">₹75,000 – ₹2,00,000</option>
                    <option value="₹2,00,000+">₹2,00,000+</option>
                    <option value="To be discussed">To be discussed</option>
                  </select>
                </div>
              </div>

              <div style={{ marginBottom: 20 }}>
                <label htmlFor="message" style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', display: 'block', marginBottom: 6 }}>
                  Project Description <span style={{ color: '#ea4335' }}>*</span>
                </label>
                <textarea
                  id="message" rows={5}
                  placeholder="Describe the problem you're trying to solve, any existing systems involved, and your timeline..."
                  value={form.message} onChange={handle} required
                  style={{ ...fieldStyle('message'), resize: 'vertical', lineHeight: 1.6 }}
                />
                {errMsg('message')}
              </div>

              {/* Primary submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary"
                style={{
                  width: '100%', justifyContent: 'center',
                  fontSize: 15, fontWeight: 600, padding: '13px',
                  opacity: loading ? 0.65 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  marginBottom: 12,
                }}
              >
                {loading ? 'Sending…' : 'Send Project Inquiry'}
              </button>

              {/* WhatsApp alternative */}
              <a
                href={buildWaText()}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
                  width: '100%', padding: '11px',
                  background: 'rgba(37,211,102,0.08)',
                  border: '1.5px solid rgba(37,211,102,0.35)',
                  borderRadius: 7,
                  fontSize: 14, fontWeight: 600, color: '#1a9e4a',
                  transition: 'all 0.18s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background   = 'rgba(37,211,102,0.14)'
                  e.currentTarget.style.borderColor  = '#25d366'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background   = 'rgba(37,211,102,0.08)'
                  e.currentTarget.style.borderColor  = 'rgba(37,211,102,0.35)'
                }}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Or send via WhatsApp
              </a>

              <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--text3)', marginTop: 10 }}>
                We respond to all inquiries within 24 hours.
              </p>
            </motion.form>
          </div>
        </div>

        <style>{`
          @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
          @media (max-width: 900px) {
            .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
            .cf-row        { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>
    </>
  )
}
