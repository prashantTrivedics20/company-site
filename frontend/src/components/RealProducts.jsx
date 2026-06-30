import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function RealProducts() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section style={{ padding: '100px 24px', background: 'var(--bg2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 56, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#ff6b00', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#00d4aa', borderRadius: '50%' }} /> Real Products in Production
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800, marginBottom: 16 }}>
            Products <span style={{ background: 'linear-gradient(135deg,#ff6b00,#ffb800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Customers Use Daily</span>
          </h2>
          <p style={{ fontSize: 16, color: 'var(--text2)', maxWidth: 640, margin: '0 auto', lineHeight: 1.75 }}>
            Not just demos — these are real products serving actual customers in production environments.
          </p>
        </motion.div>

        {/* QRDine - Featured Product */}
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} 
          style={{ background: 'var(--card)', border: '1px solid rgba(255,107,0,0.3)', borderRadius: 24, overflow: 'hidden', marginBottom: 40 }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, alignItems: 'center' }} className="product-grid">
            {/* Left - Product Info */}
            <div style={{ padding: 48 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)', color: '#00d4aa', fontSize: 12, fontWeight: 700, padding: '6px 14px', borderRadius: 100, marginBottom: 20 }}>
                <span style={{ width: 7, height: 7, background: '#00d4aa', borderRadius: '50%', animation: 'blink 2s infinite' }} /> LIVE IN PRODUCTION
              </div>

              <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 36, fontWeight: 800, marginBottom: 12 }}>
                QRDine
              </h3>
              
              <p style={{ fontSize: 18, color: '#ff6b00', fontWeight: 600, marginBottom: 20 }}>
                Digital Menu & Restaurant Management System
              </p>

              <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 16 }}>
                A contactless QR-based ordering system that revolutionizes the dining experience. Customers scan a QR code and order instantly — no app downloads required. Orders appear on the kitchen display in real-time, with smart analytics tracking everything from peak hours to bestsellers.
              </p>

              {/* Real Results */}
              <div style={{ background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)', borderRadius: 12, padding: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#ff6b00', marginBottom: 10 }}>Real Results:</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                  {[
                    { icon: '📈', text: '3x faster ordering' },
                    { icon: '📉', text: '50% fewer mistakes' },
                    { icon: '⚡', text: '30% higher turnover' },
                    { icon: '💰', text: 'Increased revenue' }
                  ].map(result => (
                    <div key={result.text} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 16 }}>{result.icon}</span>{result.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* Problems Solved */}
              <div style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)', borderRadius: 12, padding: 16, marginBottom: 24 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#00d4aa', marginBottom: 10 }}>Problems Solved:</div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    'Zero app downloads - works instantly via QR scan',
                    'Real-time kitchen display - orders appear immediately',
                    'Eliminated order mistakes & miscommunication',
                    'Smart analytics - track peak hours & bestsellers',
                    'Payment tracking - monitor online & counter payments',
                    'Customer ratings & feedback collection',
                    'Instant menu updates & special offers'
                  ].map(problem => (
                    <li key={problem} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'flex-start', gap: 8, lineHeight: 1.5 }}>
                      <span style={{ color: '#00d4aa', fontSize: 11, marginTop: 2 }}>✓</span>{problem}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Features */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Key Features:</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  {[
                    '📱 Zero App Downloads',
                    '🍽️ Real-Time Kitchen Display',
                    '📊 Smart Analytics Dashboard',
                    '💳 Payment Tracking',
                    '⭐ Customer Ratings',
                    '🔔 Real-time Notifications',
                    '🎯 Special Offers & Promos',
                    '📈 Peak Hours Analytics'
                  ].map(feature => (
                    <div key={feature} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ color: '#00d4aa', fontSize: 11 }}>✓</span>{feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div style={{ marginBottom: 28 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)', marginBottom: 12 }}>Tech Stack:</div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['React', 'Node.js', 'MongoDB', 'Socket.io', 'Redis', 'Tailwind CSS', 'RabbitMQ'].map(tech => (
                    <span key={tech} style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', color: '#ff6b00', fontSize: 12, fontWeight: 600, padding: '6px 12px', borderRadius: 100 }}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
                {[
                  { num: 'Live', label: 'In Production', color: '#00d4aa' },
                  { num: '5+', label: 'Restaurants', color: '#ff6b00' },
                  { num: '100+', label: 'Daily Orders', color: '#ffb800' }
                ].map(stat => (
                  <div key={stat.label} style={{ textAlign: 'center', background: 'var(--card2)', borderRadius: 12, padding: '12px 8px' }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: stat.color, fontFamily: "'Space Grotesk', sans-serif" }}>{stat.num}</div>
                    <div style={{ fontSize: 11, color: 'var(--text3)', fontWeight: 600 }}>{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <a href="https://restaurent-qrcode.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', color: '#fff', padding: '14px 28px', borderRadius: 100, fontWeight: 700, fontSize: 15, boxShadow: '0 8px 28px rgba(255,107,0,0.35)', transition: 'transform 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                  View Live Demo <i className="fa-solid fa-external-link" />
                </a>
                <a href="https://restaurent-qrcode.vercel.app/menu/6?restaurantId=jaymatadi" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'transparent', color: 'var(--text)', padding: '14px 28px', borderRadius: 100, fontWeight: 700, fontSize: 15, border: '2px solid var(--b1)', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = '#00d4aa'; e.currentTarget.style.color = '#00d4aa' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.color = 'var(--text)' }}>
                  Try as Customer <i className="fa-solid fa-user" />
                </a>
              </div>
              
              <div style={{ marginTop: 16, padding: '12px 16px', background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', borderRadius: 10 }}>
                <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>
                  <strong style={{ color: '#ffb800' }}>💡 Owner Dashboard:</strong> Email: prashant.trivedi07991@gmail.com | Password: 123456
                </div>
              </div>
            </div>

            {/* Right - Visual Mockup */}
            <div style={{ background: 'linear-gradient(135deg, #ff6b00, #ffb800)', padding: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 500 }}>
              <div style={{ position: 'relative' }}>
                {/* Phone Mockup */}
                <div style={{ width: 280, background: '#1a1a1c', borderRadius: 32, padding: '12px', boxShadow: '0 24px 80px rgba(0,0,0,0.5)', border: '8px solid #2a2a2c' }}>
                  <div style={{ width: 80, height: 20, background: '#1a1a1c', borderRadius: '0 0 16px 16px', margin: '0 auto 8px', position: 'relative', top: -12 }} />
                  
                  <div style={{ background: 'white', borderRadius: 24, overflow: 'hidden', height: 560 }}>
                    {/* QRDine App Screen */}
                    <div style={{ background: 'linear-gradient(135deg, #ff6b00, #ffb800)', padding: '20px 16px', color: 'white' }}>
                      <div style={{ fontSize: 24, fontWeight: 800, marginBottom: 4 }}>QRDine</div>
                      <div style={{ fontSize: 12, opacity: 0.9 }}>Table #12 • The Spice Garden</div>
                    </div>

                    <div style={{ padding: 16 }}>
                      {/* Menu Items */}
                      {[
                        { name: 'Butter Chicken', price: '₹320', emoji: '🍗' },
                        { name: 'Paneer Tikka', price: '₹280', emoji: '🧀' },
                        { name: 'Biryani Special', price: '₹350', emoji: '🍚' }
                      ].map((item, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, background: '#f8f9fa', borderRadius: 12, padding: 12, marginBottom: 10 }}>
                          <div style={{ width: 48, height: 48, background: 'linear-gradient(135deg, #ff6b00, #ffb800)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                            {item.emoji}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 14, fontWeight: 700, color: '#333' }}>{item.name}</div>
                            <div style={{ fontSize: 12, color: '#666' }}>Popular choice</div>
                          </div>
                          <div style={{ fontSize: 16, fontWeight: 800, color: '#ff6b00' }}>{item.price}</div>
                        </div>
                      ))}

                      {/* Order Button */}
                      <div style={{ marginTop: 20, background: 'linear-gradient(135deg, #ff6b00, #ffb800)', color: 'white', padding: '14px', borderRadius: 12, textAlign: 'center', fontWeight: 700, fontSize: 15 }}>
                        Place Order • ₹950
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Badge */}
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity }} 
                  style={{ position: 'absolute', top: -20, right: -20, background: 'white', padding: '12px 20px', borderRadius: 12, boxShadow: '0 8px 24px rgba(0,0,0,0.3)', fontSize: 13, fontWeight: 700, color: '#00d4aa' }}>
                  ✓ Live Product
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Products Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }} className="products-grid">
          {[
            {
              name: 'NexaAura AI Interview Prep',
              desc: 'AI-powered interview practice platform with real-time feedback and progress tracking. Trusted by 2,000+ professionals.',
              status: 'Live',
              color: '#00d4aa',
              url: 'https://nexa-prep-ai-interviews.vercel.app/',
              features: ['AI Mock Interviews', 'Real-time Feedback', 'Progress Tracking', '2,000+ Users']
            },
            {
              name: 'Nexa Doc Hub',
              desc: 'Document library management system with smart search, secure storage, and cloud access. 50K+ documents, 10K+ users.',
              status: 'Live',
              color: '#00d4aa',
              url: 'https://nexaaura-doc-hub.vercel.app/',
              features: ['Smart Search', 'Secure Storage', 'Organized Library', 'Cloud Access']
            },
            {
              name: 'E-commerce Platform',
              desc: 'Full-featured online store with payment gateway integration',
              status: 'In Development',
              color: '#ffb800',
              url: null,
              features: []
            },
            {
              name: 'AI Chatbot System',
              desc: 'Intelligent customer support automation for businesses',
              status: 'Beta Testing',
              color: '#ff4d6d',
              url: null,
              features: []
            }
          ].map((product, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }}
              style={{ background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 16, padding: 28, transition: 'all 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = product.color + '44'; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.transform = 'translateY(0)' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <div style={{ display: 'inline-block', background: product.color + '18', color: product.color, fontSize: 11, fontWeight: 700, padding: '6px 12px', borderRadius: 100 }}>
                  {product.status}
                </div>
                {product.status === 'Live' && (
                  <span style={{ width: 8, height: 8, background: product.color, borderRadius: '50%', animation: 'blink 2s infinite' }} />
                )}
              </div>
              
              <h4 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{product.name}</h4>
              <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.6, marginBottom: 16 }}>{product.desc}</p>
              
              {product.features.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                  {product.features.map(feature => (
                    <span key={feature} style={{ fontSize: 11, background: 'var(--bg2)', color: 'var(--text3)', padding: '4px 10px', borderRadius: 100, fontWeight: 600 }}>
                      {feature}
                    </span>
                  ))}
                </div>
              )}
              
              {product.url && (
                <a href={product.url} target="_blank" rel="noopener noreferrer" 
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: product.color, fontSize: 14, fontWeight: 600, marginTop: 12, transition: 'gap 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.gap = '12px'}
                  onMouseLeave={e => e.currentTarget.style.gap = '8px'}>
                  View Live →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
        @media(max-width:1024px){
          .product-grid{grid-template-columns:1fr!important}
          .products-grid{grid-template-columns:1fr!important}
        }
      `}</style>
    </section>
  )
}
