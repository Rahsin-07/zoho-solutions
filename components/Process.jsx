'use client'
import { useEffect, useRef } from 'react'

// How ZoFlowX works: 6 steps in 2-6 weeks
const steps = [
  { num: '01', icon: 'bi-search',          title: 'Free 30-min Audit',   desc: 'We map how your business runs today, list the gaps and tell you which Zoho apps make sense, no slide deck, no pressure.' },
  { num: '02', icon: 'bi-clipboard-data',  title: 'Stack Recommendation',desc: 'A clean recommendation: which apps you need now, which to add later, which to skip. With a clear, fixed-scope quote.' },
  { num: '03', icon: 'bi-easel2-fill',     title: 'Configuration Design',desc: 'We design the workflows, fields, automations and roles around your real process, not the textbook one. You approve before we touch anything.' },
  { num: '04', icon: 'bi-hammer',          title: 'Build & Migrate',     desc: 'Our certified team builds the stack and migrates your data from spreadsheets, HubSpot, Salesforce or legacy tools, cleanly and accurately.' },
  { num: '05', icon: 'bi-mortarboard',     title: 'Training & Handover', desc: "Admin training, end-user walkthroughs, video documentation. We don't give you a black box. Your team owns the system from day one." },
  { num: '06', icon: 'bi-headset',         title: 'Post-launch Support', desc: '30 days of post-launch support included. After that, retainer or on-demand, your call. We stay one Slack/WhatsApp message away.' },
]

