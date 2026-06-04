import '@/styles/globals.css'
import { Navbar }             from '@/components/organisms/Navbar'
import { HeroSection }        from '@/components/organisms/HeroSection'
import { ProblemSection }     from '@/components/organisms/ProblemSection'
import { DoctorSection }      from '@/components/organisms/DoctorSection'
import { ServicesSection }    from '@/components/organisms/ServicesSection'
import { HowItWorksSection }  from '@/components/organisms/HowItWorksSection'
import { StatsSection }       from '@/components/organisms/StatsSection'
import { TestimonialsSection }from '@/components/organisms/TestimonialsSection'
import { ComparisonSection }  from '@/components/organisms/ComparisonSection'
import { LocationSection }    from '@/components/organisms/LocationSection'
import { CTAFinalSection }    from '@/components/organisms/CTAFinalSection'
import { Footer }             from '@/components/organisms/Footer'
import { WhatsAppButton }     from '@/components/atoms/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <DoctorSection />
        <ServicesSection />
        <HowItWorksSection />
        <StatsSection />
        <TestimonialsSection />
        <ComparisonSection />
        <LocationSection />
        <CTAFinalSection />
      </main>
      <Footer />
      {/* WhatsApp flotante — siempre visible */}
      <WhatsAppButton floating />
    </>
  )
}
