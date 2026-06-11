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
    const id = setInterval(next, 5500);
    return () => clearInterval(id);
  }, [next]);

  return (
    <section
      id="inicio"
      className="relative min-h-[88vh] flex items-center justify-center overflow-hidden"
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
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms] ease-out ${
            i === current ? "opacity-100 animate-ken-burns" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-br from-halu-blue-dark/85 via-halu-blue-dark/65 to-halu-blue/70" />

      <div className="relative z-10 container text-center text-primary-foreground py-28 px-4">
        <span
          className="inline-block mb-6 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold tracking-[0.25em] uppercase bg-primary-foreground/10 backdrop-blur-md border border-primary-foreground/20 opacity-0 animate-slide-in-down"
          style={{ animationDelay: "0.1s" }}
        >
          Fundación
        </span>

        <h1
          className="font-heading font-extrabold leading-[0.95] mb-8 opacity-0 animate-zoom-in-soft text-[18vw] sm:text-[14vw] md:text-[11vw] lg:text-[10rem] xl:text-[12rem] tracking-tight drop-shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          style={{ animationDelay: "0.25s" }}
        >
          <span className="bg-gradient-to-r from-primary-foreground via-secondary to-primary-foreground bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">
            Fundación Halü
          </span>
        </h1>

        <p
          className="text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mb-10 opacity-0 animate-slide-in-left text-primary-foreground/90"
          style={{ animationDelay: "0.7s" }}
        >
          Construimos juntos un futuro donde cada comunidad tenga acceso a
          educación, salud y oportunidades.
        </p>

        <a
          href="/historia"
          className="inline-block bg-primary text-primary-foreground font-heading font-bold px-8 py-3 rounded-lg text-lg hover:bg-primary/90 hover:scale-105 transition-all duration-300 shadow-2xl opacity-0 animate-slide-in-right"
          style={{ animationDelay: "0.95s" }}
        >
          Conoce más
        </a>

        {/* Dots */}
        <div
          className="flex justify-center gap-2 mt-10 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "1.2s" }}
        >
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-500 ${
                i === current
                  ? "bg-primary-foreground w-10"
                  : "bg-primary-foreground/40 w-2 hover:bg-primary-foreground/70"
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
