'use client'
import { useEffect, useRef } from 'react'

// Section 4: Why ZoFlowX — 4 stages on a connected timeline spine
const stages = [
  {
    n: '01',
    v: '14+',
    suffix: '',
    label: 'Years in the trenches',
    desc: 'Hands-on Zoho, CRM and automation work, not just theory.',
    icon: 'bi-clock-history',
    color: '#2563eb',
  },
  {
    n: '02',
    v: '20+',
    suffix: '',
    label: 'Industries delivered',
    desc: "From travel agencies to manufacturing, we've configured Zoho for it.",
    icon: 'bi-grid-3x3-gap-fill',
    color: '#dc2626',
  },
  {
    n: '03',
    v: '3x',
    suffix: '',
    label: 'Faster go-live',
    desc: 'Clear process. No scope creep. Your system goes live on schedule.',
    icon: 'bi-lightning-charge-fill',
    color: '#f59e0b',
  },
  {
    n: '04',
    v: '100',
    suffix: '%',
    label: 'Founder-led delivery',
    desc: 'Every build is senior-reviewed. No junior handoff, no surprises.',
    icon: 'bi-patch-check-fill',
    color: '#2563eb',
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const railRef = useRef(null)
  const lastRowRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Stop the rail exactly at the last node's center (offsetTop ignores fade-up transforms)
  useEffect(() => {
    const setRail = () => {
      if (railRef.current && lastRowRef.current) {
        railRef.current.style.height = lastRowRef.current.offsetTop + 'px'
      }
    }
    const raf = requestAnimationFrame(setRail)
    const ro = new ResizeObserver(setRail)
    if (lastRowRef.current?.parentElement) ro.observe(lastRowRef.current.parentElement)
    window.addEventListener('resize', setRail)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('resize', setRail) }
  }, [])

  return (
    <section id="why-us" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '-10%', left: '-5%', width: 480, height: 480, background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.07), transparent 65%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 48px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label section-label-blue">Why ZoFlowX</span>
          </div>
          <h2 className="section-title">
            Anyone can plan. <span className="grad-blue-red">Few can build</span>
          </h2>
          <p className="section-sub mx-auto">
            A trusted Zoho partner with 14+ years of hands-on CRM, automation and operations experience. From implementation to integration, we build Zoho stacks that work from day one.
          </p>
        </div>

        {/* Timeline spine + stages */}
        <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
          {/* continuous gradient rail (height capped at last node via JS) */}
          <div ref={railRef} aria-hidden style={{
            position: 'absolute', left: 33, top: 34, width: 3,
            background: 'linear-gradient(180deg, #2563eb, #dc2626, #f59e0b, #2563eb)',
            borderRadius: 3, opacity: 0.35,
          }} />

          {stages.map((s, i) => (
            <div
              key={s.label}
              ref={i === stages.length - 1 ? lastRowRef : null}
              className="fade-up"
              style={{
                position: 'relative', display: 'flex', gap: 24,
                alignItems: 'flex-start',
                paddingBottom: i < stages.length - 1 ? 28 : 0,
                transitionDelay: `${i * 0.07}s`,
              }}
            >
              {/* node on the rail */}
              <div className="tl-node" style={{
                position: 'relative', zIndex: 1, flexShrink: 0,
                width: 68, height: 68, borderRadius: '50%',
                background: '#fff', border: `2px solid ${s.color}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color, fontSize: '1.55rem',
                transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                boxShadow: '0 6px 16px rgba(11,18,32,0.06)',
              }}>
                <i className={`bi ${s.icon}`} />
                <span className="tl-step" style={{
                  position: 'absolute', top: -7, right: -7,
                  width: 24, height: 24, borderRadius: '50%',
                  background: '#0b1220', color: '#fff',
                  fontFamily: 'inter Sans,sans-serif', fontWeight: 800,
                  fontSize: '0.68rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'all 0.35s ease',
                }}>{s.n}</span>
              </div>

              {/* card */}
              <div
                className="tl-card"
                style={{
                  flex: 1, minWidth: 0, marginTop: 2,
                  background: '#fff', border: '1px solid #e8e3dc', borderRadius: 18,
                  padding: '20px 24px', position: 'relative', overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(.2,.7,.2,1)',
                  cursor: 'default',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.transform = 'translateX(6px)'
                  el.style.boxShadow = `0 20px 50px ${s.color}1f`
                  el.style.borderColor = s.color
                  el.querySelector('.tl-line').style.transform = 'scaleX(1)'
                  el.querySelector('.tl-num').style.transform = 'scale(1.05)'
                  const node = el.parentElement.querySelector('.tl-node')
                  node.style.background = s.color
                  node.style.color = '#fff'
                  node.style.transform = 'scale(1.08)'
                  node.style.boxShadow = `0 10px 26px ${s.color}55`
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.transform = ''
                  el.style.boxShadow = ''
                  el.style.borderColor = '#e8e3dc'
                  el.querySelector('.tl-line').style.transform = 'scaleX(0)'
                  el.querySelector('.tl-num').style.transform = ''
                  const node = el.parentElement.querySelector('.tl-node')
                  node.style.background = '#fff'
                  node.style.color = s.color
                  node.style.transform = ''
                  node.style.boxShadow = '0 6px 16px rgba(11,18,32,0.06)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, flexWrap: 'wrap' }}>
                  <span className="tl-num" style={{
                    fontFamily: 'inter Sans,sans-serif',
                    fontSize: 'clamp(1.9rem, 3vw, 2.4rem)', fontWeight: 800,
                    color: s.color, lineHeight: 1, letterSpacing: '-0.02em',
                    transition: 'transform 0.35s var(--ease-spring)',
                    display: 'inline-block',
                  }}>{s.v}<span style={{ fontSize: '0.55em', marginLeft: 2 }}>{s.suffix}</span></span>
                  <span style={{
                    fontFamily: 'inter Sans,sans-serif', fontWeight: 800,
                    fontSize: '1.02rem', color: '#0b1220', letterSpacing: '-0.01em',
                  }}>{s.label}</span>
                </div>

                <p style={{
                  margin: '8px 0 12px', fontFamily: 'Inter,sans-serif',
                  fontSize: '0.9rem', color: '#64748b', lineHeight: 1.6,
                }}>{s.desc}</p>

                <div className="tl-line" aria-hidden style={{
                  height: 3, borderRadius: 3, background: s.color,
                  transform: 'scaleX(0)', transformOrigin: 'left',
                  transition: 'transform 0.45s ease-out',
                }} />
              </div>
            </div>
          ))}
        </div>

        <div className="fade-up text-center" style={{ marginTop: 50 }}>
          <a
            href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-custom ahover"
            style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' }}
          >
            Get a Zoho audit (free, 30 min) <i className="bi bi-arrow-right" />
          </a>
        </div>
      </div>
    </section>
  )
}