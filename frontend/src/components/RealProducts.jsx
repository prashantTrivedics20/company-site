import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const projects = [
  {
    name: 'QRDine',
    category: 'Food & Hospitality',
    tagline: 'Contactless Digital Menu & Order Management System',
    desc: 'A QR-code based ordering system for restaurants. Customers scan, browse, and place orders without app downloads. Orders route to a real-time kitchen display. Owners get analytics on peak hours, bestsellers, and payment tracking.',
    problem: 'Manual order-taking caused errors, delays, and poor customer experience in busy environments.',
    approach: 'Full-stack system with real-time socket communication, customer menu, kitchen display board, and analytics dashboard.',
    tech: ['React', 'Node.js', 'MongoDB', 'Socket.io', 'Redis', 'Tailwind CSS'],
    highlights: ['QR scan → order with zero app install', 'Real-time kitchen display system', 'Owner analytics: peak hours, bestsellers, payments'],
    status: 'Live',
    accentColor: '#f97316',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=80&fit=crop',
    imageAlt: 'Modern restaurant dining environment',
    url: 'https://restaurent-qrcode.vercel.app/',
  },
  {
    name: 'NexaPrep AI',
    category: 'Education & EdTech',
    tagline: 'AI-Powered Interview Practice Platform',
    desc: 'A platform where job seekers practice technical and behavioural interview questions with AI-generated prompts, structured evaluation, and feedback. Tracks progress across sessions.',
    problem: 'Candidates struggle to prepare consistently without an available human interviewer.',
    approach: 'LLM integration to generate contextual questions, evaluate answers, and deliver structured improvement feedback.',
    tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
    highlights: ['AI-generated contextual questions', 'Per-answer feedback and scoring', 'Session history and progress tracking'],
    status: 'Live',
    accentColor: '#10b981',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&q=80&fit=crop',
    imageAlt: 'Student using digital learning technology',
    url: 'https://nexa-prep-ai-interviews.vercel.app/',
  },
  {
    name: 'Nexa Doc Hub',
    category: 'SaaS & Productivity',
    tagline: 'Document Library Management System',
    desc: 'A centralized document management system with full-text search, category tagging, and secure cloud-backed access. Designed for teams managing high volumes of structured files.',
    problem: 'Documents scattered across email, shared drives, and local folders — impossible to find or version consistently.',
    approach: 'Structured library with full-text search, category and tag organization, and role-based access controls.',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS S3'],
    highlights: ['Full-text search across document library', 'Category and tag-based organization', 'Secure file storage with access controls'],
    status: 'Live',
    accentColor: '#8b5cf6',
    image: 'https://images.unsplash.com/photo-1568992687947-868a62a9f521?w=900&q=80&fit=crop',
    imageAlt: 'Professional document management environment',
    url: 'https://nexaaura-doc-hub.vercel.app/',
  },
]

function ProjectCard({ project, i, inView }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: i * 0.1, duration: 0.45 }}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 16, overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        transition: 'all 0.22s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = `0 20px 48px rgba(0,0,0,0.1)`
        e.currentTarget.style.borderColor = project.accentColor + '44'
        e.currentTarget.style.transform = 'translateY(-5px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', height: 220, overflow: 'hidden', background: 'var(--bg3)', flexShrink: 0 }}>
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          onError={e => {
            e.currentTarget.parentElement.style.background = `linear-gradient(135deg, ${project.accentColor}22, ${project.accentColor}08)`
            e.currentTarget.style.display = 'none'
          }}
        />
        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.04), rgba(0,0,0,0.45))',
        }} aria-hidden="true" />

        {/* Accent bar */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: project.accentColor }} aria-hidden="true" />

        {/* Category chip */}
        <div style={{
          position: 'absolute', top: 14, left: 16,
          background: 'rgba(0,0,0,0.55)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 100, padding: '4px 12px',
          fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.9)',
          letterSpacing: '0.3px',
        }}>
          {project.category}
        </div>

        {/* Status badge */}
        {project.status === 'Live' && (
          <div style={{
            position: 'absolute', top: 14, right: 14,
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(52,168,83,0.15)',
            border: '1px solid rgba(52,168,83,0.3)',
            borderRadius: 100, padding: '4px 10px',
            fontSize: 11, fontWeight: 600, color: '#34d399',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#34d399', animation: 'pulse 2s infinite' }} />
            Live
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: '22px 24px 24px', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text)', marginBottom: 4 }}>{project.name}</h3>
        <p style={{ fontSize: 13, fontWeight: 600, color: project.accentColor, marginBottom: 12 }}>{project.tagline}</p>
        <p style={{ fontSize: 14, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 18 }}>{project.desc}</p>

        {/* Problem / Approach */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 18 }}>
          {[['Problem', project.problem], ['Approach', project.approach]].map(([label, text]) => (
            <div key={label} style={{
              padding: '11px 13px',
              background: 'var(--bg2)', borderRadius: 8,
              border: '1px solid var(--border)',
            }}>
              <p style={{ fontSize: 10, fontWeight: 700, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 5 }}>
                {label}
              </p>
              <p style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <ul style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 18 }}>
          {project.highlights.map(h => (
            <li key={h} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text2)' }}>
              <span style={{ color: project.accentColor, flexShrink: 0, fontSize: 12, marginTop: 1, fontWeight: 700 }}>✓</span>
              {h}
            </li>
          ))}
        </ul>

        {/* Tech tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 20, flex: 1, alignContent: 'flex-start' }}>
          {project.tech.map(t => (
            <span key={t} style={{
              fontSize: 11, fontWeight: 500, padding: '3px 9px',
              borderRadius: 4, background: 'var(--bg3)',
              color: 'var(--text2)', border: '1px solid var(--border)',
            }}>
              {t}
            </span>
          ))}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              fontSize: 13, fontWeight: 700, color: project.accentColor,
              transition: 'gap 0.15s',
              marginTop: 'auto',
            }}
            onMouseEnter={e => e.currentTarget.style.gap = '12px'}
            onMouseLeave={e => e.currentTarget.style.gap = '8px'}
          >
            View live project
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        )}
      </div>
    </motion.article>
  )
}

export default function RealProducts() {
  const [ref, inView] = useInView({ threshold: 0.08, triggerOnce: true })

  return (
    <section id="projects" style={{ padding: '96px 0', background: 'var(--bg2)' }}>
      <div className="container">

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.38 }}
          style={{
            display: 'flex', alignItems: 'flex-end',
            justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
            marginBottom: 52,
          }}
        >
          <div style={{ maxWidth: 560 }}>
            <span className="section-label">Selected projects</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 700, marginBottom: 14, lineHeight: 1.18 }}>
              Products built in production
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text2)', lineHeight: 1.7 }}>
              A selection of real applications we've designed, built, and deployed —
              each solving a specific business problem with a clear technical approach.
            </p>
          </div>
          <a href="#contact" className="btn btn-secondary" style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>
            Discuss your project
          </a>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="projects-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} project={p} i={i} inView={inView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.38, duration: 0.35 }}
          style={{
            marginTop: 40, textAlign: 'center',
            padding: '22px 24px',
            background: 'var(--card)', border: '1px solid var(--border)',
            borderRadius: 12,
          }}
        >
          <p style={{ fontSize: 15, color: 'var(--text2)' }}>
            Have a specific use case or product idea in mind?{' '}
            <a href="#contact" style={{ color: 'var(--primary)', fontWeight: 600 }}>
              Let's discuss it →
            </a>
          </p>
        </motion.div>
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.35} }
        @media (max-width: 1024px) { .projects-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 680px)  { .projects-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
