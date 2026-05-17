'use client'
import { useEffect, useRef } from 'react'

// Trust strip — businesses whose dashboards we've shipped
const brands = [
  { name: 'Rank Me Now', alt: 'Rank Me Now logo' },
  { name: 'Innoval Digital Solutions', alt: 'Innoval Digital Solutions logo' },
  { name: 'Banana Life', alt: 'Banana Life logo' },
  { name: 'MB Logistics', alt: 'MB Logistics logo' },
  { name: 'Cflow', alt: 'Cflow logo' },
  { name: 'Camp Monk', alt: 'Camp Monk logo' },
  { name: 'Shiv Tours & Travels', alt: 'Shiv Tours And Travels Tirunelveli logo' },
  { name: 'TN Spaces · True North Co', alt: 'TN Spaces by True North Co logo' },
  { name: 'Image Star', alt: 'Image Star Chennai logo' },
  { name: 'Brite Decking', alt: 'Brite Decking Australia logo' },
]

const tcolors = ['#2563eb', '#dc2626', '#f59e0b']

export default function TrustedBrands() {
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

  const marqueeBrands = [...brands, ...brands]

  return (
    <section ref={ref} id="brands" style={{
      background: '#fff', padding: '70px 0 60px', position: 'relative',
      borderTop: '1px solid #f0ece6', borderBottom: '1px solid #f0ece6',
    }}>
      <div className="container">
        <div className="text-center fade-up" style={{ marginBottom: 28 }}>
          <span style={{
            fontFamily: 'Inter,sans-serif', fontSize: '0.72rem',
            fontWeight: 800, letterSpacing: 2.5, textTransform: 'uppercase',
            color: '#64748b',
          }}>Trusted by 200+ businesses across 14 industries</span>
        </div>

        <div className="fade-up marquee">
          <div className="marquee-track" style={{ animation: 'marquee-x 36s linear infinite' }}>
            {marqueeBrands.map((b, i) => {
              const c = tcolors[i % 3]
              return (
                <div key={i} title={b.alt} style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  gap: 12, padding: '18px 32px', flexShrink: 0,
                  background: '#fafaf7', border: '1px solid #e8e3dc', borderRadius: 16,
                  minWidth: 220, transition: 'all 0.3s var(--ease-out)',
                }}
                  onMouseEnter={e => {
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.borderColor = c
                    e.currentTarget.style.boxShadow = `0 14px 32px ${c}1f`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.transform = ''
                    e.currentTarget.style.borderColor = '#e8e3dc'
                    e.currentTarget.style.boxShadow = ''
                  }}
                >
                  <div style={{
                    width: 34, height: 34, borderRadius: 8,
                    background: 'var(--grad-tri)', color: '#fff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                    fontSize: '0.95rem', flexShrink: 0,
                  }}>
                    {b.name.charAt(0)}
                  </div>
                  <span style={{
                    fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700,
                    fontSize: '0.95rem', color: '#0b1220', whiteSpace: 'nowrap',
                  }}>{b.name}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
