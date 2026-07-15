import { useMemo, useState, KeyboardEvent } from "react";

type Enfoque = {
  id: string;
  short: string;
  label: string;
  paragraphs: string[];
};

const enfoques: Enfoque[] = [
  {
    id: "derechos",
    short: "Derechos",
    label: "Enfoque de derechos",
    paragraphs: [
      "La Fundación Halü respeta y reconoce a todas las personas como titulares de derechos y en sus acciones promueve el ejercicio de los mismos.",
    ],
  },
  {
    id: "etnico",
    short: "Étnico-territorial",
    label: "Enfoque étnico-territorial",
    paragraphs: [
      "La Fundación Halü entiende que el territorio es el eje de las acciones, por tanto, su accionar técnico, educativo, participativo y organizativo se centra en el reconocimiento de la diversidad territorial y adapta sus estrategias a las particularidades de cada contexto, al tiempo que se compromete con la protección y preservación de la diversidad étnica y cultural de Colombia.",
    ],
  },
  {
    id: "genero",
    short: "Género",
    label: "Enfoque de género",
    paragraphs: [
      "La Fundación Halü es consciente de la desigualdad por razones de género derivada de patrones sociales y culturales y actúa en consecuencia promoviendo en la vida cotidiana la reflexión sobre las prácticas, discursos, actitudes y relaciones de poder que requieren ser transformadas hasta lograr la justicia social y la igualdad entre géneros.",
    ],
  },
  {
    id: "inclusion",
    short: "Inclusión social",
    label: "Enfoque de inclusión social",
    paragraphs: [
      "La Fundación Halü, desde sus acciones en los territorios, promueve que todas las personas, sin distinción, puedan ejercer sus derechos, potencien sus habilidades y capacidades, participen y se beneficien con dignidad de las oportunidades que se encuentran en su entorno.",
      "Creemos en el poder de la participación, la acción colectiva y la solidaridad como camino hacia una vida digna para todas las personas a lo largo de la vida, sin distinción alguna por creencias o ideologías.",
    ],
  },
  {
    id: "sin-dano",
    short: "Acción sin daño",
    label: "Enfoque de acción sin daño",
    paragraphs: [
      "La Fundación Halü comprende que ninguna de sus acciones está exenta de producir algún daño no intencionado y que podrían generar impactos sobre las realidades sociales y comunitarias. Por tanto, actúa cuidadosamente y bajo los principios del respeto y reconocimiento de la autonomía y capacidad de gestión de las comunidades, y pone en diálogo las decisiones sobre las acciones a implementar.",
    ],
  },
  {
    id: "ambiental",
    short: "Ambiental",
    label: "Enfoque ambiental",
    paragraphs: [
      "La Fundación Halü es consciente de los impactos derivados de la variabilidad climática en las comunidades con quienes comparte su accionar. Por ello, adopta prácticas orientadas a la sostenibilidad, el cuidado del agua, la reducción de residuos por el uso de plásticos e icopores y procura acciones educativas que generen consciencia ambiental.",
    ],
  },
  {
    id: "ocupacion",
    short: "Ocupación humana",
    label: "Enfoque de ocupación humana",
    paragraphs: [
      "Teniendo en cuenta que las acciones de la Fundación están centradas en el desarrollo de capacidades, el empoderamiento de las comunidades y una apuesta por el desarrollo humano, la ocupación humana se configura como una experiencia que da sentido y significación a las personas, en tanto pueden desarrollar sus potenciales biológicos, individuales y socioculturales para hacerse personas.",
      "Es a través de la ocupación que las personas se dignifican y viabilizan procesos de transformación que redundan en experiencias significativas para la salud, el bienestar humano y la realización de la vida personal y colectiva.",
      "De igual manera, las ocupaciones son procesos socioculturales, ecológicos y subjetivantes que cumplen propósitos tales como dinamizar la organización, la integración social, la productividad y la realización humanas.",
    ],
  },
];

