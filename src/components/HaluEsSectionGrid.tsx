import haluSymbol from "@/assets/halu-symbol.png";

const concepts: string[] = [
  "Acción colaborativa y solidaria",
  "Compromiso social",
  "Educación y comunicación para el cambio",
  "Apuestas alternativas al desarrollo",
  "Acción intersectorial, intercultural e inclusiva",
  "Incidencia local en la agenda global",
];

const BackgroundDecor = () => (
  <div className="pointer-events-none absolute inset-0 -z-0">
    <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-secondary/20 blur-3xl" />
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.04]"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="halu-grid-2" width="32" height="32" patternUnits="userSpaceOnUse">
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="hsl(var(--primary))" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#halu-grid-2)" />
    </svg>
  </div>
);

// Radial positions for 6 bullets (angles in degrees, 0 = right, going clockwise from top)
// Distributed evenly every 60°, starting at -90° (top)
const angles = [-90, -30, 30, 90, 150, 210];
// Radius as percentage of container
const RADIUS = 42;

const polarToXY = (angleDeg: number, radius: number) => {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: 50 + radius * Math.cos(rad),
    top: 50 + radius * Math.sin(rad),
  };
};

const CenterNode = () => (
  <div className="flex flex-col items-center text-center">
    <div className="relative">
      <div className="absolute inset-0 rounded-full bg-secondary/40 blur-2xl scale-125" />
      <div className="relative rounded-full bg-background shadow-xl p-4 md:p-5">
        <img
          src={haluSymbol}
          alt="Símbolo de la Fundación Halü"
          className="w-24 h-24 md:w-32 md:h-32 object-contain rounded-full"
        />
      </div>
    </div>
    <h2 className="mt-5 font-heading text-3xl md:text-5xl font-bold text-primary leading-none">
      Halü es:
    </h2>
  </div>
);

const BulletPill = ({ text }: { text: string }) => (
  <div className="group inline-flex items-center gap-3 rounded-2xl bg-background border border-primary/10 shadow-md hover:shadow-xl hover:border-secondary hover:-translate-y-0.5 transition-all duration-300 px-4 py-3 md:px-5 md:py-3.5 max-w-[260px]">
    <span className="shrink-0 w-2.5 h-2.5 rounded-full bg-secondary group-hover:scale-125 transition-transform" />
    <span className="font-heading text-sm md:text-base font-semibold text-primary leading-snug text-left">
      {text}
    </span>
  </div>
);

const HaluEsSectionGrid = () => {
  return (
    <section className="relative overflow-hidden bg-halu-blue-light/20 py-20 md:py-28">
      <BackgroundDecor />
      <div className="container relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block text-xs font-heading font-semibold tracking-[0.18em] uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full">
            Quiénes somos
          </span>
          <p className="mt-6 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed">
            Una organización colombiana que cree en la fuerza del trabajo
            conjunto y la solidaridad, articulada en torno a estos pilares.
          </p>
        </div>

        {/* Desktop: radial layout */}
        <div className="hidden md:block">
          <div className="relative mx-auto aspect-square w-full max-w-[820px]">
            {/* Connector lines */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {angles.map((a, i) => {
                const { left, top } = polarToXY(a, RADIUS);
                return (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={left}
                    y2={top}
                    stroke="hsl(var(--primary))"
                    strokeOpacity="0.12"
                    strokeWidth="0.3"
                    strokeDasharray="1 1.2"
                  />
                );
              })}
            </svg>

            {/* Center */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <CenterNode />
            </div>

            {/* Bullets */}
            <ul className="contents">
              {concepts.map((text, i) => {
                const { left, top } = polarToXY(angles[i], RADIUS);
                return (
                  <li
                    key={i}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${left}%`, top: `${top}%` }}
                  >
                    <BulletPill text={text} />
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Mobile: stacked layout */}
        <div className="md:hidden flex flex-col items-center gap-8">
          <CenterNode />
          <ul className="w-full flex flex-col items-center gap-3">
            {concepts.map((text, i) => (
              <li key={i}>
                <BulletPill text={text} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HaluEsSectionGrid;
