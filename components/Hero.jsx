'use client'
import { useEffect, useRef } from 'react'

// Section 1 — Hero
// "Zoho, built around your industry — not the other way around"

// Floating industry chips around the hero (replaces dashboard module chips)
const industryChips = [
  { label: 'HR & Recruitment',   icon: 'bi-people-fill',          x: '2%',  y: '14%', delay: 0,   color: '#2563eb' },
  { label: 'Healthcare',         icon: 'bi-heart-pulse-fill',     x: '88%', y: '12%', delay: 0.4, color: '#dc2626' },
  { label: 'Manufacturing',      icon: 'bi-gear-wide-connected',  x: '90%', y: '48%', delay: 0.2, color: '#2563eb' },
  { label: 'Real Estate',        icon: 'bi-buildings',            x: '1%',  y: '52%', delay: 0.8, color: '#f59e0b' },
  { label: 'D2C E-commerce',     icon: 'bi-bag-fill',             x: '4%',  y: '82%', delay: 1.2, color: '#dc2626' },
  { label: 'Travel & Hospitality',icon: 'bi-airplane-fill',       x: '88%', y: '82%', delay: 1.0, color: '#f59e0b' },
]

// Reviewer avatars (initials) — same pattern as the screenshot reference
const reviewers = [
  { id: 'RK', color: '#2563eb' },
  { id: 'PM', color: '#10b981' },
  { id: 'SA', color: '#1d4ed8' },
  { id: 'VN', color: '#d97706' },
  { id: 'DM', color: '#dc2626' },
]

// Stat strip — from the brief
const heroStats = [
  { v: '25+', l: 'Industries served',       c: '#2563eb' },
  { v: '13+yrs', l: 'Hands-on Zoho experience', c: '#dc2626' },
  { v: '3x',  l: 'Faster go-live',          c: '#f59e0b' },
]

