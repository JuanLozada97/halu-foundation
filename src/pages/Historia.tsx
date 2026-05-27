import { Award } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hqaiLogo from "@/assets/hqai-logo.png";
import historia1 from "@/assets/historia-1.webp";
import historia2 from "@/assets/historia-2.webp";
import historia3 from "@/assets/historia-3.webp";

const Historia = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Nuestra Historia | Fundación Halü"
        description="Conoce la trayectoria de la Fundación Halü desde 2009: presencia en más de 20 departamentos y certificación HQAI 2025 en Suramérica."
        path="/historia"
      />
      <Navbar />

      {/* Hero */}
      <section className="bg-halu-blue-dark text-primary-foreground py-16 md:py-24">
        <div className="container text-center max-w-3xl">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
            Nuestra Historia
          </h1>
          <p className="text-lg opacity-80">
            Sueños y Aspiraciones
          </p>
        </div>
      </section>

      {/* Contenido */}
      <main className="flex-1 container py-12 md:py-16 max-w-4xl space-y-8 text-foreground leading-relaxed">
        <p>
          La <strong>Fundación Halü Bienestar Humano</strong> es una organización colombiana, sin ánimo de lucro, que nace en el año <strong>2009</strong>, inspirada por las vidas de seres humanos comprometidos con la justicia social, la vida digna y la convivencia armónica entre todas las especies de la tierra. Con presencia en más de <strong>20 departamentos</strong>, Halü ha acompañado a miles de personas y comunidades en contextos de crisis, emergencias y desigualdades sociales.
        </p>

        <img
          src={historia1}
          alt="Trabajo de Halü con sistemas de filtración de agua en comunidades"
          className="w-full h-64 md:h-80 object-cover rounded-xl shadow-md"
        />

        <p>
          <strong>Como organización</strong>, nuestra apuesta está situada en el desarrollo de capacidades individuales y colectivas, en la transformación de realidades sociales, la inclusión de los saberes, la construcción de conocimientos, la preservación de las culturas en su diversidad étnica y el cuidado de la biodiversidad.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img
            src={historia2}
            alt="Espacio comunitario construido con la comunidad"
            className="w-full h-64 object-cover rounded-xl shadow-md"
          />
          <img
            src={historia3}
            alt="Jornada comunitaria con familias acompañadas por la Fundación"
            className="w-full h-64 object-cover rounded-xl shadow-md"
          />
        </div>

        <p>
          <strong>Desde su creación</strong>, la Fundación ha transitado por distintos lugares y contextos del país, lo que nos ha permitido, <strong>además de comprender</strong> la complejidad del país, las grandes brechas del desarrollo, las capacidades y saberes locales, los desafíos que implican responder a estándares de la cooperación desde estas realidades del sur global, <strong>consolidarnos como una organización</strong> con capacidad técnica, organizacional y operativa, con modelos flexibles, técnicos, administrativos y pedagógicos que promueven y vinculan a las comunidades en sus propios procesos de desarrollo.
        </p>

        {/* Recuadro HQAI */}
        <div className="rounded-xl border-2 border-secondary bg-secondary/10 p-6 md:p-8 mt-10">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <img
              src={hqaiLogo}
              alt="HQAI – Humanitarian Quality Assurance Initiative"
              className="w-32 md:w-40 shrink-0 object-contain"
            />
            <div>
              <h2 className="font-heading text-xl font-bold text-primary mb-2">
                Certificación HQAI 2025
              </h2>
              <p className="text-foreground leading-relaxed">
                En <strong>2025</strong> celebramos con agradecimiento y alegría la certificación emitida por <strong>HQAI</strong> (Iniciativa de Aseguramiento de Calidad Humanitaria) en la Norma Humanitaria y de Desarrollo, ubicando a la Fundación como una de las <strong>cuatro organizaciones humanitarias en Suramérica</strong> que por primera vez recibieron esta prestigiosa distinción.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Historia;
