import { useState } from "react";
import {
  Handshake,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Users,
  Globe,
  ArrowRight,
  ArrowUpRight,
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

const HaluEsSection = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const active = items[activeIndex];

  return (
    <section className="relative overflow-hidden bg-halu-blue-light/20 py-20 md:py-28">
      {/* Background decorativo */}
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

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-16 items-start">
          {/* LEFT — Identidad */}
          <div className="lg:sticky lg:top-24">
            <span className="inline-block text-xs font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full">
              Quiénes somos
            </span>

            <div className="mt-8 flex items-center gap-5">
              <div className="relative shrink-0">
                <div className="absolute inset-0 rounded-full bg-secondary/40 blur-2xl scale-110" />
                <div className="relative rounded-full bg-background shadow-xl p-2">
                  <img
                    src={haluSymbol}
                    alt="Símbolo de la Fundación Halü"
                    className="w-24 h-24 md:w-28 md:h-28 object-contain rounded-full"
                  />
                </div>
              </div>
              <div>
                <p className="font-heading text-sm uppercase tracking-widest text-primary/60">
                  Fundación
                </p>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-none">
                  Halü es
                </h2>
                <div className="mt-3 w-14 h-1 rounded-full bg-secondary" />
              </div>
            </div>

            <div className="mt-8 relative pl-6 border-l-2 border-secondary">
              <p
                key={activeIndex}
                className="font-heading text-2xl md:text-3xl font-semibold text-primary leading-snug animate-fade-in"
              >
                <span className="text-primary/60 font-normal">Halü es </span>
                {active.supporting}
              </p>
            </div>

            <p className="mt-6 text-base text-muted-foreground leading-relaxed max-w-md">
              Una organización colombiana que articula seis pilares para promover
              el bienestar humano, el desarrollo sostenible y la transformación
              social desde los territorios.
            </p>

            {/* Indicador del pilar activo */}
            <div className="mt-8 flex items-center gap-3 text-sm text-primary/70">
              <span className="font-mono font-semibold">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="text-primary/30"> / {String(items.length).padStart(2, "0")}</span>
              </span>
              <div className="flex-1 h-px bg-primary/10" />
              <span className="font-heading text-xs uppercase tracking-wider">
                Pilar activo
              </span>
            </div>
          </div>

          {/* RIGHT — Pilares */}
          <div>
            {/* Grid de pilares */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {items.map((item, i) => {
                const Icon = item.icon;
                const isActive = activeIndex === i;
                const isStaggered = i % 2 === 1; // alterna verticalmente
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-pressed={isActive}
                    className={`group relative text-left rounded-2xl border bg-background p-5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? "border-secondary shadow-xl -translate-y-1 ring-1 ring-secondary"
                        : "border-primary/10 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary/30"
                    } ${isStaggered ? "sm:mt-8" : ""}`}
                  >
                    {/* Acento activo */}
                    <span
                      className={`absolute left-0 top-5 bottom-5 w-1 rounded-r-full transition-all ${
                        isActive ? "bg-secondary" : "bg-transparent"
                      }`}
                    />
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                        }`}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="font-mono text-[11px] font-semibold text-primary/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-base font-bold text-primary leading-snug">
                      {item.text}
                    </h3>
                    <span
                      className={`mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider transition-colors ${
                        isActive
                          ? "text-secondary-foreground"
                          : "text-primary/50 group-hover:text-primary"
                      }`}
                    >
                      {isActive ? "Seleccionado" : "Ver pilar"}
                      <ArrowUpRight
                        size={12}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detalle del pilar activo */}
            <div
              key={`detail-${activeIndex}`}
              className="mt-8 bg-background rounded-3xl border border-primary/10 shadow-xl overflow-hidden animate-fade-in"
            >
              <div className="grid md:grid-cols-[260px_1fr]">
                <div className="relative h-48 md:h-full overflow-hidden">
                  <img
                    src={active.image}
                    alt={active.text}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent md:bg-gradient-to-r md:from-transparent md:to-background/0" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-primary-foreground md:hidden">
                    <div className="w-8 h-8 rounded-md bg-secondary text-secondary-foreground flex items-center justify-center">
                      <active.icon size={16} />
                    </div>
                    <span className="text-xs font-semibold">{active.text}</span>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <div className="hidden md:flex items-center gap-2 mb-3">
                    <div className="w-9 h-9 rounded-lg bg-secondary text-secondary-foreground flex items-center justify-center">
                      <active.icon size={18} />
                    </div>
                    <span className="font-mono text-xs font-semibold text-primary/50">
                      Pilar {String(activeIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-primary leading-tight">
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default HaluEsSection;
