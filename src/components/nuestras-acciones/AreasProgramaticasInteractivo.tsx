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

const AREAS: Area[] = [
  {
    id: "culturas",
    titulo: "Culturas, Desarrollo y Paz",
    short: "Culturas,\ndesarrollo y paz",
    color: "hsl(var(--halu-blue))",
    colorSoft: "hsl(var(--halu-blue-light))",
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
    texto: [
      "El conocimiento que emerge desde las vivencias y experiencias colectivas permite la comprensión de los contextos, la pertinencia de la acción y la apertura hacia otras formas de entender la vida en los territorios.",
      "En la Fundación Halü se reivindica el saber popular y se apuesta a la gestión de conocimientos situados en las realidades donde transcurre la vida de las personas y comunidades que hacen posible nuestra misión social.",
      "En esta área programática documentamos, intercambiamos y transformamos conocimientos construidos desde la experiencia y la diversidad, potenciamos procesos pedagógicos, investigativos y comunicativos que promuevan la innovación social, la comunicación para el cambio y la incidencia comunitaria.",
    ],
  },
];

// Posiciones (cx, cy) de cada área en el viewBox 900x700
const AREA_POSITIONS: Record<AreaId, { cx: number; cy: number }> = {
  culturas: { cx: 340, cy: 290 },
  emergencias: { cx: 560, cy: 290 },
  vejez: { cx: 340, cy: 430 },
  saberes: { cx: 560, cy: 430 },
};

// Textos perimetrales (contexto no interactivo)
const LINEAS_ESTRATEGICAS = [
  { x: 80, y: 90, text: "Agua, saneamiento e higiene" },
  { x: 80, y: 160, text: "Salud" },
  { x: 80, y: 210, text: "Protección" },
  { x: 80, y: 570, text: "Medios de vida" },
  { x: 80, y: 620, text: "Transferencias monetarias" },
  { x: 80, y: 670, text: "Soberanía alimentaria y nutricional" },
];

const PILARES = [
  { x: 820, y: 90, text: "Participación", anchor: "end" as const },
  { x: 820, y: 140, text: "Incidencia", anchor: "end" as const },
  { x: 820, y: 570, text: "Organización", anchor: "end" as const },
  { x: 820, y: 620, text: "Cooperación", anchor: "end" as const },
];

