import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Handshake,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Users,
  Globe,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import haluSymbol from "@/assets/halu-symbol.png";
import { useIsMobile } from "@/hooks/use-mobile";

gsap.registerPlugin(ScrollTrigger);

type Item = {
  icon: LucideIcon;
  text: string;
  description: string;
  supporting: string;
  image: string;
  details: string[];
};

const items: Item[] = [
  {
    icon: Handshake,
    text: "Acción colaborativa y solidaria",
    description:
      "Tejemos alianzas con comunidades, instituciones y aliados para construir soluciones colectivas que multipliquen el impacto.",
    supporting:
      "una organización que cree en la fuerza del trabajo conjunto y la solidaridad.",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=70",
    details: [
      "Construimos alianzas estratégicas con organizaciones públicas, privadas y comunitarias.",
      "Promovemos redes de cooperación de largo plazo basadas en la confianza y la corresponsabilidad.",
      "Compartimos saberes, recursos y aprendizajes para fortalecer el tejido social.",
    ],
  },
  {
    icon: HeartHandshake,
    text: "Compromiso social",
    description:
      "Acompañamos a las comunidades con respeto, escucha y responsabilidad de largo plazo en cada territorio donde estamos.",
    supporting:
      "un equipo comprometido con el bienestar humano y la dignidad de cada persona.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=70",
    details: [
      "Ponemos a las personas y comunidades en el centro de cada proyecto.",
      "Actuamos con ética, transparencia y rendición de cuentas en cada intervención.",
      "Sostenemos relaciones de largo plazo, no acciones puntuales.",
    ],
  },
  {
    icon: GraduationCap,
    text: "Educación y comunicación para el cambio",
    description:
      "Diseñamos procesos pedagógicos y comunicativos que inspiran nuevas formas de pensar, sentir y actuar.",
    supporting:
      "un espacio donde la educación y la comunicación se vuelven motor de transformación.",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=70",
    details: [
      "Creamos contenidos y experiencias educativas con enfoque crítico y creativo.",
      "Usamos la comunicación como herramienta para visibilizar realidades e inspirar acción.",
      "Acompañamos procesos formativos con docentes, jóvenes y líderes comunitarios.",
    ],
  },
  {
    icon: Sprout,
    text: "Apuestas alternativas al desarrollo",
    description:
      "Exploramos modelos sostenibles, regenerativos y centrados en las personas, más allá de las lógicas tradicionales.",
    supporting:
      "una apuesta por modelos de desarrollo más justos, sostenibles y humanos.",
    image:
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=70",
    details: [
      "Cuestionamos modelos extractivos y proponemos alternativas sostenibles.",
      "Integramos perspectivas ambientales, sociales y culturales en cada propuesta.",
      "Apostamos por economías solidarias y soluciones basadas en lo local.",
    ],
  },
  {
    icon: Users,
    text: "Acción intersectorial, intercultural e inclusiva",
    description:
      "Trabajamos desde la diversidad, integrando saberes, sectores y culturas para responder a realidades complejas.",
    supporting:
      "una organización que celebra la diversidad y construye puentes entre saberes.",
    image:
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=900&q=70",
    details: [
      "Articulamos sectores —educación, salud, cultura, ambiente— en una sola mirada.",
      "Reconocemos y valoramos los saberes ancestrales, comunitarios y científicos.",
      "Garantizamos enfoques diferenciales de género, generación y diversidad.",
    ],
  },
  {
    icon: Globe,
    text: "Incidencia local en la agenda global",
    description:
      "Conectamos las voces y experiencias locales con los grandes debates globales sobre desarrollo y derechos.",
    supporting:
      "un puente entre las realidades locales y los grandes desafíos globales.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=70",
    details: [
      "Llevamos las realidades de los territorios a espacios nacionales e internacionales.",
      "Aportamos al cumplimiento de los Objetivos de Desarrollo Sostenible.",
      "Tendemos puentes entre comunidades, gobiernos y cooperación internacional.",
    ],
  },
];

