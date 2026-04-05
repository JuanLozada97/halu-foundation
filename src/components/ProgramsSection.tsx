import emergenciasImg from "@/assets/programs/emergencias.jpg";
import culturasImg from "@/assets/programs/culturas.jpg";
import envejecimientoImg from "@/assets/programs/envejecimiento.jpg";
import conocimientoImg from "@/assets/programs/conocimiento.jpg";
import ayudaImg from "@/assets/programs/ayuda-humanitaria.jpg";

const programs = [
  {
    image: emergenciasImg,
    title: "Respuesta Rápida a Emergencias",
    desc: "Activación inmediata ante desastres naturales y crisis humanitarias, brindando asistencia vital a las comunidades más afectadas.",
  },
  {
    image: culturasImg,
    title: "Culturas, Desarrollo y Paz",
    desc: "Promoción del diálogo intercultural, la convivencia pacífica y el desarrollo comunitario a través del arte, la educación y la participación social.",
  },
  {
    image: envejecimientoImg,
    title: "Envejecimiento Digno",
    desc: "Acompañamiento integral a personas mayores para garantizar una vejez con dignidad, bienestar y participación activa en la sociedad.",
  },
  {
    image: conocimientoImg,
    title: "Gestión del Conocimiento",
    desc: "Sistematización de experiencias, investigación aplicada y formación continua para fortalecer el impacto de nuestras intervenciones.",
  },
  {
    image: ayudaImg,
    title: "Respuesta Localizada de la Ayuda Humanitaria",
    desc: "Fortalecimiento de capacidades locales para liderar la respuesta humanitaria desde las comunidades, con enfoque territorial y participativo.",
  },
];

const ProgramsSection = () => (
  <section id="programas" className="py-24 bg-halu-gray-light">
    <div className="container text-center">
      <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4 text-halu-blue-dark">
        Nuestros Programas
      </h2>
      <p className="max-w-xl mx-auto mb-14 text-muted-foreground">
        Trabajamos en cinco ejes fundamentales para generar impacto duradero en las comunidades más vulnerables.
      </p>

      {/* First row: 3 cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {programs.slice(0, 3).map((p) => (
          <ProgramCard key={p.title} program={p} />
        ))}
      </div>

      {/* Second row: 2 cards centered */}
      <div className="grid md:grid-cols-2 gap-8 max-w-[720px] mx-auto">
        {programs.slice(3).map((p) => (
          <ProgramCard key={p.title} program={p} />
        ))}
      </div>
    </div>
  </section>
);

const ProgramCard = ({ program }: { program: (typeof programs)[number] }) => (
  <div className="bg-background rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden group">
    <div className="aspect-[16/9] overflow-hidden">
      <img
        src={program.image}
        alt={program.title}
        loading="lazy"
        width={800}
        height={512}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
    </div>
    <div className="p-6">
      <h3 className="font-heading text-lg font-bold mb-2 text-halu-blue-dark">
        {program.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed">
        {program.desc}
      </p>
    </div>
  </div>
);

export default ProgramsSection;
