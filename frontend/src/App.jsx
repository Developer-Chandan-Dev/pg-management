import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ProblemSection from "./components/ProblemSection";
import FeaturesSection from "./components/FeaturesSection";
import HowItWorksSection from "./components/HowItWorksSection";
import BenefitsSection from "./components/BenefitsSection";
import FAQSection from "./components/FAQSection";
import CTASection from "./components/CTASection";
import FooterSection from "./components/FooterSection";

function App() {
  return (
    <div className="bg-white">
      <Navbar />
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
      <CTASection />
      <FooterSection />
    </div>
  );
}

export default App;