const COOPERACION = [
  { x: 450, y: 40, text: "Cooperación humanitaria" },
  { x: 450, y: 680, text: "Cooperación al desarrollo" },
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
  const activeArea = AREAS[activeIndex];

  const handleKeyNav = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive(AREAS[(activeIndex + 1) % AREAS.length].id);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive(AREAS[(activeIndex - 1 + AREAS.length) % AREAS.length].id);
    }
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
      {/* DIAGRAMA */}
      <div className="lg:col-span-7">
        <div className="rounded-3xl bg-card border border-border shadow-sm p-3 md:p-6">
          <svg
            viewBox="0 0 900 700"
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
            </defs>

            {/* Anillo central sutil */}
            <ellipse
              cx="450"
              cy="360"
              rx="220"
              ry="145"
              fill="none"
              stroke="hsl(var(--halu-blue) / 0.12)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Líneas de conexión sutiles a textos perimetrales */}
            <g stroke="hsl(var(--halu-blue) / 0.18)" strokeWidth="1" strokeDasharray="2 4" fill="none">
              {[...LINEAS_ESTRATEGICAS, ...PILARES].map((t, i) => (
                <line
                  key={i}
                  x1={t.x < 450 ? t.x + 180 : t.x - 180}
                  y1={t.y - 4}
                  x2="450"
                  y2="360"
                />
              ))}
              <line x1="450" y1={COOPERACION[0].y + 8} x2="450" y2="215" />
              <line x1="450" y1={COOPERACION[1].y - 8} x2="450" y2="505" />
            </g>

            {/* Textos perimetrales */}
            <g
              fontFamily="inherit"
              fontSize="13"
              fill="hsl(var(--muted-foreground))"
              fontWeight="500"
            >
              <text x="80" y="65" fontSize="11" fontWeight="700" fill="hsl(var(--halu-blue))" letterSpacing="1">
                LÍNEAS ESTRATÉGICAS
              </text>
              {LINEAS_ESTRATEGICAS.map((t) => (
                <text key={t.text} x={t.x} y={t.y}>
                  • {t.text}
                </text>
              ))}

              <text x="820" y="65" textAnchor="end" fontSize="11" fontWeight="700" fill="hsl(var(--halu-blue))" letterSpacing="1">
                PILARES TRANSVERSALES
              </text>
              {PILARES.map((t) => (
                <text key={t.text} x={t.x} y={t.y} textAnchor={t.anchor}>
                  {t.text} •
                </text>
              ))}

              {COOPERACION.map((t) => (
                <text
                  key={t.text}
                  x={t.x}
                  y={t.y}
                  textAnchor="middle"
                  fontWeight="700"
                  fill="hsl(var(--halu-blue))"
                  fontSize="12"
                  letterSpacing="1"
                >
                  {t.text.toUpperCase()}
                </text>
              ))}
            </g>

            {/* Etiqueta central */}
            <text
              x="450"
              y="365"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="hsl(var(--halu-blue))"
              letterSpacing="2"
            >
              ÁREAS
            </text>
            <text
              x="450"
              y="380"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="hsl(var(--halu-blue))"
              letterSpacing="2"
            >
              PROGRAMÁTICAS
            </text>

            {/* 4 áreas programáticas interactivas */}
            {AREAS.map((area) => {
              const pos = AREA_POSITIONS[area.id];
              const isActive = area.id === active;
              const scale = isActive && !reduceMotion ? 1.06 : 1;
              const opacity = isActive || !active ? 1 : 0.55;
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
                  className="focus:outline-none focus-visible:[&>ellipse]:stroke-halu-yellow"
                >
                  <ellipse
                    cx={pos.cx}
                    cy={pos.cy}
                    rx="145"
                    ry="95"
                    fill={`url(#grad-${area.id})`}
                    stroke={isActive ? "white" : "hsl(var(--halu-blue) / 0.2)"}
                    strokeWidth={isActive ? 4 : 1.5}
                    style={{
                      filter: isActive
                        ? "drop-shadow(0 8px 20px rgba(0,0,0,0.18))"
                        : "none",
                    }}
                  />
                  {area.short.split("\n").map((line, i) => (
                    <text
                      key={i}
                      x={pos.cx}
                      y={pos.cy + (i - 0.5) * 18 + 4}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fill="white"
                      style={{ pointerEvents: "none", textTransform: "uppercase", letterSpacing: "0.5px" }}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Fila de botones sincronizada */}
        <div
          className="mt-5 flex flex-wrap gap-2"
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
                className={`flex-1 min-w-[160px] rounded-xl px-3 py-3 text-xs md:text-sm font-semibold uppercase tracking-wide transition-all duration-300 border-2 text-left ${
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
                <span className="block text-[10px] opacity-70 mb-1">
                  0{i + 1} / 04
                </span>
                {area.titulo}
              </button>
            );
          })}
        </div>
      </div>

      {/* PANEL INFORMATIVO */}
      <div className="lg:col-span-5 lg:sticky lg:top-40">
        <div
          id="area-panel"
          ref={panelRef}
          aria-live="polite"
          className="relative rounded-2xl bg-card border border-border shadow-sm p-6 md:p-8 overflow-hidden min-h-[420px]"
        >
          {/* Barra de acento */}
          <div
            className="absolute left-0 top-0 bottom-0 w-1.5 transition-colors duration-500"
            style={{ backgroundColor: activeArea.color }}
            aria-hidden
          />
          <div
            key={activeArea.id}
            className={reduceMotion ? "" : "animate-fade-in"}
          >
            <div className="flex items-center gap-3 mb-4">
              <span
                className="text-xs font-bold tracking-widest"
                style={{ color: activeArea.color }}
              >
                0{activeIndex + 1} / 04
              </span>
              <span className="h-px flex-1 bg-border" aria-hidden />
            </div>
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-4 uppercase leading-tight">
              {activeArea.titulo}
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm md:text-base">
              {activeArea.texto.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AreasProgramaticasInteractivo;