const STEP_COLORS = [
  { ring: '#3b82f6', node: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
  { ring: '#ef4444', node: 'linear-gradient(135deg, #dc2626, #ef4444)' },
  { ring: '#fbbf24', node: 'linear-gradient(135deg, #f59e0b, #d97706)' },
  { ring: '#3b82f6', node: 'linear-gradient(135deg, #2563eb, #3b82f6)' },
  { ring: '#ef4444', node: 'linear-gradient(135deg, #dc2626, #ef4444)' },
  { ring: '#fbbf24', node: 'linear-gradient(135deg, #f59e0b, #d97706)' },
]

export default function Process() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const row1 = steps.slice(0, 3)
  const row2 = steps.slice(3, 6)

  return (
    <section id="process" ref={ref} style={{
      background: 'linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)',
      position: 'relative', overflow: 'hidden', color: '#fff',
    }}>
      <div aria-hidden style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 80% 20%, rgba(99,179,237,0.22) 0%, transparent 55%), radial-gradient(ellipse at 10% 80%, rgba(220,38,38,0.16) 0%, transparent 50%), radial-gradient(ellipse at 50% 100%, rgba(245,158,11,0.14) 0%, transparent 55%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.25 }} className="grid-pattern-light" />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 10,
              fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.8px',
              textTransform: 'uppercase', color: '#f59e0b', marginBottom: 14,
            }}>
              <span style={{ width: 28, height: 2, background: 'currentColor', borderRadius: 2 }} />
              How ZoFlowX Works
            </span>
          </div>
          <h2 style={{
            fontFamily: 'inter Sans,sans-serif',
            fontSize: 'clamp(2rem, 4.3vw, 3.15rem)', fontWeight: 800,
            color: '#fff', marginBottom: 18, letterSpacing: '-0.024em', lineHeight: 1.08,
          }}>
            From kickoff to <span style={{
              background: 'linear-gradient(95deg, #93c5fd, #fca5a5, #fcd34d)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>go-live</span> in 2 to 6 weeks
          </h2>
          <p style={{
            color: 'rgba(255,255,255,0.74)', fontSize: '1.04rem',
            maxWidth: 760, margin: '0 auto',
            fontFamily: 'Inter,sans-serif', lineHeight: 1.72,
          }}>
            We've shipped Zoho implementations across 25+ industries. The process is simple, predictable, and built to keep you in control at every step. Custom Creator builds run 6 to 10 weeks.
          </p>
        </div>

        {/* Desktop horizontal timeline — 6 steps in 2 rows of 3 */}
        <div className="d-none d-lg-block fade-up" style={{ marginTop: 60 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, marginBottom: 60, position: 'relative' }}>
            <div aria-hidden style={{
              position: 'absolute', top: 36, left: '14%', right: '14%', height: 3,
              background: 'linear-gradient(90deg, rgba(147,197,253,0.50) 0%, rgba(252,165,165,0.55) 50%, rgba(252,211,77,0.6) 100%)',
              borderRadius: 3,
            }} />
            {row1.map((s, i) => {
              const c = STEP_COLORS[i]
              return (
                <div key={s.num} className="step-cell" style={{ textAlign: 'center', position: 'relative' }}>
                  <div className="step-node" style={{
                    width: 76, height: 76, margin: '0 auto 22px',
                    borderRadius: '50%', background: c.node,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '1.65rem',
                    boxShadow: `0 10px 28px ${c.ring}66, 0 0 0 6px #0b1220, 0 0 0 7px ${c.ring}66`,
                    transition: 'transform 0.36s cubic-bezier(.2,.7,.2,1)',
                    position: 'relative', zIndex: 2,
                  }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <div style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '0.72rem', fontWeight: 800, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 6 }}>STEP {s.num}</div>
                  <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '1.12rem', fontWeight: 800, color: '#fff', marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, fontFamily: 'Inter,sans-serif', padding: '0 12px', marginBottom: 0 }}>{s.desc}</p>
                </div>
              )
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28, position: 'relative' }}>
            <div aria-hidden style={{
              position: 'absolute', top: 36, left: '14%', right: '14%', height: 3,
              background: 'linear-gradient(90deg, rgba(147,197,253,0.50) 0%, rgba(252,165,165,0.55) 50%, rgba(252,211,77,0.6) 100%)',
              borderRadius: 3,
            }} />
            {row2.map((s, i) => {
              const c = STEP_COLORS[i + 3]
              return (
                <div key={s.num} className="step-cell" style={{ textAlign: 'center', position: 'relative' }}>
                  <div className="step-node" style={{
                    width: 76, height: 76, margin: '0 auto 22px',
                    borderRadius: '50%', background: c.node,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#fff', fontSize: '1.65rem',
                    boxShadow: `0 10px 28px ${c.ring}66, 0 0 0 6px #0b1220, 0 0 0 7px ${c.ring}66`,
                    transition: 'transform 0.36s cubic-bezier(.2,.7,.2,1)',
                    position: 'relative', zIndex: 2,
                  }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <div style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '0.72rem', fontWeight: 800, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 6 }}>STEP {s.num}</div>
                  <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '1.12rem', fontWeight: 800, color: '#fff', marginBottom: 10, lineHeight: 1.3 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.72)', lineHeight: 1.65, fontFamily: 'Inter,sans-serif', padding: '0 12px', marginBottom: 0 }}>{s.desc}</p>
                </div>
              )
            })}
          </div>
          <style>{`
            .step-cell:hover .step-node { transform: translateY(-6px) scale(1.07); }
          `}</style>
        </div>

        {/* Mobile vertical timeline */}
        <div className="d-lg-none fade-up">
          {steps.map((s, i) => {
            const c = STEP_COLORS[i]
            return (
              <div key={s.num} style={{ display: 'flex', gap: 20, padding: '20px 0', position: 'relative' }}>
                {i < steps.length - 1 && (
                  <div aria-hidden style={{
                    position: 'absolute', left: 29, top: 72,
                    width: 2, height: 'calc(100% - 42px)',
                    background: `linear-gradient(180deg, ${c.ring}80, ${STEP_COLORS[i+1].ring}80)`,
                  }} />
                )}
                <div style={{
                  width: 60, height: 60, minWidth: 60, borderRadius: '50%',
                  background: c.node, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', fontSize: '1.3rem',
                  boxShadow: `0 8px 22px ${c.ring}66`, zIndex: 1,
                }}>
                  <i className={`bi ${s.icon}`} />
                </div>
                <div style={{ paddingTop: 6 }}>
                  <div style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '0.7rem', fontWeight: 800, color: '#f59e0b', letterSpacing: 2.2, marginBottom: 4 }}>STEP {s.num}</div>
                  <h3 style={{ fontFamily: 'inter Sans,sans-serif', fontSize: '1.1rem', fontWeight: 800, color: '#fff', marginBottom: 6 }}>{s.title}</h3>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, fontFamily: 'Inter,sans-serif' }}>{s.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 60 }}>
          <p style={{
            color: 'rgba(255,255,255,0.74)', fontFamily: 'Inter,sans-serif',
            fontSize: '0.95rem', marginBottom: 18,
          }}>Ready to take the first step? The free audit is on us.</p>
          <a
            href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent ahover"
            style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' , color:"white"}}
          >
            Start my Zoho project <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}