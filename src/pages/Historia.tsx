import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Award } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hqaiLogo from "@/assets/hqai-logo.png";
import historia1 from "@/assets/historia-1.webp";
import historia2 from "@/assets/historia-2.webp";
import historia3 from "@/assets/historia-3.webp";

gsap.registerPlugin(ScrollTrigger);

const Historia = () => {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.from(".hist-block", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: mainRef.current, start: "top 80%" },
      });
      gsap.from(".hist-hqai", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: ".hist-hqai", start: "top 85%" },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Sueños y Aspiraciones | Fundación Halü"
        description="Conoce la trayectoria de la Fundación Halü desde 2009: presencia en más de 20 departamentos y certificación HQAI 2025 en Suramérica."
        path="/historia"
      />
      <Navbar />

      {/* Hero animado */}
      <section className="relative overflow-hidden py-24 md:py-32 text-center">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(120deg, hsl(var(--halu-blue-light) / 0.35), hsl(var(--background)) 40%, hsl(var(--halu-blue) / 0.18))",
            backgroundSize: "200% 200%",
            animation: "gradient-shift 18s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden
          className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full -z-10 opacity-50"
          style={{
            background: "hsl(var(--halu-blue) / 0.45)",
            filter: "blur(90px)",
            animation: "blob-float 22s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden
          className="absolute -bottom-32 -right-20 w-[380px] h-[380px] rounded-full -z-10 opacity-40"
          style={{
            background: "hsl(var(--halu-yellow) / 0.5)",
            filter: "blur(100px)",
            animation: "blob-float 26s ease-in-out infinite reverse",
          }}
        />

        <div className="container max-w-3xl relative">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight animate-fade-in-up">
            Sueños y Aspiraciones
          </h1>
          <div
            className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary animate-fade-in-up"
            style={{ animationDelay: "0.15s" }}
          />
          <p
            className="mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Sueños y Aspiraciones
          </p>
        </div>
      </section>

      {/* Contenido */}
      <main
        ref={mainRef}
        className="flex-1 container py-12 md:py-16 max-w-4xl space-y-8 text-foreground leading-relaxed"
      >
        <p className="hist-block">
          La <strong>Fundación Halü Bienestar Humano</strong> es una organización colombiana, sin ánimo de lucro, que nace en el año <strong>2009</strong>, inspirada por las vidas de seres humanos comprometidos con la justicia social, la vida digna y la convivencia armónica entre todas las especies de la tierra. Con presencia en más de <strong>20 departamentos</strong>, Halü ha acompañado a miles de personas y comunidades en contextos de crisis, emergencias y desigualdades sociales.
        </p>

        <figure className="hist-block">
          <div className="group overflow-hidden rounded-xl shadow-md">
            <img
              src={historia1}
              alt="Trabajo de Halü con sistemas de filtración de agua en comunidades"
              className="w-full h-64 md:h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
          </div>
          <figcaption className="mt-3 text-sm md:text-base text-muted-foreground italic leading-relaxed border-l-2 border-secondary pl-4">
            <span className="font-semibold not-italic text-foreground">Agua segura para comunidades rurales.</span>{" "}
            La instalación de sistemas de filtración marcó uno de los primeros hitos de Halü, llevando acceso a agua potable a familias en territorios apartados y consolidando nuestro compromiso con el bienestar humano desde lo esencial.
          </figcaption>
        </figure>

        <p className="hist-block">
          <strong>Como organización</strong>, nuestra apuesta está situada en el desarrollo de capacidades individuales y colectivas, en la transformación de realidades sociales, la inclusión de los saberes, la construcción de conocimientos, la preservación de las culturas en su diversidad étnica y el cuidado de la biodiversidad.
        </p>

        <div className="hist-block grid grid-cols-1 md:grid-cols-2 gap-6">
          <figure>
            <div className="group overflow-hidden rounded-xl shadow-md">
              <img
                src={historia2}
                alt="Espacio comunitario construido con la comunidad"
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground italic leading-relaxed border-l-2 border-secondary pl-4">
              <span className="font-semibold not-italic text-foreground">Espacios construidos con la gente.</span>{" "}
              Cada espacio comunitario levantado junto a las familias representa la apuesta de Halü por procesos participativos, donde las comunidades son protagonistas de su propio desarrollo.
            </figcaption>
          </figure>
          <figure>
            <div className="group overflow-hidden rounded-xl shadow-md">
              <img
                src={historia3}
                alt="Jornada comunitaria con familias acompañadas por la Fundación"
                className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground italic leading-relaxed border-l-2 border-secondary pl-4">
              <span className="font-semibold not-italic text-foreground">Jornadas que tejen confianza.</span>{" "}
              Los encuentros con familias en los territorios han sido fundamentales para comprender realidades locales y construir relaciones de largo plazo basadas en el respeto y los saberes propios.
            </figcaption>
          </figure>
        </div>

        <p className="hist-block">
          <strong>Desde su creación</strong>, la Fundación ha transitado por distintos lugares y contextos del país, lo que nos ha permitido, <strong>además de comprender</strong> la complejidad del país, las grandes brechas del desarrollo, las capacidades y saberes locales, los desafíos que implican responder a estándares de la cooperación desde estas realidades del sur global, <strong>consolidarnos como una organización</strong> con capacidad técnica, organizacional y operativa, con modelos flexibles, técnicos, administrativos y pedagógicos que promueven y vinculan a las comunidades en sus propios procesos de desarrollo.
        </p>

        {/* Recuadro HQAI */}
        <div className="hist-hqai rounded-xl border-2 border-secondary bg-secondary/10 p-6 md:p-8 mt-10 transition-shadow duration-500 hover:shadow-lg">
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
