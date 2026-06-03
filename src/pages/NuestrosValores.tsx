import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import valoresCirculo from "@/assets/valores-circulo.jpg";
import imgIgualdad from "@/assets/valores/igualdad.jpg";
import imgEmpatia from "@/assets/valores/empatia.jpg";
import imgGratitud from "@/assets/valores/gratitud.jpg";
import imgExcelencia from "@/assets/valores/excelencia.jpg";
import imgPulcritud from "@/assets/valores/pulcritud.jpg";
import imgRendicion from "@/assets/valores/rendicion.jpg";

const valores = [
  {
    image: imgIgualdad,
    alt: "Manos diversas unidas en círculo representando la igualdad e inclusión",
    title: "Igualdad de derechos e inclusión",
    description:
      "Consideramos que la dignidad humana es la base fundamental de nuestro relacionamiento con personas y comunidades, sin discriminación de etnia, género, procedencia, ideología y condición social, económica y cultural.",
  },
  {
    image: imgEmpatia,
    alt: "Mujer escuchando con atención a una persona mayor de la comunidad",
    title: "Sensibilidad y empatía",
    description:
      "Somos sensibles a necesidades y aspiraciones de las comunidades; reconocemos la importancia de sus saberes, ideas, sentimientos y prioridades.",
  },
  {
    image: imgGratitud,
    alt: "Familias de la comunidad sonriendo durante un encuentro cultural",
    title: "Gratitud",
    description:
      "Apreciamos las oportunidades que se nos brindan de relacionarnos e interactuar en contextos de diversidad cultural, generando aprendizajes, conocimiento y realización personal.",
  },
  {
    image: imgExcelencia,
    alt: "Equipo Halü trabajando con dedicación en terreno, manos sembrando",
    title: "Excelencia en el servicio",
    description:
      "Damos lo mejor de nuestras capacidades, buscando hacer lo máximo posible, asumiendo retos, con pasión y amor por lo que hacemos.",
  },
  {
    image: imgPulcritud,
    alt: "Recursos comunitarios organizados con cuidado sobre una mesa",
    title: "Pulcritud en el manejo de recursos",
    description:
      "Somos conscientes de la responsabilidad de gestionar y administrar recursos cuyo destino es proteger y atender a las comunidades con mayor desventaja social.",
  },
  {
    image: imgRendicion,
    alt: "Reunión comunitaria al aire libre con documentos visibles",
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

      {/* Valores: acordeón con imagen lateral */}
      <main className="flex-1 container py-12 md:py-20 max-w-5xl">
        <p className="text-center text-muted-foreground mb-10 md:mb-14 text-base md:text-lg">
          Pulsa cada valor para descubrir su significado a través de imágenes y palabras.
        </p>

        <ul className="space-y-4">
          {valores.map((valor, i) => {
            const isOpen = openIndex === i;
            const panelId = `valor-panel-${i}`;
            return (
              <li
                key={valor.title}
                className={`bg-card border border-border rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md ${
                  isOpen
                    ? "border-l-4 border-l-halu-yellow bg-halu-blue-light/20"
                    : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="group w-full flex items-center gap-4 p-4 md:p-5 text-left"
                >
                  <span className="relative w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden ring-2 ring-halu-blue-light shrink-0 shadow-sm">
                    <img
                      src={valor.image}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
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
                  id={panelId}
                  className={`grid transition-all duration-500 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="grid grid-cols-1 md:grid-cols-[40%_1fr] gap-6 md:gap-8 px-4 md:px-6 pb-6 pt-2">
                      <div className="overflow-hidden rounded-xl shadow-md ring-1 ring-border">
                        <img
                          src={valor.image}
                          alt={valor.alt}
                          loading="lazy"
                          width={1024}
                          height={768}
                          className={`w-full h-full object-cover aspect-[4/3] transition-transform duration-700 ${
                            isOpen ? "scale-100" : "scale-105"
                          }`}
                        />
                      </div>
                      <p className="text-foreground/85 leading-relaxed text-base md:text-lg self-center">
                        {valor.description}
                      </p>
                    </div>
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
