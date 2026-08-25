import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * Case Studies — Problem → Solution → Technology → Result
 * Only genuine projects with factual descriptions. No invented statistics.
 */
const caseStudies = [
  {
    id: 'qrdine',
    name: 'QRDine',
    category: 'Food & Hospitality',
    type: 'Full-Stack Web Application',
    tagline: 'Contactless QR Ordering & Restaurant Management System',
    accentColor: '#f97316',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&fit=crop',
    imageAlt: 'Modern restaurant dining environment',
    url: 'https://restaurent-qrcode.vercel.app/',
    status: 'Live',
    sections: {
      problem: 'Restaurant staff spent excessive time taking manual orders, leading to errors, communication delays between tables and kitchen, and no visibility into sales data or customer behaviour.',
      solution: 'Built a QR-code based system where customers scan a table code, browse the full menu, and place orders directly — no app download required. Orders appear immediately on a kitchen display board. Owners access an analytics dashboard with peak-hour data, bestseller tracking, and payment summaries.',
      outcome: 'System deployed across multiple restaurant environments and actively processing orders. Eliminates the order-taking step entirely; kitchen receives structured digital orders in real time.',
    },
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Redis', 'Tailwind CSS'],
    highlights: [
      'Zero app install — works from any smartphone browser via QR scan',
      'Real-time order routing to kitchen display using WebSockets',
      'Owner dashboard with analytics: peak hours, bestsellers, payment tracking',
      'Live in production across multiple restaurant environments',
    ],
  },
  {
    id: 'nexaprep',
    name: 'NexaPrep AI',
    category: 'Education & EdTech',
    type: 'AI-Powered Web Application',
    tagline: 'AI Interview Practice Platform',
    accentColor: '#10b981',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80&fit=crop',
    imageAlt: 'Professional using digital technology for interview preparation',
    url: 'https://nexa-prep-ai-interviews.vercel.app/',
    status: 'Live',
    sections: {
      problem: 'Job seekers lack access to consistent, structured interview practice. Mock interviews with humans are expensive, difficult to schedule, and provide inconsistent feedback quality.',
      solution: 'Integrated an LLM to generate contextual, role-relevant interview questions on demand. The system evaluates each answer and returns structured feedback covering accuracy, depth, and communication clarity. Users track progress across multiple sessions.',
      outcome: 'Platform deployed and publicly accessible. Users can practice unlimited mock interviews independently, receiving immediate AI-generated feedback after each answer.',
    },
    tech: ['React', 'Node.js', 'OpenAI GPT API', 'MongoDB', 'Express.js'],
    highlights: [
      'AI generates contextual, role-specific interview questions dynamically',
      'Per-answer evaluation with structured feedback on content and delivery',
      'Session history tracks performance improvement over time',
      'Deployed and publicly accessible',
    ],
  },
  {
    id: 'dochub',
    name: 'Nexa Doc Hub',
    category: 'SaaS & Productivity',
    type: 'Document Management System',
    tagline: 'Team Document Library with Full-Text Search',
    accentColor: '#8b5cf6',
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&q=80&fit=crop',
    imageAlt: 'Professional office environment with document management',
    url: 'https://nexaaura-doc-hub.vercel.app/',
    status: 'Live',
    sections: {
      problem: 'Teams managing large volumes of documents face a common problem: files are scattered across email, shared drives, and local folders — making it slow and unreliable to find specific documents when needed.',
      solution: 'Built a centralized document library with full-text search, category and tag-based organization, and secure cloud-backed file storage. Role-based access controls ensure the right people can access the right documents.',
      outcome: 'Platform deployed with working document ingestion, search, and access control. Accessible as a live web application.',
    },
    tech: ['React', 'Node.js', 'MongoDB', 'AWS S3', 'Express.js'],
    highlights: [
      'Full-text search across the entire document library',
      'Category and tag organization for structured navigation',
      'Secure file storage backed by AWS S3',
      'Role-based access control',
    ],
  },
]

