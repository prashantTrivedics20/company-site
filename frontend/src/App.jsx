import { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

import Navbar         from './components/Navbar'
import Hero           from './components/Hero'
import About          from './components/About'
import Services       from './components/Services'
import Solutions      from './components/AnimatedAd'
import WorkShowcase   from './components/WorkShowcase'
import RealProducts   from './components/RealProducts'
import Industries     from './components/Industries'
import TechStack      from './components/TechStack'
import WhyUs          from './components/Founder'
import Process        from './components/Process'
import Pricing        from './components/Pricing'
import TrustSignals   from './components/Testimonials'
import FAQ            from './components/FAQ'
import Contact        from './components/Contact'
import Footer         from './components/Footer'
import ChatBot        from './components/ChatBot'
import ScrollTop      from './components/ScrollTop'

/* ── Final CTA — full-width brand colour band ── */
function FinalCTA() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section
      style={{
        padding: '96px 0',
        background: 'linear-gradient(135deg, #1557b0 0%, #1a73e8 55%, #0ea5e9 100%)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle grid overlay */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)
        `,
        backgroundSize: '48px 48px',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          style={{ maxWidth: 640, margin: '0 auto' }}
        >
          <h2 style={{
            fontSize: 'clamp(26px, 4vw, 42px)',
            fontWeight: 800, color: '#fff',
            marginBottom: 16, lineHeight: 1.15,
            letterSpacing: '-0.02em',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}>
            Have a project in mind?
          </h2>
          <p style={{
            fontSize: 17, color: 'rgba(255,255,255,0.82)',
            marginBottom: 36, lineHeight: 1.7,
          }}>
            Tell us about the technical challenge or product you want to build.
            We'll assess the requirements and respond within 24 hours.
          </p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#contact"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: '#fff', color: '#1a73e8',
                padding: '14px 34px', borderRadius: 7,
                fontSize: 15, fontWeight: 700,
                boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)' }}
            >
              Start a conversation
            </a>
            <a
              href="#services"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: 'transparent', color: '#fff',
                padding: '14px 34px', borderRadius: 7,
                fontSize: 15, fontWeight: 600,
                border: '2px solid rgba(255,255,255,0.45)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#fff'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.45)'}
            >
              Explore services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ── App ── */
export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'var(--card)',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            fontSize: 14,
            borderRadius: 8,
          },
        }}
      />

      <Navbar />

      {/*
        Section order — optimised for conversion flow:
        Hero → credibility → services → depth → projects → industries
        → tech → why us → process → pricing → trust → faq → cta → contact
      */}
      <Hero />            {/* Cinematic split hero */}
      <About />           {/* Company narrative + image */}
      <Services />        {/* Service cards with visual strips */}
      <Solutions />       {/* Capability columns */}
      <WorkShowcase />    {/* Technical areas with imagery */}
      <RealProducts />    {/* Case-study style project cards */}
      <Industries />      {/* Premium dark infinite carousel */}
      <TechStack />       {/* Dark-panel tech grid */}
      <WhyUs />           {/* Why us + strength cards */}
      <Process />         {/* Timeline steps */}
      <Pricing />         {/* Transparent pricing */}
      <TrustSignals />    {/* How we work / who we work with */}
      <FAQ />             {/* Accordion FAQ */}
      <FinalCTA />        {/* Gradient CTA band */}
      <Contact />         {/* Contact form */}
      <Footer />          {/* Corporate footer */}

      <ChatBot />
      <ScrollTop />
    </>
  )
}
