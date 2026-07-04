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
    }
  ]

  return (
    <section style={{ padding: '100px 24px', background: 'var(--bg)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section Header */}
        <motion.div 
          ref={ref} 
          initial={{ opacity: 0, y: 30 }} 
          animate={inView ? { opacity: 1, y: 0 } : {}} 
          style={{ marginBottom: 56, textAlign: 'center' }}
        >
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: 8, 
            background: 'rgba(255,107,0,0.08)', 
            border: '1px solid rgba(255,107,0,0.2)', 
            padding: '6px 16px', 
            borderRadius: 100, 
            fontSize: 11, 
            fontWeight: 700, 
            letterSpacing: 2, 
            textTransform: 'uppercase', 
            color: '#ff6b00', 
            marginBottom: 16 
          }}>
            <span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%' }} /> 
            Industries We Serve
          </div>
          
          <h2 style={{ 
            fontFamily: "'Space Grotesk',sans-serif", 
            fontSize: 'clamp(28px,4vw,46px)', 
            fontWeight: 800, 
            marginBottom: 16 
          }}>
            Solutions <span style={{ 
              background: 'linear-gradient(135deg,#ff6b00,#ffb800)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent', 
              backgroundClip: 'text'
            }}>Across Industries</span>
          </h2>
          
          <p style={{ 
            fontSize: 16, 
            color: 'var(--text2)', 
            maxWidth: 640, 
            margin: '0 auto', 
            lineHeight: 1.75 
          }}>
            We deliver tailored solutions for diverse sectors, each designed to solve real-world challenges and drive business growth.
          </p>
        </motion.div>

        {/* Industries Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: 24 
        }} className="industries-grid">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.1 }}
              style={{
                background: 'var(--card)',
                border: '1px solid var(--b1)',
                borderRadius: 16,
                overflow: 'hidden',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(255,107,0,0.4)'
                e.currentTarget.style.transform = 'translateY(-8px)'
                e.currentTarget.style.boxShadow = '0 12px 48px rgba(255,107,0,0.15)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--b1)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              {/* Image Container */}
              <div style={{ 
                position: 'relative', 
                height: 220, 
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1a1a1c, #2a2a2c)'
              }}>
                <img 
                  src={industry.image} 
                  alt={industry.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.3s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  onError={(e) => {
                    // Fallback gradient if image not found
                    e.currentTarget.style.display = 'none'
                    e.currentTarget.parentElement.style.background = 'linear-gradient(135deg, #ff6b00, #ffb800)'
                  }}
                />
                
                {/* Overlay Gradient */}
                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '60%',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
                }} />
                
                {/* Industry Name on Image */}
                <h3 style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 20,
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: 28,
                  fontWeight: 800,
                  color: 'white',
                  margin: 0,
                  textShadow: '0 2px 8px rgba(0,0,0,0.5)'
                }}>
                  {industry.name}
                </h3>
              </div>

              {/* Content */}
              <div style={{ padding: 24 }}>
                <p style={{ 
                  fontSize: 14, 
                  color: 'var(--text2)', 
                  lineHeight: 1.6,
                  margin: 0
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
          }
        }
      `}</style>
    </section>
  )
}
