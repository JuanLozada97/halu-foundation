import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emergenciasImg from "@/assets/programs/emergencias.webp";
import culturasImg from "@/assets/programs/culturas.webp";
import envejecimientoImg from "@/assets/programs/envejecimiento.webp";
import conocimientoImg from "@/assets/programs/conocimiento.webp";
import ayudaImg from "@/assets/programs/ayuda-humanitaria.webp";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    id: "01",
    eyebrow: "Acción humanitaria",
    title: "Respuesta Rápida a Emergencias",
    description:
      "Activación inmediata ante desastres naturales y crisis humanitarias, brindando asistencia vital a las comunidades más afectadas.",
    image: emergenciasImg,
    bg: "hsl(var(--halu-blue))",
    text: "#ffffff",
  },
  {
    id: "02",
    eyebrow: "Diálogo y territorio",
    title: "Culturas, Desarrollo y Paz",
    description:
      "Promoción del diálogo intercultural, la convivencia pacífica y el desarrollo comunitario a través del arte, la educación y la participación social.",
    image: culturasImg,
    bg: "hsl(var(--halu-blue-dark))",
    text: "#ffffff",
  },
  {
    id: "03",
    eyebrow: "Bienestar y dignidad",
    title: "Envejecimiento Digno",
    description:
      "Acompañamiento integral a personas mayores para garantizar una vejez con dignidad, bienestar y participación activa en la sociedad.",
    image: envejecimientoImg,
    bg: "hsl(var(--halu-orange))",
    text: "#ffffff",
  },
  {
    id: "04",
    eyebrow: "Saberes situados",
    title: "Gestión del Conocimiento",
    description:
      "Sistematización de experiencias, investigación aplicada y formación continua para fortalecer el impacto de nuestras intervenciones.",
    image: conocimientoImg,
    bg: "hsl(var(--halu-blue-dark))",
    text: "hsl(var(--secondary))",
  },
  {
    id: "05",
    eyebrow: "Capacidades locales",
    title: "Respuesta Localizada de la Ayuda Humanitaria",
    description:
      "Fortalecimiento de capacidades locales para liderar la respuesta humanitaria desde las comunidades, con enfoque territorial y participativo.",
    image: ayudaImg,
    bg: "linear-gradient(135deg, hsl(var(--halu-blue)) 0%, hsl(var(--halu-orange)) 100%)",
    text: "#ffffff",
  },
];

const ProgramsSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const cards = cardsRef.current.filter(Boolean) as HTMLDivElement[];
    if (!cards.length || !sectionRef.current) return;

    const totalCards = cards.length;
    const segmentSize = 1 / totalCards;
    const cardYOffset = 5;
    const cardScaleStep = 0.075;

    cards.forEach((card, i) => {
      gsap.set(card, {
        xPercent: -50,
        yPercent: -50 + i * cardYOffset,
        scale: 1 - i * cardScaleStep,
      });
    });

    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: `+=${window.innerHeight * (totalCards * 0.9)}`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const activeIndex = Math.min(Math.floor(progress / segmentSize), totalCards - 1);
        const segProgress = (progress - activeIndex * segmentSize) / segmentSize;

        cards.forEach((card, i) => {
          if (i < activeIndex) {
            gsap.set(card, { yPercent: -250, rotationX: 35 });
          } else if (i === activeIndex) {
            gsap.set(card, {
              yPercent: gsap.utils.interpolate(-50, -200, segProgress),
              rotationX: gsap.utils.interpolate(0, 35, segProgress),
              scale: 1,
            });
          } else {
            const behindIndex = i - activeIndex;
            const currentYOffset = (behindIndex - segProgress) * cardYOffset;
            const currentScale = 1 - (behindIndex - segProgress) * cardScaleStep;
            gsap.set(card, {
              yPercent: -50 + currentYOffset,
              rotationX: 0,
              scale: currentScale,
            });
          }
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section id="programas" aria-label="Nuestros Programas">
      {/* Intro */}
      <div className="bg-muted py-20 md:py-28">
        <div className="container max-w-3xl text-center">
          <p className="text-sm font-semibold tracking-widest uppercase text-halu-orange mb-4">
            Lo que hacemos
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight text-halu-blue-dark">
            Nuestros Programas
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Cinco frentes con los que generamos impacto duradero en las comunidades
            más vulnerables de Colombia y América Latina. Desplázate para conocerlos.
          </p>
        </div>
      </div>

      {/* Sticky cards */}
      <div
        ref={sectionRef}
        className="sticky-cards-halu relative w-full h-screen overflow-hidden bg-muted"
        style={{ perspective: "1000px" }}
      >
        {programs.map((p, i) => (
          <article
            key={p.id}
            ref={(el: HTMLDivElement | null) => {
              cardsRef.current[i] = el;
            }}
            className="absolute top-1/2 left-1/2 w-[88%] md:w-[70%] h-[78%] md:h-[68%] flex flex-col md:flex-row gap-4 md:gap-6 p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-2xl"
            style={{
              background: p.bg,
              color: p.text,
              transformOrigin: "center bottom",
              willChange: "transform",
              zIndex: 10 + (programs.length - i),
            }}
          >
            <div className="flex-1 flex flex-col justify-between min-h-0">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs md:text-sm tracking-widest opacity-80">
                  {p.id}
                </span>
                <span className="font-mono text-xs md:text-sm uppercase tracking-widest opacity-80">
                  · {p.eyebrow}
                </span>
              </div>
              <div>
                <h3 className="font-heading text-2xl md:text-4xl lg:text-5xl font-bold leading-tight uppercase">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm md:text-base leading-relaxed opacity-90 max-w-md">
                  {p.description}
                </p>
              </div>
            </div>
            <div className="flex-1 rounded-xl md:rounded-2xl overflow-hidden min-h-[140px]">
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </article>
        ))}
      </div>

      {/* Outro */}
      <div className="bg-muted py-10 md:py-14 text-center">
        <div className="container max-w-2xl">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-halu-blue-dark">
            Cinco frentes, una sola misión.
          </h3>
          <p className="mt-3 text-muted-foreground">
            Construir bienestar con las comunidades, en cada territorio.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
