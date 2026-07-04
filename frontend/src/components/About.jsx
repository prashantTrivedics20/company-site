import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" style={{ padding: '80px 0', background: 'var(--bg2)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }} className="about-grid">
          {/* Left - Company Info */}
          <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
              About us
            </div>

            <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 500, marginBottom: 16, lineHeight: 1.2 }}>
              Building the future with AI and innovation
            </h2>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>
              Nexaura IT Solutions is an IT services and consulting company focused on building AI-powered software, scalable backend systems, and intelligent automation solutions.
            </p>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 12 }}>
              We help startups and businesses streamline operations, improve efficiency, and build reliable digital products using modern technologies.
            </p>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 28 }}>
              We are committed to delivering scalable, high-performance solutions that drive real business growth.
            </p>

            {/* Core Values */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 28 }}>
              {[
                { icon: '🎯', title: 'Mission-Driven', desc: 'Focused on delivering real business value' },
                { icon: '⚡', title: 'Fast Delivery', desc: 'Quick turnaround without compromising quality' },
                { icon: '🔒', title: 'Reliable', desc: 'Production-grade code that scales' },
                { icon: '🤝', title: 'Client-First', desc: 'Your success is our priority' }
              ].map((value, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.1 + i * 0.03, duration: 0.3 }}
                  className="card" style={{ padding: 16, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                  <div style={{ fontSize: 20, marginBottom: 8 }}>{value.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 4 }}>{value.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.4 }}>{value.desc}</div>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary" style={{ fontSize: 14 }}>
              Start your project
            </a>
          </motion.div>

          {/* Right - Expertise Areas */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 }}>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 20 }}>
                Our Expertise
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  {
                    icon: '🔧',
                    title: 'Backend Development',
                    desc: 'Scalable APIs with Node.js, Express, Python, and FastAPI'
                  },
                  {
                    icon: '🏗️',
                    title: 'API Architecture',
                    desc: 'RESTful APIs, microservices, and third-party integrations'
                  },
                  {
                    icon: '🤖',
                    title: 'AI Integration',
                    desc: 'LangChain, LangGraph, GPT-4, and intelligent automation'
                  },
                  {
                    icon: '⚙️',
                    title: 'Workflow Automation',
                    desc: 'Streamline operations and reduce manual tasks by 50%'
                  },
                  {
                    icon: '🌐',
                    title: 'Web Application Development',
                    desc: 'Modern React, Next.js, and TypeScript applications'
                  }
                ].map((expertise, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 8 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.15 + i * 0.03, duration: 0.3 }}
                    style={{ display: 'flex', gap: 12, padding: 12, background: 'var(--bg2)', borderRadius: 8, border: '1px solid var(--border)', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'default' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}>
                    <div style={{ width: 36, height: 36, background: 'var(--bg)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>
                      {expertise.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 2 }}>{expertise.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.4 }}>{expertise.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media(max-width:1024px){
          .about-grid{grid-template-columns:1fr!important}
        }
      `}</style>
    </section>
  )
}
