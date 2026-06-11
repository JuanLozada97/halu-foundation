import { useEffect, useRef } from "react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import hqaiLogo from "@/assets/hqai-logo.png";
import historia1 from "@/assets/historia-1.webp";
import historia2 from "@/assets/historia-2.webp";
import historia3 from "@/assets/historia-3.webp";

const Historia = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = rootRef.current?.querySelectorAll<HTMLElement>(".hist-reveal");
    if (!items) return;

    if (reduce) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Sueños y Aspiraciones | Fundación Halü"
        description="Conoce la trayectoria de la Fundación Halü desde 2009: presencia en más de 20 departamentos y certificación HQAI 2025 en Suramérica."
        path="/historia"
      />
      <Navbar />

      <main ref={rootRef} className="flex-1 overflow-x-hidden">
        {/* HERO */}
        <header className="relative px-6 md:px-12 lg:px-24 pt-20 md:pt-28 pb-16 md:pb-24">
          <div
            aria-hidden
            className="absolute -top-12 -left-12 w-[28rem] h-[28rem] rounded-full opacity-25 blur-3xl pointer-events-none"
            style={{ background: "#FACC15" }}
          />
          <div className="relative max-w-6xl mx-auto">
            <h1
              className="hist-reveal hist-reveal-left font-heading text-5xl md:text-7xl lg:text-8xl font-extrabold text-[#0F2A5A] leading-[0.95] tracking-tight"
            >
              Sueños y
              <br />
              <span className="relative inline-block text-[#1E3A8A]">
                Aspiraciones
                <span
                  aria-hidden
                  className="absolute left-0 bottom-2 w-full h-3 md:h-4 -z-10 opacity-60"
                  style={{ background: "#FACC15" }}
                />
              </span>
            </h1>
          </div>
        </header>

        {/* BLOQUE 2009 — texto izquierda / imagen derecha */}
        <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="hist-reveal hist-reveal-left space-y-6">
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                La <strong className="font-semibold text-[#1E3A8A]">Fundación Halü Bienestar Humano</strong> es una organización colombiana, sin ánimo de lucro, que nace en el año <strong className="text-[#1E3A8A]">2009</strong>, inspirada por las vidas de seres humanos comprometidos con la justicia social, la vida digna y la convivencia armónica entre todas las especies de la tierra. Con presencia en más de <strong>20 departamentos</strong>, Halü ha acompañado a miles de personas y comunidades en contextos de crisis, emergencias y desigualdades sociales.
              </p>
              <div className="h-1 w-20 rounded-full" style={{ background: "#FACC15" }} />
            </div>

            <figure className="hist-reveal hist-reveal-right relative">
              <div
                aria-hidden
                className="absolute -top-6 -left-6 w-full h-[280px] md:h-[360px] border-2 rounded-2xl pointer-events-none"
                style={{ borderColor: "#1E3A8A" }}
              />
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl bg-slate-200 group">
                <img
                  src={historia1}
                  alt="Trabajo de Halü con sistemas de filtración de agua en comunidades"
                  className="w-full h-[280px] md:h-[360px] object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-10 -right-6 md:-right-10 text-[8rem] md:text-[12rem] font-extrabold font-heading leading-none select-none pointer-events-none -z-0"
                style={{ color: "rgba(30, 58, 138, 0.08)" }}
              >
                2009
              </div>
              <figcaption className="mt-6 text-sm md:text-base text-muted-foreground italic leading-relaxed border-l-2 pl-4" style={{ borderColor: "#FACC15" }}>
                <span className="font-semibold not-italic text-foreground">Agua segura para comunidades rurales.</span>{" "}
                La instalación de sistemas de filtración marcó uno de los primeros hitos de Halü, llevando acceso a agua potable a familias en territorios apartados y consolidando nuestro compromiso con el bienestar humano desde lo esencial.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* PULL-QUOTE band */}
        <section className="px-4 md:px-12 lg:px-24 py-12 md:py-20">
          <div
            className="hist-reveal relative max-w-6xl mx-auto rounded-[2.5rem] md:rounded-[4rem] py-16 md:py-24 px-8 md:px-16 overflow-hidden"
            style={{ background: "#0F2A5A" }}
          >
            <div
              aria-hidden
              className="absolute top-0 right-0 w-64 h-64 rounded-full -mr-32 -mt-32 opacity-30"
              style={{ background: "#1E3A8A" }}
            />
            <div className="relative max-w-4xl mx-auto">
              <div className="text-6xl md:text-7xl font-serif mb-6 opacity-60 leading-none" style={{ color: "#FACC15" }}>
                &ldquo;
              </div>
              <p className="font-heading text-2xl md:text-4xl font-bold text-white leading-snug">
                <strong className="font-extrabold">Como organización</strong>, nuestra apuesta está situada en el desarrollo de capacidades individuales y colectivas, en la transformación de realidades sociales, la inclusión de los saberes, la construcción de conocimientos, la preservación de las culturas en su diversidad étnica y el <span style={{ color: "#FACC15" }}>cuidado de la biodiversidad</span>.
              </p>
            </div>
          </div>
        </section>

        {/* GRID visual zig-zag inverso — imágenes izquierda / texto derecha */}
        <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="hist-reveal hist-reveal-left order-2 md:order-1 grid grid-cols-2 gap-4">
              <figure className="pt-12">
                <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white aspect-square bg-slate-200 group">
                  <img
                    src={historia2}
                    alt="Espacio comunitario construido con la comunidad"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-xs md:text-sm text-muted-foreground italic leading-relaxed border-l-2 pl-3" style={{ borderColor: "#FACC15" }}>
                  <span className="font-semibold not-italic text-foreground">Espacios construidos con la gente.</span>{" "}
                  Cada espacio comunitario levantado junto a las familias representa la apuesta de Halü por procesos participativos, donde las comunidades son protagonistas de su propio desarrollo.
                </figcaption>
              </figure>
              <figure>
                <div
                  className="rounded-2xl overflow-hidden shadow-xl border-4 aspect-square bg-slate-200 group"
                  style={{ borderColor: "#FACC15" }}
                >
                  <img
                    src={historia3}
                    alt="Jornada comunitaria con familias acompañadas por la Fundación"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <figcaption className="mt-3 text-xs md:text-sm text-muted-foreground italic leading-relaxed border-l-2 pl-3" style={{ borderColor: "#FACC15" }}>
                  <span className="font-semibold not-italic text-foreground">Jornadas que tejen confianza.</span>{" "}
                  Los encuentros con familias en los territorios han sido fundamentales para comprender realidades locales y construir relaciones de largo plazo basadas en el respeto y los saberes propios.
                </figcaption>
              </figure>
            </div>

            <div className="hist-reveal hist-reveal-right order-1 md:order-2 space-y-6">
              <p className="text-lg md:text-xl text-foreground leading-relaxed">
                <strong className="font-semibold text-[#1E3A8A]">Desde su creación</strong>, la Fundación ha transitado por distintos lugares y contextos del país, lo que nos ha permitido, <strong>además de comprender</strong> la complejidad del país, las grandes brechas del desarrollo, las capacidades y saberes locales, los desafíos que implican responder a estándares de la cooperación desde estas realidades del sur global, <strong className="text-[#1E3A8A]">consolidarnos como una organización</strong> con capacidad técnica, organizacional y operativa, con modelos flexibles, técnicos, administrativos y pedagógicos que promueven y vinculan a las comunidades en sus propios procesos de desarrollo.
              </p>
              <div className="h-1 w-20 rounded-full" style={{ background: "#FACC15" }} />
            </div>
          </div>
        </section>

        {/* HQAI 2025 card */}
        <section className="px-6 md:px-12 lg:px-24 py-12 md:py-20">
          <div
            className="hist-reveal relative max-w-5xl mx-auto bg-white border-2 rounded-3xl shadow-xl p-8 md:p-12 lg:p-16 overflow-hidden"
            style={{ borderColor: "#1E3A8A" }}
          >
            <div
              aria-hidden
              className="absolute top-0 right-0 h-full w-2 md:w-3"
              style={{ background: "#FACC15" }}
            />
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
              <div className="w-full md:w-1/3 flex flex-col items-center text-center">
                <div className="font-heading text-6xl md:text-7xl font-extrabold leading-none mb-3" style={{ color: "#0F2A5A" }}>
                  2025
                </div>
                <div
                  className="px-3 py-1 font-bold text-[10px] uppercase tracking-widest rounded"
                  style={{ background: "#FACC15", color: "#0F2A5A" }}
                >
                  Certificación HQAI
                </div>
              </div>

              <div className="w-full md:w-2/3">
                <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4" style={{ color: "#1E3A8A" }}>
                  Certificación HQAI 2025
                </h2>
                <p className="text-foreground leading-relaxed mb-6">
                  En <strong>2025</strong> celebramos con agradecimiento y alegría la certificación emitida por <strong>HQAI</strong> (Iniciativa de Aseguramiento de Calidad Humanitaria) en la Norma Humanitaria y de Desarrollo, ubicando a la Fundación como una de las <strong>cuatro organizaciones humanitarias en Suramérica</strong> que por primera vez recibieron esta prestigiosa distinción.
                </p>
                <div className="flex items-center gap-5">
                  <img
                    src={hqaiLogo}
                    alt="HQAI – Humanitarian Quality Assurance Initiative"
                    className="w-24 md:w-28 shrink-0 object-contain"
                  />
                  <div className="h-12 w-px bg-slate-200" />
                  <span className="text-xs md:text-sm font-semibold uppercase tracking-widest" style={{ color: "#1E3A8A" }}>
                    Norma Humanitaria y de Desarrollo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer accent bars */}
        <div className="px-6 md:px-12 lg:px-24 pb-16">
          <div className="hist-reveal max-w-6xl mx-auto flex gap-4">
            <div className="h-1.5 flex-1 rounded-full opacity-20" style={{ background: "#1E3A8A" }} />
            <div className="h-1.5 flex-1 rounded-full" style={{ background: "#FACC15" }} />
            <div className="h-1.5 flex-1 rounded-full opacity-20" style={{ background: "#0F2A5A" }} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Historia;
