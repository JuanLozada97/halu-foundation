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

const PartnersStrip = () => (
  <section className="bg-background border-b border-border py-6">
    <div className="container px-4">
      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {partners.map((p) => (
          <a
            key={p.name}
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
        ))}
      </div>
    </div>
  </section>
);

export default PartnersStrip;