/** Watermark decorativa: siluetas que sugieren diversidad poblacional y territorial. */
const DiversityWatermark = () => (
  <svg
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-[0.07]"
    preserveAspectRatio="xMidYMid slice"
    viewBox="0 0 800 600"
    fill="currentColor"
  >
    <defs>
      <pattern id="halu-diversity" x="0" y="0" width="260" height="200" patternUnits="userSpaceOnUse">
        {/* persona con bastón (mayor) */}
        <g transform="translate(10,20)">
          <circle cx="12" cy="10" r="6" />
          <path d="M6 18 h12 v22 h-4 v18 h-4 v-18 h-4z" />
          <line x1="22" y1="20" x2="26" y2="60" stroke="currentColor" strokeWidth="2" />
        </g>
        {/* persona en silla de ruedas */}
        <g transform="translate(60,30)">
          <circle cx="14" cy="8" r="5" />
          <path d="M8 14 h12 v16 h-12z" />
          <circle cx="10" cy="40" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="40" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
        </g>
        {/* persona gestante */}
        <g transform="translate(120,20)">
          <circle cx="12" cy="8" r="5" />
          <path d="M6 14 c0 6 4 8 10 8 c6 0 10 6 6 12 c-2 4 -10 6 -14 6 c-4 0 -6 -2 -6 -6z" />
          <path d="M8 42 h10 v20 h-4 v-10 h-2 v10 h-4z" />
        </g>
        {/* dos figuras (comunidad) */}
        <g transform="translate(180,26)">
          <circle cx="8" cy="8" r="5" />
          <path d="M2 14 h12 v20 h-4 v18 h-4 v-18 h-4z" />
          <circle cx="26" cy="10" r="5" />
          <path d="M20 16 h12 v18 h-4 v16 h-4 v-16 h-4z" />
        </g>
        {/* montañas (rural) */}
        <g transform="translate(20,110)">
          <path d="M0 60 L20 30 L38 55 L60 20 L90 60 Z" />
        </g>
        {/* edificios (urbano) */}
        <g transform="translate(130,120)">
          <rect x="0" y="20" width="12" height="40" />
          <rect x="14" y="8" width="14" height="52" />
          <rect x="30" y="26" width="10" height="34" />
          <rect x="42" y="14" width="12" height="46" />
        </g>
        {/* diversidad de género */}
            <g transform="translate(210,115)" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="14" cy="14" r="8" />
          <line x1="14" y1="22" x2="14" y2="40" />
          <line x1="8" y1="34" x2="20" y2="34" />
          <line x1="20" y1="6" x2="26" y2="0" />
          <line x1="20" y1="6" x2="26" y2="6" />
          <line x1="26" y1="0" x2="26" y2="6" />
        </g>
      </pattern>
    </defs>
    <rect width="800" height="600" fill="url(#halu-diversity)" />
  </svg>
);

