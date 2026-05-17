'use client'
import { useEffect, useRef, useState } from 'react'

// Section 2 — Pick your industry. See exactly how Zoho fits.
// 25 industries with problems-we-solve drawer, category filters

const PALETTE = ['#2563eb', '#dc2626', '#f59e0b']

const industries = [
  {
    name: 'Zoho for HR',
    short: 'HR',
    icon: 'bi-people-fill',
    category: 'People',
    pitch: "Modern HR teams need a single leave management platform, recruitment automation engine and employee onboarding system — not five tools that don't talk to each other.",
    problems: [
      'Lack of centralization of recruitment automation in spreadsheets, email and ATS systems',
      'No central leave management platform — approvals lost in chat threads',
      'Slow employee onboarding workflows with manual document collection',
      'Tracking and appraisals of performance on separate forms',
      'Attendance management and shift planning not part of payroll',
      'No clean view of headcount, hiring pipeline, or attrition risk',
    ],
  },
  {
    name: 'Zoho for Education',
    short: 'Education',
    icon: 'bi-mortarboard-fill',
    category: 'People',
    pitch: "Schools, colleges and ed-tech brands need a clean student information system, online learning platform and admissions management workflow — without an army of admins.",
    problems: [
      'Admissions management distributed throughout Excel, email and paper forms',
      'No single student information system — records duplicated everywhere',
      'Manual fee collection and reminders per cycle',
      'Faculty management, attendance and timetables on separate tools',
      'No formal approach to alumni engagement campaigns',
      'Online learning platform separate from student data',
    ],
  },
  {
    name: 'Zoho for Sales',
    short: 'Sales',
    icon: 'bi-graph-up-arrow',
    category: 'Revenue',
    pitch: 'Sales teams require clean sales pipeline management, lead nurturing and deal tracking — not a CRM nobody updates.',
    problems: [
      'Inconsistent sales pipeline management across reps and regions',
      'Lead nurturing in personal inboxes, not the CRM',
      'No reliable deal tracking, forecast accuracy or quota management',
      'Sales automation rules either missing or so noisy reps ignore them',
      'Territory management and lead routing done manually',
      'No real-time visibility for sales leadership',
    ],
  },
  {
    name: 'Zoho for Healthcare',
    short: 'Healthcare',
    icon: 'bi-heart-pulse-fill',
    category: 'Care',
    pitch: "Clinics, hospitals and healthtech brands need a reliable patient management system, appointment scheduling tool and clinic management platform — built for HIPAA-style discipline.",
    problems: [
      'Appointment scheduling done over phone — high no-show rate',
      'Patient management system fragmented across multiple tools',
      'No central electronic medical records or patient history view',
      'Lab and prescription workflows handled offline',
      'No structured patient engagement after the visit',
      'Billing, insurance claims and follow-ups handled manually',
    ],
  },
  {
    name: 'Zoho for Real Estate',
    short: 'Real Estate',
    icon: 'bi-buildings',
    category: 'Operations',
    pitch: "Real estate teams need property management software, lead management, and an active agent CRM — so no enquiry, listing or document is lost.",
    problems: [
      'Property listings, photos and brochures scattered across drives',
      'Lead management broken — site walk-ins not tracked back to source',
      'Agent CRM activity invisible to founders and managers',
      'Transaction tracking, agreements and signatures handled offline',
      'No structured nurturing for cold or future-ready buyers',
      'Channel partner and broker payouts hard to reconcile',
    ],
  },
  {
    name: 'Zoho for Manufacturing',
    short: 'Manufacturing',
    icon: 'bi-gear-wide-connected',
    category: 'Operations',
    pitch: 'Manufacturers require real-time inventory optimization, production planning visibility and supply chain coordination — but without building their ERP from the ground up.',
    problems: [
      'No inventory optimization — stock-outs and overstocks',
      'Production planning done in spreadsheets, not connected to orders',
      'No live supply chain visibility from vendors to dispatch',
      'Vendor management and purchase orders handled over email',
      'Work order tracking spread across the shop floor',
      'Cost-per-unit and margin reporting takes weeks',
    ],
  },
  {
    name: 'Zoho for Retail / E-commerce',
    short: 'E-commerce',
    icon: 'bi-bag-fill',
    category: 'Revenue',
    pitch: 'D2C and retail brands need order fulfillment solutions, payment gateway integration, integrated online store management and advanced analytics — running as one stack.',
    problems: [
      'Order fulfillment scattered across store, WMS and courier',
      'Payment gateways not reconciled with accounting',
      'E-commerce platform disconnected from inventory',
      'No integrated online store management — stock mismatches across channels',
      'Inventory optimization missing — overselling on Sundays',
      'Subscription management and loyalty running in silos',
      'Advanced analytics limited to platform dashboards',
    ],
  },
  {
    name: 'Zoho for Travel & Hospitality',
    short: 'Travel',
    icon: 'bi-airplane-fill',
    category: 'Operations',
    pitch: 'Travel agencies, tour operators and hotels need clean booking management, itinerary planning workflows and a real travel CRM — not WhatsApp + Excel.',
    problems: [
      'Booking management spread across WhatsApp, email and Excel',
      'Itinerary planning rebuilt from scratch for every enquiry',
      'No real travel CRM — repeat customers treated as new',
      'Package management and pricing done manually',
      'Vendor and hotel coordination tracked in chat groups',
      'Customer engagement and post-trip follow-up missed entirely',
    ],
  },
  {
    name: 'Zoho for Finance & Banking',
    short: 'Finance',
    icon: 'bi-bank',
    category: 'Finance',
    pitch: 'Finance teams need solid financial reporting automation, expense management workflows and audit-ready compliance tracking — without a six-figure ERP.',
    problems: [
      'Manual financial reporting — month-end takes weeks',
      'Expense management scattered across receipts, cards and email',
      'Compliance tracking and audit trails reconstructed after the fact',
      'No clean accounting workflow between sales, ops and finance',
      'Approvals running on email instead of structured workflows',
      'Limited visibility into cash position and forecasts',
    ],
  },
  {
    name: 'Zoho for Logistics & Supply Chain',
    short: 'Logistics',
    icon: 'bi-truck',
    category: 'Operations',
    pitch: 'Logistics ops need clean shipment tracking, fleet management and warehouse coordination — wired into a real route-optimization layer.',
    problems: [
      'Shipment tracking across multiple carriers in different portals',
      'Fleet management and driver assignment done over phone',
      'Warehouse management disconnected from inventory',
      'Route optimization not tied to delivery commitments',
      'Customer complaints handled outside the system',
      'No live operational dashboard for ops leadership',
    ],
  },
  {
    name: 'Zoho for Construction',
    short: 'Construction',
    icon: 'bi-bricks',
    category: 'Operations',
    pitch: 'Construction firms and contractors need project management software, contract management and supplier coordination — wired into a real progress-tracking system.',
    problems: [
      'Project management software not aligned with on-site progress',
      'Site supervision and daily reports collected on WhatsApp',
      'Contract management and change orders living in email',
      'Vendor coordination and material tracking done manually',
      'Progress tracking and milestone billing decoupled',
      'No structured client communication during the build',
    ],
  },
  {
    name: 'Zoho for Legal Services',
    short: 'Legal',
    icon: 'bi-briefcase-fill',
    category: 'Services',
    pitch: 'Law firms and legal teams need structured case management, document automation and tight client billing — secure, audit-ready and matter-centric.',
    problems: [
      'Case management spread across folders, drives and email',
      'Document automation missing — every contract drafted from zero',
      'Client billing and time tracking done manually',
      'Contract lifecycle invisible after signing',
      'Sensitive client data stored without strong access control',
      'No structured intake or conflict-check process',
    ],
  },
  {
    name: 'Zoho for Marketing & Advertising',
    short: 'Marketing',
    icon: 'bi-megaphone-fill',
    category: 'Revenue',
    pitch: 'Marketing teams and agencies require true campaign management, marketing automation and lead attribution — not just stitched together in one tool.',
    problems: [
      'Campaign management spread across email, social and ads',
      'Marketing automation rules sit only inside the ESP',
      'Social media scheduling not tied to campaign goals',
      'Lead attribution across paid, organic and email is fuzzy',
      'Content workflow and approvals run on chat',
      'No unified report for retainer or in-house marketing',
    ],
  },
  {
    name: 'Zoho for IT Services / SaaS',
    short: 'SaaS / IT',
    icon: 'bi-cloud-fill',
    category: 'Services',
    pitch: 'Clean customer onboarding, ticket management and subscription billing — essential to stop support, sales and finance from fighting.',
    problems: [
      'Customer onboarding done in checklists and ad-hoc emails',
      'Ticket management and SLAs slipping through the cracks',
      'Subscription billing not connected to product usage',
      'Project tracking separate from customer health',
      'Help desk automation thin or non-existent',
      'No single account view across sales, support and finance',
    ],
  },
  {
    name: 'Zoho for Non-profit / NGO',
    short: 'Non-profit',
    icon: 'bi-heart-fill',
    category: 'People',
    pitch: 'Non-profits require impact-driven donor management, fundraising automation and volunteer coordination — not spreadsheets.',
    problems: [
      'Donor management spread across Excel and email',
      'Fundraising automation and recurring donations done by hand',
      'Volunteer coordination handled in WhatsApp groups',
      'Grant tracking and compliance reconstructed at year-end',
      'Beneficiary management lacks structured records',
      'No single dashboard for impact and reporting',
    ],
  },
  {
    name: 'Zoho for Automotive',
    short: 'Automotive',
    icon: 'bi-car-front-fill',
    category: 'Operations',
    pitch: 'Dealerships and auto-service companies need clean dealership management, service scheduling and vehicle inventory — linked to a real customer follow-up engine.',
    problems: [
      'Dealership management split across DMS, Excel and dealer portals',
      'Service scheduling and reminders handled manually',
      'Customer follow-up after test drives often forgotten',
      'Vehicle inventory updates lag actual stock',
      'Lead tracking weak — high cost per qualified buyer',
      'No systematic service feedback and reviews',
    ],
  },
  {
    name: 'Zoho for Insurance',
    short: 'Insurance',
    icon: 'bi-shield-shaded',
    category: 'Finance',
    pitch: 'Insurance brokers and agencies need a policy management system, claims processing workflows, and a well-organized agent portal with a self-service renewal system.',
    problems: [
      'Policy management done across PDFs, Excel and email',
      'Claims processing handled manually — high TAT',
      'Agent portal and commission tracking missing',
      'Customer onboarding KYC paper-heavy',
      'Renewal tracking and reminders inconsistent',
      'No structured cross-sell to existing policyholders',
    ],
  },
  {
    name: 'Zoho for Food & Restaurants',
    short: 'F & B',
    icon: 'bi-cup-hot-fill',
    category: 'Operations',
    pitch: 'Restaurants, cloud kitchens and F&B brands need clean table reservations, online ordering management and supplier coordination — without 5 disconnected dashboards.',
    problems: [
      'Table reservations spread across phone, Instagram DM and email',
      'Online ordering platforms not connected to inventory',
      'Loyalty programs running outside customer records',
      'Supplier management and stock done in notebooks',
      'No structured customer feedback loop',
      'Multi-outlet performance hard to compare',
    ],
  },
  {
    name: 'Zoho for Media & Entertainment',
    short: 'Media',
    icon: 'bi-camera-reels-fill',
    category: 'Services',
    pitch: 'Media houses, publishers and creators need real content management, advertiser CRM and subscription handling — based on audiences, not teams.',
    problems: [
      'Content management and editorial calendars on spreadsheets',
      'Audience engagement data scattered across platforms',
      'Advertiser CRM and IO tracking handled in email',
      'Subscription handling and renewals done manually',
      'Production workflows lack approval structure',
      'No unified revenue view across ads, subs and events',
    ],
  },
  {
    name: 'Zoho for Professional Services',
    short: 'Pro Services',
    icon: 'bi-person-workspace',
    category: 'Services',
    pitch: 'For consultancies and service companies, client engagement tracking, billable hours management and proposal management are essential to prevent retainer loss.',
    problems: [
      'Client engagement tracking spread across PMs and email',
      'Billable hours and timesheets reconstructed at month-end',
      'Proposal management ad-hoc — no shared template library',
      'Project profitability per engagement rarely reviewed',
      'Retainer tracking weak — scope creep eats margin',
      'Client reporting done in slide decks each cycle',
    ],
  },
  {
    name: 'Zoho for Telecom',
    short: 'Telecom',
    icon: 'bi-broadcast-pin',
    category: 'Services',
    pitch: 'Telecom and ISP businesses need solid subscriber management, billing automation and service ticketing — with churn signals that surface before customers leave.',
    problems: [
      'Subscriber management split across legacy and modern systems',
      'Billing automation patched together with scripts',
      'Service ticketing and field operations disconnected',
      'No churn prediction or retention triggers',
      'Customer onboarding drags on — high day-1 churn',
      'No unified view across sales, ops and support',
    ],
  },
  {
    name: 'Zoho for Energy & Utilities',
    short: 'Energy',
    icon: 'bi-lightning-charge-fill',
    category: 'Operations',
    pitch: 'Energy and utilities companies need clean meter management, customer billing and field service operations — with audit-friendly compliance reporting.',
    problems: [
      'Meter management and reads handled manually',
      'Customer billing slow and error-prone',
      'Field service operations not connected to billing',
      'Asset tracking and maintenance reactive, not predictive',
      'Compliance reporting reconstructed each quarter',
      'No unified view of ops, billing and customer',
    ],
  },
  {
    name: 'Zoho for Agriculture',
    short: 'Agri',
    icon: 'bi-tree-fill',
    category: 'Operations',
    pitch: 'Agri-businesses, FPOs and agritech brands need real farm management, crop tracking and supply traceability — connected to distributors and finance.',
    problems: [
      'Farm management and farmer data on paper',
      'Crop tracking and yield estimates rough at best',
      'Supply traceability missing — buyer audits hard',
      'Distributor management and reconciliations manual',
      'Harvest planning and procurement not coordinated',
      'No structured farmer engagement program',
    ],
  },
  {
    name: 'Zoho for Pharmaceuticals',
    short: 'Pharma',
    icon: 'bi-capsule',
    category: 'Care',
    pitch: 'Medical rep tracking, doctor relationship management and regulatory compliance — structured and without ERP-level cost — for pharma brands and distributors.',
    problems: [
      'Medical rep tracking and field reports inconsistent',
      'Distributor management and stockist data fragmented',
      'Regulatory compliance and audit trail reconstructed late',
      'Sample management and expiry handled manually',
      'Doctor relationship history hard to surface',
      'No structured CME or doctor engagement program',
    ],
  },
  {
    name: 'Zoho for Fitness & Wellness',
    short: 'Fitness',
    icon: 'bi-activity',
    category: 'People',
    pitch: 'Gyms, studios, coaches and wellness brands need a true membership management, class scheduling and member retention engine — on autopilot.',
    problems: [
      'Membership management spread across spreadsheets and apps',
      'Class scheduling and trainer assignment done manually',
      'Trainer management and payouts hard to track',
      'Member retention low — no structured re-engagement',
      'Package billing handled per studio, not centrally',
      'No clean view of LTV and churn',
    ],
  },
]

