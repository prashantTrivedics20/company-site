import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stacks = [
  { label: 'AI & Machine Learning', icon: '🧠', items: ['OpenAI GPT-4','LangChain','LangGraph','Generative AI','Hugging Face'] },
  { label: 'Backend', icon: '⚙️', items: ['Node.js','Express.js','TypeScript','Python','FastAPI','REST APIs'] },
  { label: 'Frontend', icon: '🎨', items: ['React.js','Next.js','TypeScript','Tailwind CSS','Material-UI'] },
  { label: 'Databases', icon: '🗄️', items: ['PostgreSQL','MySQL','MongoDB','Redis','AWS S3'] },
  { label: 'Cloud & DevOps', icon: '☁️', items: ['AWS','Docker','GitHub Actions','Apache Kafka','WebSocket'] },
  { label: 'Architecture', icon: '🏗️', items: ['Microservices','Event-Driven','API Gateway','Load Balancing','Agile'] },
]

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section id="tech" style={{ padding: '80px 0', background: 'var(--bg)' }}>
      <div className="container">
        <motion.div ref={ref} initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.3 }} style={{ maxWidth: 720, marginBottom: 40 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--primary)', marginBottom: 8, letterSpacing: '0.8px', textTransform: 'uppercase' }}>
            Technology stack
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 5vw, 40px)', fontWeight: 500, marginBottom: 12, lineHeight: 1.2 }}>
            Built with enterprise technologies
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.6 }}>
            Production-tested tools and frameworks used by leading tech companies worldwide.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16 }} className="tech-grid">
          {stacks.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.03, duration: 0.3 }}
              className="card" style={{ padding: 20, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, background: 'var(--bg2)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{s.icon}</div>
                <h4 style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{s.label}</h4>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {s.items.map(item => (
                  <span key={item} style={{ background: 'var(--bg2)', color: 'var(--text2)', fontSize: 12, fontWeight: 400, padding: '4px 8px', borderRadius: 4, transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'default' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--primary)'; e.currentTarget.style.color = '#fff' }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg2)'; e.currentTarget.style.color = 'var(--text2)' }}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:1024px){.tech-grid{grid-template-columns:repeat(2,1fr)!important}}@media(max-width:640px){.tech-grid{grid-template-columns:1fr!important}}`}</style>
    </section>
  )
}
