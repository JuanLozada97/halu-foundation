import { Award, Users, Leaf, Palette } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import comunidadHero from "@/assets/comunidad-piedra-tonina-2.jpg";
import comunidadOrigen from "@/assets/comunidad-piedra-tonina.jpg";
import mujerFiltro from "@/assets/mujer-filtro-rancho.jpg";
import filtroCasa from "@/assets/filtro-casa-teresa.jpg";

const enfoques = [
  {
    icon: Users,
    title: "Capacidades y saberes",
    text: "Fortalecemos habilidades propias de las comunidades para que lideren su propio desarrollo.",
  },
  {
    icon: Palette,
    title: "Diversidad cultural",
    text: "Reconocemos y preservamos la riqueza étnica y cultural de cada territorio.",
  },
  {
    icon: Leaf,
    title: "Biodiversidad",
    text: "Promovemos la convivencia armónica entre las personas y su entorno natural.",
  },
];

const Historia = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <img
          src={comunidadHero}
          alt="Comunidad Piedra Tonina en Cazuarito, Vichada"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-halu-blue-dark/75" />
        <div className="relative z-10 container text-center text-primary-foreground py-28 px-4">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-4">
            Nuestra Historia
          </h1>
          <p className="text-lg sm:text-xl max-w-2xl mx-auto opacity-85">
            Más de 15 años caminando junto a las comunidades de Colombia.
          </p>
        </div>
      </section>

      {/* Bloque 1 — Origen */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="relative w-full md:w-1/2 flex-shrink-0">
              <div className="absolute -inset-4 rounded-[2rem] bg-secondary/15 -z-10 rotate-2" />
              <img
                src={comunidadOrigen}
                alt="Comunidad acompañada por la Fundación Halü"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <span className="inline-block font-heading text-5xl md:text-6xl font-extrabold text-secondary">
                2009
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                Donde todo comenzó
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                La Fundación Halü nació inspirada por personas comprometidas con la justicia social, la vida digna y la convivencia armónica entre todas las especies de la tierra.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloque 2 — Impacto */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-16">
            <div className="relative w-full md:w-1/2 flex-shrink-0">
              <div className="absolute -inset-4 rounded-[2rem] bg-secondary/15 -z-10 -rotate-2" />
              <img
                src={mujerFiltro}
                alt="Mujer beneficiaria junto a filtro de agua"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <span className="inline-block font-heading text-5xl md:text-6xl font-extrabold text-secondary">
                +20
              </span>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                Presentes donde más se necesita
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Con presencia en más de 20 departamentos, acompañamos a miles de personas en territorios rurales, zonas de frontera y regiones afectadas por el conflicto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloque 3 — Enfoque */}
      <section className="py-20 md:py-28 bg-halu-blue-dark text-primary-foreground">
        <div className="container max-w-5xl text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Lo que nos mueve
          </h2>
          <p className="max-w-2xl mx-auto mb-14 text-primary-foreground/70 text-lg">
            Nuestra apuesta está en las personas, sus saberes y su entorno.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {enfoques.map((e) => (
              <div
                key={e.title}
                className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm"
              >
                <div className="p-4 rounded-xl bg-secondary/20 text-secondary">
                  <e.icon size={32} />
                </div>
                <h3 className="font-heading text-xl font-bold">{e.title}</h3>
                <p className="text-sm text-primary-foreground/70 leading-relaxed">
                  {e.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bloque 4 — Certificación HQAI */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
            <div className="relative w-full md:w-1/2 flex-shrink-0">
              <div className="absolute -inset-4 rounded-[2rem] bg-secondary/15 -z-10 rotate-2" />
              <img
                src={filtroCasa}
                alt="Proyecto de filtros de agua en comunidad"
                className="w-full aspect-[4/3] object-cover rounded-2xl"
                loading="lazy"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-4">
              <div className="flex items-center gap-3">
                <Award size={28} className="text-secondary" />
                <span className="inline-block bg-secondary/15 text-secondary font-heading font-bold text-sm px-3 py-1 rounded-full">
                  2025
                </span>
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                Un reconocimiento que nos impulsa
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Recibimos la certificación de HQAI en la Norma Humanitaria y de Desarrollo, siendo una de las cuatro organizaciones en Sudamérica en obtener esta distinción.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Frase emocional */}
      <section className="py-20 md:py-28 bg-halu-blue-dark text-primary-foreground">
        <div className="container max-w-3xl text-center">
          <p className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold leading-snug italic">
            "El cambio real nace del encuentro, la solidaridad y la acción colectiva."
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Historia;
