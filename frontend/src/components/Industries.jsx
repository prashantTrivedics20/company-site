import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function Industries() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  const industries = [
    {
      name: 'Telecom',
      image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=600&fit=crop',
      description: 'Connect the world with cutting-edge telecommunication solutions'
    },
    {
      name: 'Healthcare',
      image: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop',
      description: 'Transform patient care with innovative healthcare technology'
    },
    {
      name: 'E-Commerce',
      image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=600&fit=crop',
      description: 'Build seamless shopping experiences that actually operates'
    },
    {
      name: 'Entertainment',
      image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&h=600&fit=crop',
      description: 'Create engaging entertainment platforms for modern audiences'
    },
    {
      name: 'Finance',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=600&fit=crop',
      description: 'Secure financial solutions with advanced security features'
    },
    {
      name: 'AI Automation',
      image: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800&h=600&fit=crop',
      description: 'Intelligent automation powered by AI to streamline workflows and boost efficiency'
    },
    {
      name: 'Agentic AI',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop',
      description: 'Autonomous AI agents that make decisions and take actions to achieve business goals'
    },
    {
      name: 'EdTech',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
      description: 'Transform education with AI-powered learning platforms and smart solutions'
    }
  ]

  return (
    <section style={{ padding: '80px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section Header - Clean & Professional */}
        <motion.div 
          ref={ref} 
          initial={{ opacity: 0, y: 20 }} 
          animate={inView ? { opacity: 1, y: 0 } : {}} 
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48, textAlign: 'center' }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: 8, 
            background: 'var(--bg2)', 
            padding: '6px 16px', 
            borderRadius: 100, 
            fontSize: 12, 
            fontWeight: 500, 
            color: 'var(--text2)', 
            marginBottom: 16,
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            <span style={{ width: 6, height: 6, background: 'var(--primary)', borderRadius: '50%' }} /> 
            Industries We Serve
          </div>
          
          <h2 style={{ 
            fontSize: 'clamp(32px, 4vw, 48px)', 
            fontWeight: 400, 
            marginBottom: 16,
            color: 'var(--text)',
            letterSpacing: '-0.5px'
          }}>
            Solutions <span style={{ fontWeight: 700, color: 'var(--primary)' }}>Across Industries</span>
          </h2>
          
          <p style={{ 
            fontSize: 18, 
            color: 'var(--text2)', 
            maxWidth: 640, 
            margin: '0 auto', 
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            We deliver tailored solutions for diverse sectors, each designed to solve real-world challenges and drive business growth.
          </p>
        </motion.div>

        {/* Industries Grid - Clean Cards */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', 
          gap: 20 
        }} className="industries-grid">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                overflow: 'hidden',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = 'var(--shadow-md)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Image Container */}
              <div style={{ 
                position: 'relative', 
                height: 200, 
                overflow: 'hidden',
                background: 'var(--bg2)'
              }}>
                <img 
                  src={industry.image} 
                  alt={industry.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))'
                  }}
                />
                
                {/* Subtle Overlay */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '50%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
                  pointerEvents: 'none'
                }} />
                
                {/* Industry Name on Image */}
                <h3 style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 16,
                  fontSize: 24,
                  fontWeight: 600,
                  color: 'white',
                  margin: 0,
                  textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                  letterSpacing: '-0.3px'
                }}>
                  {industry.name}
                </h3>
              </div>

              {/* Content */}
              <div style={{ padding: 20 }}>
                <p style={{ 
                  fontSize: 14, 
                  color: 'var(--text2)', 
                  lineHeight: 1.5,
                  margin: 0,
                  fontWeight: 400
                }}>
                  {industry.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width: 768px) {
          .industries-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section>
  )
}