export default function Hero() {
  const ref = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.05 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="hero" ref={ref} style={{
      background: 'linear-gradient(160deg, #fafaf7 0%, #f0ece5 100%)',
      padding: '90px 0 80px', position: 'relative', overflow: 'hidden',
    }}>
      {/* Tri-color gradient blobs */}
      <div aria-hidden style={{ position: 'absolute', width: 540, height: 540, top: -200, left: -140, background: 'radial-gradient(circle at center, rgba(37,99,235,0.22), transparent 60%)', animation: 'blob-drift 14s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 580, height: 580, bottom: -240, right: -180, background: 'radial-gradient(circle at center, rgba(245,158,11,0.18), transparent 60%)', animation: 'blob-drift 18s ease-in-out infinite reverse', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', width: 420, height: 420, top: '30%', right: '20%', background: 'radial-gradient(circle at center, rgba(220,38,38,0.12), transparent 60%)', animation: 'blob-drift 22s ease-in-out infinite', pointerEvents: 'none' }} />
      <div aria-hidden style={{ position: 'absolute', inset: 0, opacity: 0.45 }} className="dot-grid" />

     
      {/* <div aria-hidden style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        {industryChips.map((c, i) => (
          <div key={c.label} className="d-none d-xl-inline-flex"
            style={{
              position: 'absolute', left: c.x, top: c.y,
              background: 'rgba(255,255,255,0.94)', backdropFilter: 'blur(8px)',
              border: '1px solid #e8e3dc', borderRadius: 999, padding: '7px 14px',
              fontSize: '0.78rem', fontFamily: 'Inter,sans-serif', fontWeight: 600,
              color: '#334155', boxShadow: '0 10px 28px rgba(11,18,32,0.08)',
              alignItems: 'center', gap: 8,
              animation: `float-y ${5 + (i % 3) * 1.2}s ease-in-out ${c.delay}s infinite`,
              whiteSpace: 'nowrap',
            }}>
            <i className={`bi ${c.icon}`} style={{ color: c.color, fontSize: '0.95rem' }} />
            {c.label}
          </div>
        ))}
      </div> */}

      <div className="container position-relative" style={{ zIndex: 2 }}>
        {/* HEADLINE block */}
        <div className="text-center fade-up" style={{ maxWidth: 980, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
            <div className="pill-tri">
              <span className="pill-dot" />
              <span>Zoho Authorized Partner · India</span>
              <span style={{ width: 1, height: 14, background: '#e8e3dc' }} />
              <span style={{ color: '#2563eb', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <i className="bi bi-patch-check-fill" /> 25+ Industries
              </span>
            </div>
          </div>

          <h1 style={{
            fontFamily: 'Plus Jakarta Sans,sans-serif',
            fontSize: 'clamp(2.3rem, 5.4vw, 4.05rem)',
            fontWeight: 800, color: '#0b1220',
            marginBottom: 22, letterSpacing: '-0.028em', lineHeight: 1.05,
          }}>
            <span className="grad-blue-red">Zoho,</span> built around your industry 
            <br /> not the <span className="grad-red-yellow">other way around</span>
          </h1>

          <p style={{
            fontSize: '1.13rem', color: '#475569', maxWidth: 820,
            margin: '0 auto 28px', lineHeight: 1.75, fontFamily: 'Inter,sans-serif',
          }}>
            From HR and healthcare to retail and real estate, ZoFlowX configures the Zoho stack to fit how your business <strong style={{ color: '#0b1220' }}>actually operates</strong>. No bloat. No "we'll figure it out later." Just clean, working systems from day one.
          </p>

          {/* RATINGS ROW (avatars + 5 stars only — no review count text per brief) */}
          <div className="fade-up" style={{
            display: 'inline-flex', alignItems: 'center', gap: 14,
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 50,
            padding: '6px 18px 6px 6px',
            boxShadow: '0 6px 18px rgba(11,18,32,0.06)',
            marginBottom: 24,
          }}>
            <div className="avatar-stack" aria-hidden>
              {reviewers.map((r, i) => (
                <div key={r.id} className="av" style={{ background: r.color, zIndex: reviewers.length - i }}>
                  {r.id}
                </div>
              ))}
            </div>
            <div className="rating-stars" aria-label="5 out of 5 stars">
              {[0,1,2,3,4].map(i => (
                <i key={i} className="bi bi-star-fill" style={{ animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          </div>

          {/* PRIMARY CTAs */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginBottom: 26 }}>
            <a href="#industries" className="btn-gradient ahover" style={{ padding: '0.94rem 2rem', fontSize: '0.95rem' }}>
              From your industry <i className="bi bi-arrow-right" />
            </a>
            <a href="#contact" className="btn-white-soft ahover" style={{ padding: '0.86rem 1.9rem', fontSize: '0.95rem' }}>
              Book a free audit <i className="bi bi-calendar-check" />
            </a>
          </div>

          {/* QUICK ACTION CHIPS — Call / WhatsApp / Email / Schedule / Live Chat */}
          <div style={{
            display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap',
            marginBottom: 36,
          }}>
            <a href="tel:+918190009222" className="hero-action-chip">
              <i className="bi bi-telephone" /> Call
            </a>
            <a href="https://wa.me/918190009222" target="_blank" rel="noreferrer" className="hero-action-chip whatsapp">
              <i className="bi bi-whatsapp" /> WhatsApp
            </a>
            <a href="mailto:info@zoflowx.com" className="hero-action-chip">
              <i className="bi bi-envelope" /> Email
            </a>
            <a href="#discovery-call" className="hero-action-chip">
              <i className="bi bi-calendar-check" /> Schedule
            </a>
            <a href="#contact" className="hero-action-chip">
              <i className="bi bi-chat-square-text" /> Live Chat
            </a>
          </div>

          {/* Tri-dots brand mark */}
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 8 }}>
            <div className="tri-dots" aria-hidden>
              <span /><span /><span />
            </div>
          </div>
        </div>

        {/* INDUSTRY-PICKER VISUAL — premium anchor, replaces the dashboard mock */}
        <div className="fade-up" style={{
          marginTop: 56, maxWidth: 980, marginLeft: 'auto', marginRight: 'auto',
          padding: '0 8px',
        }}>
          <div style={{
            background: '#fff', borderRadius: 22, padding: '22px 22px 24px',
            border: '1px solid #e8e3dc',
            boxShadow: '0 30px 80px rgba(11,18,32,0.12), 0 6px 20px rgba(11,18,32,0.04)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--grad-tri)' }} />

            {/* Mock browser top bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10b981' }} />
              <div style={{
                marginLeft: 14, padding: '5px 14px', background: '#f6f1ea',
                border: '1px solid #e8e3dc', borderRadius: 8,
                fontFamily: 'JetBrains Mono,monospace', fontSize: '0.72rem', color: '#64748b',
                display: 'inline-flex', alignItems: 'center', gap: 8, flex: 1,
              }}>
                <i className="bi bi-lock-fill" style={{ fontSize: '0.7rem', color: '#10b981' }} />
                zoflowx.com / zoho-solutions
              </div>
              <span style={{
                fontFamily: 'JetBrains Mono,monospace', fontSize: '0.66rem',
                color: '#94a3b8', whiteSpace: 'nowrap',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', animation: 'pulse-soft 2.4s ease infinite' }} />
                Live
              </span>
            </div>

            {/* Industry tiles preview (6 sample tiles) — responsive 2-col on mobile, 3-col on md+ */}
            <div style={{ marginBottom: 14 }}>
              <div className="row g-2">
                {[
                  { l: 'HR',           v: 'Recruit · People · Forms',   c: '#2563eb', icon: 'bi-people-fill' },
                  { l: 'Healthcare',   v: 'Bookings · Records · Billing', c: '#dc2626', icon: 'bi-heart-pulse-fill' },
                  { l: 'Manufacturing',v: 'Inventory · Vendors · PO',     c: '#f59e0b', icon: 'bi-gear-wide-connected' },
                  { l: 'Real Estate',  v: 'Listings · Agents · Walk-ins', c: '#2563eb', icon: 'bi-buildings' },
                  { l: 'D2C / Retail', v: 'Orders · Stock · Payments',    c: '#dc2626', icon: 'bi-bag-fill' },
                  { l: 'Travel',       v: 'Bookings · Itinerary · CRM',   c: '#f59e0b', icon: 'bi-airplane-fill' },
                ].map(k => (
                  <div key={k.l} className="col-6 col-md-4">
                    <div style={{
                      background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 12,
                      padding: '12px 12px', position: 'relative',
                      display: 'flex', alignItems: 'center', gap: 10, height: '100%',
                    }}>
                      <div style={{
                        width: 36, height: 36, borderRadius: 10,
                        background: `${k.c}15`, color: k.c,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1rem', flexShrink: 0,
                      }}>
                        <i className={`bi ${k.icon}`} />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800, fontSize: '0.82rem', color: '#0b1220', letterSpacing: '-0.012em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{k.l}</div>
                        <div style={{ fontSize: '0.62rem', fontWeight: 500, color: '#64748b', fontFamily: 'Inter,sans-serif', marginTop: 2, lineHeight: 1.4, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{k.v}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Status row — responsive: stack on mobile, side-by-side on md+ */}
            <div className="row g-2">
              {/* Stack composition bar */}
              <div className="col-12 col-md-8">
                <div style={{
                  background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 12,
                  padding: '14px 16px', height: '100%',
                }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800, fontSize: '0.8rem', color: '#0b1220' }}>Stack composition (sample)</span>
                  <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.64rem', color: '#94a3b8' }}>D2C build ▾</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 80 }}>
                  {[
                    { h: 96, l: 'CRM', c: '#2563eb' },
                    { h: 78, l: 'Inv',  c: '#dc2626' },
                    { h: 86, l: 'Books',c: '#f59e0b' },
                    { h: 64, l: 'Desk', c: '#2563eb' },
                    { h: 72, l: 'Camp', c: '#dc2626' },
                    { h: 58, l: 'Subs', c: '#f59e0b' },
                    { h: 80, l: 'Flow', c: '#2563eb' },
                    { h: 50, l: 'Sign', c: '#dc2626' },
                  ].map((b, i) => (
                    <div key={i} style={{
                      flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                    }}>
                      <div style={{
                        width: '100%', height: `${b.h}%`, borderRadius: '6px 6px 2px 2px',
                        background: `linear-gradient(180deg, ${b.c}, ${b.c}aa)`,
                        animation: `count-up 0.6s var(--ease-spring) backwards`,
                        animationDelay: `${i * 0.05}s`,
                      }} />
                      <span style={{ fontFamily: 'JetBrains Mono,monospace', fontSize: '0.56rem', color: '#94a3b8' }}>{b.l}</span>
                    </div>
                  ))}
                </div>
                </div>
              </div>

              {/* Donut: Build status */}
              <div className="col-12 col-md-4">
                <div style={{
                  background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 12,
                  padding: '14px 16px', height: '100%',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                }}>
                  <span style={{ fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800, fontSize: '0.8rem', color: '#0b1220', alignSelf: 'flex-start', marginBottom: 10 }}>Solution status</span>
                  <svg width="80" height="80" viewBox="0 0 36 36" style={{ transform: 'rotate(-90deg)' }} aria-hidden>
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#e8e3dc" strokeWidth="4" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="40 88" strokeLinecap="round" style={{ animation: 'count-up 0.8s var(--ease-out) backwards' }} />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#dc2626" strokeWidth="4" strokeDasharray="22 88" strokeDashoffset="-40" strokeLinecap="round" style={{ animation: 'count-up 0.9s var(--ease-out) 0.1s backwards' }} />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#f59e0b" strokeWidth="4" strokeDasharray="26 88" strokeDashoffset="-62" strokeLinecap="round" style={{ animation: 'count-up 1s var(--ease-out) 0.2s backwards' }} />
                  </svg>
                  <div style={{ display: 'flex', gap: 10, marginTop: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
                    {[['#2563eb','Live'], ['#dc2626','In progress'], ['#f59e0b','Coming soon']].map(([c, l]) => (
                      <span key={l} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.6rem', color: '#64748b', fontFamily: 'Inter,sans-serif' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: c }} /> {l}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HERO STATS STRIP — 25+ / 13+ / 3x */}
        <div className="fade-up" style={{
          marginTop: 40, maxWidth: 1080, marginLeft: 'auto', marginRight: 'auto',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 0, padding: '28px 16px',
            background: 'rgba(255,255,255,0.85)',
            backdropFilter: 'saturate(180%) blur(12px)',
            border: '1px solid #e8e3dc', borderRadius: 22,
            position: 'relative', overflow: 'hidden',
            boxShadow: '0 18px 50px rgba(11,18,32,0.06)',
          }}>
            <div aria-hidden style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 3,
              background: 'var(--grad-tri)',
            }} />
            {heroStats.map((s, i, arr) => (
              <div key={s.l} style={{
                textAlign: 'center', padding: '10px 18px',
                borderRight: i < arr.length - 1 ? '1px solid #e8e3dc' : 'none',
                position: 'relative',
              }}>
                <div style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif',
                  fontSize: 'clamp(1.8rem, 2.8vw, 2.4rem)',
                  fontWeight: 800, color: s.c, lineHeight: 1, marginBottom: 8,
                }}>{s.v}</div>
                <div style={{
                  fontSize: '0.85rem', color: '#475569',
                  fontFamily: 'Inter,sans-serif', lineHeight: 1.4, fontWeight: 500,
                }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
