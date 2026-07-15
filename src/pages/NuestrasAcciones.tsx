import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Image as ImageIcon, Sparkles } from "lucide-react";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EnfoquesInteractivo from "@/components/nuestras-acciones/EnfoquesInteractivo";
import AreasProgramaticasInteractivo from "@/components/nuestras-acciones/AreasProgramaticasInteractivo";
import AreasProgramaticasDiagram from "@/components/nuestras-acciones/AreasProgramaticasDiagram";

gsap.registerPlugin(ScrollTrigger);


const subSections = [
  { id: "horizonte", n: "01", label: "Horizonte ético" },
  { id: "pedagogico", n: "02", label: "Enfoque pedagógico" },
  { id: "areas", n: "03", label: "Áreas programáticas" },
  { id: "lineas", n: "04", label: "Líneas estratégicas" },
  { id: "participacion", n: "05", label: "Participación e incidencia" },
];

const areasTextos = [
  {
    titulo: "Culturas, Desarrollo y Paz",
    texto:
      "La diversidad étnica y cultural que caracteriza a nuestro país constituye la base primordial de su desarrollo; la preservación de las culturas, los saberes y tradiciones en diálogo con los avances científicos y tecnológicos del mundo en un contexto global, exigen actuaciones cada vez más conscientes del potencial que representan las capacidades locales en la transformación de los vínculos, las relaciones sociales y las interacciones con los ecosistemas. Desde esta área programática, en la Fundación fortalecemos…",
  },
  {
    titulo: "Respuesta Rápida a Emergencias",
    texto:
      "Todos los desastres que ocurren en el mundo han dejado grandes pérdidas de vidas humanas, desplazamiento y migración forzada; impactos en la economía y los medios de producción, daños ambientales y sobre los ecosistemas, daños en la infraestructura y también aprendizajes para su prevención y manejo. Desde esta área programática, en la Fundación diseñamos e implementamos respuestas humanitarias centradas en salvar vidas, generando la participación de la comunidad en la construcción de acciones efectivas y pertinentes, que reconozcan la dignidad humana y en coherencia con los principios humanitarios.",
  },
  {
    titulo: "Vejez y Envejecimiento Digno",
    texto:
      "Envejecer es una condición inherente a la vida; envejecer con dignidad debería convertirse en un derecho fundamental, que brinde oportunidades para desarrollar el máximo potencial con que nace cada persona, que fomente entornos protectores y redes de cuidado mutuo con enfoque solidario y comunitario. Desde esta área programática, la Fundación apuesta por el reconocimiento de los saberes y las trayectorias vitales de las personas, por la promoción de su bienestar físico, emocional y mental; y por el fomento de relaciones intergeneracionales de calidad respaldadas en políticas sensibles a la vejez y el envejecimiento.",
  },
  {
    titulo: "Gestión de Saberes y Conocimientos",
    texto:
      "El conocimiento que emerge desde las vivencias y experiencias colectivas, permite la comprensión de los contextos, la pertinencia de la acción y la apertura hacia otras formas de entender la vida en los territorios. En la Fundación Halü se reivindica el saber popular y se apuesta a la gestión de conocimientos situados en las realidades donde transcurre la vida de las personas y comunidades que hacen posible nuestra misión social. En esta área programática documentamos, intercambiamos y transformamos conocimientos construidos desde la experiencia y la diversidad, potenciamos procesos pedagógicos, investigativos y comunicativos que promuevan la innovación social, la comunicación para el cambio y la incidencia comunitaria.",
  },
];

