import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useIsMobile } from "@/hooks/use-mobile";

gsap.registerPlugin(ScrollTrigger);

type Enfoque = {
  id: string;
  label: string;
  content: string;
};

const enfoques: Enfoque[] = [
  {
    id: "derechos",
    label: "Derechos",
    content:
      "La Fundación Halü respeta y reconoce a todas las personas como titulares de derechos y en sus acciones promueve el ejercicio de los mismos.",
  },
  {
    id: "etnico",
    label: "Étnico-territorial",
    content:
      "La Fundación Halü entiende que el territorio es el eje de las acciones, por tanto, su accionar técnico, educativo, participativo y organizativo se centra en el reconocimiento de la diversidad territorial y adapta sus estrategias a las particularidades de cada contexto, al tiempo que se compromete con la protección y preservación de la diversidad étnica y cultural de Colombia.",
  },
  {
    id: "genero",
    label: "Género",
    content:
      "La Fundación Halü es consciente de la desigualdad por razones de género derivada de patrones sociales y culturales y actúa en consecuencia promoviendo en la vida cotidiana la reflexión sobre las prácticas, discursos, actitudes y relaciones de poder, que requieren ser transformadas hasta lograr la justicia social y la igualdad entre géneros.",
  },
  {
    id: "inclusion",
    label: "Inclusión social",
    content:
      "La Fundación Halü desde sus acciones en los territorios, promueve que todas las personas, sin distinción, puedan ejercer sus derechos, potencien sus habilidades y capacidades, participen y se beneficien con dignidad de las oportunidades que se encuentran en su entorno. Creemos en el poder de la participación, la acción colectiva y la solidaridad, como camino hacia una vida digna para todas las personas a lo largo de la vida sin distinción alguna por creencias o ideologías.",
  },
  {
    id: "sin-dano",
    label: "Acción sin daño",
    content:
      "La Fundación Halü comprende que ninguna de sus acciones está exenta de producir algún daño (no intencionado) y que podrían generar impactos sobre las realidades sociales y comunitarias, por tanto actúa cuidadosamente y bajo los principios del respeto y reconocimiento de la autonomía y capacidad de gestión de las comunidades y pone en diálogo las decisiones sobre las acciones a implementar.",
  },
  {
    id: "ambiental",
    label: "Ambiental",
    content:
      "La Fundación Halü es consciente de los impactos derivados de la variabilidad climática en las comunidades con quienes comparte su accionar; por ello, adopta prácticas orientadas a la sostenibilidad, el cuidado del agua, la reducción de residuos por el uso de plásticos e icopores y procura acciones educativas que generen consciencia ambiental.",
  },
  {
    id: "ocupacion",
    label: "Ocupación humana",
    content:
      "La Fundación Halü reconoce que en cada etapa de la vida se requiere de oportunidades para el desarrollo del máximo potencial con que nacen las personas, a partir de la realización de actividades significativas que configuran el sentido del gozo y la plenitud.",
  },
];

const EnfoqueCard = ({
  item,
  index,
  isActive,
  onClick,
  innerRef,
}: {
  item: Enfoque;
  index: number;
  isActive: boolean;
  onClick?: () => void;
  innerRef?: (el: HTMLButtonElement | null) => void;
}) => (
  <button
    ref={innerRef}
    type="button"
    onClick={onClick}
    aria-pressed={isActive}
    className={`group relative w-full h-full text-left rounded-2xl border bg-background p-5 flex flex-col transition-[box-shadow,border-color,transform] duration-300 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-primary ${
      isActive
        ? "border-secondary shadow-2xl ring-2 ring-secondary"
        : "border-primary/10 shadow-md hover:shadow-xl hover:border-primary/30"
    }`}
  >
    <div className="flex items-start justify-between gap-3">
      <span
        className={`inline-block text-[10px] font-heading font-semibold tracking-[0.18em] uppercase px-2.5 py-1 rounded-full transition-colors ${
          isActive
            ? "bg-secondary text-secondary-foreground"
            : "bg-primary/10 text-primary"
        }`}
      >
        Enfoque
      </span>
      <span className="font-mono text-[11px] font-semibold text-primary/40">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
    <h3 className="mt-6 font-heading text-lg md:text-xl font-bold text-primary leading-snug">
      {item.label}
    </h3>
    <p className="mt-3 text-xs text-muted-foreground leading-relaxed line-clamp-4">
      {item.content}
    </p>
    <div className="mt-auto pt-4 flex items-center gap-2">
      <span
        className={`h-1 flex-1 rounded-full transition-colors ${
          isActive ? "bg-secondary" : "bg-primary/10"
        }`}
      />
      <span
        className={`text-[10px] font-mono uppercase tracking-wider ${
          isActive ? "text-secondary-foreground" : "text-primary/40"
        }`}
      >
        {isActive ? "Activo" : "Enfoque"}
      </span>
    </div>
  </button>
);

