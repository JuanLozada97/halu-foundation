import { useState } from "react";
import {
  Handshake,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Users,
  Globe,
  ArrowRight,
  X,
  type LucideIcon,
} from "lucide-react";
import haluSymbol from "@/assets/halu-symbol.png";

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
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=70",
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
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=70",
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
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=70",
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
      "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=800&q=70",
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
      "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=70",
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
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=70",
    details: [
      "Llevamos las realidades de los territorios a espacios nacionales e internacionales.",
      "Aportamos al cumplimiento de los Objetivos de Desarrollo Sostenible.",
      "Tendemos puentes entre comunidades, gobiernos y cooperación internacional.",
    ],
  },
];

const HaluEsSectionLegacy = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);

  const positions = [
    { x: 30, y: 13 },
    { x: 70, y: 13 },
    { x: 86, y: 51 },
    { x: 70, y: 88 },
    { x: 30, y: 88 },
    { x: 14, y: 51 },
  ];
  const centerX = 50;
  const centerY = 50;
  const guideRadiusX = 39;
  const guideRadiusY = 42;

  const active = activeIndex !== null ? items[activeIndex] : null;

  const toggle = (i: number) => {
    setExpanded(false);
    setActiveIndex((prev) => (prev === i ? null : i));
  };

  return (
    <section className="bg-halu-blue-light/20 py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="inline-block text-sm font-heading font-semibold tracking-widest uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full">
            Quiénes somos
          </span>
          <h2 className="mt-4 font-heading text-3xl md:text-5xl font-bold text-primary leading-tight">
            Halü es
          </h2>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
        </div>

        {/* Desktop circular layout */}
        <div className="hidden md:block">
          <div className="relative mx-auto w-full max-w-6xl h-[680px] lg:h-[760px]">
            {/* elipse guía */}
            <div
              className="absolute rounded-full border-2 border-dashed border-primary/15"
              style={{
                left: `${centerX - guideRadiusX}%`,
                right: `${100 - centerX - guideRadiusX}%`,
                top: `${centerY - guideRadiusY}%`,
                bottom: `${100 - centerY - guideRadiusY}%`,
              }}
            />

            {/* SVG líneas de conexión */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              {positions.map((p, i) => (
                <line
                  key={i}
                  x1={centerX}
                  y1={centerY}
                  x2={p.x}
                  y2={p.y}
                  stroke="hsl(var(--primary))"
                  strokeWidth={activeIndex === i ? 0.4 : 0.15}
                  strokeOpacity={activeIndex === i ? 0.8 : 0.15}
                  strokeDasharray={activeIndex === i ? "0" : "1 1"}
                  vectorEffect="non-scaling-stroke"
                  style={{ transition: "all 400ms ease" }}
                />
              ))}
            </svg>

            {/* símbolo central */}
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              style={{ left: `${centerX}%` }}
            >
              <div
                className={`rounded-full bg-background p-3 transition-all duration-500 ${
                  active
                    ? "shadow-[0_0_60px_-10px_hsl(var(--secondary))] scale-105"
                    : "shadow-xl"
                }`}
              >
                <img
                  src={haluSymbol}
                  alt="Símbolo de la Fundación Halü"
                  className="w-40 h-40 lg:w-48 lg:h-48 object-contain rounded-full"
                />
              </div>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                Halü es:
              </p>
              <p
                key={activeIndex ?? "default"}
                className="mt-2 max-w-xs text-center text-sm text-muted-foreground leading-snug animate-fade-in min-h-[3rem]"
              >
                {active
                  ? active.supporting
                  : "Pasa por cada pilar para descubrir lo que nos define."}
              </p>
            </div>

            {/* tarjetas (flip) */}
            {items.map((item, i) => {
              const { x, y } = positions[i];
              const Icon = item.icon;
              const isActive = activeIndex === i;
              return (
                <div
                  key={i}
                  className="absolute w-48 lg:w-56 animate-fade-in-up z-20"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    marginLeft: "-110px",
                    marginTop: "-80px",
                    animationDelay: `${i * 0.1}s`,
                    perspective: "1200px",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-pressed={isActive}
                    aria-label={item.text}
                    className="group relative block w-full h-[160px] lg:h-[180px] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div
                      className="relative w-full h-full transition-transform duration-700"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: isActive ? "rotateY(180deg)" : "rotateY(0deg)",
                      }}
                    >
                      {/* Front */}
                      <div
                        className="absolute inset-0 bg-background rounded-2xl border border-primary/15 shadow-md group-hover:shadow-xl group-hover:-translate-y-1 transition-all p-4 flex flex-col items-center justify-center text-center gap-2"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                          <Icon size={22} />
                        </div>
                        <p className="text-sm font-medium text-foreground leading-snug">
                          {item.text}
                        </p>
                        <span className="text-[11px] uppercase tracking-wider text-primary/60 font-semibold">
                          Toca para ver
                        </span>
                      </div>

                      {/* Back - imagen */}
                      <div
                        className="absolute inset-0 rounded-2xl shadow-xl overflow-hidden"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.text}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/30 to-transparent" />
                        <div className="absolute top-2 right-2">
                          <span
                            role="button"
                            aria-label="Cerrar"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveIndex(null);
                            }}
                            className="flex items-center justify-center w-7 h-7 rounded-full bg-background/90 text-primary hover:bg-secondary hover:text-secondary-foreground transition-colors"
                          >
                            <X size={14} />
                          </span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <div className="flex items-center gap-2 text-primary-foreground">
                            <div className="w-7 h-7 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center shrink-0">
                              <Icon size={14} />
                            </div>
                            <p className="text-xs font-semibold leading-tight">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Panel expandible inferior */}
          {active && (
            <div className="max-w-4xl mx-auto mt-10 animate-fade-in">
              <div className="bg-background rounded-2xl border border-primary/15 shadow-lg overflow-hidden">
                <div className="grid md:grid-cols-[220px_1fr] gap-0">
                  <img
                    src={active.image}
                    alt=""
                    className="w-full h-44 md:h-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-primary">
                      {active.text}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {active.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => setExpanded((v) => !v)}
                      aria-expanded={expanded}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-secondary-foreground hover:bg-secondary px-3 py-2 rounded-lg transition-colors"
                    >
                      {expanded ? "Ocultar detalles" : "Conoce más"}
                      <ArrowRight
                        size={14}
                        className={`transition-transform ${expanded ? "rotate-90" : ""}`}
                      />
                    </button>
                  </div>
                </div>
                {expanded && (
                  <div className="border-t border-primary/10 bg-halu-blue-light/10 p-6 animate-fade-in">
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-3">
                      Cómo lo vivimos
                    </h4>
                    <ul className="space-y-2">
                      {active.details.map((d, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 text-sm text-foreground/85 leading-relaxed"
                        >
                          <span className="mt-1 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile layout - accordion */}
        <div className="md:hidden">
          <div className="flex flex-col items-center mb-8">
            <div
              className={`rounded-full bg-background p-2 transition-all duration-500 ${
                active
                  ? "shadow-[0_0_40px_-8px_hsl(var(--secondary))] scale-105"
                  : "shadow-xl"
              }`}
            >
              <img
                src={haluSymbol}
                alt="Símbolo de la Fundación Halü"
                className="w-32 h-32 object-contain rounded-full"
              />
            </div>
            <p className="mt-4 font-heading text-xl font-bold text-primary">
              Halü es:
            </p>
            <p
              key={activeIndex ?? "default-m"}
              className="mt-2 max-w-xs text-center text-sm text-muted-foreground leading-snug animate-fade-in"
            >
              {active
                ? active.supporting
                : "Toca cada pilar para conocer más."}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {items.map((item, i) => {
              const Icon = item.icon;
              const isActive = activeIndex === i;
              return (
                <div
                  key={i}
                  className="bg-background rounded-2xl border border-primary/15 shadow-md overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={isActive}
                    className="w-full p-4 flex items-center gap-3 text-left"
                  >
                    <div
                      className={`shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive
                          ? "bg-secondary text-secondary-foreground"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      <Icon size={20} />
                    </div>
                    <p className="flex-1 text-sm font-medium text-foreground leading-snug">
                      {item.text}
                    </p>
                    <ArrowRight
                      size={16}
                      className={`text-primary transition-transform ${
                        isActive ? "rotate-90" : ""
                      }`}
                    />
                  </button>
                  {isActive && (
                    <div className="px-4 pb-4 animate-fade-in">
                      <img
                        src={item.image}
                        alt=""
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                      <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        aria-expanded={expanded}
                        className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                      >
                        {expanded ? "Ocultar detalles" : "Conoce más"}
                        <ArrowRight
                          size={14}
                          className={`transition-transform ${expanded ? "rotate-90" : ""}`}
                        />
                      </button>
                      {expanded && (
                        <ul className="mt-3 space-y-2 animate-fade-in">
                          {item.details.map((d, k) => (
                            <li
                              key={k}
                              className="flex items-start gap-2 text-sm text-foreground/85 leading-relaxed"
                            >
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HaluEsSectionLegacy;
