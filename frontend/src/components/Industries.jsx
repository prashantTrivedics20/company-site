import { useRef, useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * Premium Industries Showcase
 *
 * Features:
 *  – RAF-based seamless infinite auto-scroll
 *  – Pause on hover / focus
 *  – Drag-to-scroll (mouse)
 *  – Prev / Next buttons + keyboard ← → navigation
 *  – Mobile: native snap scroll, no aggressive auto-scroll
 *  – prefers-reduced-motion: disables auto-scroll entirely
 *  – All images: Unsplash free-to-use, w=900 for quality
 */

const industries = [
  {
    name: 'Healthcare',
    desc: 'Digital platforms and intelligent solutions for healthcare operations and diagnostic services.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=82&fit=crop&auto=format',
    accent: '#0ea5e9',
  },
  {
    name: 'FinTech & Banking',
    desc: 'Secure, scalable software for financial services, transactions, and compliance systems.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=82&fit=crop&auto=format',
    accent: '#6366f1',
  },
  {
    name: 'E-Commerce & Retail',
    desc: 'Technology that powers modern digital commerce, order management, and customer experience.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900&q=82&fit=crop&auto=format',
    accent: '#f59e0b',
  },
  {
    name: 'Education & EdTech',
    desc: 'Learning platforms, AI-powered assessments, and digital tools for modern education.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=82&fit=crop&auto=format',
    accent: '#10b981',
  },
  {
    name: 'Logistics & Transport',
    desc: 'Shipment tracking, warehouse management, and supply chain automation solutions.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=82&fit=crop&auto=format',
    accent: '#f97316',
  },
  {
    name: 'Real Estate & PropTech',
    desc: 'Property data management, geospatial analysis, and smart building technology.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&q=82&fit=crop&auto=format',
    accent: '#8b5cf6',
  },
  {
    name: 'SaaS & Technology',
    desc: 'Full-stack SaaS platforms, developer tools, and scalable cloud-native software.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=900&q=82&fit=crop&auto=format',
    accent: '#1a73e8',
  },
  {
    name: 'Food & Hospitality',
    desc: 'QR ordering systems, kitchen management, and restaurant analytics platforms.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=82&fit=crop&auto=format',
    accent: '#ef4444',
  },
  {
    name: 'Manufacturing',
    desc: 'Factory automation, IoT integrations, and production monitoring systems.',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=900&q=82&fit=crop&auto=format',
    accent: '#64748b',
  },
  {
    name: 'Travel & Tourism',
    desc: 'Booking platforms, travel management systems, and guest experience technology.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=900&q=82&fit=crop&auto=format',
    accent: '#06b6d4',
  },
]

const EXTRA_TAGS = ['Agriculture & AgTech', 'Media & Entertainment', 'Professional Services', 'Government & Public Sector']

/* ── Card dimensions ── */
const CARD_W   = 340
const CARD_GAP = 20
const STEP     = CARD_W + CARD_GAP
const SPEED    = 0.5   // px / frame

/* Duplicate set for seamless loop */
const ITEMS = [...industries, ...industries]
const HALF  = industries.length * STEP

/* Detect reduced-motion preference */
const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ─── Industry Card ─────────────────────────────────────────────── */
function IndustryCard({ item }) {
  const [hovered, setHovered] = useState(false)

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${item.name} — ${item.desc}`}
      style={{
        flexShrink: 0,
        width: CARD_W,
        height: 460,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'default',
        boxShadow: hovered ? '0 28px 56px rgba(0,0,0,0.28)' : '0 4px 20px rgba(0,0,0,0.12)',
        transition: 'box-shadow 0.38s ease, transform 0.38s ease',
        transform: hovered ? 'translateY(-8px) scale(1.018)' : 'translateY(0) scale(1)',
        willChange: 'transform',
      }}
    >
      {/* Photo */}
      <img
        src={item.image}
        alt={`${item.name} technology solutions`}
        loading="lazy"
        decoding="async"
        width={CARD_W}
        height={460}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.6s cubic-bezier(0.25,0.46,0.45,0.94)',
          transform: hovered ? 'scale(1.07)' : 'scale(1)',
          willChange: 'transform',
        }}
        onError={e => {
          e.currentTarget.style.display = 'none'
        }}
      />

      {/* Gradient overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          background: hovered
            ? 'linear-gradient(to top, rgba(0,0,0,0.90) 0%, rgba(0,0,0,0.48) 52%, rgba(0,0,0,0.06) 100%)'
            : 'linear-gradient(to top, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.36) 55%, rgba(0,0,0,0.02) 100%)',
          transition: 'background 0.38s ease',
          borderRadius: 16,
        }}
      />

      {/* Accent top bar — visible on hover */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 3,
          background: item.accent,
          borderRadius: '16px 16px 0 0',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Card content */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 26px 26px' }}>

        {/* Industry pill — slides up on hover */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: `${item.accent}25`,
          border: `1px solid ${item.accent}60`,
          borderRadius: 100, padding: '4px 12px', marginBottom: 12,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}>
          <span style={{ width: 5, height: 5, borderRadius: '50%', background: item.accent }} />
          <span style={{ fontSize: 10, fontWeight: 700, color: item.accent, letterSpacing: '0.6px', textTransform: 'uppercase' }}>
            Industry
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontSize: 22, fontWeight: 800, color: '#fff',
          marginBottom: 10, lineHeight: 1.2,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: '-0.3px',
          textShadow: '0 2px 10px rgba(0,0,0,0.4)',
        }}>
          {item.name}
        </h3>

        {/* Description — slides up on hover */}
        <p style={{
          fontSize: 13.5, color: 'rgba(255,255,255,0.82)',
          lineHeight: 1.55, marginBottom: 18,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          transition: 'opacity 0.35s ease 0.04s, transform 0.35s ease 0.04s',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.desc}
        </p>

        {/* Arrow CTA */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 7,
          fontSize: 13, fontWeight: 600, color: '#fff',
          opacity: hovered ? 1 : 0.55,
          transform: hovered ? 'translateX(5px)' : 'translateX(0)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
        }}>
          <span>Learn more</span>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </article>
  )
}

/* ─── Main Section ─────────────────────────────────────────────── */
export default function Industries() {
  const [headerRef, headerInView] = useInView({ threshold: 0.1, triggerOnce: true })

  const trackRef   = useRef(null)
  const wrapperRef = useRef(null)
  const posRef     = useRef(0)
  const pausedRef  = useRef(false)
  const rafRef     = useRef(null)
  const reducedMotion = useRef(prefersReducedMotion())

  /* Drag state */
  const dragRef    = useRef({ active: false, startX: 0, startPos: 0 })

  /* ── RAF auto-scroll ── */
  const tick = useCallback(() => {
    if (trackRef.current && !pausedRef.current && !reducedMotion.current) {
      posRef.current += SPEED
      if (posRef.current >= HALF) posRef.current -= HALF
      trackRef.current.style.transform = `translateX(-${posRef.current}px)`
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick])

  /* ── Prev / Next ── */
  const step = useCallback((dir) => {
    pausedRef.current = true
    posRef.current = (posRef.current + dir * STEP + HALF) % HALF
    if (trackRef.current) {
      trackRef.current.style.transition = 'transform 0.35s cubic-bezier(0.4,0,0.2,1)'
      trackRef.current.style.transform  = `translateX(-${posRef.current}px)`
      setTimeout(() => {
        if (trackRef.current) trackRef.current.style.transition = ''
        pausedRef.current = false
      }, 380)
    }
  }, [])

  /* ── Keyboard nav ── */
  const handleKeyDown = useCallback((e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); step(-1) }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1)  }
  }, [step])

  /* ── Mouse drag ── */
  const onMouseDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, startPos: posRef.current }
    pausedRef.current = true
    if (wrapperRef.current) wrapperRef.current.style.cursor = 'grabbing'
  }
  const onMouseMove = (e) => {
    if (!dragRef.current.active) return
    const delta = dragRef.current.startX - e.clientX
    posRef.current = (dragRef.current.startPos + delta + HALF * 10) % HALF
    if (trackRef.current) trackRef.current.style.transform = `translateX(-${posRef.current}px)`
  }
  const onMouseUp = () => {
    dragRef.current.active = false
    if (wrapperRef.current) wrapperRef.current.style.cursor = 'grab'
    setTimeout(() => { pausedRef.current = false }, 800)
  }

  return (
    <section
      id="industries"
      style={{ padding: '96px 0 0', background: '#0a0f1e', overflow: 'hidden' }}
      aria-label="Industries we serve"
    >
      {/* ── Header ── */}
      <div className="container">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            marginBottom: 52,
          }}
        >
          <div style={{ maxWidth: 600 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,115,232,0.12)',
              border: '1px solid rgba(26,115,232,0.25)',
              borderRadius: 100, padding: '5px 14px', marginBottom: 18,
              fontSize: 11, fontWeight: 700, color: '#60a5fa',
              letterSpacing: '0.8px', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#60a5fa' }} />
              Industries
            </div>

            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800, color: '#f8fafc',
              marginBottom: 16, lineHeight: 1.14,
              letterSpacing: '-0.022em',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Technology solutions built{' '}
              <span style={{ color: '#60a5fa' }}>for your industry</span>
            </h2>

            <p style={{
              fontSize: 16, color: 'rgba(248,250,252,0.58)',
              lineHeight: 1.72, fontWeight: 400, maxWidth: 540,
            }}>
              From healthcare and financial services to retail, logistics, and emerging technology —
              we build scalable digital solutions around the unique operational challenges of
              modern businesses.
            </p>
          </div>

          {/* Controls */}
          <div
            style={{ display: 'flex', gap: 10, flexShrink: 0 }}
            className="carousel-controls"
            role="group"
            aria-label="Carousel navigation"
          >
            {[
              { dir: -1, label: 'Previous industry', symbol: '←' },
              { dir:  1, label: 'Next industry',     symbol: '→' },
            ].map(({ dir, label, symbol }) => (
              <button
                key={dir}
                onClick={() => step(dir)}
                onKeyDown={handleKeyDown}
                aria-label={label}
                style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.13)',
                  color: '#f8fafc', fontSize: 18, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background   = 'rgba(26,115,232,0.3)'
                  e.currentTarget.style.borderColor  = '#1a73e8'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background  = 'rgba(255,255,255,0.07)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.13)'
                }}
              >
                {symbol}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Desktop carousel ── */}
      <div
        ref={wrapperRef}
        className="ind-carousel-desktop"
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { if (!dragRef.current.active) pausedRef.current = false }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Industries carousel — use arrow keys to navigate"
        style={{
          overflow: 'hidden',
          paddingBottom: 56,
          cursor: 'grab',
          outline: 'none',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
          maskImage:        'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)',
        }}
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: CARD_GAP,
            width: 'max-content',
            willChange: 'transform',
            userSelect: 'none',
          }}
        >
          {ITEMS.map((item, i) => (
            <IndustryCard key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </div>

      {/* ── Mobile snap scroll ── */}
      <div
        className="ind-carousel-mobile"
        role="region"
        aria-label="Industries — swipe to browse"
        style={{
          display: 'none',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollSnapType: 'x mandatory',
          paddingLeft: 16, paddingRight: 16, paddingBottom: 40,
          gap: 16,
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {industries.map((item) => (
          <div
            key={item.name}
            style={{
              scrollSnapAlign: 'start', flexShrink: 0,
              width: 288, height: 400, borderRadius: 14,
              overflow: 'hidden', position: 'relative',
            }}
          >
            <img
              src={item.image}
              alt={`${item.name} technology solutions`}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
            <div
              aria-hidden="true"
              style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.18) 60%, transparent 100%)',
              }}
            />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 18px 20px' }}>
              <h3 style={{
                fontSize: 19, fontWeight: 700, color: '#fff', marginBottom: 6,
                fontFamily: "'Plus Jakarta Sans',sans-serif",
              }}>
                {item.name}
              </h3>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Additional industries strip ── */}
      <div style={{
        background: 'rgba(255,255,255,0.035)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '18px 0',
      }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
            <span style={{
              fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.28)',
              textTransform: 'uppercase', letterSpacing: '0.6px', marginRight: 6,
            }}>
              Also:
            </span>
            {EXTRA_TAGS.map(t => (
              <span key={t} style={{
                fontSize: 12, fontWeight: 500,
                color: 'rgba(255,255,255,0.42)',
                padding: '4px 12px', borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.09)',
                background: 'rgba(255,255,255,0.04)',
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ind-carousel-mobile { display: none !important; }
        .ind-carousel-mobile::-webkit-scrollbar { display: none; }

        @media (max-width: 680px) {
          .ind-carousel-desktop { display: none !important; }
          .ind-carousel-mobile  { display: flex !important; }
          .carousel-controls    { display: none !important; }
        }

        /* Reduced-motion: hide auto-scroll hint cursor */
        @media (prefers-reduced-motion: reduce) {
          .ind-carousel-desktop { cursor: default !important; }
        }
      `}</style>
    </section>
  )
}
