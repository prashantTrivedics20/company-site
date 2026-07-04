import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const highlights = [
  { icon: '💼', val: '2+ Years', label: 'Professional Engineering', color: '#ff6b00' },
  { icon: '🚀', val: '5+ Products', label: 'Live in Production', color: '#ffb800' },
  { icon: '🤖', val: 'AI Expert', label: 'LangChain · LangGraph · GPT-4', color: '#ff4d6d' },
  { icon: '🎓', val: 'B.Tech (AI/ML)', label: 'GLA University, Mathura', color: '#00d4aa' },
]

const achievements = [
  { pct: '30%', label: 'API Processing Delay Reduced', color: '#ff6b00' },
  { pct: '40%', label: 'System Scalability Improved', color: '#ffb800' },
  { pct: '35%', label: 'Operational Efficiency Gained', color: '#00d4aa' },
  { pct: '50%', label: 'Manual Tasks Automated', color: '#a3e635' },
]

export default function Founder() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section id="founder" style={{ padding: '100px 24px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} style={{ marginBottom: 56 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 11, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', color: '#ff6b00', marginBottom: 16 }}>
            <span style={{ width: 6, height: 6, background: '#ff6b00', borderRadius: '50%' }} /> Meet the Founder
          </div>
          <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 'clamp(28px,4vw,46px)', fontWeight: 800 }}>
            Built by a <span style={{ background: 'linear-gradient(135deg,#ff6b00,#ffb800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'inline-block' }}>Real Engineer</span>
          </h2>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 60, alignItems: 'start' }} className="founder-grid">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }} className="founder-left">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginBottom: 28 }}>
              {/* Photo - Replace /images/prashant.jpg with your actual photo */}
              <div style={{ width: 140, height: 140, borderRadius: '50%', overflow: 'hidden', border: '4px solid rgba(255,107,0,0.3)', boxShadow: '0 8px 32px rgba(255,107,0,0.25)', position: 'relative' }}>
                <img 
                  src="/images/prashant.jpeg" 
                  alt="Prashant Kumar Trivedi" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = document.createElement('div');
                    fallback.style.cssText = 'width:100%;height:100%;background:linear-gradient(135deg,#ff6b00,#ffb800);display:flex;align-items:center;justify-content:center;font-family:"Space Grotesk",sans-serif;font-size:44px;font-weight:800;color:#fff';
                    fallback.textContent = 'PT';
                    e.target.parentElement.appendChild(fallback);
                  }} 
                />
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)', color: '#00d4aa', fontSize: 12, fontWeight: 600, padding: '6px 14px', borderRadius: 100 }}>
                <span style={{ width: 7, height: 7, background: '#00d4aa', borderRadius: '50%', animation: 'blink 2s infinite' }} /> Open to Projects
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: '💼', label: 'View Portfolio', href: 'https://prashant-dev-eight.vercel.app/' },
                { icon: '📧', label: 'prashant.trivedi07991@gmail.com', href: 'mailto:prashant.trivedi07991@gmail.com' },
                { icon: '📞', label: '+91 7991 666 248', href: 'tel:+917991666248' },
                { icon: '💼', label: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/prashant-trivedi-66956b219/' },
                { icon: '🚀', label: 'View Live Projects', href: '#work' },
              ].map(l => (
                <a key={l.label} href={l.href} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--text2)', padding: '10px 14px', background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 10, transition: 'all 0.2s', wordBreak: 'break-all' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(255,107,0,0.3)'; e.currentTarget.style.color = '#ff6b00' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--b1)'; e.currentTarget.style.color = 'var(--text2)' }}>
                  <span style={{ flexShrink: 0 }}>{l.icon}</span>{l.label}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }}>
            <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Prashant Kumar Trivedi</h3>
            <p style={{ fontSize: 14, color: '#ff6b00', fontWeight: 600, marginBottom: 20 }}>Founder & Lead Engineer · Nexaura Tech</p>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 16 }}>
              As a <strong style={{ color: 'var(--text)' }}>Software Engineer with 2+ years of professional experience</strong>, I've designed and built <strong style={{ color: 'var(--text)' }}>scalable backend systems</strong> that power global diagnostic tool platforms and data processing systems at <strong style={{ color: 'var(--text)' }}>Ksolves India Limited</strong>.
            </p>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 16 }}>
              My expertise lies in <strong style={{ color: 'var(--text)' }}>architecting robust RESTful APIs</strong>, <strong style={{ color: 'var(--text)' }}>integrating third-party services</strong> (Crelio Health, ShipHero, MyLabBox, Twilio, Fax APIs), and <strong style={{ color: 'var(--text)' }}>implementing Redis-based queue management</strong> for asynchronous task processing and improved scalability.
            </p>
            <p style={{ fontSize: 15, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 28 }}>
              I've also pioneered <strong style={{ color: 'var(--text)' }}>Python-based data processing solutions</strong> using FastAPI, worked on <strong style={{ color: 'var(--text)' }}>geospatial data analysis</strong> with QGIS, and built <strong style={{ color: 'var(--text)' }}>AI integrations</strong> using LangChain, LangGraph, and GPT-4. At Nexaura Tech, I bring this same production-grade engineering rigor to every project — delivering <strong style={{ color: 'var(--text)' }}>5+ live products</strong> serving real customers worldwide.
            </p>

            {/* Highlights */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 14, marginBottom: 28 }}>
              {highlights.map(h => (
                <div key={h.val} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 14, padding: 16, transition: 'border-color 0.2s' }}
                  onMouseEnter={e => e.currentTarget.style.borderColor = h.color + '44'}
                  onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--b1)'}>
                  <div style={{ width: 36, height: 36, background: h.color + '18', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{h.icon}</div>
                  <div><strong style={{ display: 'block', fontSize: 14, fontWeight: 700 }}>{h.val}</strong><span style={{ fontSize: 12, color: 'var(--text3)' }}>{h.label}</span></div>
                </div>
              ))}
            </div>

            {/* Professional Experience */}
            <div style={{ marginBottom: 28 }}>
              <h4 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Professional Experience</h4>
              
              {/* Ksolves - Full-time */}
              <div style={{ background: 'var(--card)', border: '1px solid rgba(255,107,0,0.3)', borderRadius: 16, padding: 28, position: 'relative', overflow: 'hidden', marginBottom: 20 }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: 'linear-gradient(135deg,#ff6b00,#ffb800)' }} />
                <div style={{ paddingLeft: 8 }}>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Software Engineer</div>
                  <div style={{ fontSize: 14, fontWeight: 600, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 4, display: 'inline-block' }}>Ksolves India Limited</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>Sep 2024 – Mar 2026 · 1 yr 7 mos · Full-time</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>📍 Noida · On-site</div>
                
                {/* Backend Development */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Backend Development & API Integration:</div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      'Designed & developed scalable RESTful APIs with Node.js, Express.js & TypeScript for Global Diagnostic Tool platform',
                      'Integrated 5+ third-party APIs (Crelio Health, ShipHero, MyLabBox, Twilio, Fax) for lab operations & order management',
                      'Implemented Redis-based queue management for asynchronous tasks — improved scalability & reliability',
                      'Developed webhooks and automated workflows to process real-time updates from external systems',
                      'Created cron jobs & background services for order synchronization, status updates, and scheduled operations',
                      'Designed & optimized MySQL & MongoDB schemas — enhanced performance & scalability',
                      'Implemented JWT authentication, request validation, and secure API architecture',
                      'Created & maintained Swagger API documentation for standardized API specifications'
                    ].map(p => (
                      <li key={p} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'flex-start', gap: 8, lineHeight: 1.6 }}>
                        <span style={{ color: '#00d4aa', fontSize: 11, marginTop: 4, flexShrink: 0 }}>✓</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Python Projects */}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Python Development & Data Processing:</div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {[
                      'LCF Project: Built FastAPI services for data processing & backend tasks',
                      'Extracted structured data from PDFs using pdfplumber and Python libraries',
                      'Optimized PDF parsing workflows for better efficiency and accuracy',
                      'LightBox Project: Worked on county-level geospatial data analysis with QGIS',
                      'Analyzed parcel and assessment data updates across counties',
                      'Performed SQL operations to maintain county datasets & ensure data synchronization'
                    ].map(p => (
                      <li key={p} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'flex-start', gap: 8, lineHeight: 1.6 }}>
                        <span style={{ color: '#ffb800', fontSize: 11, marginTop: 4, flexShrink: 0 }}>✓</span>{p}
                      </li>
                    ))}
                  </ul>
                </div>

                  {/* Collaboration */}
                  <div style={{ background: 'rgba(0,212,170,0.08)', border: '1px solid rgba(0,212,170,0.2)', borderRadius: 10, padding: 12 }}>
                    <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6 }}>
                      <strong style={{ color: '#00d4aa' }}>Collaboration:</strong> Worked with cross-functional teams including frontend developers and QA engineers to deliver scalable production-ready features.
                    </div>
                  </div>

                  {/* Skills */}
                  <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['AWS', 'GraphQL', 'Node.js', 'Express.js', 'TypeScript', 'Python', 'FastAPI', 'Redis', 'MySQL', 'MongoDB'].map(skill => (
                      <span key={skill} style={{ background: 'rgba(255,107,0,0.1)', border: '1px solid rgba(255,107,0,0.2)', color: '#ff6b00', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 100 }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Ksolves - Internship */}
              <div style={{ background: 'var(--card)', border: '1px solid rgba(0,212,170,0.3)', borderRadius: 16, padding: 28, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: 4, height: '100%', background: 'linear-gradient(135deg,#00d4aa,#00b894)' }} />
                <div style={{ paddingLeft: 8 }}>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 4 }}>Software Developer Intern</div>
                  <div style={{ fontSize: 14, fontWeight: 600, background: 'linear-gradient(135deg,#00d4aa,#00b894)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 4, display: 'inline-block' }}>Ksolves India Limited</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 4 }}>Mar 2024 – Sep 2024 · 7 mos · Internship</div>
                  <div style={{ fontSize: 12, color: 'var(--text3)', marginBottom: 16 }}>📍 Noida · On-site</div>
                  
                  {/* Internship Highlights */}
                  <div style={{ marginBottom: 16 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', marginBottom: 10 }}>Key Contributions:</div>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {[
                        'Built RESTful APIs using Node.js, Express.js, and TypeScript for production applications',
                        'Worked on database design and optimization with PostgreSQL and MongoDB',
                        'Integrated third-party APIs and services for enhanced functionality',
                        'Implemented authentication and authorization using JWT tokens',
                        'Collaborated with senior engineers on full-stack development projects',
                        'Participated in code reviews and agile development processes',
                        'Gained hands-on experience with cloud services and deployment workflows'
                      ].map(p => (
                        <li key={p} style={{ fontSize: 13, color: 'var(--text2)', display: 'flex', alignItems: 'flex-start', gap: 8, lineHeight: 1.6 }}>
                          <span style={{ color: '#00d4aa', fontSize: 11, marginTop: 4, flexShrink: 0 }}>✓</span>{p}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {['PostgreSQL', 'MongoDB', 'Node.js', 'Express.js', 'TypeScript', 'REST APIs', 'JWT Auth', 'Git', 'Agile'].map(skill => (
                      <span key={skill} style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.2)', color: '#00d4aa', fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 100 }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement bars */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 12, marginBottom: 28 }}>
              {achievements.map(a => (
                <div key={a.label} style={{ background: 'var(--card)', border: '1px solid var(--b1)', borderRadius: 12, padding: '14px 16px' }}>
                  <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 28, fontWeight: 800, background: `linear-gradient(135deg,${a.color},${a.color}aa)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'block' }}>{a.pct}</div>
                  <div style={{ fontSize: 12, color: 'var(--text2)', fontWeight: 500, lineHeight: 1.4 }}>{a.label}</div>
                </div>
              ))}
            </div>

            <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'linear-gradient(135deg,#ff6b00,#ffb800)', color: '#fff', padding: '14px 32px', borderRadius: 100, fontWeight: 700, fontSize: 15, boxShadow: '0 8px 28px rgba(255,107,0,0.35)', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
              Work With Me <i className="fa-solid fa-arrow-right" />
            </a>
          </motion.div>
        </div>
      </div>
      <style>{`
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
        .founder-left{position:sticky;top:100px}
        @media(max-width:900px){
          .founder-grid{grid-template-columns:1fr!important}
          .founder-left{position:relative!important;top:0!important;margin-bottom:40px}
        }
      `}</style>
    </section>
  )
}
