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
  // Desktop: 6 viñetas en círculo (radio relativo al contenedor)
  // ángulos: arriba, arriba-der, abajo-der, abajo, abajo-izq, arriba-izq
  const angles = [-90, -30, 30, 90, 150, 210];
  const radius = 38; // % del contenedor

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
          <div className="relative mx-auto w-full max-w-4xl aspect-square">
            {/* círculo guía */}
            <div className="absolute inset-[10%] rounded-full border-2 border-dashed border-primary/15" />

            {/* símbolo central */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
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
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="absolute -translate-x-1/2 -translate-y-1/2 w-44 lg:w-52 animate-fade-in-up"
                  style={{
                    left: `${x}%`,
                    top: `${y}%`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                >
                  <div className="bg-background rounded-2xl border border-primary/15 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all p-4 flex flex-col items-center text-center gap-2">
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
