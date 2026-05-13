import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Target, Eye } from "lucide-react";

import comunidadPiedra from "@/assets/comunidad-piedra-tonina.jpg";
import ninasTresAbril from "@/assets/ninas-tres-de-abril.jpg";
import proyectos002 from "@/assets/proyectos_002.jpg";
import banner007 from "@/assets/Banner_007-2.jpg";
import bannerHero from "@/assets/banner-hero.jpg";
import bannerHome from "@/assets/banner-home.jpg";
import mujerFiltroGuajira from "@/assets/mujer-filtro-guajira.jpg";
import yonnaGuajira from "@/assets/yonna-guajira.jpg";

const collage = [
  { src: comunidadPiedra, alt: "Comunidad Piedra Tonina, Vichada" },
  { src: mujerFiltroGuajira, alt: "Mujer y filtro de agua en La Guajira" },
  { src: ninasTresAbril, alt: "Niñas en Tres de Abril" },
  { src: proyectos002, alt: "Equipo de la Fundación en territorio" },
  { src: yonnaGuajira, alt: "Danza tradicional Yonna en La Guajira" },
  { src: bannerHero, alt: "Niños y niñas acompañados por la Fundación" },
  { src: bannerHome, alt: "Paisajes donde trabaja la Fundación" },
];

const MisionVision = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <Navbar />

    <main className="flex-1">
      {/* Encabezado */}
      <section className="py-20 md:py-24 text-center bg-gradient-to-b from-primary/5 to-background">
        <div className="container max-w-3xl">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary leading-tight">
            Misión y Visión
          </h1>
          <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Lo que nos mueve y hacia dónde caminamos como Fundación Halü.
          </p>
        </div>
      </section>

      {/* Misión + Visión en la misma pantalla */}
      <section className="container max-w-6xl py-16 md:py-20 grid md:grid-cols-2 gap-8 md:gap-10">
        {/* Misión */}
        <article className="rounded-3xl bg-card border border-border shadow-sm p-8 md:p-10 flex flex-col gap-5">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Target className="text-primary" size={26} />
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary">Nuestra Misión</h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
            Acompañar a personas y comunidades en su camino hacia el bienestar humano,
            promoviendo el acceso a salud, agua segura, educación y desarrollo comunitario,
            desde el respeto por los saberes locales y la diversidad étnica y cultural de
            los territorios donde trabajamos.
          </p>
        </article>

        {/* Visión */}
        <article className="rounded-3xl bg-primary text-primary-foreground shadow-md p-8 md:p-10 flex flex-col gap-5">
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
      </section>

      {/* Collage de territorios y equipos */}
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

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {collage.map((img, i) => (
              <div
                key={i}
                className={`relative overflow-hidden rounded-2xl shadow-sm group ${
                  i === 0 ? "col-span-2 md:col-span-2 md:row-span-2" : ""
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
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

export default MisionVision;
