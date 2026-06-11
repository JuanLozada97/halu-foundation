import { useEffect } from "react";
import { Mail, Facebook, Instagram, Youtube } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const Contacto = () => {
  useEffect(() => {
    document.title = "Contacto | Fundación Halü";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "Contáctanos: correo y redes sociales de la Fundación Halü Bienestar Humano.");
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title="Contacto | Fundación Halü"
        description="Contáctanos: correo y redes sociales de la Fundación Halü Bienestar Humano."
        path="/contacto"
      />
      <Navbar />
      <main className="flex-1">
        {/* Hero - alto contraste */}
        <section className="relative overflow-hidden py-24 md:py-32 bg-halu-blue-dark">
          <div className="absolute inset-0 bg-gradient-to-br from-halu-blue-dark via-halu-blue to-halu-blue-dark opacity-90" />
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-halu-yellow/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-halu-blue-mid/20 blur-3xl" />
          <div className="container relative max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest uppercase text-halu-yellow mb-4">
              Conversemos
            </p>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white">
              Contacto
            </h1>
            <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-halu-yellow" />
            <p className="mt-6 text-white/80 text-lg leading-relaxed">
              Estamos cerca. Escríbenos: queremos conocerte y construir contigo.
            </p>
          </div>
        </section>

        {/* Correo */}
        <section className="py-20 bg-background">
          <div className="container max-w-2xl">
            <div className="relative overflow-hidden rounded-3xl bg-white border border-halu-blue-light/30 shadow-lg p-10 md:p-14 text-center">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-halu-yellow via-halu-orange to-halu-yellow" />
              <div className="w-20 h-20 rounded-full bg-halu-blue/10 flex items-center justify-center mx-auto mb-6">
                <Mail size={36} className="text-halu-blue" />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-halu-blue-dark mb-3">
                Escríbenos
              </h2>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                ¿Tienes una idea, una pregunta o simplemente quieres saludar? Estamos atentos a tu mensaje.
              </p>
              <a
                href="mailto:contacto@fundacionhalu.org"
                className="inline-block text-lg md:text-xl font-semibold text-halu-blue hover:text-halu-blue-dark transition-colors break-all mb-8"
              >
                contacto@fundacionhalu.org
              </a>
              <div>
                <Button size="lg" className="rounded-full px-10 text-base font-semibold bg-halu-blue hover:bg-halu-blue-dark" asChild>
                  <a href="mailto:contacto@fundacionhalu.org">Enviar correo</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Redes sociales - alto contraste */}
        <section className="py-20 bg-halu-blue-dark relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-halu-blue-dark via-halu-blue to-halu-blue-dark opacity-90" />
          <div className="container relative max-w-3xl text-center">
            <p className="text-sm font-semibold tracking-widest uppercase text-halu-yellow mb-4">
              Conéctate
            </p>
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-4">
              Síguenos en redes
            </h2>
            <p className="text-white/70 mb-10 max-w-lg mx-auto">
              Acompáñanos día a día en nuestras plataformas y entérate de nuestras acciones.
            </p>
            <div className="flex justify-center gap-6">
              <a
                href="https://www.instagram.com/fundacionhalu/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-halu-yellow hover:text-halu-blue-dark transition-all duration-300 hover:scale-110"
              >
                <Instagram size={28} />
              </a>
              <a
                href="https://www.facebook.com/FundacionHalu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-halu-yellow hover:text-halu-blue-dark transition-all duration-300 hover:scale-110"
              >
                <Facebook size={28} />
              </a>
              <a
                href="https://www.youtube.com/@FundacionHalu"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm text-white flex items-center justify-center hover:bg-halu-yellow hover:text-halu-blue-dark transition-all duration-300 hover:scale-110"
              >
                <Youtube size={28} />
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
