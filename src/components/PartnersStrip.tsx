import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

const VISIBLE = 3;
const INTERVAL_MS = 3500;

const PartnerItem = ({ p }: { p: (typeof partners)[number] }) => (
  <a
    href={p.href}
    title={p.name}
    className="group flex items-center justify-center transition-transform duration-300 ease-out hover:-translate-y-1 hover:scale-110"
  >
    {p.logo ? (
      <img
        src={p.logo}
        alt={p.name}
        className="h-10 md:h-14 w-auto object-contain transition-all duration-300 group-hover:drop-shadow-[0_6px_12px_hsl(var(--halu-blue)/0.35)]"
      />
    ) : (
      <span className="font-heading font-bold text-sm md:text-base text-muted-foreground group-hover:text-primary transition-colors px-3 py-2 border border-border rounded-md group-hover:border-primary">
        {p.name}
      </span>
    )}
  </a>
);

const PartnersStrip = () => {
  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (paused) return;
    const id = setInterval(() => {
      setStart((s) => (s + 1) % partners.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused]);

  const visible = Array.from({ length: VISIBLE }, (_, i) => {
    const idx = (start + i) % partners.length;
    return { ...partners[idx], slot: i };
  });

  return (
    <section className="bg-background border-b border-border py-6">
      <div
        className="container px-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10 items-center"
          aria-live="polite"
        >
          {visible.map((p) => (
            <div
              key={p.slot}
              className="relative h-16 flex items-center justify-center overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={p.name}
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <PartnerItem p={p} />
                </motion.div>
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersStrip;
