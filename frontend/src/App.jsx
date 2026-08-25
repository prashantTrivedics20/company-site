import { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Services     from './components/Services'
import Solutions    from './components/AnimatedAd'
import RealProducts from './components/RealProducts'
import Industries   from './components/Industries'
import TechStack    from './components/TechStack'
import WhyUs        from './components/Founder'
import Process      from './components/Process'
import Pricing      from './components/Pricing'
import TrustSignals from './components/Testimonials'
import FAQ          from './components/FAQ'
import About        from './components/About'
import Contact      from './components/Contact'
import Footer       from './components/Footer'
import ChatBot      from './components/ChatBot'
import ScrollTop    from './components/ScrollTop'

/* ── Final CTA band ─────────────────────────────────────────────── */
function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section style={{
      padding: '96px 0',
      background: 'linear-gradient(135deg, #1557b0 0%, #1a73e8 55%, #0ea5e9 100%)',
      textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      {/* Subtle grid */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.04) 1px,transparent 1px)',
        backgroundSize: '48px 48px', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div ref={ref}
          initial={{ opacity: 0, y: 18 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45 }}
          style={{ maxWidth: 640, margin: '0 auto' }}
        >
          <h2 style={{ fontSize: 'clamp(26px, 4vw, 44px)', fontWeight: 800, color: '#fff', marginBottom: 16, lineHeight: 1.12, letterSpacing: '-0.02em', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
            Ready to start building?
          </h2>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.82)', marginBottom: 36, lineHeight: 1.7 }}>
            Tell us about the problem you're trying to solve.
            We'll respond within 24 hours with an honest assessment and a clear next step.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#contact"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#fff', color: '#1a73e8', padding: '14px 36px', borderRadius: 7, fontSize: 15, fontWeight: 800, boxShadow: '0 4px 16px rgba(0,0,0,0.15)', transition: 'all 0.2s ease' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(0,0,0,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)' }}
            >
              Discuss Your Project →
            </a>
            <a href="#projects"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'transparent', color: '#fff', padding: '14px 32px', borderRadius: 7, fontSize: 15, fontWeight: 600, border: '2px solid rgba(255,255,255,0.4)', transition: 'all 0.2s ease' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#fff'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)'}
            >
              See Our Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── App ─────────────────────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <Toaster position="top-right" toastOptions={{
        style: { background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--border)', fontSize: 14, borderRadius: 8 },
      }} />

      <Navbar />

      {/*
        Conversion funnel order:
        1. Hero          — What, Who, Why in 5 seconds
        2. Services      — Detailed service offering
        3. Solutions     — Capability breakdown by category
        4. Case Studies  — Real projects proving capability
        5. Industries    — Visual sector credibility
        6. TechStack     — Organized technology ecosystem
        7. WhyUs         — Specific differentiators (not marketing claims)
        8. Process       — Repeatable 7-step delivery process
        9. Pricing       — Transparent pricing builds trust
        10. TrustSignals — How we work, response times
        11. About        — Company background
        12. FAQ          — Remove remaining objections
        13. FinalCTA     — Last push before contact
        14. Contact      — Premium consultation form
      */}
      <Hero />
      <Services />
      <Solutions />
      <RealProducts />
      <Industries />
      <TechStack />
      <WhyUs />
      <Process />
      <Pricing />
      <TrustSignals />
      <About />
      <FAQ />
      <FinalCTA />
      <Contact />
      <Footer />

      <ChatBot />
      <ScrollTop />
    </>
  )
}
