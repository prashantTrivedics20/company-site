import { motion } from 'framer-motion'

export default function PromoBar() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} 
      style={{ background: 'linear-gradient(90deg, #ff6b00 0%, #ffb800 50%, #ff6b00 100%)', backgroundSize: '200% 100%', padding: '14px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 14, fontWeight: 700, color: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>🚀</span>
          <strong>QRDine Live:</strong> Serving 5+ restaurants with 100+ daily orders
        </span>
        <a href="https://restaurent-qrcode.vercel.app/" target="_blank" rel="noopener noreferrer" 
          style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '6px 16px', borderRadius: 100, fontSize: 13, fontWeight: 700, border: '1px solid rgba(255,255,255,0.3)', transition: 'all 0.2s', backdropFilter: 'blur(10px)' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>
          View Demo →
        </a>
      </div>
    </motion.div>
  )
}