const PilarCard = ({
  item,
  index,
  isActive,
  onClick,
  innerRef,
}: {
  item: Item;
  index: number;
  isActive: boolean;
  onClick?: () => void;
  innerRef?: (el: HTMLButtonElement | null) => void;
}) => {
  const Icon = item.icon;
  return (
    <button
      ref={innerRef}
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`group relative w-full h-full text-left rounded-2xl border bg-background p-5 flex flex-col transition-[box-shadow,border-color,transform] duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
        isActive
          ? "border-secondary shadow-2xl ring-2 ring-secondary"
          : "border-primary/10 shadow-md hover:shadow-xl hover:border-primary/30"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
            isActive
              ? "bg-secondary text-secondary-foreground"
              : "bg-primary/10 text-primary"
          }`}
        >
          <Icon size={22} />
        </div>
        <span className="font-mono text-[11px] font-semibold text-primary/40">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 font-heading text-base md:text-lg font-bold text-primary leading-snug">
        {item.text}
      </h3>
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
          {isActive ? "Activo" : "Pilar"}
        </span>
      </div>
    </button>
  );
};

const DetailPanel = ({
  active,
  activeIndex,
}: {
  active: Item;
  activeIndex: number;
}) => (
  <div
    key={`detail-${activeIndex}`}
    className="max-w-5xl mx-auto bg-background rounded-3xl border border-primary/10 shadow-xl overflow-hidden animate-fade-in"
  >
    <div className="grid md:grid-cols-[320px_1fr]">
      <div className="relative h-48 md:h-full overflow-hidden">
        <img
          src={active.image}
          alt={active.text}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent md:bg-gradient-to-r" />
      </div>
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-lg bg-secondary text-secondary-foreground flex items-center justify-center">
            <active.icon size={18} />
          </div>
          <span className="font-mono text-xs font-semibold text-primary/50">
            Pilar {String(activeIndex + 1).padStart(2, "0")}
          </span>
        </div>
        <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary leading-tight">
          {active.text}
        </h3>
        <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
          {active.description}
        </p>
        <ul className="mt-5 space-y-2.5">
          {active.details.map((d, k) => (
            <li
              key={k}
              className="flex items-start gap-3 text-sm text-foreground/85 leading-relaxed"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
              <span>{d}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground bg-primary hover:bg-halu-blue-dark px-4 py-2.5 rounded-xl transition-colors"
        >
          Conoce más <ArrowRight size={14} />
        </button>
      </div>
    </div>
  </div>
);

const BackgroundDecor = () => (
  <div className="pointer-events-none absolute inset-0 -z-0">
    <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-3xl" />
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.04]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="halu-grid"
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 32 0 L 0 0 0 32"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#halu-grid)" />
    </svg>
  </div>
);

const Identity = ({
  active,
  activeIndex,
  align = "center",
}: {
  active: Item;
  activeIndex: number;
  align?: "center" | "left";
}) => {
  const isCenter = align === "center";
  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      <span className="inline-block text-xs font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full">
        Quiénes somos
      </span>
      <div
        className={`mt-6 flex items-center gap-4 ${
          isCenter ? "justify-center" : ""
        }`}
      >
        <div className="relative shrink-0">
          <div className="absolute inset-0 rounded-full bg-secondary/40 blur-2xl scale-110" />
          <div className="relative rounded-full bg-background shadow-xl p-2">
            <img
              src={haluSymbol}
              alt="Símbolo de la Fundación Halü"
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full"
            />
          </div>
        </div>
        <div className={isCenter ? "text-left" : ""}>
          <p className="font-heading text-xs uppercase tracking-widest text-primary/60">
            Fundación
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-none">
            Halü es
          </h2>
        </div>
      </div>
      <div
        className={`mt-6 relative ${
          isCenter ? "max-w-2xl mx-auto" : "pl-6 border-l-2 border-secondary"
        }`}
      >
        <p
          key={activeIndex}
          className="font-heading text-xl md:text-2xl font-semibold text-primary leading-snug animate-fade-in"
        >
          <span className="text-primary/60 font-normal">Halü es </span>
          {active.supporting}
        </p>
      </div>
      <div
        className={`mt-6 flex items-center gap-3 text-sm text-primary/70 ${
          isCenter ? "max-w-sm mx-auto" : ""
        }`}
      >
        <span className="font-mono font-semibold">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="text-primary/30">
            {" "}/ {String(items.length).padStart(2, "0")}
          </span>
        </span>
        <div className="flex-1 h-px bg-primary/10" />
        <span className="font-heading text-xs uppercase tracking-wider">
          Pilar activo
        </span>
      </div>
    </div>
  );
};

const HaluEsSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = items[activeIndex];
  const isMobile = useIsMobile();

  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // GSAP arc animation (desktop only)
  useLayoutEffect(() => {
    if (isMobile || reducedMotion) return;
    const section = sectionRef.current;
    const cards = cardsRef.current.filter(Boolean) as HTMLButtonElement[];
    if (!section || cards.length === 0) return;

    const stickyHeight = window.innerHeight * 5;
    const totalCards = cards.length;
    const arcAngle = Math.PI * 0.45;
    const startAngle = Math.PI / 2 - arcAngle / 2;

    const getRadius = () =>
      window.innerWidth < 900
        ? window.innerWidth * 6
        : window.innerWidth * 2.2;

    let lastActive = -1;
    const positionCards = (progress = 0) => {
      const radius = getRadius();
      const cardSpacing = 0.16;
      const initialOffset = -cardSpacing * (totalCards - 1);
      const totalTravel = 1 - initialOffset;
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

    // Refresh tras montar para evitar offsets fantasma al liberar el pin
    requestAnimationFrame(() => ScrollTrigger.refresh());

    const handleResize = () => positionCards(0);
    window.addEventListener("resize", handleResize);

    return () => {
      trigger.kill();
      window.removeEventListener("resize", handleResize);
    };
  }, [isMobile, reducedMotion]);

  // Reset cards ref when count changes
  useEffect(() => {
    cardsRef.current = cardsRef.current.slice(0, items.length);
  }, []);

  // ───── MOBILE / Reduced motion fallback ─────
  if (isMobile || reducedMotion) {
    return (
      <section className="relative overflow-hidden bg-halu-blue-light/20 py-20 md:py-28">
        <BackgroundDecor />
        <div className="container relative z-10">
          <Identity active={active} activeIndex={activeIndex} align="center" />

          <div className="mt-10 -mx-4 px-4 overflow-x-auto snap-x snap-mandatory">
            <div className="flex gap-4 pb-4">
              {items.map((item, i) => (
                <div
                  key={i}
                  className="snap-center shrink-0 w-[78vw] max-w-[300px] h-[200px]"
                >
                  <PilarCard
                    item={item}
                    index={i}
                    isActive={activeIndex === i}
                    onClick={() => setActiveIndex(i)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <DetailPanel active={active} activeIndex={activeIndex} />
          </div>
        </div>
      </section>
    );
  }

  // ───── DESKTOP — Arco con scroll (single section, pin se libera limpio) ─────
  const Icon = active.icon;
  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden bg-halu-blue-light/20"
    >
      <BackgroundDecor />

      {/* Identidad centrada — anclada al tercio superior */}
      <div className="absolute top-[26%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full max-w-2xl px-6 pointer-events-none">
        <Identity active={active} activeIndex={activeIndex} align="center" />
      </div>

      {/* Arco de cards */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-[5]"
        style={{ top: "0%", width: "150vw", height: "600px" }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 -ml-[150px] w-[300px] h-[360px] will-change-transform"
          >
            <PilarCard
              item={item}
              index={i}
              isActive={activeIndex === i}
              onClick={() => setActiveIndex(i)}
              innerRef={(el) => (cardsRef.current[i] = el)}
            />
          </div>
        ))}
      </div>

      {/* Panel compacto del pilar activo (dentro del pin) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-[min(92vw,720px)] px-4">
        <div
          key={`compact-${activeIndex}`}
          className="flex items-center gap-4 bg-background/95 backdrop-blur-sm border border-primary/10 shadow-xl rounded-2xl p-3 md:p-4 animate-fade-in"
        >
          <div className="relative w-20 h-20 md:w-24 md:h-24 shrink-0 rounded-xl overflow-hidden">
            <img
              src={active.image}
              alt={active.text}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
            <div className="absolute bottom-1 left-1 w-7 h-7 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center">
              <Icon size={14} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[11px] font-semibold text-primary/50">
                Pilar {String(activeIndex + 1).padStart(2, "0")}
              </span>
              <span className="h-px flex-1 bg-primary/10" />
              <span className="hidden md:inline text-[10px] font-mono uppercase tracking-widest text-primary/40">
                Scroll
              </span>
            </div>
            <h4 className="mt-1 font-heading text-sm md:text-base font-bold text-primary leading-snug truncate">
              {active.text}
            </h4>
            <p className="hidden md:block text-xs text-muted-foreground leading-snug line-clamp-1">
              {active.description}
            </p>
          </div>
          <button
            type="button"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-foreground bg-primary hover:bg-halu-blue-dark px-3 py-2 rounded-lg transition-colors"
          >
            <span className="hidden sm:inline">Conoce más</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HaluEsSection;
