import { useState, useEffect, useCallback } from "react";
import carrousel1 from "@/assets/carrousel-1.webp";
import carrousel2 from "@/assets/carrousel-2.webp";
import carrousel3 from "@/assets/carrousel-3.webp";
import carrousel4 from "@/assets/carrousel-4.webp";

const slides = [
  { src: carrousel1, alt: "Taller de Tapiz Wayuu — Comunidad Panerrakat" },
  { src: carrousel2, alt: "Encuentro comunitario bajo el árbol" },
  { src: carrousel3, alt: "Huerta comunitaria con plantas aromáticas" },
  { src: carrousel4, alt: "Niños accediendo a agua limpia" },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    const id = setInterval(next, 4000);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section
      id="inicio"
      className="relative min-h-[75vh] flex items-center justify-center overflow-hidden"
    >
      {slides.map((slide, i) => (
        <img
          key={i}
          src={slide.src}
          alt={slide.alt}
          width={1824}
          height={1216}
          fetchPriority={i === 0 ? "high" : "low"}
          loading={i === 0 ? "eager" : "lazy"}
          decoding={i === 0 ? "sync" : "async"}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-halu-blue-dark/70" />
      <div className="relative z-10 container text-center text-primary-foreground py-28 px-4">
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6 animate-fade-in-up">
          Fundación Halü
        </h1>
        <p
          className="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 opacity-90 animate-fade-in-up"
          style={{ animationDelay: "0.15s" }}
        >
          Bienestar Humano — Construimos juntos un futuro donde cada comunidad
          tenga acceso a educación, salud y oportunidades.
        </p>
        <a
          href="/historia"
          className="inline-block bg-primary text-primary-foreground font-heading font-bold px-8 py-3 rounded-lg text-lg hover:bg-primary/90 transition animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          Conoce más
        </a>
        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-primary-foreground scale-110"
                  : "bg-primary-foreground/40"
              }`}
              aria-label={`Ir a imagen ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
