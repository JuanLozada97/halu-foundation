import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PartnersStrip from "@/components/PartnersStrip";
import AboutSection from "@/components/AboutSection";
import ImpactSection from "@/components/ImpactSection";
import ProgramsSection from "@/components/ProgramsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-1">
      <HeroSection />
      <PartnersStrip />
      <AboutSection />
      <ImpactSection />
      <ProgramsSection />
      <ContactSection />
    </main>
    <Footer />
  </div>
);

export default Index;
