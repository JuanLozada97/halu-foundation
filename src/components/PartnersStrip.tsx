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
    className="group flex items-center justify-center shrink-0 w-48 md:w-56 h-16 transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-110"
  >
    {p.logo ? (
      <img
        src={p.logo}
        alt={p.name}
        className="h-10 md:h-14 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_6px_12px_hsl(var(--halu-blue)/0.35)]"
      />
    ) : (
      <span className="font-heading font-bold text-sm md:text-base text-muted-foreground group-hover:text-primary transition-colors px-3 py-2 border border-border rounded-md group-hover:border-primary text-center">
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
    <section className="bg-background border-b border-border py-6" aria-label="Cooperantes">
      <div className="container px-4">
        <div
          className="overflow-hidden"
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
            <div className="flex justify-center gap-12">
              {partners.slice(0, 3).map((p) => (
                <PartnerItem key={p.name} p={p} />
              ))}
            </div>
          ) : (
            <motion.div className="flex gap-12 w-max" animate={controls}>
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