const Identity = ({
  active,
  activeIndex,
}: {
  active: Enfoque;
  activeIndex: number;
}) => (
  <div className="text-center">
    <span className="inline-block text-xs font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full">
      Horizonte ético
    </span>
    <div className="mt-6">
      <p className="font-heading text-xs uppercase tracking-widest text-primary/60">
        Nuestros
      </p>
      <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-none mt-1">
        Enfoques
      </h2>
    </div>
    <div className="mt-6 max-w-2xl mx-auto">
      <p
        key={`title-${activeIndex}`}
        className="font-heading text-xl md:text-2xl font-semibold text-primary leading-snug animate-fade-in"
      >
        {active.label}
      </p>
      <p
        key={`text-${activeIndex}`}
        className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed animate-fade-in line-clamp-4"
      >
        {active.content}
      </p>
    </div>
    <div className="mt-6 flex items-center gap-3 text-sm text-primary/70 max-w-sm mx-auto">
      <span className="font-mono font-semibold">
        {String(activeIndex + 1).padStart(2, "0")}
        <span className="text-primary/30">
          {" "}/ {String(enfoques.length).padStart(2, "0")}
        </span>
      </span>
      <div className="flex-1 h-px bg-primary/10" />
      <span className="font-heading text-xs uppercase tracking-wider">
        Enfoque activo
      </span>
    </div>
  </div>
);

const BackgroundDecor = () => (
  <div className="pointer-events-none absolute inset-0 -z-0">
    <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-3xl" />
  </div>
);

const EnfoquesArc = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = enfoques[activeIndex]!;
  const isMobile = useIsMobile();

  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useLayoutEffect(() => {
    if (isMobile || reducedMotion) return;
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean) as HTMLButtonElement[];
    if (!section || cards.length === 0) return;

    const totalCards = cards.length;
    const arcAngle = Math.PI * 0.5;
    const startAngle = Math.PI / 2 - arcAngle / 2;
    const cardSpacing = 0.14;
    // Scroll length proportional to number of cards so it ends right
    // when the last card reaches the center (no blank tail).
    const stickyHeight = window.innerHeight * Math.max(2, (totalCards - 1) * 0.9);

    const getRadius = () =>
      window.innerWidth < 900
        ? window.innerWidth * 6
        : window.innerWidth * 2.2;

    let lastActive = -1;
    const positionCards = (progress = 0) => {
      const radius = getRadius();
      // Start: first card (cardOffset = (totalCards-1)*cardSpacing) centered (cardProgress = 0.5)
      // End:   last card  (cardOffset = 0)                          centered (cardProgress = 0.5)
      const initialOffset = 0.5 - (totalCards - 1) * cardSpacing;
      const totalTravel = (totalCards - 1) * cardSpacing;
      const arcProgress = initialOffset + progress * totalTravel;

      let bestIdx = 0;
      let bestDist = Infinity;

      cards.forEach((card, i) => {
        const cardOffset = (totalCards - 1 - i) * cardSpacing;
        const cardProgress = cardOffset + arcProgress;
        const angle = startAngle + arcAngle * cardProgress;

        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        const rotation = (angle - Math.PI / 2) * (180 / Math.PI);

        gsap.set(card, {
          x,
          y: -y + radius,
          rotation: -rotation,
          transformOrigin: "center center",
        });

        const dist = Math.abs(rotation);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      });

      if (bestIdx !== lastActive) {
        lastActive = bestIdx;
        setActiveIndex(bestIdx);
      }
    };

    positionCards(0);

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${stickyHeight}px`,
      pin: true,
      pinSpacing: true,
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => positionCards(self.progress),
    });

    requestAnimationFrame(() => ScrollTrigger.refresh());

    const handleResize = () => positionCards(0);
    window.addEventListener("resize", handleResize);

    return () => {
      trigger.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile, reducedMotion]);

  useEffect(() => {
    cardsRef.current = cardsRef.current.slice(0, enfoques.length);
  }, []);

  // Mobile / reduced motion fallback
  if (isMobile || reducedMotion) {
    return (
      <div className="relative">
        <div className="-mx-4 px-4 overflow-x-auto snap-x snap-mandatory">
          <div className="flex gap-4 pb-4">
            {enfoques.map((item, i) => (
              <div
                key={i}
                className="snap-center shrink-0 w-[78vw] max-w-[300px] h-[220px]"
              >
                <EnfoqueCard
                  item={item}
                  index={i}
                  isActive={activeIndex === i}
                  onClick={() => setActiveIndex(i)}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 rounded-3xl bg-card border border-border shadow-xs p-6 md:p-8">
          <span className="inline-block text-[10px] font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-2.5 py-1 rounded-full">
            Enfoque {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 font-heading text-2xl font-bold text-primary leading-tight">
            {active.label}
          </h3>
          <p className="mt-3 text-muted-foreground leading-relaxed text-sm md:text-base">
            {active.content}
          </p>
        </div>
      </div>
    );
  }

  // Desktop — arc with scroll pin
  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-halu-blue-light/20"
    >
      <BackgroundDecor />

      <div className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-2xl px-6 pointer-events-none">
        <Identity active={active} activeIndex={activeIndex} />
      </div>

      <div
        className="absolute left-1/2 -translate-x-1/2 z-[5]"
        style={{ top: "22%", width: "150vw", height: "600px" }}
      >
        {enfoques.map((item, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -ml-[150px] w-[300px] h-[340px] will-change-transform"
          >
            <EnfoqueCard
              item={item}
              index={i}
              isActive={activeIndex === i}
              onClick={() => setActiveIndex(i)}
              innerRef={(el) => (cardsRef.current[i] = el)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default EnfoquesArc;
