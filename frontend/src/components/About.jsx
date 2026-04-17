import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="about" style={{ padding: '80px 0', background: 'var(--bg2)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }} className="about-grid">
          {/* Left - Company Info */}
          <motion.div ref={ref} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              About us
            </div>

            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 400, marginBottom: 20, lineHeight: 1.2 }}>
              Building the future with AI and innovation
            </h2>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16 }}>
              Nexaura IT Solutions is an IT services and consulting company focused on building AI-powered software, scalable backend systems, and intelligent automation solutions.
            </p>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 16 }}>
              We help startups and businesses streamline operations, improve efficiency, and build reliable digital products using modern technologies.
            </p>

            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7, marginBottom: 32 }}>
              We are committed to delivering scalable, high-performance solutions that drive real business growth.
            </p>

            {/* Core Values */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12, marginBottom: 32 }}>
              {[
                { icon: '🎯', title: 'Mission-Driven', desc: 'Focused on delivering real business value' },
                { icon: '⚡', title: 'Fast Delivery', desc: 'Quick turnaround without compromising quality' },
                { icon: '🔒', title: 'Reliable', desc: 'Production-grade code that scales' },
                { icon: '🤝', title: 'Client-First', desc: 'Your success is our priority' }
              ].map((value, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 + i * 0.05 }}
                  className="card" style={{ padding: 16, transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{value.icon}</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 4 }}>{value.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{value.desc}</div>
                </motion.div>
              ))}
            </div>

            <a href="#contact" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: 15 }}>
              Start your project
            </a>
          </motion.div>

          {/* Right - Expertise Areas */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
            <div className="card" style={{ padding: 32 }}>
              <h3 style={{ fontSize: 20, fontWeight: 500, marginBottom: 24 }}>
                Our Expertise
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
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
                  <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.05 }}
                    style={{ display: 'flex', gap: 12, padding: 12, background: 'var(--bg2)', borderRadius: 8, border: '1px solid var(--border)', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateX(4px)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateX(0)' }}>
                    <div style={{ width: 40, height: 40, background: 'var(--bg)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                      {expertise.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)', marginBottom: 2 }}>{expertise.title}</div>
                      <div style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.5 }}>{expertise.desc}</div>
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
