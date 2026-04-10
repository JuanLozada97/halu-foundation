import logo from "@/assets/logo.png";

const values = [
  "Acción colaborativa y solidaria",
  "Compromiso social",
  "Educación y comunicación para el cambio",
  "Apuestas alternativas al desarrollo",
  "Acción intersectorial, intercultural e inclusiva",
  "Incidencia local en la agenda global",
];

const AboutSection = () => (
  <section id="nosotros" className="py-24 bg-muted">
    <div className="container">
      <div className="flex flex-col items-center">
        {/* Centro: logo + título */}
        <div className="flex flex-col items-center mb-12">
          <div className="w-40 h-40 rounded-full bg-background flex items-center justify-center shadow-lg mb-4">
            <img src={logo} alt="Símbolo Halü" className="w-28 h-28 object-contain" />
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary">
            Halü es:
          </h2>
        </div>

        {/* Viñetas alrededor */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl w-full">
          {values.map((value, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-background rounded-xl px-5 py-4 shadow-sm border border-border hover:shadow-md hover:border-primary/30 transition-all"
            >
              <span className="flex-shrink-0 w-3 h-3 rounded-full bg-secondary" />
              <span className="text-foreground font-medium text-sm md:text-base">
                {value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AboutSection;