const lineasEstrategicas = [
  {
    titulo: "Agua, Saneamiento e Higiene",
    texto:
      "En esta línea se incluyen acciones en: acceso al agua segura de consumo humano; adecuaciones, construcción o mejoramiento de infraestructuras escolares y comunitarias con enfoque de género y de sostenibilidad; fomento de prácticas claves de higiene; manejo de residuos sólidos en los entornos familiar, escolar y comunitario; fortalecimiento de la organización, comités de agua y gestión comunitaria; educación ambiental.",
    color: "hsl(220,75%,40%)",
  },
  {
    titulo: "Salud",
    texto:
      "Esta línea incluye acciones que favorecen el acceso a servicios de salud; estrategias de salud materno-infantil; maternidad y paternidad segura; derechos y salud sexual y reproductiva; salud mental y psicosocial; gestión de riesgos en salud en los entornos familiar, escolar y comunitario; vigilancia en salud pública de base comunitaria; acciones de salud con enfoque intercultural.",
    color: "hsl(280,60%,45%)",
  },
  {
    titulo: "Protección",
    texto:
      "En protección se utilizan estrategias de divulgación de rutas de protección y mensajes claves que salvan vidas; promoción de masculinidades positivas; gestión de casos de Violencia Basada en Género; atención psicosocial y de salud mental a sobrevivientes de las violencias basadas en género; gestión y coordinación interinstitucional; acompañamiento en la identificación y puesta en marcha de rutas, protocolos y estrategias de protección comunitarias con enfoque étnico.",
    color: "hsl(140,55%,40%)",
  },
  {
    titulo: "Medios de Vida y Transferencias Monetarias",
    texto:
      "En esta línea se incluye: recuperación temprana de medios de subsistencia post-emergencias y desastres; acompañamiento a iniciativas de emprendimiento individual o colectivo; entrega de recursos para eliminar barreras de acceso a servicios esenciales y de protección; entrega de efectivo para mitigar los efectos de las crisis, emergencias o desastres; acciones formativas que contribuyen a la realización personal desde el enfoque de ocupación humana e inclusión social.",
    color: "hsl(25,90%,50%)",
  },
  {
    titulo: "Soberanía Alimentaria y Nutricional",
    texto:
      "Desde esta línea se trabaja: promoción y recuperación de las prácticas ancestrales del cultivo de alimentos y de las costumbres y hábitos alimentarios; experiencias de huerta en entornos escolares y comunitarios mediante procesos coordinados con la comunidad, la institucionalidad pública y la cooperación; fomento del diálogo intergeneracional en torno a la dieta, el consumo de alimentos y elaboración colectiva de recetarios tradicionales; acciones de monitoreo nutricional y entrega de micronutrientes a mujeres gestantes, lactantes, primera infancia y vejez; investigación, acción participativa en la productividad local.",
    color: "hsl(0,72%,45%)",
  },
  {
    titulo: "Respuestas Lideradas por la Comunidad",
    texto:
      "En esta línea se trabaja con: experiencias de micro-subvenciones para el desarrollo comunitario; procesos formativos y de asistencia técnica a la comunidad en el ciclo de los proyectos; experiencias de innovación social, autogestión e inclusión, de iniciativas con resultados sociales y ambientales; producción de guías metodológicas orientadas al acompañamiento técnico comunitario; iniciativas de respuesta a crisis humanitarias diseñadas e implementadas por la comunidad con apoyo técnico de la Fundación.",
    color: "hsl(var(--halu-blue))",
  },
];

