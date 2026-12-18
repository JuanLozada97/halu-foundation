import { useMemo, useState, KeyboardEvent } from "react";

import imgDerechos from "@/assets/impact/child-praying.webp";
import imgEtnico from "@/assets/comunidad-piedra-tonina.jpg";
import imgGenero from "@/assets/mujer-filtro-guajira.jpg";
import imgInclusion from "@/assets/impact/hands-circle.webp";
import imgSinDano from "@/assets/impact/community-meeting.webp";
import imgAmbiental from "@/assets/yonna-guajira.jpg";
import imgOcupacion from "@/assets/programs/conocimiento.webp";

type Enfoque = {
  id: string;
  short: string;
  label: string;
  paragraphs: string[];
  image: string;
  accent: string; // hsl var color for sector overlay/chip
};

const enfoques: Enfoque[] = [
  {
    id: "derechos",
    short: "Derechos",
    label: "Enfoque de derechos",
    image: imgDerechos,
    accent: "199 89% 55%",
    paragraphs: [
      "La Fundación Halü respeta y reconoce a todas las personas como titulares de derechos y en sus acciones promueve el ejercicio de los mismos.",
    ],
  },
  {
    id: "etnico",
    short: "Étnico-territorial",
    label: "Enfoque étnico-territorial",
    image: imgEtnico,
    accent: "212 78% 45%",
    paragraphs: [
      "La Fundación Halü entiende que el territorio es el eje de las acciones, por tanto, su accionar técnico, educativo, participativo y organizativo se centra en el reconocimiento de la diversidad territorial y adapta sus estrategias a las particularidades de cada contexto, al tiempo que se compromete con la protección y preservación de la diversidad étnica y cultural de Colombia.",
    ],
  },
  {
    id: "genero",
    short: "Género",
    label: "Enfoque de género",
    image: imgGenero,
    accent: "188 72% 42%",
    paragraphs: [
      "La Fundación Halü es consciente de la desigualdad por razones de género derivada de patrones sociales y culturales y actúa en consecuencia promoviendo en la vida cotidiana la reflexión sobre las prácticas, discursos, actitudes y relaciones de poder que requieren ser transformadas hasta lograr la justicia social y la igualdad entre géneros.",
    ],
  },
  {
    id: "inclusion",
    short: "Inclusión social",
    label: "Enfoque de inclusión social",
    image: imgInclusion,
    accent: "180 60% 40%",
    paragraphs: [
      "La Fundación Halü, desde sus acciones en los territorios, promueve que todas las personas, sin distinción, puedan ejercer sus derechos, potencien sus habilidades y capacidades, participen y se beneficien con dignidad de las oportunidades que se encuentran en su entorno.",
      "Creemos en el poder de la participación, la acción colectiva y la solidaridad como camino hacia una vida digna para todas las personas a lo largo de la vida, sin distinción alguna por creencias o ideologías.",
    ],
  },
  {
    id: "sin-dano",
    short: "Acción sin daño",
    label: "Enfoque de acción sin daño",
    image: imgSinDano,
    accent: "88 55% 50%",
    paragraphs: [
      "La Fundación Halü comprende que ninguna de sus acciones está exenta de producir algún daño no intencionado y que podrían generar impactos sobre las realidades sociales y comunitarias. Por tanto, actúa cuidadosamente y bajo los principios del respeto y reconocimiento de la autonomía y capacidad de gestión de las comunidades, y pone en diálogo las decisiones sobre las acciones a implementar.",
    ],
  },
  {
    id: "ambiental",
    short: "Ambiental",
    label: "Enfoque ambiental",
    image: imgAmbiental,
    accent: "160 65% 40%",
    paragraphs: [
      "La Fundación Halü es consciente de los impactos derivados de la variabilidad climática en las comunidades con quienes comparte su accionar. Por ello, adopta prácticas orientadas a la sostenibilidad, el cuidado del agua, la reducción de residuos por el uso de plásticos e icopores y procura acciones educativas que generen consciencia ambiental.",
    ],
  },
  {
    id: "ocupacion",
    short: "Ocupación humana",
    label: "Enfoque de ocupación humana",
    image: imgOcupacion,
    accent: "155 60% 35%",
    paragraphs: [
      "Teniendo en cuenta que las acciones de la Fundación están centradas en el desarrollo de capacidades, el empoderamiento de las comunidades y una apuesta por el desarrollo humano, la ocupación humana se configura como una experiencia que da sentido y significación a las personas, en tanto pueden desarrollar sus potenciales biológicos, individuales y socioculturales para hacerse personas.",
      "Es a través de la ocupación que las personas se dignifican y viabilizan procesos de transformación que redundan en experiencias significativas para la salud, el bienestar humano y la realización de la vida personal y colectiva.",
      "De igual manera, las ocupaciones son procesos socioculturales, ecológicos y subjetivantes que cumplen propósitos tales como dinamizar la organización, la integración social, la productividad y la realización humanas.",
    ],
  },
];

