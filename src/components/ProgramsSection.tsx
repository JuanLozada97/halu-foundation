import { GraduationCap, HeartPulse, Handshake } from "lucide-react";

const programs = [
  {
    icon: GraduationCap,
    title: "Educación",
    desc: "Programas de formación y acompañamiento escolar para niños, jóvenes y adultos en comunidades vulnerables.",
  },
  {
    icon: HeartPulse,
    title: "Salud y Bienestar",
    desc: "Jornadas de salud, apoyo psicosocial y promoción de hábitos saludables para mejorar la calidad de vida.",
  },
  {
    icon: Handshake,
    title: "Desarrollo Comunitario",
    desc: "Fortalecimiento de capacidades locales, emprendimiento y participación ciudadana para comunidades sostenibles.",
  },
];

const ProgramsSection = () => (
  <section id="programas" className="py-24 bg-halu-gray-light">
    <div className="container text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-halu-blue-dark">Nuestros Programas</h2>
      <p className="max-w-xl mx-auto mb-14 text-muted-foreground">
        Trabajamos en tres ejes fundamentales para generar impacto duradero.
      </p>
      <div className="grid md:grid-cols-3 gap-8">
        {programs.map((p) => (
          <div
            key={p.title}
            className="bg-background rounded-2xl p-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-14 h-14 rounded-full bg-halu-blue-light/20 flex items-center justify-center mx-auto mb-5">
              <p.icon size={28} className="text-primary" />
            </div>
            <h3 className="font-heading text-xl font-bold mb-3 text-halu-blue-dark">{p.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProgramsSection;