function CaseStudyCard({ cs, i, inView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1, duration: 0.45 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 18, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'all 0.22s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = '0 20px 48px rgba(0,0,0,0.09)'
        e.currentTarget.style.borderColor = cs.accentColor + '40'
        e.currentTarget.style.transform = 'translateY(-4px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Hero image */}
      <div style={{ position: 'relative', height: 210, overflow: 'hidden', background: 'var(--bg3)', flexShrink: 0 }}>
        <img src={cs.image} alt={cs.imageAlt} loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          onError={e => { e.currentTarget.style.display = 'none' }}
        />
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.02), rgba(0,0,0,0.5))' }} />
        {/* Accent bar */}
        <div aria-hidden="true" style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: cs.accentColor }} />
        {/* Category */}
        <div style={{
          position: 'absolute', top: 14, left: 16,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 100, padding: '4px 12px',
          fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.92)', letterSpacing: '0.3px',
        }}>
          {cs.category}
        </div>
        {/* Live badge */}
        {cs.status === 'Live' && (
          <div style={{
            position: 'absolute', top: 14, right: 14,
            display: 'flex', alignItems: 'center', gap: 5,
            background: 'rgba(52,168,83,0.15)', border: '1px solid rgba(52,168,83,0.3)',
            borderRadius: 100, padding: '4px 10px',
            fontSize: 11, fontWeight: 600, color: '#34d399',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', animation: 'livePulse 2s infinite' }} />
            Live
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '24px 26px 26px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Header */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <h3 style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>{cs.name}</h3>
            <span style={{ fontSize: 11, fontWeight: 600, color: cs.accentColor,
              background: cs.accentColor + '14', border: `1px solid ${cs.accentColor}30`,
              padding: '2px 8px', borderRadius: 100 }}>
              {cs.type}
            </span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--text3)', fontWeight: 500 }}>{cs.tagline}</p>
        </div>

        {/* Problem → Solution → Result — the core case-study structure */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
          {[
            { label: 'Problem',  text: cs.sections.problem,  color: '#ef4444' },
            { label: 'Solution', text: cs.sections.solution, color: cs.accentColor },
            { label: 'Result',   text: cs.sections.outcome,  color: '#10b981' },
          ].map(({ label, text, color }) => (
            <div key={label} style={{ padding: '12px 14px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 10, borderLeft: `3px solid ${color}` }}>
              <p style={{ fontSize: 10, fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 5 }}>
                {label}
              </p>
              <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.6 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 18 }}>
          {cs.highlights.map(h => (
            <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
              <span style={{ color: cs.accentColor, flexShrink: 0, fontSize: 12, marginTop: 1, fontWeight: 800 }}>✓</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20, flex: 1, alignContent: 'flex-start' }}>
          {cs.tech.map(t => (
            <span key={t} style={{ fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 4, background: 'var(--bg3)', color: 'var(--text2)', border: '1px solid var(--border)' }}>
              {t}
            </span>
          ))}
        </div>

        {/* CTA */}
        {cs.url && (
          <a href={cs.url} target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, fontWeight: 700, color: cs.accentColor, transition: 'gap 0.15s', marginTop: 'auto' }}
            onMouseEnter={e => e.currentTarget.style.gap = '11px'}
            onMouseLeave={e => e.currentTarget.style.gap = '7px'}
          >
            View live project
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function RealProducts() {
  const [ref, inView] = useInView({ threshold: 0.06, triggerOnce: true })

  return (
    <section id="projects" style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24, marginBottom: 52 }}
        >
          <div style={{ maxWidth: 580 }}>
            <span className="section-label">Case studies</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800, marginBottom: 14, lineHeight: 1.15, letterSpacing: '-0.02em' }}>
              Real projects. Real problems solved.
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              Each project below documents the actual problem we were solving,
              the solution we built, and what it does in production today.
              No invented numbers — only factual outcomes.
            </p>
          </div>
          <a href="#contact" className="btn btn-secondary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            Discuss your project
          </a>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="projects-grid">
          {caseStudies.map((cs, i) => (
            <CaseStudyCard key={cs.id} cs={cs} i={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.35 }}
          style={{ marginTop: 36, padding: '22px 28px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}
        >
          <p style={{ fontSize: 15, color: 'var(--text2)' }}>
            Have a product idea or a technical challenge you want to solve?
          </p>
          <a href="#contact" className="btn btn-primary" style={{ fontSize: 13, fontWeight: 600 }}>
            Tell us about it →
          </a>
        </motion.div>
      </div>

      <style>{`
        @keyframes livePulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
        @media (max-width: 1024px) { .projects-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 680px)  { .projects-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
