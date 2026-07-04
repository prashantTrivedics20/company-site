import { motion } from 'framer-motion'

export default function PromoBar() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} 
      style={{ background: 'var(--primary)', padding: '12px 24px', textAlign: 'center', position: 'relative' }}>
      
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: 'white', display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 16 }}>🚀</span>
          <strong>QRDine Live:</strong> Serving 5+ restaurants with 100+ daily orders
        </span>
        <a href="https://restaurent-qrcode.vercel.app/" target="_blank" rel="noopener noreferrer" 
          style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '5px 14px', borderRadius: 4, fontSize: 13, fontWeight: 500, border: '1px solid rgba(255,255,255,0.3)', transition: 'all 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}>
          View Demo →
        </a>
      </div>
    </motion.div>
  )
}
