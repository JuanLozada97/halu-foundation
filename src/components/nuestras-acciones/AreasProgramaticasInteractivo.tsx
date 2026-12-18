import { useEffect, useRef, useState } from "react";

type AreaId = "culturas" | "emergencias" | "vejez" | "saberes";

interface Area {
  id: AreaId;
  titulo: string;
  short: string;
  color: string;
  colorSoft: string;
  texto: string[];
}

const AREAS: (Area & { related: string[] })[] = [
  {
    id: "culturas",
    titulo: "Culturas, Desarrollo y Paz",
    short: "Culturas,\ndesarrollo y paz",
    color: "var(--halu-blue)",
    colorSoft: "var(--halu-blue-light)",
    related: ["Protección", "Participación", "Incidencia", "Cooperación al desarrollo"],
    texto: [
      "La diversidad étnica y cultural que caracteriza a nuestro país, constituye la base primordial de su desarrollo; la preservación de las culturas, los saberes y tradiciones en diálogo con los avances científicos y tecnológicos del mundo en un contexto global, exigen de actuaciones cada vez más conscientes del potencial que representan las capacidades locales en la transformación de los vínculos, las relaciones sociales y las interacciones con los ecosistemas. Desde esta área programática, en la Fundación fortalecemos…",
    ],
  },
  {
    id: "emergencias",
    titulo: "Respuesta Rápida a Emergencias",
    short: "Respuesta rápida\na emergencias",
    color: "hsl(25, 90%, 50%)",
    colorSoft: "hsl(25, 90%, 92%)",
    related: ["Agua, saneamiento e higiene", "Salud", "Organización", "Cooperación humanitaria"],
    texto: [
      "Todos los desastres que ocurren en el mundo han dejado grandes pérdidas de vidas humanas, desplazamiento y migración forzada; impactos en la economía y los medios de producción, daños ambientales y sobre los ecosistemas, daños en la infraestructura y también han dejado aprendizajes para su prevención y manejo.",
      "Desde esta área programática, en la Fundación diseñamos e implementamos respuestas humanitarias centradas en salvar vidas, generando la participación de la comunidad en la construcción de acciones efectivas y pertinentes, que reconozcan la dignidad humana y en coherencia con los principios humanitarios.",
    ],
  },
  {
    id: "vejez",
    titulo: "Vejez y Envejecimiento Digno",
    short: "Vejez y\nenvejecimiento digno",
    color: "hsl(200, 70%, 40%)",
    colorSoft: "hsl(200, 70%, 92%)",
    related: ["Salud", "Medios de vida", "Transferencias monetarias", "Participación"],
    texto: [
      "Envejecer es una condición inherente a la vida; envejecer con dignidad debería convertirse en un derecho fundamental, que brinde oportunidades para desarrollar el máximo potencial con que nace cada persona, que fomente entornos protectores y redes de cuidado mutuo con enfoque solidario y comunitario.",
      "Desde esta área programática, la Fundación apuesta por el reconocimiento de los saberes y las trayectorias vitales de las personas, por la promoción de su bienestar físico, emocional y mental; y por el fomento de relaciones intergeneracionales de calidad respaldadas en políticas sensibles a la vejez y el envejecimiento.",
    ],
  },
  {
    id: "saberes",
    titulo: "Gestión de Saberes y Conocimientos",
    short: "Gestión de saberes\ny conocimientos",
    color: "hsl(35, 85%, 45%)",
    colorSoft: "hsl(35, 85%, 92%)",
    related: ["Soberanía alimentaria y nutricional", "Incidencia", "Cooperación", "Cooperación al desarrollo"],
    texto: [
      "El conocimiento que emerge desde las vivencias y experiencias colectivas permite la comprensión de los contextos, la pertinencia de la acción y la apertura hacia otras formas de entender la vida en los territorios.",
      "En la Fundación Halü se reivindica el saber popular y se apuesta a la gestión de conocimientos situados en las realidades donde transcurre la vida de las personas y comunidades que hacen posible nuestra misión social.",
      "En esta área programática documentamos, intercambiamos y transformamos conocimientos construidos desde la experiencia y la diversidad, potenciamos procesos pedagógicos, investigativos y comunicativos que promuevan la innovación social, la comunicación para el cambio y la incidencia comunitaria.",
    ],
  },
];

