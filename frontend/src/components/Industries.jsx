import { useRef, useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * Premium Industries Showcase
 * — Seamless infinite-loop horizontal carousel
 * — Pause on hover / touch
 * — Prev / Next controls
 * — Mobile: native touch-scroll with snap
 * — All images from Unsplash (free for commercial use)
 */

const industries = [
  {
    name: 'Healthcare',
    desc: 'Digital platforms and intelligent solutions for modern healthcare and diagnostic services.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80&fit=crop',
    accent: '#0ea5e9',
  },
  {
    name: 'FinTech & Banking',
    desc: 'Secure, scalable software for financial services, transactions, and compliance systems.',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80&fit=crop',
    accent: '#6366f1',
  },
  {
    name: 'E-Commerce & Retail',
    desc: 'Technology that powers modern digital commerce, order management, and customer experience.',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80&fit=crop',
    accent: '#f59e0b',
  },
  {
    name: 'Education & EdTech',
    desc: 'Learning platforms, AI-powered assessments, and digital tools for modern education.',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80&fit=crop',
    accent: '#10b981',
  },
  {
    name: 'Logistics & Transport',
    desc: 'Shipment tracking, warehouse management, and supply chain automation solutions.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&fit=crop',
    accent: '#f97316',
  },
  {
    name: 'Real Estate & PropTech',
    desc: 'Property data management, geospatial analysis, and smart building technology.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&fit=crop',
    accent: '#8b5cf6',
  },
  {
    name: 'SaaS & Technology',
    desc: 'Full-stack SaaS platforms, developer tools, and scalable cloud-native software.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80&fit=crop',
    accent: '#1a73e8',
  },
  {
    name: 'Food & Hospitality',
    desc: 'QR ordering systems, kitchen management, and restaurant analytics platforms.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80&fit=crop',
    accent: '#ef4444',
  },
  {
    name: 'Manufacturing',
    desc: 'Factory automation, IoT integrations, and production monitoring systems.',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&q=80&fit=crop',
    accent: '#64748b',
  },
  {
    name: 'Travel & Tourism',
    desc: 'Booking platforms, travel management systems, and guest experience technology.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&q=80&fit=crop',
    accent: '#06b6d4',
  },
]

// Duplicate for seamless loop
const ITEMS = [...industries, ...industries]

const CARD_W = 340   // px
const CARD_GAP = 20  // px
const STEP = CARD_W + CARD_GAP
const SPEED = 0.55   // px per frame — gentle drift

function IndustryCard({ item, idx }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        flexShrink: 0,
        width: CARD_W,
        height: 460,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        cursor: 'default',
        boxShadow: hovered
          ? '0 24px 48px rgba(0,0,0,0.22)'
          : '0 4px 16px rgba(0,0,0,0.10)',
        transition: 'box-shadow 0.35s ease, transform 0.35s ease',
        transform: hovered ? 'translateY(-6px) scale(1.015)' : 'translateY(0) scale(1)',
        willChange: 'transform',
      }}
      aria-label={item.name}
    >
      {/* Background image */}
      <img
        src={item.image}
        alt={`${item.name} industry solutions`}
        loading="lazy"
        width={CARD_W}
        height={460}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          objectFit: 'cover',
          transition: 'transform 0.55s ease',
          transform: hovered ? 'scale(1.06)' : 'scale(1)',
          willChange: 'transform',
        }}
        onError={e => {
          e.currentTarget.style.display = 'none'
          e.currentTarget.nextSibling.style.display = 'flex'
        }}
      />

      {/* Fallback if image fails */}
      <div style={{
        display: 'none', position: 'absolute', inset: 0,
        background: `linear-gradient(135deg, ${item.accent}33, ${item.accent}11)`,
        alignItems: 'center', justifyContent: 'center', fontSize: 72,
      }} aria-hidden="true" />

      {/* Gradient overlay — darkens bottom 70% */}
      <div style={{
        position: 'absolute', inset: 0,
        background: hovered
          ? 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.45) 55%, rgba(0,0,0,0.1) 100%)'
          : 'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.38) 55%, rgba(0,0,0,0.04) 100%)',
        transition: 'background 0.35s ease',
        borderRadius: 16,
      }} aria-hidden="true" />

      {/* Accent top border */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height: 3,
        background: item.accent,
        borderRadius: '16px 16px 0 0',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s ease',
      }} aria-hidden="true" />

      {/* Content */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '0 28px 28px',
      }}>
        {/* Category pill */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: `${item.accent}22`,
          border: `1px solid ${item.accent}55`,
          borderRadius: 100, padding: '4px 12px',
          marginBottom: 12,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          transition: 'all 0.3s ease',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: item.accent,
          }} />
          <span style={{ fontSize: 11, fontWeight: 600, color: item.accent, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            Industry
          </span>
        </div>

        <h3 style={{
          fontSize: 22, fontWeight: 700,
          color: '#fff', marginBottom: 10,
          lineHeight: 1.2,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: '-0.3px',
          textShadow: '0 2px 8px rgba(0,0,0,0.3)',
        }}>
          {item.name}
        </h3>

        <p style={{
          fontSize: 14, color: 'rgba(255,255,255,0.82)',
          lineHeight: 1.55, marginBottom: 18,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.35s ease 0.04s',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {item.desc}
        </p>

        {/* Arrow indicator */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          color: '#fff', fontSize: 13, fontWeight: 600,
          opacity: hovered ? 1 : 0.6,
          transform: hovered ? 'translateX(4px)' : 'translateX(0)',
          transition: 'all 0.3s ease',
        }}>
          <span>Explore</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function Industries() {
  const [headerRef, headerInView] = useInView({ threshold: 0.1, triggerOnce: true })
  const trackRef = useRef(null)
  const posRef = useRef(0)        // current scroll position in px
  const pausedRef = useRef(false) // paused by hover or touch
  const rafRef = useRef(null)
  const halfWidth = industries.length * STEP  // width of one set

  // --- RAF-based smooth scroll ---
  const tick = useCallback(() => {
    if (!trackRef.current) { rafRef.current = requestAnimationFrame(tick); return }
    if (!pausedRef.current) {
      posRef.current += SPEED
      // Seamless reset: once we've scrolled one full set, jump back
      if (posRef.current >= halfWidth) {
        posRef.current -= halfWidth
      }
      trackRef.current.style.transform = `translateX(-${posRef.current}px)`
    }
    rafRef.current = requestAnimationFrame(tick)
  }, [halfWidth])

  useEffect(() => {
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [tick])

  // Prev / Next
  const step = (dir) => {
    posRef.current = Math.max(0, posRef.current + dir * STEP)
    if (posRef.current >= halfWidth) posRef.current -= halfWidth
  }

  return (
    <section
      id="industries"
      style={{ padding: '96px 0 0', background: '#0a0f1e', overflow: 'hidden' }}
      aria-label="Industries we serve"
    >
      {/* ── Section header ── */}
      <div className="container">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            marginBottom: 56,
          }}
        >
          <div style={{ maxWidth: 640 }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'rgba(26,115,232,0.12)',
              border: '1px solid rgba(26,115,232,0.25)',
              borderRadius: 100, padding: '5px 14px',
              marginBottom: 16,
              fontSize: 11, fontWeight: 700,
              color: '#60a5fa',
              letterSpacing: '0.8px', textTransform: 'uppercase',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#60a5fa' }} />
              Industries
            </div>

            <h2 style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800, color: '#f8fafc',
              marginBottom: 16, lineHeight: 1.15,
              letterSpacing: '-0.02em',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}>
              Technology solutions built{' '}
              <span style={{ color: '#60a5fa' }}>for your industry</span>
            </h2>

            <p style={{
              fontSize: 16, color: 'rgba(248,250,252,0.6)',
              lineHeight: 1.7, fontWeight: 400,
            }}>
              From healthcare and financial services to retail, logistics, and emerging technology —
              we build scalable digital solutions around the unique operational challenges of
              modern businesses.
            </p>
          </div>

          {/* Prev / Next controls */}
          <div style={{ display: 'flex', gap: 10, flexShrink: 0 }} className="carousel-controls">
            {[-1, 1].map(dir => (
              <button
                key={dir}
                onClick={() => step(dir)}
                aria-label={dir === -1 ? 'Previous' : 'Next'}
                style={{
                  width: 44, height: 44,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  color: '#f8fafc', fontSize: 18, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(26,115,232,0.3)'; e.currentTarget.style.borderColor = '#1a73e8' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.07)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
              >
                {dir === -1 ? '←' : '→'}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* ── Carousel track (desktop) ── */}
      <div
        className="carousel-desktop"
        onMouseEnter={() => { pausedRef.current = true }}
        onMouseLeave={() => { pausedRef.current = false }}
        style={{
          overflow: 'hidden',
          paddingBottom: 56,
          cursor: 'grab',
          WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
          maskImage: 'linear-gradient(to right, transparent 0%, black 6%, black 94%, transparent 100%)',
        }}
        aria-hidden="true"
      >
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: CARD_GAP,
            width: 'max-content',
            willChange: 'transform',
          }}
        >
          {ITEMS.map((item, i) => (
            <IndustryCard key={`${item.name}-${i}`} item={item} idx={i} />
          ))}
        </div>
      </div>

      {/* ── Mobile: native scroll with snap ── */}
      <div
        className="carousel-mobile"
        style={{
          display: 'none',
          overflowX: 'auto',
          WebkitOverflowScrolling: 'touch',
          scrollSnapType: 'x mandatory',
          paddingLeft: 16, paddingRight: 16, paddingBottom: 40,
          gap: CARD_GAP,
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {industries.map((item, i) => (
          <div
            key={item.name}
            style={{
              scrollSnapAlign: 'start',
              flexShrink: 0,
              width: 290,
              height: 400,
              borderRadius: 14,
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <img
              src={item.image}
              alt={`${item.name} industry solutions`}
              loading="lazy"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to top, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)',
            }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 20px 22px' }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 6, fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
                {item.name}
              </h3>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Industry tags strip ── */}
      <div style={{
        background: 'rgba(255,255,255,0.04)',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        padding: '20px 0',
      }}>
        <div className="container">
          <div style={{
            display: 'flex', flexWrap: 'wrap', gap: 10,
            alignItems: 'center',
          }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginRight: 8 }}>
              Also:
            </span>
            {['Agriculture & AgTech', 'Media & Entertainment', 'Professional Services', 'Government & Public Sector'].map(t => (
              <span key={t} style={{
                fontSize: 12, fontWeight: 500,
                color: 'rgba(255,255,255,0.45)',
                padding: '5px 12px', borderRadius: 100,
                border: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.04)',
              }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        /* Hide mobile carousel on desktop, show on mobile */
        .carousel-mobile { display: none !important; }
        @media (max-width: 680px) {
          .carousel-desktop { display: none !important; }
          .carousel-mobile  {
            display: flex !important;
          }
          .carousel-mobile::-webkit-scrollbar { display: none; }
          .carousel-controls { display: none !important; }
        }
      `}</style>
    </section>
  )
}
