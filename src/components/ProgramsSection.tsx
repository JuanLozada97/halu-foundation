import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TextureLayer from "@/components/decor/TextureLayer";
import emergenciasImg from "@/assets/programs/emergencias.webp";
import culturasImg from "@/assets/programs/culturas.webp";
import envejecimientoImg from "@/assets/programs/envejecimiento.webp";
import conocimientoImg from "@/assets/programs/conocimiento.webp";
import ayudaImg from "@/assets/programs/ayuda-humanitaria.webp";

gsap.registerPlugin(ScrollTrigger);

const programs = [
  {
    id: "01",
    eyebrow: "Lorem ipsum dolor",
    title: "Respuesta Rápida a Emergencias",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: emergenciasImg,
    bg: "hsl(var(--halu-blue))",
    text: "#ffffff",
  },
  {
    id: "02",
    eyebrow: "Lorem ipsum dolor",
    title: "Culturas, Desarrollo y Paz",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: culturasImg,
    bg: "hsl(var(--halu-blue-dark))",
    text: "#ffffff",
  },
  {
    id: "03",
    eyebrow: "Lorem ipsum dolor",
    title: "Envejecimiento Digno",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: envejecimientoImg,
    bg: "hsl(var(--halu-orange))",
    text: "#ffffff",
  },
  {
    id: "04",
    eyebrow: "Lorem ipsum dolor",
    title: "Gestión del Conocimiento",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: conocimientoImg,
    bg: "hsl(var(--halu-blue-dark))",
    text: "hsl(var(--secondary))",
  },
  {
    id: "05",
    eyebrow: "Lorem ipsum dolor",
    title: "Respuesta Localizada de la Ayuda Humanitaria",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. Nunc in pretium velit.",
    image: ayudaImg,
    bg: "hsl(var(--halu-blue))",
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
      end: `+=${window.innerHeight * ((totalCards - 1) * 0.35)}`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        const transitions = Math.max(totalCards - 1, 1);
        const segmentSize = 1 / transitions;
        const activeIndex = Math.min(Math.floor(progress / segmentSize), transitions - 1);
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
    <section id="programas" aria-label="Nuestras Acciones">
      {/* Intro */}
      <div className="relative isolate overflow-hidden bg-muted pt-10 pb-5 md:pt-14 md:pb-7">
        <TextureLayer variant="section-divider" edge="top" color="primary" opacity={0.1} />
        <TextureLayer variant="spiral" position="top-right" color="primary" size="lg" opacity={0.08} />
        <TextureLayer variant="dots" position="bottom-left" color="secondary" size="md" opacity={0.12} />
        <div className="container max-w-3xl text-center relative z-10">
          <h2 className="font-heading text-3xl md:text-5xl font-bold leading-tight text-halu-blue-dark">
            Nuestras Acciones
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce euismod lectus ut urna egestas, sit amet faucibus nisl sagittis. 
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
            className="absolute top-1/2 left-1/2 w-[88%] md:w-[70%] h-[88%] md:h-[78%] flex flex-col md:flex-row gap-4 md:gap-6 p-6 md:p-10 rounded-2xl md:rounded-3xl shadow-2xl"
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

    </section>
  );
};

export default ProgramsSection;
