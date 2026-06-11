import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye } from "lucide-react";

import collage1 from "@/assets/mision-vision/collage-1.jpg";
import collage2 from "@/assets/mision-vision/collage-2.jpg";
import collage3 from "@/assets/mision-vision/collage-3.jpg";
import collage4 from "@/assets/mision-vision/collage-4.jpg";
import collage5 from "@/assets/mision-vision/collage-5.jpg";
import collage6 from "@/assets/mision-vision/collage-6.jpg";

gsap.registerPlugin(ScrollTrigger);

const collage = [
  { src: collage1, alt: "Joven Wayuu con pintura facial tradicional en La Guajira" },
  { src: collage2, alt: "Niñas y niños agradecen a la Fundación Halü" },
  { src: collage3, alt: "Jornada comunitaria de limpieza con el equipo Halü" },
  { src: collage4, alt: "Abrazo entre jóvenes en actividad comunitaria" },
  { src: collage5, alt: "Taller de medicina tradicional con mujeres Wayuu" },
  { src: collage6, alt: "Jornada de salud y bienestar en comunidad Wayuu" },
];

const MisionVision = () => {
  const cardsRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [canAnimate, setCanAnimate] = useState(false);

  useEffect(() => {
    const update = () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      setCanAnimate(!reduce && isDesktop);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const shouldShift = canAnimate && isHovered;
  const misionTransform = shouldShift ? "translateX(calc(100% + 2.5rem))" : "translateX(0)";
  const visionTransform = shouldShift ? "translateX(calc(-100% - 2.5rem))" : "translateX(0)";

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      // Tarjetas Misión / Visión
      gsap.from(".mv-card", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.18,
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      });

      // Collage stagger (sin opacity para evitar quedar oculto si el trigger no dispara)
      gsap.from(".mv-collage-item", {
        y: 30,
        scale: 0.96,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: collageRef.current,
          start: "top 95%",
          toggleActions: "play none none none",
        },
      });

    });

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 100);


    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };

  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-halu-blue-light/15 via-background to-halu-blue-light/10">

      <SEO
        title="Misión y Visión | Fundación Halü"
        description="Misión y visión de la Fundación Halü: promover el bienestar humano, la dignidad y el desarrollo comunitario con enfoque intercultural en Colombia."
        path="/mision-vision"
      />
      <Navbar />

      <main className="flex-1">
        {/* Encabezado con gradiente animado + blobs */}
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
          {/* Blobs */}
          <div
            aria-hidden
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full -z-10 opacity-65"
            style={{
              background: "hsl(var(--halu-blue) / 0.45)",
              filter: "blur(90px)",
              animation: "blob-float 22s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-32 -right-20 w-[380px] h-[380px] rounded-full -z-10 opacity-55"
            style={{
              background: "hsl(var(--halu-yellow) / 0.5)",
              filter: "blur(100px)",
              animation: "blob-float 26s ease-in-out infinite reverse",
            }}
          />
          <div
            aria-hidden
            className="absolute top-1/3 right-10 w-[220px] h-[220px] rounded-full -z-10 opacity-50"
            style={{
              background: "hsl(var(--halu-orange) / 0.35)",
              filter: "blur(80px)",
              animation: "blob-float 20s ease-in-out infinite",
            }}
          />

          <div className="container max-w-3xl relative">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight animate-fade-in-up">
              Misión y Visión
            </h1>
            <div
              className="mx-auto mt-4 w-20 h-1.5 rounded-full bg-secondary animate-fade-in-up"
              style={{ animationDelay: "0.15s" }}
            />

            <p
              className="mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Lo que nos mueve y hacia dónde caminamos como Fundación Halü.
            </p>
          </div>
        </section>

        {/* Misión + Visión */}
        <section
          ref={cardsRef}
          className="relative overflow-hidden py-16 md:py-20 bg-halu-blue-light/20"
        >
          <div
            aria-hidden
            className="absolute inset-0 -z-10 opacity-[0.05]"
            style={{
              backgroundImage:
                "radial-gradient(hsl(var(--halu-blue-dark)) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />
          <div
            aria-hidden
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full -z-10 opacity-25"
            style={{
              background: "hsl(var(--halu-blue) / 0.35)",
              filter: "blur(120px)",
              animation: "blob-float 28s ease-in-out infinite",
            }}
          />

          <div
            className="container max-w-6xl grid md:grid-cols-2 gap-8 md:gap-10"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Misión */}
            <article
              className="mv-card relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all duration-700 ease-in-out p-8 md:p-10 flex flex-col gap-5 will-change-transform bg-[#01359d] text-white ring-1 ring-white/15"
              style={{ transform: misionTransform }}
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 h-1.5 w-full bg-halu-yellow"
              />
              <span
                aria-hidden
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-halu-yellow/20 blur-2xl"
              />
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
                <Target className="text-white" size={26} />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-white">
                Nuestra Misión
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-white">
                En la Fundación Halü Bienestar Humano gestionamos alternativas de
                respuesta humanitaria y superación de las crisis de personas y
                comunidades, con acciones colectivas, participativas y de
                intercambio de saberes, que contribuyen a recuperar y mejorar las
                condiciones de vida digna, desarrollar capacidades, fortalecer
                organizaciones de base y proteger el planeta.
              </p>
            </article>

            {/* Visión */}
            <article
              className="mv-card relative overflow-hidden rounded-3xl shadow-md hover:shadow-xl transition-all duration-700 ease-in-out p-8 md:p-10 flex flex-col gap-5 will-change-transform bg-gradient-to-br from-white to-halu-blue-light/40 border-2 border-[#01359d]/15 text-[#01359d]"
              style={{ transform: visionTransform }}
            >
              <span
                aria-hidden
                className="absolute top-0 left-0 h-1.5 w-full bg-halu-orange"
              />
              <span
                aria-hidden
                className="absolute -bottom-12 -left-10 w-32 h-32 rounded-full bg-halu-blue/15 blur-2xl"
              />
              <div className="w-14 h-14 rounded-2xl bg-[#01359d] flex items-center justify-center">
                <Eye className="text-white" size={26} />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#01359d]">Nuestra Visión</h2>
              <p className="text-base md:text-lg leading-relaxed text-[#01359d]/90 font-medium">
                En 2027 la Fundación Halü Bienestar Humano será reconocida a nivel
                nacional e internacional por su liderazgo, innovación y
                excelencia en el desarrollo y fortalecimiento de capacidades
                comunitarias para la superación, recuperación y autogestión en
                situaciones de crisis. Será referente en el accionar colectivo,
                participativo, incluyente y solidario que conecta las
                capacidades comunitarias con las ayudas del mundo hacia el logro
                de los ODS y el bienestar humano.
              </p>
            </article>
          </div>
        </section>


        {/* Collage */}
        <section className="relative overflow-hidden bg-[#01359d] py-20 md:py-24">
          <div
            aria-hidden
            className="absolute -top-32 -left-20 w-[420px] h-[420px] rounded-full opacity-30"
            style={{
              background: "hsl(var(--halu-yellow) / 0.55)",
              filter: "blur(110px)",
              animation: "blob-float 24s ease-in-out infinite",
            }}
          />
          <div
            aria-hidden
            className="absolute -bottom-32 -right-20 w-[420px] h-[420px] rounded-full opacity-30"
            style={{
              background: "hsl(var(--halu-blue-light) / 0.6)",
              filter: "blur(110px)",
              animation: "blob-float 28s ease-in-out infinite reverse",
            }}
          />
          <div className="container max-w-6xl relative">

            <div
              ref={collageRef}
              className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
            >
              {collage.map((img, i) => (
                <div
                  key={i}
                  className={`mv-collage-item relative overflow-hidden rounded-2xl shadow-lg ring-2 ring-white/20 hover:ring-halu-yellow transition-all group ${
                    i === 0 ? "col-span-2 md:col-span-2 md:row-span-2" : ""
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      i === 0 ? "h-64 md:h-full" : "h-40 md:h-56"
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default MisionVision;
