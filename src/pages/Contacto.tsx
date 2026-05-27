import { useEffect } from "react";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Contacto = () => {
  useEffect(() => {
    document.title = "Contacto | Fundación Halü";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "Contáctanos: dirección, teléfono, correo y redes sociales de la Fundación Halü Bienestar Humano.");
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Contacto | Fundación Halü"
        description="Contáctanos: dirección, teléfono, correo y redes sociales de la Fundación Halü Bienestar Humano en Bogotá, Colombia."
        path="/contacto"
      />
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted py-20 md:py-28">
          <div className="container max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest uppercase text-halu-orange mb-4">
              Conversemos
            </p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-halu-blue-dark">
              Contacto
            </h1>
            <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              Estamos cerca. Escríbenos, llámanos o visítanos: queremos conocerte y construir contigo.
            </p>
          </div>
        </section>

        {/* Info cards */}
        <section className="py-20 bg-background">
          <div className="container max-w-5xl">
            <div className="grid sm:grid-cols-3 gap-6">
              <a
                href="https://maps.google.com/?q=Bogotá,Colombia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-muted shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MapPin size={24} className="text-primary" />
                </div>
                <span className="font-heading font-semibold text-foreground">Dirección</span>
                <span className="text-sm text-muted-foreground">Bogotá, Colombia</span>
              </a>

              <a
                href="tel:+5712345678"
                className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-muted shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone size={24} className="text-primary" />
                </div>
                <span className="font-heading font-semibold text-foreground">Teléfono</span>
                <span className="text-sm text-muted-foreground">+57 (1) 234 5678</span>
              </a>

              <a
                href="mailto:contacto@fundacionhalu.org"
                className="flex flex-col items-center text-center gap-3 p-8 rounded-2xl bg-muted shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail size={24} className="text-primary" />
                </div>
                <span className="font-heading font-semibold text-foreground">Correo</span>
                <span className="text-sm text-muted-foreground break-all">contacto@fundacionhalu.org</span>
              </a>
            </div>

            <div className="mt-10 text-center">
              <Button size="lg" className="rounded-full px-10 text-base font-semibold" asChild>
                <a href="mailto:contacto@fundacionhalu.org">Escríbenos</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Map */}
        <section className="pb-20 bg-background">
          <div className="container max-w-5xl">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-halu-blue-dark text-center mb-8">
              ¿Dónde estamos?
            </h2>
            <div className="rounded-2xl overflow-hidden shadow-md">
              <iframe
                title="Ubicación Fundación Halü"
                src="https://www.google.com/maps?q=Bogot%C3%A1,Colombia&output=embed"
                width="100%"
                height="420"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* Social */}
        <section className="py-20 bg-muted">
          <div className="container max-w-3xl text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-halu-blue-dark mb-4">
              Síguenos en redes
            </h2>
            <p className="text-muted-foreground mb-8">
              Acompáñanos día a día en nuestras plataformas.
            </p>
            <div className="flex justify-center gap-6">
              <a
                href="https://www.instagram.com/fundacionhalu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-halu-blue-dark transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="https://www.facebook.com/FundacionHalu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-halu-blue-dark transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a
                href="https://www.youtube.com/@FundacionHalu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-halu-blue-dark transition-colors"
              >
                <Youtube size={24} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contacto;