/** Path SVG de un sector (donut slice) centrado en (cx, cy). */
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

  const activeIndex = useMemo(
    () => Math.max(0, enfoques.findIndex((e) => e.id === activeId)),
    [activeId],
  );
  const active = enfoques[activeIndex]!;

  const select = (id: string) => {
    setActiveId(id);
    setInteracted(true);
  };

  const onKeyNav = (e: KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = enfoques[(idx + 1) % enfoques.length]!;
      select(next.id);
      document.getElementById(`enfoque-btn-${next.id}`)?.focus();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = enfoques[(idx - 1 + enfoques.length) % enfoques.length]!;
      select(prev.id);
      document.getElementById(`enfoque-btn-${prev.id}`)?.focus();
    }
  };

  // Geometría del donut
  const size = 500;
  const cx = size / 2;
  const cy = size / 2;
  const rOut = 240;
  const rIn = 95;
  const gap = 0.018;
  const total = enfoques.length;
  const step = (Math.PI * 2) / total;

  // Etiquetas partidas en varias líneas para que quepan bien en el sector.
  const labelLines: Record<string, string[]> = {
    derechos: ["DERECHOS"],
    etnico: ["ÉTNICO", "TERRITORIAL"],
    genero: ["GÉNERO"],
    inclusion: ["INCLUSIÓN", "SOCIAL"],
    "sin-dano": ["ACCIÓN", "SIN DAÑO"],
    ambiental: ["AMBIENTAL"],
    ocupacion: ["OCUPACIÓN", "HUMANA"],
  };

  return (
    <div className="relative isolate rounded-3xl border border-border bg-gradient-to-br from-halu-blue-light/10 via-background to-halu-blue-light/5 px-4 py-10 md:px-8 md:py-14 overflow-hidden text-primary">
      {/* Placeholder para fondo futuro */}
      <div
        data-slot="enfoques-bg"
        aria-hidden="true"
        className="absolute inset-0 -z-10 pointer-events-none"
      />

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Gráfico */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full max-w-[560px] lg:max-w-[620px]">
            {/* Anillo giratorio decorativo */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center motion-reduce:hidden"
            >
              <div
                className="h-[92%] w-[92%] rounded-full border border-dashed border-primary/15 animate-spin"
                style={{ animationDuration: "60s" }}
              />
            </div>

            <svg
              viewBox={`0 0 ${size} ${size}`}
              className="relative w-full h-auto drop-shadow-[0_10px_30px_color-mix(in_srgb,var(--halu-blue)_15%,transparent)]"
              role="group"
              aria-label="Gráfico de los siete enfoques de la Fundación Halü. Selecciona un sector para ver su contenido."
            >
              <defs>
                {enfoques.map((e, i) => {
                  const start = -Math.PI / 2 + i * step + gap / 2;
                  const end = -Math.PI / 2 + (i + 1) * step - gap / 2;
                  const path = donutSlice(cx, cy, rIn, rOut, start, end);
                  return (
                    <clipPath key={e.id} id={`clip-${e.id}`}>
                      <path d={path} />
                    </clipPath>
                  );
                })}
                <radialGradient id="center-grad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--halu-yellow)" />
                  <stop offset="100%" stopColor="color-mix(in srgb, var(--halu-yellow) 85%, transparent)" />
                </radialGradient>
              </defs>

              {enfoques.map((e, i) => {
                const start = -Math.PI / 2 + i * step + gap / 2;
                const end = -Math.PI / 2 + (i + 1) * step - gap / 2;
                const mid = (start + end) / 2;
                const isActive = e.id === activeId;
                const labelR = (rIn + rOut) / 2;
                const lx = cx + labelR * Math.cos(mid);
                const ly = cy + labelR * Math.sin(mid);
                const path = donutSlice(cx, cy, rIn, rOut, start, end);
                const overlayOpacity = isActive ? 0.28 : 0.62;

                return (
                  <g
                    key={e.id}
                    style={{
                      transformOrigin: `${cx}px ${cy}px`,
                      transform: isActive ? "scale(1.04)" : "scale(1)",
                      transition: "transform 350ms cubic-bezier(.22,1,.36,1)",
                    }}
                    className="motion-reduce:!transform-none"
                  >
                    {/* imagen recortada por el sector */}
                    <image
                      href={e.image}
                      x={cx - rOut}
                      y={cy - rOut}
                      width={rOut * 2}
                      height={rOut * 2}
                      preserveAspectRatio="xMidYMid slice"
                      clipPath={`url(#clip-${e.id})`}
                      style={{
                        filter: isActive
                          ? "saturate(1.15) brightness(1.02)"
                          : "grayscale(0.35) brightness(0.9)",
                        transition: "filter 350ms ease",
                      }}
                    />
                    {/* overlay de color de marca */}
                    <path
                      d={path}
                      fill={`hsl(${e.accent})`}
                      style={{
                        opacity: overlayOpacity,
                        transition: "opacity 350ms ease",
                      }}
                      pointerEvents="none"
                    />
                    {/* borde */}
                    <path
                      d={path}
                      fill="none"
                      stroke="var(--background)"
                      strokeWidth={3}
                      pointerEvents="none"
                    />
                    {/* label */}
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="pointer-events-none select-none font-heading font-bold"
                      style={{
                        fill: "#fff",
                        fontSize: 13.5,
                        textShadow: "0 1px 3px rgba(0,0,0,0.55)",
                      }}
                    >
                      {(labelLines[e.id] ?? [e.short.toUpperCase()]).map((w, wi, arr) => (
                        <tspan key={wi} x={lx} dy={wi === 0 ? -((arr.length - 1) * 7.5) : 15}>
                          {w}
                        </tspan>
                      ))}
                    </text>
                    {/* hit area (button) */}
                    <path
                      d={path}
                      fill="transparent"
                      role="button"
                      tabIndex={0}
                      aria-label={e.label}
                      aria-pressed={isActive}
                      onClick={() => select(e.id)}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter" || ev.key === " ") {
                          ev.preventDefault();
                          select(e.id);
                        } else {
                          onKeyNav(ev, i);
                        }
                      }}
                      style={{ cursor: "pointer", outline: "none" }}
                      className="focus-visible:[stroke:var(--halu-yellow)] focus-visible:[stroke-width:4]"
                    />
                  </g>
                );
              })}

              {/* Centro con pulso */}
              <circle
                cx={cx}
                cy={cy}
                r={rIn + 4}
                fill="color-mix(in srgb, var(--halu-yellow) 25%, transparent)"
                className="motion-reduce:hidden"
              >
                <animate
                  attributeName="r"
                  values={`${rIn + 2};${rIn + 10};${rIn + 2}`}
                  dur="3s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0.35;0;0.35"
                  dur="3s"
                  repeatCount="indefinite"
                />
              </circle>
              <circle cx={cx} cy={cy} r={rIn - 4} fill="url(#center-grad)" />
              <text
                x={cx}
                y={cy}
                textAnchor="middle"
                dominantBaseline="middle"
                className="font-heading font-bold"
                style={{ fill: "var(--halu-blue-dark)", fontSize: 26, letterSpacing: 2 }}
              >
                ENFOQUES
              </text>
            </svg>
          </div>

          {/* Chips fallback / navegación accesible */}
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
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs md:text-sm font-medium transition-all focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[var(--halu-yellow)] focus-visible:ring-offset-2 motion-reduce:transition-none ${
                    isActive
                      ? "border-transparent text-white shadow-md scale-105"
                      : "border-primary/20 bg-background/70 text-primary hover:bg-primary/5"
                  }`}
                  style={isActive ? { backgroundColor: `hsl(${e.accent})` } : undefined}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full"
                    style={{ backgroundColor: `hsl(${e.accent})` }}
                    aria-hidden="true"
                  />
                  {e.short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div className="lg:col-span-6">
          {!interacted && (
            <p className="mb-3 text-xs md:text-sm font-medium uppercase tracking-widest text-halu-orange animate-fade-in">
              Selecciona uno de los enfoques para conocer su contenido.
            </p>
          )}
          <article
            role="region"
            aria-live="polite"
            aria-atomic="true"
            key={active.id}
            className="relative rounded-2xl bg-card/90 backdrop-blur border border-border shadow-lg p-6 md:p-8 animate-fade-in overflow-hidden"
          >
            {/* barra superior de acento */}
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{ backgroundColor: `hsl(${active.accent})` }}
              aria-hidden="true"
            />
            <div className="flex items-center justify-between gap-4 mb-4">
              <span
                className="inline-flex items-center gap-2 text-[10px] font-heading font-semibold tracking-[0.18em] uppercase text-white px-2.5 py-1 rounded-full"
                style={{ backgroundColor: `hsl(${active.accent})` }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white/90" aria-hidden="true" />
                Enfoque activo
              </span>
              <span className="font-heading text-xs md:text-sm tabular-nums text-muted-foreground">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="mx-1 opacity-40">/</span>
                {String(total).padStart(2, "0")}
              </span>
            </div>

            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary leading-tight">
              {active.label}
            </h3>
            <div className="mt-4 space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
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
