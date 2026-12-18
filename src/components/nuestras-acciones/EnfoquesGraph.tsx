import enfoquesImage from "@/assets/enfoques.jpeg";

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
  return (
    <div className="relative">
      {/* Imagen ilustrativa de los enfoques */}
      <div className="rounded-3xl overflow-hidden border border-border shadow-xs bg-card">
        <img
          src={enfoquesImage}
          alt="Diagrama de los enfoques de la Fundación Halü"
          className="w-full h-auto object-contain"
          loading="lazy"
        />
      </div>

      {/* Todos los enfoques siempre visibles */}
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {enfoques.map((e) => (
          <article
            key={e.id}
            className="rounded-2xl bg-card border border-border shadow-xs hover:shadow-md transition-shadow p-6 md:p-7"
          >
            <h3 className="font-heading text-lg md:text-xl font-bold text-primary mb-3">
              Enfoque de {e.label}
            </h3>
            <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
              {e.content}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};

export default EnfoquesGraph;
