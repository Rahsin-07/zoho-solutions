'use client'
import { useEffect, useRef } from 'react'

const BOOKING_URL = 'https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation'

// Section 3: Industry-Specific Zoho Solutions (turnkey + in-progress + coming soon)
const solutions = [
  {
    status: 'LIVE',
    statusColor: '#10b981',
    color: '#2563eb',
    icon: 'bi-airplane-fill',
    title: 'Zoho CRM for Travel Agencies',
    desc: 'A fully wired solution for booking workflows, itinerary management, B2B agent portals and automated customer follow-ups, built and ready to deploy.',
    cta: 'Explore Travel CRM',
    apps: ['Zoho CRM', 'Zoho Books', 'Zoho Flow', 'Zoho Sign'],
  },
  {
    status: 'IN PROGRESS',
    statusColor: '#f59e0b',
    color: '#dc2626',
    icon: 'bi-bag-fill',
    title: 'Zoho for D2C E-commerce Brands',
    desc: 'Combined into one revenue engine for direct-to-consumer brands: Zoho Commerce, Inventory, Marketing Automation and Subscriptions.',
    cta: 'Discuss your build',
    apps: ['Zoho Commerce', 'Inventory', 'Marketing', 'Subscriptions'],
  },
  {
    status: 'COMING SOON',
    statusColor: '#94a3b8',
    color: '#f59e0b',
    icon: 'bi-people-fill',
    title: 'Zoho for HR & Recruitment Firms',
    desc: 'End-to-end hiring automation from posting jobs to tracking candidates to rolling out offers, with Zoho Recruit, Zoho Creator and Zoho Sign.',
    cta: 'Talk to an expert',
    apps: ['Zoho Recruit', 'Zoho Creator', 'Zoho Sign', 'Zoho People'],
  },
]

