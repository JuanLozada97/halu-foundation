import bannerHero from "@/assets/banner-hero.jpg";

const HeroSection = () => (
  <section
    id="inicio"
    className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
  >
    <img
      src={bannerHero}
      alt="Niños de la Fundación Halü"
      className="absolute inset-0 w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-halu-blue-dark/70" />
    <div className="relative z-10 container text-center text-primary-foreground py-28 px-4">
      <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up">
        Fundación Halü
      </h1>
      <p className="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 opacity-90 animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
        Bienestar Humano — Construimos juntos un futuro donde cada comunidad tenga acceso a educación, salud y oportunidades.
      </p>
      <a
        href="#nosotros"
        className="inline-block bg-primary text-primary-foreground font-heading font-bold px-8 py-3 rounded-lg text-lg hover:bg-primary/90 transition animate-fade-in-up"
        style={{ animationDelay: "0.3s" }}
      >
        Conoce más
      </a>
    </div>
  </section>
);

export default HeroSection;
