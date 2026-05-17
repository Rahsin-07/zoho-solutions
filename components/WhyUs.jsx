'use client'
import { useEffect, useRef } from 'react'

// Section 4 — Why ZoFlowX: 4 stats + founder quote
const stats = [
  {
    v: '13+',
    suffix: '',
    label: 'Years in the trenches',
    desc: 'Hands-on Zoho, CRM and automation work — not just theory.',
    icon: 'bi-clock-history',
    color: '#2563eb',
  },
  {
    v: '20+',
    suffix: '',
    label: 'Industries delivered',
    desc: "From travel agencies to manufacturing — we've configured Zoho for it.",
    icon: 'bi-grid-3x3-gap-fill',
    color: '#dc2626',
  },
  {
    v: '3x',
    suffix: '',
    label: 'Faster go-live',
    desc: 'Clear process. No scope creep. Your system goes live on schedule.',
    icon: 'bi-lightning-charge-fill',
    color: '#f59e0b',
  },
  {
    v: '100',
    suffix: '%',
    label: 'Founder-led delivery',
    desc: 'Every build is reviewed by Arul. No junior handoff, no surprises.',
    icon: 'bi-patch-check-fill',
    color: '#2563eb',
  },
]

export default function WhyUs() {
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
    <section id="why-us" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '-10%', left: '-5%', width: 480, height: 480, background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.07), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-blue">Why ZoFlowX</span>
          </div>
          <h2 className="section-title">
            Anyone can plan. <span className="grad-blue-red">Few can build</span>
          </h2>
          <p className="section-sub mx-auto">
            A trusted Zoho partner with 14+ years of hands-on CRM, automation and operations experience. From implementation to integration — we build Zoho stacks that work from day one.
          </p>
        </div>

        {/* Founder quote card */}
        <div className="fade-up" style={{ maxWidth: 940, margin: '0 auto 56px' }}>
          <div style={{
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
            padding: '32px 32px', position: 'relative', overflow: 'hidden',
            boxShadow: '0 18px 50px rgba(11,18,32,0.06)',
            display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap',
          }}>
            <div aria-hidden style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 4,
              background: 'var(--grad-tri)',
            }} />
            <i aria-hidden className="bi bi-quote" style={{
              position: 'absolute', top: 16, right: 26, fontSize: '5rem',
              color: '#2563eb', opacity: 0.12, lineHeight: 1,
            }} />

            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'linear-gradient(135deg, #2563eb, #dc2626, #f59e0b)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
              fontSize: '1.85rem', color: '#fff', flexShrink: 0,
              boxShadow: '0 14px 32px rgba(37,99,235,0.30)',
            }}>AR</div>
            <div style={{ flex: 1, minWidth: 240, position: 'relative' }}>
              <p style={{
                fontFamily: 'Plus Jakarta Sans,sans-serif',
                fontSize: 'clamp(1.05rem, 1.6vw, 1.22rem)',
                fontWeight: 600, color: '#0b1220', lineHeight: 1.45,
                marginBottom: 12, letterSpacing: '-0.012em',
              }}>
                "We don't just strategize — we get into the details, audit your tech, and build Zoho stacks that work from day one. That's the ZoFlowX promise."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                  fontSize: '0.96rem', color: '#0b1220',
                }}>Arul Raj</span>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#cbd5e1' }} />
                <span style={{
                  fontFamily: 'Inter,sans-serif', fontSize: '0.86rem', color: '#475569',
                }}>Founder, ZoFlowX · ex-Oracle, ex-Infosys</span>
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#cbd5e1' }} />
                <span style={{
                  fontFamily: 'Inter,sans-serif', fontSize: '0.82rem', fontWeight: 700,
                  color: '#dc2626',
                }}>13+ Years</span>
              </div>
              <div style={{ marginTop: 14 }}>
                <a href="#discovery-call" className="link-reveal">
                  Get a Zoho audit · free, 30 min <i className="bi bi-arrow-right" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 stat cards */}
        <div className="row g-4">
          {stats.map((s, i) => (
            <div key={s.label} className="col-md-6 col-lg-3 fade-up" style={{ transitionDelay: `${i * 0.06}s` }}>
              <div style={{
                background: '#fff', border: '1px solid #e8e3dc', borderRadius: 20,
                padding: '28px 24px', height: '100%',
                transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                position: 'relative', overflow: 'hidden',
                textAlign: 'center',
              }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateY(-6px)'
                  el.style.boxShadow = `0 24px 60px ${s.color}1f`
                  el.style.borderColor = s.color
                  el.querySelector('.st-bar').style.transform = 'scaleX(1)'
                  el.querySelector('.st-icon').style.background = s.color
                  el.querySelector('.st-icon').style.color = '#fff'
                  el.querySelector('.st-icon').style.transform = 'rotate(-6deg) scale(1.08)'
                  el.querySelector('.st-num').style.transform = 'scale(1.04)'
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.st-bar').style.transform = 'scaleX(0)'
                  el.querySelector('.st-icon').style.background = `${s.color}15`
                  el.querySelector('.st-icon').style.color = s.color
                  el.querySelector('.st-icon').style.transform = ''
                  el.querySelector('.st-num').style.transform = ''
                }}
              >
                <div className="st-bar" aria-hidden style={{
                  position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                  background: s.color, transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.4s ease-out',
                }} />

                <div className="st-icon" style={{
                  width: 54, height: 54, borderRadius: 14,
                  background: `${s.color}15`, color: s.color,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.45rem', transition: 'all 0.35s cubic-bezier(.2,.7,.2,1)',
                  marginBottom: 16,
                }}>
                  <i className={`bi ${s.icon}`} />
                </div>

                <div className="st-num" style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif',
                  fontSize: 'clamp(2rem, 3vw, 2.6rem)',
                  fontWeight: 800, color: s.color, lineHeight: 1, marginBottom: 8,
                  transition: 'transform 0.35s var(--ease-spring)',
                  letterSpacing: '-0.02em',
                }}>{s.v}<span style={{ fontSize: '0.6em', marginLeft: 2 }}>{s.suffix}</span></div>

                <div style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                  fontSize: '0.96rem', color: '#0b1220', marginBottom: 8,
                  letterSpacing: '-0.01em',
                }}>{s.label}</div>

                <div style={{
                  fontSize: '0.86rem', color: '#64748b', lineHeight: 1.6,
                  fontFamily: 'Inter,sans-serif',
                }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 50 }}>
          <a href="#discovery-call" className="btn-primary-custom ahover">
            Get a Zoho audit (free, 30 min) <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}
