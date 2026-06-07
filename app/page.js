import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustedBrands from '@/components/TrustedBrands'
import Industries from '@/components/Industries'
import SolutionLibrary from '@/components/SolutionLibrary'
import WhyUs from '@/components/WhyUs'
import Process from '@/components/Process'
import CaseStudies from '@/components/CaseStudies'
import Testimonials from '@/components/Testimonials'
import Resources from '@/components/Resources'
// import DiscoveryCall from '@/components/DiscoveryCall'
import Contact from '@/components/Contact'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'
import ScrollTop from '@/components/ScrollTop'

export const metadata = {
  title: 'Zoho Solutions by Industry | ZoFlowX – Zoho Partner',
  description:
    "Stop forcing Zoho to fit your business. ZoFlowX builds industry-specific Zoho stacks across 25+ sectors. Free audit, fast go-live, real results.",
  alternates: { canonical: 'https://zoflowx.com/zoho-solutions' },
  openGraph: {
    title: 'Zoho Solutions by Industry | ZoFlowX – Zoho Partner',
    description:
      'Zoho, built around your industry — not the other way around. Industry-specific Zoho stacks across 25+ sectors.',
    url: 'https://zoflowx.com/zoho-solutions',
    type: 'website',
  },
}

export default function ZohoSolutionsByIndustryPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBrands />
        <Industries />
        <SolutionLibrary />
        <WhyUs />
        <Process />
        <CaseStudies />
        <Testimonials />
        <Resources />
        {/* <DiscoveryCall /> */}
        <Contact />
        <FAQ />
      </main>
      <Footer />
      <ScrollTop />
    </>
  )
}
