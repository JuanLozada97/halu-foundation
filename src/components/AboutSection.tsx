import logo from "@/assets/logo.png";

const AboutSection = () => (
  <section id="nosotros" className="py-24 bg-halu-gray-light">
    <div className="container grid md:grid-cols-2 gap-12 items-center">
      <div className="flex justify-center">
        <div className="w-56 h-56 rounded-full bg-background flex items-center justify-center shadow-lg">
          <img src={logo} alt="Símbolo Halü" className="w-40 h-40 object-contain" />
        </div>
      </div>
      <div>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-halu-blue-dark mb-4">
          ¿Por qué Halü?
        </h2>
        <p className="text-foreground leading-relaxed mb-4">
          <strong className="text-halu-blue-dark">Halü</strong> proviene del Reiki y simboliza la armonía, el bienestar y la conexión entre las personas y su entorno. La Fundación Halü nació con el propósito de generar impacto social positivo a través de programas de educación, salud y desarrollo comunitario.
        </p>
        <p className="leading-relaxed mb-6 text-secondary-foreground">
          Creemos que cada persona merece oportunidades para alcanzar su máximo potencial. Trabajamos con comunidades vulnerables para construir un futuro más justo e inclusivo.
        </p>
        <a
          href="#impacto"
          className="inline-block border-2 border-primary text-primary font-semibold px-6 py-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition"
        >
          Leer más
        </a>
      </div>
    </div>
  </section>
);

export default AboutSection;
