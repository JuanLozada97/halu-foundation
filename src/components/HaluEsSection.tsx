import {
  Handshake,
  HeartHandshake,
  GraduationCap,
  Sprout,
  Users,
  Globe,
  type LucideIcon,
} from "lucide-react";
import haluSymbol from "@/assets/halu-symbol.png";

type Item = { icon: LucideIcon; text: string };

const items: Item[] = [
  { icon: Handshake, text: "Acción colaborativa y solidaria" },
  { icon: HeartHandshake, text: "Compromiso social" },
  { icon: GraduationCap, text: "Educación y comunicación para el cambio" },
  { icon: Sprout, text: "Apuestas alternativas al desarrollo" },
  { icon: Users, text: "Acción intersectorial, intercultural e inclusiva" },
  { icon: Globe, text: "Incidencia local en la agenda global" },
];

const HaluEsSection = () => {
  // Desktop: hexágono flat-top centrado alrededor del logo.
  // Las posiciones se calculan desde el centro real del contenedor para que
  // los recuadros mantengan una separación pareja respecto al símbolo central.
  const angles = [-120, -60, 0, 60, 120, 180];
  const centerX = 50;
  const centerY = 50;
  const radiusX = 36; // % horizontal
  const radiusY = 38; // % vertical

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
          <div className="relative mx-auto w-full max-w-5xl h-[640px] lg:h-[720px]">
            {/* elipse guía */}
            <div
              className="absolute rounded-full border-2 border-dashed border-primary/15"
              style={{
                left: `${centerX - radiusX}%`,
                right: `${100 - centerX - radiusX}%`,
                top: `${centerY - radiusY}%`,
                bottom: `${100 - centerY - radiusY}%`,
              }}
            />

            {/* símbolo central */}
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
              style={{ left: `${centerX}%` }}
            >
              <div className="rounded-full bg-background shadow-xl p-3">
                <img
                  src={haluSymbol}
                  alt="Símbolo de la Fundación Halü"
                  className="w-40 h-40 lg:w-48 lg:h-48 object-contain rounded-full"
                />
              </div>
              <p className="mt-4 font-heading text-2xl font-bold text-primary">
                Halü es:
              </p>
            </div>

            {/* viñetas */}
            {items.map((item, i) => {
              const angle = (angles[i] * Math.PI) / 180;
              const x = centerX + radiusX * Math.cos(angle);
              const y = centerY + radiusY * Math.sin(angle);
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-48 lg:w-52 animate-fade-in-up"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div className="bg-background rounded-2xl border border-primary/15 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-4 flex flex-col items-center text-center gap-2 min-h-[130px] justify-center">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <p className="text-sm font-medium text-foreground leading-snug">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile layout */}
        <div className="md:hidden">
          <div className="flex flex-col items-center mb-8">
            <div className="rounded-full bg-background shadow-xl p-2">
              <img
                src={haluSymbol}
                alt="Símbolo de la Fundación Halü"
                className="w-32 h-32 object-contain rounded-full"
              />
            </div>
            <p className="mt-4 font-heading text-xl font-bold text-primary">
              Halü es:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="bg-background rounded-2xl border border-primary/15 shadow-md p-4 flex items-start gap-3"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <p className="text-sm font-medium text-foreground leading-snug">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HaluEsSection;
