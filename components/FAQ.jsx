'use client'
import { useState, useEffect, useRef } from 'react'

// Section 9: Questions we get every week (10 FAQs)
const faqs = [
  {
    q: "I'm not sure which Zoho apps I actually need. Can you help us figure that out?",
    a: "That's exactly what our free 30-minute audit is for. Our team reviews how your business runs today, maps the gaps, and tells you which Zoho apps make sense, and which ones you don't need yet. No pressure, no slide deck.",
  },
  {
    q: 'We already use Zoho, but it\'s a mess. Can ZoFlowX clean it up?',
    a: 'Yes, approximately 50% of our work is fixing existing Zoho setups. We audit your current configuration, determine what is broken or unused, and re-construct workflows that matter. The majority of cleanups are completed in 2 to 4 weeks.',
  },
  {
    q: 'How long does a typical Zoho implementation take?',
    a: '2 to 6 weeks from kickoff to go-live for most mid-sized businesses. Custom builds on Zoho Creator take 6 to 10 weeks for heavier builds. A clear timeline is shared at the audit stage.',
  },
  {
    q: 'Will my team be able to use the system after handover?',
    a: "Yes. All ZoFlowX engagements come with admin training, end-user walkthroughs, video documentation, and 30 days of post-launch support. We don't give you a black box.",
  },
  {
    q: 'Do you build custom apps inside Zoho Creator?',
    a: "Constantly. When standard Zoho apps don't fit, like custom CRMs, claims engines, recruitment portals or agent dashboards, we design and build it on Zoho Creator. Much faster and cheaper than custom dev, when done right.",
  },
  {
    q: 'What does ZoFlowX do?',
    a: 'We implement and customize Zoho products (CRM, Creator, Recruit, Campaigns, Books and more) for businesses that need systems that actually work, not just demos.',
  },
  {
    q: 'Do you work with specific industries?',
    a: 'Yes. We have delivered Zoho solutions across 25+ industries including travel, HR, D2C e-commerce, manufacturing, real estate, healthcare and professional services.',
  },
  {
    q: 'What makes ZoFlowX different from other Zoho partners?',
    a: 'Every build is founder-reviewed. No junior handoffs, no template dumps. We configure Zoho around your actual workflows, not the other way around.',
  },
  {
    q: 'Can you migrate our data from another CRM or tool?',
    a: 'Yes. We handle data migration from tools like HubSpot, Salesforce, Tally, spreadsheets and legacy systems into your new Zoho setup, cleanly and accurately.',
  },
  {
    q: 'Is Zoho the right platform for my business?',
    a: 'If you need CRM, automation, HR, e-commerce or operations tools without enterprise-level pricing, Zoho is one of the best platforms available. We help you decide and implement the right stack for your size and industry.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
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
    <section id="faq" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: '10%', right: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(37,99,235,0.07), transparent 65%)', filter: 'blur(40px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: '10%', left: '-10%', width: 460, height: 460, background: 'radial-gradient(circle, rgba(220,38,38,0.07), transparent 65%)', filter: 'blur(40px)' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 820, margin: '0 auto 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">FAQs</span>
          </div>
          <h2 className="section-title">
            Questions we get <span className="grad-blue-red">every week</span>
          </h2>
          <p className="section-sub mx-auto">
            Everything you wanted to know about implementing Zoho, and a few things you should know before hiring any partner.
          </p>
          <div style={{ marginTop: 20 }}>
            <a href="#contact" className="link-reveal">
              Have another question? Ask us <i className="bi bi-arrow-right" />
            </a>
          </div>
        </div>

        <div className="row g-4 justify-content-center">
          <div className="col-lg-10">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {faqs.map((f, i) => {
                const isOpen = open === i
                const accent = ['#2563eb', '#dc2626', '#f59e0b'][i % 3]
                return (
                  <div key={f.q} className="fade-up" style={{ transitionDelay: `${(i % 6) * 0.04}s` }}>
                    <div style={{
                      background: '#fff',
                      border: `1px solid ${isOpen ? accent : '#e8e3dc'}`,
                      borderRadius: 16,
                      overflow: 'hidden',
                      transition: 'all 0.3s var(--ease-out)',
                      boxShadow: isOpen ? `0 18px 40px ${accent}1f` : '0 2px 8px rgba(11,18,32,0.04)',
                    }}>
                      <button onClick={() => setOpen(isOpen ? -1 : i)} style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
                        width: '100%', padding: '20px 24px',
                        background: 'transparent', border: 'none', cursor: 'pointer',
                        textAlign: 'left', fontFamily: 'inter Sans,sans-serif',
                      }}
                        onMouseEnter={e => { if (!isOpen) e.currentTarget.parentElement.style.borderColor = `${accent}66` }}
                        onMouseLeave={e => { if (!isOpen) e.currentTarget.parentElement.style.borderColor = '#e8e3dc' }}
                      >
                        <h3 style={{
                          margin: 0, fontFamily: 'inter Sans,sans-serif',
                          fontSize: '1rem', fontWeight: 800, color: '#0b1220',
                          letterSpacing: '-0.012em', flex: 1, lineHeight: 1.4,
                        }}>{f.q}</h3>
                        <span style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: isOpen ? accent : '#f6f1ea',
                          color: isOpen ? '#fff' : '#475569',
                          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.9rem', flexShrink: 0,
                          transition: 'all 0.3s var(--ease-out)',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0)',
                        }}>
                          <i className="bi bi-chevron-down" />
                        </span>
                      </button>
                      <div style={{
                        maxHeight: isOpen ? 600 : 0,
                        overflow: 'hidden',
                        transition: 'max-height 0.4s var(--ease-out)',
                      }}>
                        <div style={{
                          padding: '0 24px 22px 24px',
                          fontFamily: 'Inter,sans-serif',
                          fontSize: '0.94rem', color: '#475569', lineHeight: 1.72,
                          borderTop: `1px solid ${accent}1a`,
                          paddingTop: 16,
                        }}>{f.a}</div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}