'use client'
import { useEffect, useRef } from 'react'

// Section 5 — Real builds. Real results
const cases = [
  {
    industry: 'Travel & Hospitality',
    color: '#2563eb',
    icon: 'bi-airplane-fill',
    company: 'Shiv Tours & Travels',
    headline: 'Booking workflow on autopilot, repeat customers tracked properly',
    summary:
      'Replaced WhatsApp + Excel chaos with a unified Zoho CRM, Books and Flow stack. Itinerary templates, automated quote-to-booking and a post-trip engagement loop.',
    metrics: [
      { label: 'Booking TAT',    value: '3d → 4h' },
      { label: 'Repeat rate',    value: '+38%' },
      { label: 'Manual tasks',   value: '−72%' },
    ],
    stack: ['Zoho CRM', 'Zoho Books', 'Zoho Flow', 'Zoho Sign'],
  },
  {
    industry: 'Paper Distribution',
    color: '#dc2626',
    icon: 'bi-bar-chart-fill',
    company: 'Image Star · Chennai',
    headline: 'Tally to Zoho Books — clean migration, GST-ready invoicing',
    summary:
      'Migrated 1,522 customers and 506 vendors from Tally with zero data loss. Custom GST tax invoice template, AR ageing, and finance review collapsed from 90 minutes to 10.',
    metrics: [
      { label: 'Migration time', value: '4 weeks' },
      { label: 'Customers',      value: '1,522' },
      { label: 'Manual exports', value: '0' },
    ],
    stack: ['Zoho Books', 'GST', 'Tally Migration', 'AR Ageing'],
  },
  {
    industry: 'Construction',
    color: '#f59e0b',
    icon: 'bi-bricks',
    company: 'Brite Decking · Australia',
    headline: 'Lead-to-revenue architecture with UTM cascade',
    summary:
      'Designed a 5-stage pipeline (Lead → Opp → Estimate → Sales Order → Invoice) wired into Zoho CRM, Books and Avanser call tracking. 7-step UTM source cascade for true attribution.',
    metrics: [
      { label: 'Win-rate clarity', value: '100%' },
      { label: 'Lead-to-quote',    value: '3d → 6h' },
      { label: 'Source attrib.',   value: '100%' },
    ],
    stack: ['Zoho CRM', 'Zoho Books', 'Avanser', 'UTM cascade'],
  },
]

export default function CaseStudies() {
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
    <section id="case-studies" ref={ref} style={{ background: '#fff', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '5%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(220,38,38,0.06), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '5%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.06), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="row align-items-end mb-5 fade-up">
          <div className="col-lg-8">
            <div className="section-label">Case Studies</div>
            <h2 className="section-title">
              Real builds. <span className="grad-blue-red">Real results</span>
            </h2>
            <p className="section-sub">
              Every project ZoFlowX takes on ends in a measurable change — faster operations, cleaner data, better margins. Here's what that looks like in practice.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0 d-none d-lg-block">
            <a href="#contact" className="link-reveal">
              See More Case Studies <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4">
          {cases.map((c, i) => (
            <div key={c.company} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${i * 0.08}s` }}>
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
                  el.style.boxShadow = `0 30px 70px ${c.color}22`
                  el.style.borderColor = c.color
                  el.querySelector('.cs-bar').style.transform = 'scaleX(1)'
                  el.querySelector('.cs-icon').style.background = c.color
                  el.querySelector('.cs-icon').style.color = '#fff'
                  el.querySelector('.cs-icon').style.transform = 'rotate(-6deg) scale(1.08)'
                  el.querySelector('.cs-glow').style.opacity = '1'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.cs-bar').style.transform = 'scaleX(0)'
                  el.querySelector('.cs-icon').style.background = `${c.color}15`
                  el.querySelector('.cs-icon').style.color = c.color
                  el.querySelector('.cs-icon').style.transform = ''
                  el.querySelector('.cs-glow').style.opacity = '0'
                }}
              >
                <div className="cs-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: c.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.45s ease-out',
                }} />
                <div className="cs-glow" aria-hidden style={{
                  position: 'absolute', top: -60, right: -60, width: 220, height: 220,
                  borderRadius: '50%', background: `radial-gradient(circle, ${c.color}22, transparent 70%)`,
                  opacity: 0, transition: 'opacity 0.4s', pointerEvents: 'none',
                }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, position: 'relative' }}>
                  <div className="cs-icon" style={{
                    width: 52, height: 52, borderRadius: 13,
                    background: `${c.color}15`, color: c.color,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '1.45rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)', flexShrink: 0,
                  }}>
                    <i className={`bi ${c.icon}`} />
                  </div>
                  <span style={{
                    background: `${c.color}10`, color: c.color,
                    fontSize: '0.66rem', fontWeight: 800, letterSpacing: 1.5,
                    textTransform: 'uppercase', padding: '4px 10px', borderRadius: 50,
                    fontFamily: 'Inter,sans-serif',
                  }}>{c.industry}</span>
                </div>

                <div style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                  fontSize: '0.84rem', color: '#64748b', marginBottom: 6,
                  letterSpacing: '0.02em',
                }}>{c.company}</div>

                <h3 style={{
                  fontSize: '1.08rem', fontWeight: 800, marginBottom: 12,
                  color: '#0b1220', fontFamily: 'Plus Jakarta Sans,sans-serif',
                  lineHeight: 1.32, letterSpacing: '-0.012em',
                }}>{c.headline}</h3>

                <p style={{
                  fontSize: '0.9rem', color: '#64748b', lineHeight: 1.72,
                  marginBottom: 18, fontFamily: 'Inter,sans-serif', flex: 1,
                }}>{c.summary}</p>

                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0,
                  padding: '14px 0', borderTop: '1px solid #f0ece6', borderBottom: '1px solid #f0ece6',
                  marginBottom: 16,
                }}>
                  {c.metrics.map((m, mi, marr) => (
                    <div key={m.label} style={{
                      textAlign: 'center', padding: '0 6px',
                      borderRight: mi < marr.length - 1 ? '1px solid #f0ece6' : 'none',
                    }}>
                      <div style={{
                        fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                        fontSize: '0.98rem', color: c.color, marginBottom: 3, lineHeight: 1.1,
                      }}>{m.value}</div>
                      <div style={{
                        fontSize: '0.66rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif',
                        lineHeight: 1.3,
                      }}>{m.label}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {c.stack.map(s => (
                    <span key={s} style={{
                      fontSize: '0.7rem', fontWeight: 600,
                      background: '#f6f1ea', color: '#475569',
                      padding: '3px 9px', borderRadius: 50,
                      fontFamily: 'Inter,sans-serif',
                    }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up text-center d-lg-none" style={{ marginTop: 40 }}>
          <a href="#contact" className="link-reveal">
            See More Case Studies <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
