import { useEffect, useState } from "react";
import { ChevronDown, Heart, HandHeart, Sparkles, Award, ShieldCheck, FileCheck2 } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import valoresCirculo from "@/assets/valores-circulo.jpg";

const valores = [
  {
    icon: Heart,
    title: "Igualdad de derechos e inclusión",
    description:
      "Consideramos que la dignidad humana es la base fundamental de nuestro relacionamiento con personas y comunidades, sin discriminación de etnia, género, procedencia, ideología y condición social, económica y cultural.",
  },
  {
    icon: HandHeart,
    title: "Sensibilidad y empatía",
    description:
      "Somos sensibles a necesidades y aspiraciones de las comunidades; reconocemos la importancia de sus saberes, ideas, sentimientos y prioridades.",
  },
  {
    icon: Sparkles,
    title: "Gratitud",
    description:
      "Apreciamos las oportunidades que se nos brindan de relacionarnos e interactuar en contextos de diversidad cultural, generando aprendizajes, conocimiento y realización personal.",
  },
  {
    icon: Award,
    title: "Excelencia en el servicio",
    description:
      "Damos lo mejor de nuestras capacidades, buscando hacer lo máximo posible, asumiendo retos, con pasión y amor por lo que hacemos.",
  },
  {
    icon: ShieldCheck,
    title: "Pulcritud en el manejo de recursos",
    description:
      "Somos conscientes de la responsabilidad de gestionar y administrar recursos cuyo destino es proteger y atender a las comunidades con mayor desventaja social.",
  },
  {
    icon: FileCheck2,
    title: "Rendición de Cuentas",
    description:
      "Asumimos con responsabilidad y transparencia, las decisiones, acciones y resultados de la ejecución de nuestras acciones y hacemos públicos nuestros informes.",
  },
];

const NuestrosValores = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Nuestros Valores | Fundación Halü";
    const meta =
      document.querySelector('meta[name="description"]') ||
      Object.assign(document.createElement("meta"), { name: "description" });
    meta.setAttribute(
      "content",
      "Conoce los valores que guían a la Fundación Halü Bienestar Humano: inclusión, empatía, gratitud, excelencia, pulcritud y rendición de cuentas."
    );
    if (!meta.parentNode) document.head.appendChild(meta);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Nuestros Valores | Fundación Halü"
        description="Los valores que guían a la Fundación Halü: inclusión, empatía, gratitud, excelencia, pulcritud y rendición de cuentas."
        path="/nuestros-valores"
      />
      <Navbar />

      {/* Hero con imagen del círculo */}
      <section className="relative h-[55vh] min-h-[380px] w-full overflow-hidden">
        <img
          src={valoresCirculo}
          alt="Comunidad en círculo representando los valores de la Fundación Halü"
          className="absolute inset-0 w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-halu-blue-dark/70 via-halu-blue-dark/50 to-halu-blue-dark/80" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-primary-foreground container">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Nuestros Valores
          </h1>
          <p className="text-lg md:text-xl max-w-2xl opacity-95">
            Los principios que nos unen y guían cada acción de la Fundación.
          </p>
        </div>
      </section>

      {/* Valores: tarjetas desplegables */}
      <main className="flex-1 container py-12 md:py-20 max-w-4xl">
        <p className="text-center text-muted-foreground mb-10 md:mb-14 text-base md:text-lg">
          Pulsa cada valor para conocer su significado.
        </p>

        <ul className="space-y-4">
          {valores.map((valor, i) => {
            const Icon = valor.icon;
            const isOpen = openIndex === i;
            return (
              <li
                key={valor.title}
                className="bg-card border border-border rounded-2xl shadow-sm overflow-hidden transition-shadow hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-4 p-5 md:p-6 text-left"
                >
                  <span className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full bg-primary/10 text-primary shrink-0">
                    <Icon size={26} />
                  </span>
                  <span className="flex-1 font-heading text-lg md:text-xl font-bold text-foreground">
                    {valor.title}
                  </span>
                  <ChevronDown
                    size={22}
                    className={`text-primary shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 md:px-6 pb-6 pl-[4.5rem] md:pl-[5.5rem] text-foreground/85 leading-relaxed">
                      {valor.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </main>

      <Footer />
    </div>
  );
};

export default NuestrosValores;
