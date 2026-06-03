import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap, MapPin, Sparkles, Heart, Leaf, Hammer } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import equipoImg from "@/assets/equipo-diversidad.png";

gsap.registerPlugin(ScrollTrigger);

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
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.from(".eq-block", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: { trigger: mainRef.current, start: "top 80%" },
      });
      gsap.from(".eq-img", {
        opacity: 0,
        y: 30,
        scale: 0.96,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: { trigger: ".eq-img", start: "top 85%" },
      });
      gsap.from(".eq-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ".eq-caract", start: "top 80%" },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-halu-gray-light">
      <SEO
        title="Nuestro Equipo | Fundación Halü"
        description="Conoce al equipo de la Fundación Halü: profesionales y comunidades con saberes diversos desde más de 25 territorios de Colombia."
        path="/nuestro-equipo"
      />
      <Navbar />

      {/* Hero animado */}
      <section className="relative overflow-hidden py-24 md:py-32 text-center">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(120deg, hsl(var(--halu-blue-light) / 0.45), hsl(var(--background)) 40%, hsl(var(--halu-blue) / 0.22))",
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
            Nuestro Equipo
          </h1>
          <div
            className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary animate-fade-in-up"
            style={{ animationDelay: "0.15s" }}
          />
          <p
            className="mt-6 text-lg md:text-xl font-medium text-halu-gray-dark leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Diversidad, saberes y territorio.
          </p>
        </div>
      </section>

      {/* Divider sutil */}
      <div
        aria-hidden
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, hsl(var(--border)), transparent)",
        }}
      />

      <main
        ref={mainRef}
        className="flex-1 container py-12 md:py-20 max-w-6xl space-y-16 md:space-y-24"
      >
        {/* Texto introductorio */}
        <section className="eq-block max-w-3xl mx-auto">
          <article className="relative bg-card border border-border rounded-3xl shadow-sm p-8 md:p-12 text-center overflow-hidden">
            <div
              aria-hidden
              className="absolute top-0 left-0 right-0 h-1.5 bg-secondary"
            />
            <p className="text-lg md:text-xl font-medium text-foreground leading-relaxed">
              A lo largo de nuestra historia, nuestros equipos proceden de distintas partes del país,
              que se caracterizan por la diversidad de saberes técnicos, profesionales con experiencias
              de vida tejidas en los territorios.
            </p>
          </article>
        </section>

        {/* Imagen de equipo */}
        <section>
          <div className="mx-auto w-full max-w-4xl rounded-[2rem] p-3 md:p-5 bg-gradient-to-br from-halu-blue-light/40 via-background to-halu-yellow/25">
            <div className="eq-img group overflow-hidden rounded-3xl ring-1 ring-border shadow-lg">
              <img
                src={equipoImg}
                alt="Manos en círculo rodeadas de personas diversas de Colombia"
                className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                width={1024}
                height={1024}
                loading="lazy"
              />
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
};

export default NuestroEquipo;
