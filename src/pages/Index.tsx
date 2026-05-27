import SEO from "@/components/SEO";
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
    <SEO
      title="Fundación Halü — Bienestar Humano en Colombia"
      description="Organización colombiana sin ánimo de lucro que promueve educación, salud y desarrollo comunitario en más de 20 departamentos del país."
      path="/"
    />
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
