import { useState } from "react";
import { ChevronDown } from "lucide-react";
import bgImage from "@/assets/horizonte-etico-bg.jpg";

export type Enfoque = {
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
      "La Fundación Halü reconoce que en cada etapa de la vida se requiere de oportunidades para el desarrollo del máximo potencial con que nacen las personas, a partir de la realización de actividades significativas que configuran el sentido del gozo y la plenitud. La ocupación humana, acorde con cada ciclo vital, determina el paso de una etapa a la siguiente y requiere entornos que favorezcan la oportunidad. Es a través de la ocupación que las personas se dignifican y viabilizan procesos de transformación que redundan en experiencias significativas para la salud, el bienestar humano y la realización de la vida personal y colectiva.",
  },
];

const EnfoquesGraph = () => {
  const [active, setActive] = useState<string | null>(null);

  // Posiciones radiales de los 7 botones (en %)
  const positions = [
    { top: "8%", left: "50%" },
    { top: "20%", left: "85%" },
    { top: "55%", left: "92%" },
    { top: "85%", left: "72%" },
    { top: "85%", left: "28%" },
    { top: "55%", left: "8%" },
    { top: "20%", left: "15%" },
  ];

  const activeEnfoque = enfoques.find((e) => e.id === active);

  return (
    <div className="relative">
      {/* Marca de agua */}
      <div className="relative rounded-3xl overflow-hidden border border-border shadow-sm">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})`, opacity: 0.18 }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background/80"
          aria-hidden
        />

        {/* Gráfico radial — solo desktop/tablet */}
        <div className="relative hidden md:block aspect-[16/10] min-h-[480px]">
          {/* SVG con líneas conectoras */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden
          >
            {positions.map((p, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={parseFloat(p.left)}
                y2={parseFloat(p.top)}
                stroke="hsl(var(--halu-blue))"
                strokeOpacity={active === enfoques[i].id ? 0.9 : 0.35}
                strokeWidth="0.3"
                strokeDasharray="1 1"
              />
            ))}
          </svg>

          {/* Nodo central */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl ring-8 ring-primary/15">
              <span className="font-heading font-bold text-xl md:text-2xl tracking-wider">
                ENFOQUES
              </span>
            </div>
          </div>

          {/* Botones */}
          {enfoques.map((e, i) => {
            const isActive = active === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setActive(isActive ? null : e.id)}
                style={{
                  top: positions[i].top,
                  left: positions[i].left,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute px-4 py-2 rounded-full font-semibold text-sm whitespace-nowrap transition-all duration-300 shadow-md hover:scale-105 ${
                  isActive
                    ? "bg-secondary text-secondary-foreground scale-110 ring-4 ring-secondary/40"
                    : "bg-card text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground"
                }`}
              >
                {e.label}
              </button>
            );
          })}
        </div>

        {/* Lista en móvil */}
        <div className="relative md:hidden p-6 space-y-3">
          <div className="text-center mb-4">
            <div className="inline-flex w-24 h-24 rounded-full bg-primary text-primary-foreground items-center justify-center shadow-lg">
              <span className="font-heading font-bold tracking-wider">ENFOQUES</span>
            </div>
          </div>
          {enfoques.map((e) => {
            const isActive = active === e.id;
            return (
              <button
                key={e.id}
                onClick={() => setActive(isActive ? null : e.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-semibold text-sm shadow-sm transition-colors ${
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "bg-card text-primary border border-primary/30"
                }`}
              >
                <span>{e.label}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${isActive ? "rotate-180" : ""}`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Panel de contenido */}
      <div
        className={`mt-6 transition-all duration-500 ${
          activeEnfoque ? "opacity-100 max-h-[800px]" : "opacity-0 max-h-0 overflow-hidden"
        }`}
      >
        {activeEnfoque && (
          <article className="rounded-2xl bg-card border border-border shadow-md p-6 md:p-8">
            <h3 className="font-heading text-xl md:text-2xl font-bold text-primary mb-3">
              Enfoque de {activeEnfoque.label}
            </h3>
            <p className="text-muted-foreground leading-relaxed">{activeEnfoque.content}</p>
          </article>
        )}
      </div>

      {!activeEnfoque && (
        <p className="mt-6 text-center text-sm text-muted-foreground italic">
          Pulsa un enfoque para conocer su definición.
        </p>
      )}
    </div>
  );
};

export default EnfoquesGraph;