/** Devuelve el path SVG de un sector (donut slice) centrado en (cx, cy). */
const donutSlice = (
  cx: number,
  cy: number,
  rIn: number,
  rOut: number,
  startAngle: number,
  endAngle: number,
) => {
  const toXY = (r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const [x1, y1] = toXY(rOut, startAngle);
  const [x2, y2] = toXY(rOut, endAngle);
  const [x3, y3] = toXY(rIn, endAngle);
  const [x4, y4] = toXY(rIn, startAngle);
  const large = endAngle - startAngle > Math.PI ? 1 : 0;
  return `M ${x1} ${y1} A ${rOut} ${rOut} 0 ${large} 1 ${x2} ${y2} L ${x3} ${y3} A ${rIn} ${rIn} 0 ${large} 0 ${x4} ${y4} Z`;
};

const EnfoquesInteractivo = () => {
  const [activeId, setActiveId] = useState<string>("derechos");
  const [interacted, setInteracted] = useState(false);

  const active = useMemo(
    () => enfoques.find((e) => e.id === activeId) ?? enfoques[0],
    [activeId],
  );

  const select = (id: string) => {
    setActiveId(id);
    setInteracted(true);
  };

  const onKeyNav = (e: KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = enfoques[(idx + 1) % enfoques.length];
      select(next.id);
      document.getElementById(`enfoque-btn-${next.id}`)?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = enfoques[(idx - 1 + enfoques.length) % enfoques.length];
      select(prev.id);
      document.getElementById(`enfoque-btn-${prev.id}`)?.focus();
    }
  };

  // Geometría del donut
  const size = 480;
  const cx = size / 2;
  const cy = size / 2;
  const rOut = 220;
  const rIn = 90;
  const gap = 0.02; // radianes de separación
  const total = enfoques.length;
  const step = (Math.PI * 2) / total;

  return (
    <div className="relative isolate rounded-3xl border border-border bg-gradient-to-br from-halu-blue-light/10 via-background to-halu-blue-light/5 px-4 py-10 md:px-8 md:py-14 overflow-hidden text-primary">
      <DiversityWatermark />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Gráfico */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <svg
            viewBox={`0 0 ${size} ${size}`}
            className="w-full max-w-[420px] h-auto"
            role="group"
            aria-label="Gráfico de los siete enfoques de la Fundación Halü. Selecciona un sector para ver su contenido."
          >
            {enfoques.map((e, i) => {
              const start = -Math.PI / 2 + i * step + gap / 2;
              const end = -Math.PI / 2 + (i + 1) * step - gap / 2;
              const mid = (start + end) / 2;
              const isActive = e.id === activeId;
              const labelR = (rIn + rOut) / 2;
              const lx = cx + labelR * Math.cos(mid);
              const ly = cy + labelR * Math.sin(mid);
              const path = donutSlice(cx, cy, rIn, rOut, start, end);

              return (
                <g key={e.id} className="group motion-reduce:transition-none">
                  <path
                    d={path}
                    className={`transition-[fill,opacity,transform] duration-300 ease-out cursor-pointer motion-reduce:transition-none ${
                      isActive
                        ? "fill-[hsl(var(--halu-blue))]"
                        : "fill-[hsl(var(--halu-blue)/0.55)] hover:fill-[hsl(var(--halu-blue)/0.85)]"
                    }`}
                    stroke="hsl(var(--background))"
                    strokeWidth={3}
                    onClick={() => select(e.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={e.label}
                    aria-pressed={isActive}
                    onKeyDown={(ev) => {
                      if (ev.key === "Enter" || ev.key === " ") {
                        ev.preventDefault();
                        select(e.id);
                      } else {
                        onKeyNav(ev, i);
                      }
                    }}
                    style={{
                      transformOrigin: `${cx}px ${cy}px`,
                      transform: isActive ? "scale(1.03)" : "scale(1)",
                      outline: "none",
                    }}
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="pointer-events-none select-none font-heading font-semibold"
                    style={{
                      fill: "hsl(var(--primary-foreground))",
                      fontSize: 15,
                    }}
                  >
                    {e.short.split(" ").map((w, wi, arr) => (
                      <tspan key={wi} x={lx} dy={wi === 0 ? -((arr.length - 1) * 8) : 16}>
                        {w}
                      </tspan>
                    ))}
                  </text>
                </g>
              );
            })}

            {/* Centro */}
            <circle cx={cx} cy={cy} r={rIn - 4} fill="hsl(var(--halu-yellow))" />
            <text
              x={cx}
              y={cy}
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-heading font-bold"
              style={{ fill: "hsl(var(--halu-blue-dark))", fontSize: 26, letterSpacing: 2 }}
            >
              ENFOQUES
            </text>
          </svg>

          {/* Lista fallback / navegación accesible */}
          <div
            role="radiogroup"
            aria-label="Enfoques"
            className="mt-6 flex flex-wrap justify-center gap-2"
          >
            {enfoques.map((e, i) => {
              const isActive = e.id === activeId;
              return (
                <button
                  key={e.id}
                  id={`enfoque-btn-${e.id}`}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  onClick={() => select(e.id)}
                  onKeyDown={(ev) => onKeyNav(ev, i)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs md:text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--halu-yellow))] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                    isActive
                      ? "border-transparent bg-[hsl(var(--halu-blue))] text-white shadow"
                      : "border-primary/20 bg-background/70 text-primary hover:bg-primary/5"
                  }`}
                >
                  {e.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div className="lg:col-span-7">
          {!interacted && (
            <p className="mb-3 text-xs md:text-sm font-medium uppercase tracking-widest text-halu-orange">
              Selecciona uno de los enfoques para conocer su contenido.
            </p>
          )}
          <article
            role="region"
            aria-live="polite"
            aria-atomic="true"
            className="rounded-2xl bg-card/90 backdrop-blur border border-border shadow-sm p-6 md:p-8 transition-opacity duration-200 motion-reduce:transition-none"
            key={active.id}
          >
            <span className="inline-block text-[10px] font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-2.5 py-1 rounded-full">
              Enfoque activo
            </span>
            <h3 className="mt-4 font-heading text-2xl md:text-3xl font-bold text-primary leading-tight">
              {active.label}
            </h3>
            <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base animate-fade-in">
              {active.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default EnfoquesInteractivo;
