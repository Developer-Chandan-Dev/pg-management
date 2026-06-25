
import HeroSection from '../components/HeroSection'
import ProblemSection from '../components/ProblemSection'
import FeaturesSection from '../components/FeaturesSection'
import HowItWorksSection from '../components/HowItWorksSection'
import BenefitsSection from '../components/BenefitsSection'
import FAQSection from '../components/FAQSection'
import CTASection from '../components/CTASection'
import ContactSection from '../components/ContactSection'

const Home = () => {
  return (
    <>
      <section id="home">
        <HeroSection />
      </section>
      <ProblemSection />
      <section id="features">
        <FeaturesSection />
      </section>
      <section id="how-it-works">
        <HowItWorksSection />
      </section>
      <section id="benefits">
        <BenefitsSection />
      </section>
      <section id="faq">
        <FAQSection />
      </section>
      <section id="contact">
        <ContactSection />
      </section>
      <CTASection />
    </>
  )
}

export default Home
