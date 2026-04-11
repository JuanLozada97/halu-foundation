import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emergenciasImg from "@/assets/programs/emergencias.jpg";
import culturasImg from "@/assets/programs/culturas.jpg";
import envejecimientoImg from "@/assets/programs/envejecimiento.jpg";
import conocimientoImg from "@/assets/programs/conocimiento.jpg";
import ayudaImg from "@/assets/programs/ayuda-humanitaria.jpg";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    id: "01",
    title: "Respuesta Rápida a Emergencias",
    description:
      "Activación inmediata ante desastres naturales y crisis humanitarias, brindando asistencia vital a las comunidades más afectadas.",
    image: emergenciasImg,
  },
  {
    id: "02",
    title: "Culturas, Desarrollo y Paz",
    description:
      "Promoción del diálogo intercultural, la convivencia pacífica y el desarrollo comunitario a través del arte, la educación y la participación social.",
    image: culturasImg,
  },
  {
    id: "03",
    title: "Envejecimiento Digno",
    description:
      "Acompañamiento integral a personas mayores para garantizar una vejez con dignidad, bienestar y participación activa en la sociedad.",
    image: envejecimientoImg,
  },
  {
    id: "04",
    title: "Gestión del Conocimiento",
    description:
      "Sistematización de experiencias, investigación aplicada y formación continua para fortalecer el impacto de nuestras intervenciones.",
    image: conocimientoImg,
  },
  {
    id: "05",
    title: "Respuesta Localizada de la Ayuda Humanitaria",
    description:
      "Fortalecimiento de capacidades locales para liderar la respuesta humanitaria desde las comunidades, con enfoque territorial y participativo.",
    image: ayudaImg,
  },
];

const ProgramsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean);
    if (!cards.length) return;

    gsap.set(cards, { opacity: 0, y: 40 });

    ScrollTrigger.batch(cards, {
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.12,
        });
      },
      start: "top 85%",
      once: true,
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section id="programas" className="py-24 bg-muted" ref={sectionRef}>
      <div className="container">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16">
          {/* Left column – sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start space-y-6">
            <p className="text-sm font-semibold tracking-widest uppercase text-halu-orange">
              Lo que hacemos
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-halu-blue-dark">
              Nuestros Programas
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Trabajamos en cinco ejes fundamentales para generar impacto
              duradero en las comunidades más vulnerables de Colombia y América
              Latina.
            </p>
            {/* Featured small image */}
            <div className="hidden lg:block rounded-xl overflow-hidden shadow-md">
              <img
                src={programs[0].image}
                alt={programs[0].title}
                loading="lazy"
                className="w-full h-48 object-cover"
              />
            </div>
          </div>

          {/* Right column – cards grid */}
          <div className="space-y-6">
            {/* 2x2 grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {programs.slice(0, 4).map((p, i) => (
                <div
                  key={p.id}
                  ref={(el) => {
                    cardsRef.current[i] = el;
                  }}
                  className="group bg-background rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-bold text-halu-orange tracking-wider">
                      {p.id}
                    </span>
                    <h3 className="font-heading text-base font-bold mt-1 mb-2 text-halu-blue-dark">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {p.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Fifth card – full width */}
            <div
              ref={(el) => {
                cardsRef.current[4] = el;
              }}
              className="group bg-background rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden grid sm:grid-cols-2"
            >
              <div className="aspect-[4/3] sm:aspect-auto overflow-hidden">
                <img
                  src={programs[4].image}
                  alt={programs[4].title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 flex flex-col justify-center">
                <span className="text-xs font-bold text-halu-orange tracking-wider">
                  {programs[4].id}
                </span>
                <h3 className="font-heading text-lg font-bold mt-1 mb-2 text-halu-blue-dark">
                  {programs[4].title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {programs[4].description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
