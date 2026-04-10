const blocks = [
  {
    title: "Acompañamos vidas y territorios",
    text: "Desde 2009 caminamos junto a comunidades en más de 20 departamentos de Colombia. Estamos donde más se necesita: en territorios rurales, zonas de frontera y regiones afectadas por el conflicto, acompañando a miles de personas en su camino hacia una vida digna.",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80",
    alt: "Comunidad reunida en territorio rural",
  },
  {
    title: "Fortalecemos saberes locales",
    text: "Creemos que las respuestas están en las comunidades. Por eso trabajamos de la mano con líderes y lideresas, reconociendo la diversidad étnica y cultural, fortaleciendo capacidades propias y tejiendo redes que transforman realidades desde lo local.",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?w=800&q=80",
    alt: "Personas compartiendo conocimientos en comunidad",
  },
  {
    title: "Transformamos realidades juntos",
    text: "No llegamos con fórmulas predefinidas. Construimos con las personas modelos flexibles e inclusivos donde cada comunidad es protagonista de su propio cambio. Porque la transformación real nace del encuentro, la solidaridad y la acción colectiva.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80",
    alt: "Grupo de personas trabajando juntas por el cambio social",
  },
];

const AboutSection = () => (
  <section id="nosotros" className="bg-background">
    {/* Encabezado emocional */}
    <div className="py-24 md:py-32 text-center">
      <div className="container max-w-3xl">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary leading-tight">
          Creemos en el poder de las comunidades
        </h2>
        <div className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary" />
        <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed">
          Somos una fundación colombiana que acompaña a personas y territorios en su camino hacia una vida más justa. Trabajamos desde la cercanía, el respeto por los saberes locales y la convicción de que el cambio se construye en comunidad.
        </p>
      </div>
    </div>

    {/* Bloques narrativos alternados */}
    <div className="container max-w-6xl pb-24 md:pb-32 space-y-16 md:space-y-24">
      {blocks.map((block, i) => (
        <div
          key={i}
          className={`flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-10 md:gap-16`}
        >
          {/* Imagen con forma orgánica */}
          <div className="relative w-full md:w-1/2 flex-shrink-0">
            <div className="absolute -inset-4 rounded-[2rem] bg-secondary/15 -z-10 rotate-2" />
            <img
              src={block.image}
              alt={block.alt}
              className="w-full aspect-[4/3] object-cover rounded-2xl"
              loading="lazy"
            />
          </div>

          {/* Texto */}
          <div className="w-full md:w-1/2 space-y-4">
            <h3 className="font-heading text-2xl md:text-3xl font-bold text-primary">
              {block.title}
            </h3>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
              {block.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default AboutSection;
