'use client'
import { useEffect, useRef, useState } from 'react'

// Contact form — Zoho project enquiry
const channels = [
  { icon: 'bi-envelope-fill',   label: 'Email',    value: 'info@zoflowx.com',   href: 'mailto:info@zoflowx.com',    color: '#2563eb' },
  { icon: 'bi-telephone-fill',  label: 'Call us',  value: '+91 8190 009 222',   href: 'tel:+918190009222',          color: '#dc2626' },
  { icon: 'bi-whatsapp',        label: 'WhatsApp', value: 'Message us anytime', href: 'https://wa.me/918190009222', color: '#25d366' },
]

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', industry: '', requirement: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.1 })
    ref.current?.querySelectorAll('.fade-up').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`New Zoho project enquiry from ${form.name || 'website'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nIndustry: ${form.industry}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nRequirement:\n${form.requirement}`
    )
    window.location.href = `mailto:info@zoflowx.com?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={ref} style={{
      background: '#fff', position: 'relative', overflow: 'hidden',
    }}>
      <div aria-hidden style={{ position: 'absolute', top: '-10%', left: '-5%', width: 500, height: 500, background: 'radial-gradient(circle, rgba(37,99,235,0.08), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(245,158,11,0.08), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="text-center fade-up" style={{ maxWidth: 800, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Get In Touch</span>
          </div>
          <h2 className="section-title">
            Tell us your industry <span className="grad-blue-red">we'll build the Zoho stack</span>
          </h2>
          <p className="section-sub mx-auto">
            A senior Zoho architect will respond within a business day with a clear next-step plan, even if you don't hire us.
          </p>
        </div>

        {/* Quick-contact strip */}
        <div className="fade-up" style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap', maxWidth: 840, margin: '0 auto 22px' }}>
          {channels.map(ch => (
            <a
              key={ch.label}
              href={ch.href}
              target={ch.href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              style={{
                display: 'flex', alignItems: 'center', gap: 13,
                padding: '14px 20px', background: '#fafaf7', border: '1px solid #e8e3dc',
                borderRadius: 14, textDecoration: 'none', flex: '1 1 230px', minWidth: 220,
                transition: 'all 0.3s var(--ease-out)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.borderColor = ch.color
                e.currentTarget.style.boxShadow = `0 14px 30px ${ch.color}1f`
                e.currentTarget.style.background = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.borderColor = '#e8e3dc'
                e.currentTarget.style.boxShadow = ''
                e.currentTarget.style.background = '#fafaf7'
              }}
            >
              <div style={{
                width: 46, height: 46, borderRadius: 12,
                background: `${ch.color}15`, color: ch.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.25rem', flexShrink: 0,
              }}>
                <i className={`bi ${ch.icon}`} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif', textTransform: 'uppercase', letterSpacing: 1.4, fontWeight: 700 }}>{ch.label}</div>
                <div style={{ fontFamily: 'inter Sans,sans-serif', fontWeight: 700, fontSize: '0.96rem', color: '#0b1220', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ch.value}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Single centered form */}
        <div className="fade-up" style={{ maxWidth: 840, margin: '0 auto' }}>
          <form onSubmit={handleSubmit} style={{
            background: '#fff', border: '1px solid #e8e3dc', borderRadius: 22,
            padding: '34px 32px', position: 'relative', overflow: 'hidden',
            boxShadow: '0 18px 50px rgba(11,18,32,0.06)',
          }}>
            <div aria-hidden style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--grad-tri)' }} />

            <h3 style={{
              fontFamily: 'inter Sans,sans-serif', fontWeight: 800,
              fontSize: '1.4rem', color: '#0b1220', marginBottom: 6, letterSpacing: '-0.014em',
            }}>Share your Zoho challenge</h3>
            <p style={{ fontFamily: 'Inter,sans-serif', color: '#64748b', fontSize: '0.92rem', marginBottom: 22, lineHeight: 1.65 }}>
              We respond in one business day with a clear next step.
            </p>

            <div className="row g-3">
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Your name <span style={{ color: '#dc2626' }}>*</span></label>
                <input required type="text" placeholder="Your full name" className="zfx-input" value={form.name} onChange={handleChange('name')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Company</label>
                <input type="text" placeholder="Company name" className="zfx-input" value={form.company} onChange={handleChange('company')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Email <span style={{ color: '#dc2626' }}>*</span></label>
                <input required type="email" placeholder="you@company.com" className="zfx-input" value={form.email} onChange={handleChange('email')} />
              </div>
              <div className="col-md-6">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Phone / WhatsApp</label>
                <input type="tel" placeholder="+91 ..." className="zfx-input" value={form.phone} onChange={handleChange('phone')} />
              </div>
              <div className="col-12">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>Your industry</label>
                <input type="text" placeholder="e.g., D2C E-commerce, Healthcare, Real Estate..." className="zfx-input" value={form.industry} onChange={handleChange('industry')} />
              </div>
              <div className="col-12">
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: '#334155', fontFamily: 'Inter,sans-serif', marginBottom: 6, display: 'block' }}>What Zoho stack do you need? <span style={{ color: '#dc2626' }}>*</span></label>
                <textarea required placeholder="Which Zoho apps you use today (if any), the workflows you want to fix, who the system is for, your timeline..." className="zfx-input" value={form.requirement} onChange={handleChange('requirement')} />
              </div>
              <div className="col-12">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, marginTop: 4 }}>
                  <p style={{ fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'Inter,sans-serif', marginBottom: 0 }}>
                    <i className="bi bi-shield-lock" style={{ marginRight: 6 }} />
                    Your details stay between us. No spam, no SDR follow-up.
                  </p>
                  <button type="submit" className="btn-gradient ahover" style={{ background: '#dc2626', borderColor: '#dc2626', boxShadow: '0 14px 32px rgba(220,38,38,0.30)' }}>
                    Send my brief <i className="bi bi-arrow-right" />
                  </button>
                </div>
              </div>
            </div>

            {submitted && (
              <div style={{
                marginTop: 18, padding: '14px 16px',
                background: '#ecfdf5', border: '1px solid #a7f3d0', borderRadius: 12,
                color: '#065f46', fontSize: '0.9rem', fontFamily: 'Inter,sans-serif',
                display: 'flex', alignItems: 'center', gap: 10,
              }}>
                <i className="bi bi-check-circle-fill" style={{ fontSize: '1.1rem' }} />
                Your email client just opened with your brief. Hit send and we'll be in touch within a business day.
              </div>
            )}
          </form>

          {/* booking alternative */}
          <p className="fade-up text-center" style={{ marginTop: 20, fontFamily: 'Inter,sans-serif', fontSize: '0.92rem', color: '#64748b' }}>
            Prefer to talk it through?{' '}
            <a
              href="https://arul-zoflowx.zohobookings.in/#/Zoho_Consultation"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#dc2626', fontWeight: 700, textDecoration: 'none' }}
            >
              Book a free 30-min call <i className="bi bi-arrow-right" style={{ fontSize: '0.85rem' }} />
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}