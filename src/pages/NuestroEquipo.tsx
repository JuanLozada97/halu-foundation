import { useEffect } from "react";
import { Briefcase, GraduationCap, MapPin, Sparkles, Heart, Leaf, Hammer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import equipoImg from "@/assets/equipo-diversidad.png";

const lugares = [
  "Nariño", "Putumayo", "Cauca", "Valle del Cauca", "Chocó",
  "Eje Cafetero", "Sucre", "La Guajira", "San Andrés", "Cesar",
  "Magdalena", "Atlántico", "Norte de Santander", "Santander", "Arauca",
  "Vichada", "Caquetá", "Amazonas", "Vaupés", "Guaviare",
  "Meta", "Huila", "Cundinamarca", "Boyacá", "Bogotá D.C.",
];

const caracteristicas = [
  { icon: Briefcase, text: "Primer empleo y sin experiencia" },
  { icon: GraduationCap, text: "Amplia trayectoria y reconocimiento profesional y académico" },
  { icon: MapPin, text: "Equipos territoriales" },
  { icon: Sparkles, text: "Diversidad étnica" },
  { icon: Heart, text: "Identidades de género diversas" },
  { icon: Leaf, text: "Saberes ancestrales" },
  { icon: Hammer, text: "Artesanos y artesanas y de oficios técnicos" },
];

const NuestroEquipo = () => {
  useEffect(() => {
    document.title = "Nuestro Equipo | Fundación Halü";
    const meta =
      document.querySelector('meta[name="description"]') ||
      Object.assign(document.createElement("meta"), { name: "description" });
    meta.setAttribute(
      "content",
      "Conoce al equipo de la Fundación Halü: profesionales y comunidades de más de 25 territorios de Colombia."
    );
    if (!meta.parentNode) document.head.appendChild(meta);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-halu-blue-dark text-primary-foreground py-16 md:py-24">
        <div className="container text-center max-w-3xl">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            Nuestro Equipo
          </h1>
          <p className="text-lg opacity-80">
            Diversidad, saberes y territorio.
          </p>
        </div>
      </section>

      <main className="flex-1 container py-12 md:py-20 max-w-6xl space-y-16 md:space-y-24">
        {/* Texto introductorio */}
        <section className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-xl text-foreground leading-relaxed">
            A lo largo de nuestra historia, nuestros equipos proceden de distintas partes del país,
            que se caracterizan por la diversidad de saberes técnicos, profesionales con experiencias
            de vida tejidas en los territorios.
          </p>
        </section>

        {/* Gráfico circular con lugares */}
        <section>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary text-center mb-10">
            Procedencia de nuestros equipos
          </h2>

          <div className="relative mx-auto w-full max-w-4xl aspect-square">
            {/* Imagen circular central */}
            <div className="absolute inset-[14%] rounded-full overflow-hidden bg-primary/5 flex items-center justify-center">
              <img
                src={equipoImg}
                alt="Manos en círculo rodeadas de personas diversas de Colombia"
                className="w-full h-full object-contain p-4"
                width={1024}
                height={1024}
                loading="lazy"
              />
            </div>

            {/* Etiquetas de lugares dispuestas en círculo */}
            {lugares.map((lugar, i) => {
              const angle = (i / lugares.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 48; // % desde el centro
              const x = 50 + radius * Math.cos(angle);
              const y = 50 + radius * Math.sin(angle);
              return (
                <span
                  key={lugar}
                  className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-card border border-secondary/60 px-2.5 py-1 text-[10px] md:text-xs font-semibold text-primary shadow-sm hover:bg-secondary hover:text-halu-blue-dark transition-colors"
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  {lugar}
                </span>
              );
            })}
          </div>
        </section>

        {/* Recuadro informativo */}
        <section className="rounded-3xl bg-gradient-to-br from-primary to-halu-blue-dark text-primary-foreground p-8 md:p-12 shadow-xl">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-center mb-2">
            En nuestros equipos priman estas características
          </h2>
          <div className="w-16 h-1 bg-secondary rounded-full mx-auto mb-10" />

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {caracteristicas.map(({ icon: Icon, text }) => (
              <li
                key={text}
                className="flex items-start gap-4 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 md:p-5"
              >
                <span className="shrink-0 flex items-center justify-center w-11 h-11 rounded-full bg-secondary text-halu-blue-dark">
                  <Icon size={22} />
                </span>
                <p className="text-base md:text-lg leading-snug pt-1.5">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default NuestroEquipo;