const categories = ['All', 'People', 'Revenue', 'Operations', 'Finance', 'Care', 'Services']

export default function Industries() {
  const ref = useRef(null)
  const [filter, setFilter] = useState('All')
  const [openIdx, setOpenIdx] = useState(-1)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.05 })
    // Observe any fade-up element that isn't already visible — this also picks up
    // the new cards rendered when the user changes the filter.
    ref.current?.querySelectorAll('.fade-up:not(.visible)').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [filter])

  const visible = filter === 'All' ? industries : industries.filter(i => i.category === filter)

  return (
    <section id="industries" ref={ref} style={{ background: '#fafaf7', position: 'relative', overflow: 'hidden' }}>
      <div aria-hidden style={{ position: 'absolute', top: -100, right: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(245,158,11,0.10), transparent 65%)', filter: 'blur(30px)' }} />
      <div aria-hidden style={{ position: 'absolute', bottom: -100, left: -120, width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.10), transparent 65%)', filter: 'blur(30px)' }} />
      <div aria-hidden style={{ position: 'absolute', top: '40%', right: '30%', width: 240, height: 240, borderRadius: '50%', background: 'radial-gradient(circle, rgba(220,38,38,0.06), transparent 65%)', filter: 'blur(28px)' }} />

      <div className="container position-relative">
        <div className="text-center mb-5 fade-up" style={{ maxWidth: 920, margin: '0 auto 40px' }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <span className="section-label">Industries We Serve</span>
          </div>
          <h2 className="section-title">
            Pick your industry. <span className="grad-blue-red">See exactly how Zoho fits</span>
          </h2>
          <p className="section-sub mx-auto">
            We've successfully implemented Zoho across 25+ industries. Tap any tile to see the problems we solve and the Zoho apps used to solve them.
          </p>
        </div>

        {/* Category filters */}
        <div className="fade-up" style={{
          display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 40,
        }}>
          {categories.map((cat, i) => {
            const active = filter === cat
            return (
              <button key={cat} onClick={() => { setFilter(cat); setOpenIdx(-1) }} style={{
                padding: '8px 18px', borderRadius: 50,
                background: active ? 'var(--grad-tri)' : '#fff',
                color: active ? '#fff' : '#334155',
                border: active ? '1px solid transparent' : '1px solid #e8e3dc',
                fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: '0.84rem',
                cursor: 'pointer', transition: 'all 0.28s var(--ease-out)',
                boxShadow: active ? '0 8px 22px rgba(37,99,235,0.28)' : '0 2px 6px rgba(11,18,32,0.04)',
              }}
                onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = '#0b1220'; e.currentTarget.style.transform = 'translateY(-2px)' } }}
                onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = '#e8e3dc'; e.currentTarget.style.transform = '' } }}
              >
                {cat}
                <span style={{
                  marginLeft: 8, fontSize: '0.72rem',
                  color: active ? 'rgba(255,255,255,0.85)' : '#94a3b8',
                  fontFamily: 'JetBrains Mono,monospace',
                }}>
                  {cat === 'All' ? industries.length : industries.filter(i => i.category === cat).length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Industry grid */}
        <div className="row g-3 g-md-4">
          {visible.map((ind, i) => {
            const color = PALETTE[i % 3]
            const isOpen = openIdx === i
            return (
              <div key={ind.name} className="col-md-6 col-lg-4 fade-up" style={{ transitionDelay: `${(i % 6) * 0.04}s` }}>
                <div style={{
                  background: '#fff',
                  border: `1px solid ${isOpen ? color : '#e8e3dc'}`,
                  borderRadius: 18,
                  height: '100%',
                  transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)',
                  position: 'relative', overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: isOpen ? `0 24px 60px ${color}22` : 'none',
                }}
                  onClick={() => setOpenIdx(isOpen ? -1 : i)}
                  onMouseEnter={e => {
                    if (isOpen) return
                    const el = e.currentTarget
                    el.style.transform = 'translateY(-5px)'
                    el.style.borderColor = color
                    el.style.boxShadow = `0 20px 44px ${color}1f`
                    el.querySelector('.ind-bar').style.transform = 'scaleX(1)'
                    el.querySelector('.ind-icon').style.background = color
                    el.querySelector('.ind-icon').style.color = '#fff'
                    el.querySelector('.ind-icon').style.transform = 'rotate(-5deg) scale(1.08)'
                    el.querySelector('.ind-name').style.color = color
                    el.querySelector('.ind-glow').style.opacity = '1'
                    el.querySelector('.ind-chev').style.transform = 'translateX(4px)'
                  }}
                  onMouseLeave={e => {
                    if (isOpen) return
                    const el = e.currentTarget
                    el.style.transform = ''
                    el.style.borderColor = '#e8e3dc'
                    el.style.boxShadow = ''
                    el.querySelector('.ind-bar').style.transform = 'scaleX(0)'
                    el.querySelector('.ind-icon').style.background = `${color}15`
                    el.querySelector('.ind-icon').style.color = color
                    el.querySelector('.ind-icon').style.transform = ''
                    el.querySelector('.ind-name').style.color = '#0b1220'
                    el.querySelector('.ind-glow').style.opacity = '0'
                    el.querySelector('.ind-chev').style.transform = ''
                  }}
                >
                  <div className="ind-bar" aria-hidden style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: 3,
                    background: color, transform: isOpen ? 'scaleX(1)' : 'scaleX(0)', transformOrigin: 'left',
                    transition: 'transform 0.4s ease-out',
                  }} />
                  <div className="ind-glow" aria-hidden style={{
                    position: 'absolute', top: -60, right: -60, width: 220, height: 220,
                    borderRadius: '50%', background: `radial-gradient(circle, ${color}1f, transparent 70%)`,
                    opacity: isOpen ? 1 : 0, transition: 'opacity 0.36s', pointerEvents: 'none',
                  }} />

                  {/* Header */}
                  <div style={{ padding: '26px 24px 18px', position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
                      <div className="ind-icon" style={{
                        width: 56, height: 56, borderRadius: 14,
                        background: isOpen ? color : `${color}15`, color: isOpen ? '#fff' : color,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '1.5rem', transition: 'all 0.36s cubic-bezier(.2,.7,.2,1)',
                        transform: isOpen ? 'rotate(-5deg) scale(1.08)' : 'none',
                      }}>
                        <i className={`bi ${ind.icon}`} />
                      </div>
                      <span style={{
                        background: `${color}10`, color,
                        fontSize: '0.6rem', fontWeight: 800, letterSpacing: 1.5,
                        textTransform: 'uppercase', padding: '4px 10px', borderRadius: 50,
                        fontFamily: 'Inter,sans-serif',
                      }}>{ind.category}</span>
                    </div>
                    <h3 className="ind-name" style={{
                      fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                      fontSize: '1.1rem', color: isOpen ? color : '#0b1220',
                      transition: 'color 0.3s', position: 'relative', zIndex: 1,
                      lineHeight: 1.3, marginBottom: 10, letterSpacing: '-0.012em',
                    }}>{ind.name}</h3>
                    <p style={{
                      fontSize: '0.88rem', color: '#64748b', lineHeight: 1.65,
                      fontFamily: 'Inter,sans-serif', marginBottom: 12,
                      position: 'relative', zIndex: 1,
                    }}>{ind.pitch}</p>

                    {/* See Zoho fit toggle */}
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      fontSize: '0.82rem', fontWeight: 700, color,
                      fontFamily: 'Plus Jakarta Sans,sans-serif',
                      position: 'relative', zIndex: 1,
                    }}>
                      {isOpen ? 'Hide problems' : 'See Zoho fit'}
                      <i className={`bi bi-${isOpen ? 'chevron-up' : 'arrow-right'} ind-chev`} style={{
                        transition: 'transform 0.28s var(--ease-out)',
                      }} />
                    </div>
                  </div>

                  {/* Problems drawer */}
                  <div style={{
                    maxHeight: isOpen ? 600 : 0,
                    overflow: 'hidden',
                    transition: 'max-height 0.45s var(--ease-out)',
                  }}>
                    <div style={{
                      padding: '4px 24px 24px',
                      borderTop: `1px solid ${color}22`,
                      position: 'relative', zIndex: 1,
                    }}>
                      <div style={{
                        fontSize: '0.68rem', fontWeight: 800, letterSpacing: 2,
                        textTransform: 'uppercase', color, marginTop: 16, marginBottom: 10,
                        fontFamily: 'Inter,sans-serif',
                      }}>Problems we solve</div>
                      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {ind.problems.map((p, pi) => (
                          <li key={pi} style={{
                            display: 'flex', gap: 10, alignItems: 'flex-start',
                            fontFamily: 'Inter,sans-serif', fontSize: '0.86rem',
                            color: '#475569', lineHeight: 1.55,
                          }}>
                            <i className="bi bi-check2-circle" style={{ color, fontSize: '0.95rem', marginTop: 3, flexShrink: 0 }} />
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* WhatsApp CTA */}
        <div className="fade-up" style={{ marginTop: 50 }}>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            flexWrap: 'wrap', gap: 20,
            padding: '28px 32px',
            background: 'linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%)',
            border: '1px solid #d1fae5', borderRadius: 22,
            maxWidth: 940, margin: '0 auto', position: 'relative', overflow: 'hidden',
          }}>
            <div aria-hidden style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 4,
              background: 'linear-gradient(95deg, #25d366, #128c4f)',
            }} />
            <div style={{ maxWidth: 540, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16, background: '#25d366', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.6rem', flexShrink: 0,
                boxShadow: '0 8px 20px rgba(37,211,102,0.30)',
              }}>
                <i className="bi bi-whatsapp" />
              </div>
              <div>
                <h4 style={{
                  fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 800,
                  fontSize: '1.05rem', color: '#0b1220', marginBottom: 4, letterSpacing: '-0.01em',
                }}>Don't see your industry?</h4>
                <p style={{
                  fontFamily: 'Inter,sans-serif', color: '#475569',
                  fontSize: '0.9rem', marginBottom: 0, lineHeight: 1.6,
                }}>
                  Ping us on WhatsApp — we'll tell you in 5 minutes whether Zoho is the right fit.
                </p>
              </div>
            </div>
            <a href="https://wa.me/918190009222" target="_blank" rel="noreferrer" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: '#25d366', color: '#fff', border: 'none', borderRadius: 12,
              padding: '0.82rem 1.7rem',
              fontFamily: 'Plus Jakarta Sans,sans-serif', fontWeight: 700, fontSize: '0.9rem',
              textDecoration: 'none', cursor: 'pointer',
              boxShadow: '0 8px 24px rgba(37,211,102,0.34)',
              transition: 'all 0.28s var(--ease-out)', whiteSpace: 'nowrap',
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 14px 32px rgba(37,211,102,0.46)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,211,102,0.34)' }}
            >
              <i className="bi bi-whatsapp" /> Message us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