// Posiciones (cx, cy) en viewBox 1200x760 — más espacio y más grandes
const AREA_POSITIONS: Record<AreaId, { cx: number; cy: number }> = {
  culturas: { cx: 460, cy: 300 },
  emergencias: { cx: 740, cy: 300 },
  vejez: { cx: 460, cy: 470 },
  saberes: { cx: 740, cy: 470 },
};

const RX = 170;
const RY = 110;

const LINEAS_ESTRATEGICAS = [
  { x: 60, y: 110, text: "Agua, saneamiento e higiene" },
  { x: 60, y: 165, text: "Salud" },
  { x: 60, y: 215, text: "Protección" },
  { x: 60, y: 605, text: "Medios de vida" },
  { x: 60, y: 655, text: "Transferencias monetarias" },
  { x: 60, y: 705, text: "Soberanía alimentaria y nutricional" },
];

const PILARES = [
  { x: 1140, y: 110, text: "Participación" },
  { x: 1140, y: 165, text: "Incidencia" },
  { x: 1140, y: 605, text: "Organización" },
  { x: 1140, y: 655, text: "Cooperación" },
];

const COOPERACION = [
  { x: 600, y: 55, text: "Cooperación humanitaria" },
  { x: 600, y: 725, text: "Cooperación al desarrollo" },
];

