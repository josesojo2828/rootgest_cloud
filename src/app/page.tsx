import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CoreFeaturesSection from "@/components/CoreFeaturesSection";
import ProductBentoSection from "@/components/ProductBentoSection";
import PricingSection from "@/components/PricingSection";
import BackOfficeSection from "@/components/BackOfficeSection";
import SocialProofSection from "@/components/SocialProofSection";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[var(--paper)] text-[var(--ink)] selection:bg-[var(--gold)] selection:text-[var(--navy)]">
      <Navbar />
      <main>
        <HeroSection />
        <CoreFeaturesSection />
        <ProductBentoSection />
        <PricingSection />
        <BackOfficeSection />
        <SocialProofSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