export default function SolutionLibrary() {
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

  return (
    <section id="solutions" ref={ref} style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '5%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.07), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '5%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.07), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label section-label-blue">Industry-Specific Solutions</div>
            <h2 className="section-title">
              Don't see exactly your industry? <span className="grad-blue-red">We've probably built it</span>
            </h2>
            <p className="section-sub">
              In addition to the general categories above, we've already built turnkey Zoho solutions for very specific industries: proven, live systems you can adopt quickly. Our solution library continues to expand, from Travel Agencies to Dental Clinics to D2C Brands.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0 d-none d-lg-block">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link-reveal">
              Request a custom solution page <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4">
          {solutions.map((s, i) => (
            <div key={s.title} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
                padding: '28px 26px', height: '100%',
                transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                position: 'relative', overflow: 'hidden',
                display: 'flex', flexDirection: 'column',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-7px)'
                  el.style.boxShadow = `0 30px 70px ${s.color}24`
                  el.style.borderColor = s.color
                  el.querySelector('.sl-bar').style.transform = 'scaleX(1)'
                  el.querySelector('.sl-icon').style.background = s.color
                  el.querySelector('.sl-icon').style.color = '#fff'
                  el.querySelector('.sl-icon').style.transform = 'rotate(-6deg) scale(1.08)'
                  el.querySelector('.sl-cta').style.gap = '12px'
                  el.querySelector('.sl-glow').style.opacity = '1'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.sl-bar').style.transform = 'scaleX(0)'
                  el.querySelector('.sl-icon').style.background = `${s.color}15`
                  el.querySelector('.sl-icon').style.color = s.color
                  el.querySelector('.sl-icon').style.transform = ''
                  el.querySelector('.sl-cta').style.gap = '8px'
                  el.querySelector('.sl-glow').style.opacity = '0'
                }}
              >
                <div className="sl-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: s.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.45s ease-out',
                }} />
                <div className="sl-glow" aria-hidden style={{
                  position: 'absolute', top: -60, right: -60, width: 220, height: 220,
                  borderRadius: '50%', background: `radial-gradient(circle, ${s.color}24, transparent 70%)`,
                  opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none',
                }} />

                {/* Status badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16, position: 'relative' }}>
                  <div className="sl-icon" style={{
                    width: 54, height: 54, borderRadius: 14,
                    background: `${s.color}15`, color: s.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.5rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                  }}>
                    <i className={`bi ${s.icon}`} />
                  </div>
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: `${s.statusColor}15`, color: s.statusColor,
                    fontSize: '0.62rem', fontWeight: 800, letterSpacing: 2,
                    textTransform: 'uppercase', padding: '5px 11px', borderRadius: 50,
                    fontFamily: 'Inter,sans-serif',
                    border: `1px solid ${s.statusColor}33`,
                  }}>
                    <span style={{
                      width: 6, height: 6, borderRadius: '50%', background: s.statusColor,
                      animation: s.status === 'LIVE' ? 'pulse-soft 2s ease infinite' : 'none',
                    }} />
                    {s.status}
                  </span>
                </div>

                <h3 style={{
                  fontSize: '1.16rem', fontWeight: 800, marginBottom: 12,
                  color: '#0b1220', fontFamily: 'inter Sans,sans-serif',
                  lineHeight: 1.32, letterSpacing: '-0.012em', position: 'relative',
                }}>{s.title}</h3>

                <p style={{
                  fontSize: '0.92rem', color: '#64748b', lineHeight: 1.72,
                  marginBottom: 18, fontFamily: 'Inter,sans-serif', flex: 1, position: 'relative',
                }}>{s.desc}</p>

                {/* Apps stack */}
                <div style={{
                  display: 'flex', flexWrap: 'wrap', gap: 6,
                  marginBottom: 18, position: 'relative',
                  paddingTop: 16, borderTop: '1px solid #f0ece6',
                }}>
                  {s.apps.map(a => (
                    <span key={a} style={{
                      fontSize: '0.7rem', fontWeight: 600,
                      background: '#f6f1ea', color: '#475569',
                      padding: '4px 10px', borderRadius: 50,
                      fontFamily: 'Inter,sans-serif',
                    }}>{a}</span>
                  ))}
                </div>

                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="sl-cta" style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  fontSize: '0.86rem', fontWeight: 700, color: s.color,
                  textDecoration: 'none', fontFamily: 'inter Sans,sans-serif',
                  transition: 'gap 0.28s var(--ease-out)', marginTop: 'auto', position: 'relative',
                }}>
                  {s.cta} <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="fade-up" style={{
          background: 'linear-gradient(135deg, #0b1220 0%, #1e3a8a 100%)',
          borderRadius: 24, padding: '46px 40px', marginTop: 60,
          position: 'relative', overflow: 'hidden',
        }}>
          <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.22 }} className="dot-grid-light" />
          <div aria-hidden style={{
            position: 'absolute', top: '-40%', right: '-10%', width: 420, height: 420,
            background: 'radial-gradient(circle, rgba(220,38,38,0.30), transparent 65%)', filter: 'blur(40px)',
          }} />
          <div aria-hidden style={{
            position: 'absolute', bottom: '-40%', left: '-10%', width: 380, height: 380,
            background: 'radial-gradient(circle, rgba(245,158,11,0.22), transparent 65%)', filter: 'blur(40px)',
          }} />
          <div className="row align-items-center position-relative g-4">
            <div className="col-lg-8">
              <div style={{
                fontSize: '0.72rem', fontWeight: 700, letterSpacing: '2.5px',
                textTransform: 'uppercase', color: '#f59e0b', marginBottom: 12,
              }}>One partner. Every Zoho stack.</div>
              <h3 style={{
                color: '#fff', fontFamily: 'inter Sans,sans-serif',
                fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', marginBottom: 8,
                lineHeight: 1.2, letterSpacing: '-0.018em',
              }}>
                Design, build, integrate, train and support, all under one Certified Zoho Partner.
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.96rem', marginBottom: 0, fontFamily: 'Inter,sans-serif' }}>
                Founder-led delivery. Documentation-first builds. 30 days of post-launch support. No junior handoffs.
              </p>
            </div>
            <div className="col-lg-4 text-lg-end">
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn-accent ahover" style={{ background: '#dc2626', borderColor: '#dc2626', color: '#fff' }}>
                Request a custom solution <i className="bi bi-arrow-right" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}