const AreasProgramaticasInteractivo = () => {
  const [active, setActive] = useState<AreaId>("culturas");
  const [reduceMotion, setReduceMotion] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeIndex = AREAS.findIndex((a) => a.id === active);
  const activeArea = AREAS[activeIndex]!;
  const isRelated = (label: string) => activeArea.related.includes(label);

  const handleKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive(AREAS[(activeIndex + 1) % AREAS.length]!.id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive(AREAS[(activeIndex - 1 + AREAS.length) % AREAS.length]!.id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* DIAGRAMA — ancho completo */}
      <div className="rounded-3xl bg-gradient-to-br from-card via-card to-primary/[0.03] border border-border shadow-xs p-4 md:p-8 min-h-[560px] md:min-h-[680px]">
        <svg
          viewBox="0 0 1200 760"
          className="w-full h-auto"
          role="group"
          aria-label="Diagrama interactivo de áreas programáticas"
          onKeyDown={handleKeyNav}
        >
          <defs>
            {AREAS.map((a) => (
              <radialGradient key={a.id} id={`grad-${a.id}`} cx="50%" cy="45%" r="60%">
                <stop offset="0%" stopColor={a.colorSoft} />
                <stop offset="100%" stopColor={a.color} />
              </radialGradient>
            ))}
            <filter id="pilar-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Anillo central sutil */}
          <ellipse
            cx="600"
            cy="385"
            rx="290"
            ry="185"
            fill="none"
            stroke="color-mix(in srgb, var(--halu-blue) 10%, transparent)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Líneas de conexión — resalta las relacionadas al área activa */}
          <g fill="none" style={{ transition: "all 400ms ease" }}>
            {LINEAS_ESTRATEGICAS.map((t, i) => {
              const rel = isRelated(t.text);
              return (
                <line
                  key={`ls-${i}`}
                  x1={t.x + 250}
                  y1={t.y - 4}
                  x2="460"
                  y2={t.y < 400 ? 300 : 470}
                  stroke={rel ? activeArea.color : "var(--halu-blue)"}
                  strokeWidth={rel ? 2.5 : 1}
                  strokeDasharray={rel ? "0" : "2 4"}
                  opacity={rel ? 1 : 0.15}
                  style={{ transition: "all 400ms ease" }}
                />
              );
            })}
            {PILARES.map((t, i) => {
              const rel = isRelated(t.text);
              return (
                <line
                  key={`pi-${i}`}
                  x1={t.x - 250}
                  y1={t.y - 4}
                  x2="740"
                  y2={t.y < 400 ? 300 : 470}
                  stroke={rel ? activeArea.color : "var(--halu-blue)"}
                  strokeWidth={rel ? 2.5 : 1}
                  strokeDasharray={rel ? "0" : "2 4"}
                  opacity={rel ? 1 : 0.15}
                  style={{ transition: "all 400ms ease" }}
                />
              );
            })}
            {(() => {
              const relH = isRelated("Cooperación humanitaria");
              const relD = isRelated("Cooperación al desarrollo");
              return (
                <>
                  <line
                    x1="600"
                    y1={COOPERACION[0]!.y + 12}
                    x2="600"
                    y2="190"
                    stroke={relH ? activeArea.color : "var(--halu-blue)"}
                    strokeWidth={relH ? 2.5 : 1}
                    strokeDasharray={relH ? "0" : "2 4"}
                    opacity={relH ? 1 : 0.15}
                    style={{ transition: "all 400ms ease" }}
                  />
                  <line
                    x1="600"
                    y1={COOPERACION[1]!.y - 12}
                    x2="600"
                    y2="580"
                    stroke={relD ? activeArea.color : "var(--halu-blue)"}
                    strokeWidth={relD ? 2.5 : 1}
                    strokeDasharray={relD ? "0" : "2 4"}
                    opacity={relD ? 1 : 0.15}
                    style={{ transition: "all 400ms ease" }}
                  />
                </>
              );
            })()}
          </g>

          {/* Textos perimetrales */}
          <g fontFamily="inherit" fontSize="15" fontWeight="500">
            <text x="60" y="80" fontSize="13" fontWeight="700" fill="var(--halu-blue)" letterSpacing="1.5">
              LÍNEAS ESTRATÉGICAS
            </text>
            {LINEAS_ESTRATEGICAS.map((t) => {
              const rel = isRelated(t.text);
              return (
                <text
                  key={t.text}
                  x={t.x}
                  y={t.y}
                  fill={rel ? activeArea.color : "var(--muted-foreground)"}
                  fontWeight={rel ? 700 : 500}
                  opacity={rel ? 1 : 0.7}
                  style={{ transition: "all 400ms ease" }}
                >
                  • {t.text}
                </text>
              );
            })}

            <text x="1140" y="80" textAnchor="end" fontSize="13" fontWeight="700" fill="var(--halu-blue)" letterSpacing="1.5">
              PILARES TRANSVERSALES
            </text>
            {PILARES.map((t) => {
              const rel = isRelated(t.text);
              return (
                <text
                  key={t.text}
                  x={t.x}
                  y={t.y}
                  textAnchor="end"
                  fill={rel ? activeArea.color : "var(--muted-foreground)"}
                  fontWeight={rel ? 800 : 500}
                  fontSize={rel ? 17 : 15}
                  opacity={rel ? 1 : 0.55}
                  filter={rel ? "url(#pilar-glow)" : undefined}
                  style={{ transition: "all 400ms ease" }}
                >
                  {t.text} •
                </text>
              );
            })}

            {COOPERACION.map((t) => {
              const rel = isRelated(t.text);
              return (
                <text
                  key={t.text}
                  x={t.x}
                  y={t.y}
                  textAnchor="middle"
                  fontWeight="700"
                  fill={rel ? activeArea.color : "var(--halu-blue)"}
                  fontSize={rel ? 15 : 14}
                  letterSpacing="1.5"
                  opacity={rel ? 1 : 0.75}
                  style={{ transition: "all 400ms ease" }}
                >
                  {t.text.toUpperCase()}
                </text>
              );
            })}
          </g>


          {/* 4 áreas programáticas */}
          {AREAS.map((area) => {
            const pos = AREA_POSITIONS[area.id];
            const isActive = area.id === active;
            const scale = isActive && !reduceMotion ? 1.05 : 1;
            const opacity = isActive ? 1 : 0.65;
            return (
              <g
                key={area.id}
                role="button"
                tabIndex={0}
                aria-pressed={isActive}
                aria-label={`Área programática: ${area.titulo}`}
                onClick={() => setActive(area.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(area.id);
                  } else {
                    handleKeyNav(e);
                  }
                }}
                style={{
                  cursor: "pointer",
                  transformOrigin: `${pos.cx}px ${pos.cy}px`,
                  transform: `scale(${scale})`,
                  transition: reduceMotion
                    ? "none"
                    : "transform 300ms cubic-bezier(0.22,1,0.36,1), opacity 300ms ease",
                  opacity,
                }}
                className="focus:outline-hidden"
              >
                {/* Halo del activo */}
                {isActive && (
                  <ellipse
                    cx={pos.cx}
                    cy={pos.cy}
                    rx={RX + 14}
                    ry={RY + 14}
                    fill={area.color}
                    opacity="0.18"
                  />
                )}
                <ellipse
                  cx={pos.cx}
                  cy={pos.cy}
                  rx={RX}
                  ry={RY}
                  fill={`url(#grad-${area.id})`}
                  stroke={isActive ? "white" : "color-mix(in srgb, var(--halu-blue) 20%, transparent)"}
                  strokeWidth={isActive ? 4 : 1.5}
                  style={{
                    filter: isActive
                      ? "drop-shadow(0 10px 24px rgba(0,0,0,0.22))"
                      : "none",
                  }}
                />
                {area.short.split("\n").map((line, i) => (
                  <text
                    key={i}
                    x={pos.cx}
                    y={pos.cy + (i - 0.5) * 24 + 6}
                    textAnchor="middle"
                    fontSize="18"
                    fontWeight="700"
                    fill="white"
                    style={{ pointerEvents: "none", textTransform: "uppercase", letterSpacing: "0.6px" }}
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Fila de 4 tabs simétricas */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        role="tablist"
        aria-label="Selección de área programática"
      >
        {AREAS.map((area, i) => {
          const isActive = area.id === active;
          return (
            <button
              key={area.id}
              role="tab"
              aria-selected={isActive}
              aria-controls="area-panel"
              onClick={() => setActive(area.id)}
              onKeyDown={handleKeyNav}
              className={`min-h-[110px] rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-wide transition-all duration-300 border-2 text-left flex flex-col justify-between gap-2 ${
                isActive
                  ? "text-white shadow-md scale-[1.02]"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-primary"
              }`}
              style={
                isActive
                  ? { backgroundColor: area.color, borderColor: area.color }
                  : undefined
              }
            >
              <span className="text-[10px] opacity-70 tracking-widest">
                0{i + 1} / 04
              </span>
              <span className="leading-tight line-clamp-3">
                {area.titulo}
              </span>
            </button>
          );
        })}
      </div>

      {/* PANEL INFORMATIVO — ancho */}
      <div
        id="area-panel"
        ref={panelRef}
        aria-live="polite"
        className="relative rounded-2xl bg-card border border-border shadow-xs overflow-hidden"
      >
        {/* Barra de acento */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-500"
          style={{ backgroundColor: activeArea.color }}
          aria-hidden
        />
        <div
          key={activeArea.id}
          className={`${reduceMotion ? "" : "animate-fade-in"} grid md:grid-cols-[1fr_2fr] gap-8 p-6 md:p-10`}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-xs font-bold tracking-widest"
                style={{ color: activeArea.color }}
              >
                0{activeIndex + 1} / 04
              </span>
              <span className="h-px flex-1 bg-border" aria-hidden />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary uppercase leading-tight">
              {activeArea.titulo}
            </h3>
          </div>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
            {activeArea.texto.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreasProgramaticasInteractivo;
