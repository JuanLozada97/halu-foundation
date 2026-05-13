import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye } from "lucide-react";

import comunidadPiedra from "@/assets/comunidad-piedra-tonina.jpg";
import ninasTresAbril from "@/assets/ninas-tres-de-abril.jpg";
import proyectos002 from "@/assets/proyectos_002.jpg";
import bannerHero from "@/assets/banner-hero.jpg";
import mujerFiltroGuajira from "@/assets/mujer-filtro-guajira.jpg";
import yonnaGuajira from "@/assets/yonna-guajira.jpg";

gsap.registerPlugin(ScrollTrigger);

const collage = [
  { src: comunidadPiedra, alt: "Comunidad Piedra Tonina, Vichada" },
  { src: mujerFiltroGuajira, alt: "Mujer y filtro de agua en La Guajira" },
  { src: ninasTresAbril, alt: "Niñas en Tres de Abril" },
  { src: proyectos002, alt: "Equipo de la Fundación en territorio" },
  { src: yonnaGuajira, alt: "Danza tradicional Yonna en La Guajira" },
  { src: bannerHero, alt: "Niños y niñas acompañados por la Fundación" },
];

const MisionVision = () => {
  const cardsRef = useRef<HTMLElement>(null);
  const collageRef = useRef<HTMLDivElement>(null);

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
        scrollTrigger: { trigger: cardsRef.current, start: "top 80%" },
      });

      // Collage stagger
      gsap.from(".mv-collage-item", {
        opacity: 0,
        y: 30,
        scale: 0.96,
        duration: 0.7,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: collageRef.current, start: "top 80%" },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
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
              Misión y Visión
            </h1>
            <div
              className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary animate-fade-in-up"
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
          className="relative overflow-hidden py-16 md:py-20"
        >
          <div
            aria-hidden
            className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full -z-10 opacity-25"
            style={{
              background: "hsl(var(--halu-blue) / 0.35)",
              filter: "blur(120px)",
              animation: "blob-float 28s ease-in-out infinite",
            }}
          />

          <div className="container max-w-6xl grid md:grid-cols-2 gap-8 md:gap-10">
            {/* Misión */}
            <article className="mv-card rounded-3xl bg-card/80 backdrop-blur-sm border border-border shadow-sm hover:shadow-lg transition-shadow duration-500 p-8 md:p-10 flex flex-col gap-5">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                <Target className="text-primary" size={26} />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                Nuestra Misión
              </h2>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Acompañar a personas y comunidades en su camino hacia el bienestar humano,
                promoviendo el acceso a salud, agua segura, educación y desarrollo
                comunitario, desde el respeto por los saberes locales y la diversidad
                étnica y cultural de los territorios donde trabajamos.
              </p>
            </article>

            {/* Visión */}
            <article className="mv-card rounded-3xl bg-primary text-primary-foreground shadow-md hover:shadow-xl transition-shadow duration-500 p-8 md:p-10 flex flex-col gap-5">
              <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center">
                <Eye className="text-secondary" size={26} />
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Nuestra Visión</h2>
              <p className="text-base md:text-lg leading-relaxed opacity-90">
                {/* TODO: Reemplazar con la definición del Cuaderno 2025 de ECHO */}
                Soñamos con comunidades fortalecidas, autónomas y resilientes, donde cada
                persona pueda ejercer plenamente sus derechos y construir, junto a otras,
                una vida digna y en paz con su territorio.
              </p>
            </article>
          </div>
        </section>

        {/* Collage */}
        <section className="bg-muted/30 py-20 md:py-24">
          <div className="container max-w-6xl">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">
                Donde caminamos, donde acompañamos
              </h2>
              <p className="mt-3 text-muted-foreground">
                Paisajes, equipos y comunidades de los territorios donde la Fundación Halü
                hace presencia.
              </p>
            </div>

            <div
              ref={collageRef}
              className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4"
            >
              {collage.map((img, i) => (
                <div
                  key={i}
                  className={`mv-collage-item relative overflow-hidden rounded-2xl shadow-sm group ${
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