const NuestrasAcciones = () => {
  const mainRef = useRef<HTMLElement>(null);
  const [modoInteractivo, setModoInteractivo] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".acc-header").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      gsap.utils.toArray<HTMLElement>(".acc-block").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      // Animación de entrada para el diagrama de áreas programáticas
      const diagramImg = document.querySelector<HTMLElement>(".acc-areas-diagram img");
      if (diagramImg) {
        gsap.fromTo(
          diagramImg,
          { scale: 0.92, opacity: 0, y: 40 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: ".acc-areas-diagram", start: "top 80%", once: true },
          }
        );
      }

      // Animaciones de movimiento para las cards de áreas programáticas
      // Las cards se desplazan hasta su posición desde diferentes direcciones (sin fade)
      const areaCardVariants = [
        { x: 220, y: 0, ease: "power4.out" },        // entra desde la derecha
        { x: -220, y: 0, ease: "power4.out" },       // entra desde la izquierda
        { x: 0, y: 180, ease: "power4.out" },        // sube desde abajo
        { x: -180, y: -120, ease: "power4.out" },    // diagonal superior izquierda
      ];
      gsap.utils.toArray<HTMLElement>(".acc-area-card").forEach((el, i) => {
        const { ease, ...fromVars } = areaCardVariants[i % areaCardVariants.length];
        gsap.fromTo(
          el,
          { ...fromVars, opacity: 1 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 1,
            ease,
            immediateRender: true,
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Animaciones variadas por tarjeta de línea estratégica
      const lineaVariants = [
        { x: 80, opacity: 0, ease: "power3.out" },                 // 0 — slide desde la derecha
        { x: -80, opacity: 0, ease: "power3.out" },                // 1 — slide desde la izquierda
        { y: 60, opacity: 0, ease: "power3.out" },                 // 2 — sube con fade
        { scale: 0.8, opacity: 0, ease: "back.out(1.6)" },         // 3 — zoom in
        { y: -60, opacity: 0, ease: "power3.out" },                // 4 — cae desde arriba
        { rotation: -6, x: 60, opacity: 0, ease: "power3.out" },   // 5 — entra girando
      ];
      gsap.utils.toArray<HTMLElement>(".acc-linea-card").forEach((el, i) => {
        const { ease, ...fromVars } = lineaVariants[i % lineaVariants.length];
        gsap.fromTo(
          el,
          fromVars,
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            duration: 0.9,
            ease,
            immediateRender: true,
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // Recalcula posiciones tras el primer layout (otras animaciones desplazan el contenido)
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, mainRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SEO
        title="Nuestras Acciones | Fundación Halü"
        description="Áreas programáticas y líneas estratégicas de la Fundación Halü: agua, salud, protección, educación, medios de vida y respuesta a emergencias."
        path="/nuestras-acciones"
      />
      <Navbar />

      <main ref={mainRef} className="flex-1">
        {/* HERO animado */}
        <section className="relative overflow-hidden py-24 md:py-32 text-center">
          <div
            className="absolute inset-0 -z-10"
            style={{
              background:
                "linear-gradient(120deg, hsl(var(--halu-blue-light) / 0.35), hsl(var(--background)) 40%, hsl(var(--halu-blue) / 0.18))",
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
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight animate-fade-in-up">
              Nuestras Acciones
            </h1>
            <div
              className="mx-auto mt-4 w-16 h-1 rounded-full bg-secondary animate-fade-in-up"
              style={{ animationDelay: "0.15s" }}
            />
            <p
              className="mt-6 text-lg text-muted-foreground leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              Cinco ejes que articulan la apuesta ética, pedagógica y programática
              de la Fundación Halü en los territorios donde acompañamos.
            </p>
          </div>
        </section>


        {/* Tabs sticky */}
        <nav className="sticky top-24 z-30 bg-background/95 backdrop-blur border-y border-border">
          <div className="container">
            <ul className="flex gap-2 md:gap-4 overflow-x-auto py-3 scrollbar-none">
              {subSections.map((s) => (
                <li key={s.id} className="shrink-0">
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-2 px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-semibold text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                  >
                    <span className="text-halu-orange">{s.n}</span>
                    <span>{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* 01 — Horizonte ético */}
        <section id="horizonte" className="scroll-mt-44">
          <div className="container max-w-6xl pt-20 md:pt-24 pb-10">
            <header className="acc-header max-w-2xl">
              <span className="text-sm font-bold tracking-widest text-halu-orange">01</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
                Horizonte ético
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Los enfoques que orientan nuestra forma de pensar, decidir y actuar
                en cada territorio. Desplázate para recorrer cada uno.
              </p>
            </header>
          </div>
          <div className="container max-w-6xl pb-12 md:pb-16">
            <EnfoquesInteractivo />
          </div>
        </section>

        {/* 02 — Enfoque pedagógico */}
        <section id="pedagogico" className="py-20 md:py-24 bg-muted/40 scroll-mt-44">
          <div className="container max-w-4xl">
            <div className="acc-header">
              <span className="text-sm font-bold tracking-widest text-halu-orange">02</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
                Enfoque pedagógico
              </h2>
            </div>
            <div className="acc-block mt-6 rounded-2xl bg-card border border-border p-6 md:p-10 shadow-sm transition-shadow duration-500 hover:shadow-lg">
              <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                En la Fundación Halü, los procesos de formación están situados en el
                desarrollo de capacidades que buscan integrar las formas del pensar,
                sentir, actuar y comunicar, articulando la teoría y la práctica;
                partimos de las experiencias vitales que traen las personas
                participantes a los procesos en la Fundación. A partir de la
                reflexión-acción-participación se generan aprendizajes significativos,
                la construcción colectiva del conocimiento, el diálogo de saberes y
                la transformación de realidades individuales y colectivas.
              </p>
            </div>
            <div className="acc-block mt-6 rounded-2xl border border-dashed border-border bg-muted/30 p-8 text-center">
              <p className="text-sm text-muted-foreground italic">
                Mapa conceptual pendiente de cargar.
              </p>
            </div>
          </div>

        </section>

        {/* 03 — Áreas programáticas */}
        <section id="areas" className="py-20 md:py-24 scroll-mt-44">
          <div className="container max-w-6xl">
            <header className="acc-header mb-10 max-w-3xl flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <span className="text-sm font-bold tracking-widest text-halu-orange">03</span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
                  Áreas programáticas
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Las interrelaciones entre nuestras áreas, líneas estratégicas y
                  pilares transversales en una sola mirada.
                </p>
              </div>
              <div className="shrink-0 flex flex-col items-center md:items-end gap-2">
                <span className="text-[10px] uppercase tracking-[0.22em] font-bold text-muted-foreground">
                  Cambiar vista
                </span>
                <div
                  role="tablist"
                  aria-label="Cambiar vista del diagrama"
                  className="relative inline-flex items-center gap-1 rounded-full bg-muted/60 border border-border p-1 shadow-inner"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-pressed={!modoInteractivo}
                    aria-selected={!modoInteractivo}
                    onClick={() => setModoInteractivo(false)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                      !modoInteractivo
                        ? "bg-primary text-primary-foreground shadow-md scale-[1.02]"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <ImageIcon className="h-4 w-4" />
                    Diagrama
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-pressed={modoInteractivo}
                    aria-selected={modoInteractivo}
                    onClick={() => setModoInteractivo(true)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                      modoInteractivo
                        ? "bg-primary text-primary-foreground shadow-md scale-[1.02]"
                        : "text-muted-foreground hover:text-primary"
                    }`}
                  >
                    <Sparkles className="h-4 w-4" />
                    Interactivo
                  </button>
                </div>
              </div>
            </header>

            <div className="acc-areas-diagram" key={modoInteractivo ? "interactivo" : "imagen"}>
              <div className="animate-fade-in">
                {modoInteractivo ? <AreasProgramaticasInteractivo /> : <AreasProgramaticasDiagram />}
              </div>
            </div>



          </div>
        </section>

        {/* 04 — Líneas estratégicas */}
        <section id="lineas" className="py-20 md:py-24 bg-muted/40 scroll-mt-44">
          <div className="container max-w-6xl">
            <header className="acc-header mb-10 max-w-2xl">
              <span className="text-sm font-bold tracking-widest text-halu-orange">04</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
                Líneas estratégicas de acción
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Las acciones concretas con las que materializamos nuestras áreas
                programáticas en los territorios se expresa así:
              </p>
            </header>

            <div className="grid md:grid-cols-2 gap-6">
              {lineasEstrategicas.map((l, idx) => {
                return (
                  <article
                    key={l.titulo}
                    tabIndex={0}
                    className="acc-linea-card group relative min-h-[380px] rounded-2xl overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-sm hover:shadow-xl transition-shadow duration-500"
                  >
                    {/* Fondo / portada */}
                    <div
                      className="absolute inset-0 flex items-center justify-center text-center p-6 md:p-8 transition-transform duration-500 group-hover:scale-105 group-focus-within:scale-105"
                      style={{ backgroundColor: l.color }}
                      aria-hidden
                    />
                    <span
                      className="absolute left-0 top-0 bottom-0 w-1.5 bg-halu-yellow z-10"
                      aria-hidden
                    />
                    <div className="relative z-10 flex h-full min-h-[380px] items-center justify-center p-6 md:p-8 text-center transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0">
                      <h3 className="font-heading text-xl md:text-2xl font-bold uppercase tracking-wide text-white drop-shadow">
                        {l.titulo}
                      </h3>
                    </div>

                    {/* Contenido revelado */}
                    <div className="absolute inset-0 z-20 bg-card p-6 md:p-8 translate-y-full opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <h3
                        className="font-heading text-lg md:text-xl font-bold mb-3 uppercase tracking-wide pl-3"
                        style={{ color: l.color }}
                      >
                        {l.titulo}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm md:text-base pl-3">
                        {l.texto}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

          </div>
        </section>

        {/* 05 — Participación e incidencia */}
        <section id="participacion" className="py-20 md:py-24 scroll-mt-44">
          <div className="container max-w-4xl">
            <div className="acc-header">
              <span className="text-sm font-bold tracking-widest text-halu-orange">05</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mt-2">
                Participación e incidencia
              </h2>
            </div>
            <div className="acc-block mt-6 rounded-2xl border border-dashed border-border bg-card/50 p-8 text-center">
              <p className="text-muted-foreground italic">
                Contenido por completar. Compartiremos pronto cómo promovemos la
                voz de las comunidades en escenarios de decisión y la incidencia
                en política pública.
              </p>
            </div>
          </div>

        </section>
      </main>

      <Footer />
    </div>
  );
};

export default NuestrasAcciones;
