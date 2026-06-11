import { useEffect, useState } from "react";
import { motion, useAnimationControls } from "framer-motion";
import logoHqai from "@/assets/logo-hqai.png";
import logoNear from "@/assets/logo-near.png";
import logoForoOng from "@/assets/logo-foro-ong.jpg";
import logoRedSaludPaz from "@/assets/logo-red-salud-paz.png";

const partners = [
  { name: "HQAI", logo: logoHqai, href: "#cooperantes-hqai" },
  { name: "NEAR", logo: logoNear, href: "#cooperantes-near" },
  { name: "Foro ONG Humanitarias Colombia", logo: logoForoOng, href: "#cooperantes-foro-ong" },
  { name: "Red SaludPaz", logo: logoRedSaludPaz, href: "#cooperantes-red-salud-paz" },
  { name: "PAHNAL", logo: null, href: "#cooperantes-pahnal" },
  { name: "Observatorio", logo: null, href: "#cooperantes-observatorio" },
];

const DURATION = 35; // seconds per full loop

const PartnerItem = ({ p }: { p: (typeof partners)[number] }) => (
  <a
    href={p.href}
    title={p.name}
    className="group flex items-center justify-center shrink-0 w-56 md:w-72 h-28 md:h-32 rounded-2xl bg-white/70 backdrop-blur border border-border/60 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-primary/40"
  >
    {p.logo ? (
      <img
        src={p.logo}
        alt={p.name}
        className="h-16 md:h-20 w-auto object-contain grayscale opacity-80 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:drop-shadow-[0_6px_12px_hsl(var(--halu-blue)/0.35)]"
      />
    ) : (
      <span className="font-heading font-bold text-base md:text-lg text-muted-foreground transition-colors px-4 py-2 border border-primary/30 bg-primary/5 rounded-md group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary text-center">
        {p.name}
      </span>
    )}
  </a>
);

const PartnersStrip = () => {
  const controls = useAnimationControls();
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(prefersReduced);
    if (prefersReduced) return;
    controls.start({
      x: ["0%", "-50%"],
      transition: { duration: DURATION, ease: "linear", repeat: Infinity },
    });
  }, [controls]);

  const handleEnter = () => {
    if (reduced) return;
    controls.stop();
  };

  const handleLeave = () => {
    if (reduced) return;
    controls.start({
      x: ["0%", "-50%"],
      transition: { duration: DURATION, ease: "linear", repeat: Infinity },
    });
  };

  const loop = [...partners, ...partners];

  return (
    <section
      className="relative overflow-hidden bg-gradient-to-b from-background via-primary/5 to-background border-b border-border py-16 md:py-20"
      aria-label="Cooperantes"
    >
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-16 -left-16 w-72 h-72 rounded-full bg-primary/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-72 h-72 rounded-full bg-halu-yellow/20 blur-3xl" aria-hidden="true" />

      <div className="container px-4 relative">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/60" aria-hidden="true" />
            <span className="font-heading text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-primary">
              Aliados y cooperantes
            </span>
            <span className="h-px w-10 bg-primary/60" aria-hidden="true" />
          </div>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-halu-dark-blue">
            Trabajamos de la mano con
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-halu-yellow" aria-hidden="true" />
        </div>

        {/* Carousel */}
        <div
          className="overflow-hidden mt-10 md:mt-12"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          }}
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
        >
          {reduced ? (
            <div className="flex flex-wrap justify-center gap-10">
              {partners.map((p) => (
                <PartnerItem key={p.name} p={p} />
              ))}
            </div>
          ) : (
            <motion.div className="flex gap-10 md:gap-16 w-max" animate={controls}>
              {loop.map((p, i) => (
                <PartnerItem key={`${p.name}-${i}`} p={p} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PartnersStrip;
