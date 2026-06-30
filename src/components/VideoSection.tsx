import TextureLayer from "@/components/decor/TextureLayer";

const VideoSection = () => {
  return (
    <section className="relative isolate overflow-hidden bg-background py-16 md:py-24">
      <TextureLayer variant="diagonal-circle" position="bottom-left" color="neutral" size="lg" opacity={0.14} />
      <TextureLayer variant="organic-shape" position="top-right" color="secondary" size="sm" opacity={0.14} />
      <div className="container max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <span className="inline-block font-mono text-xs tracking-widest uppercase text-secondary-foreground bg-secondary px-3 py-1 rounded-full mb-4">
            Conócenos
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary leading-tight">
            Descubre lo que es Halü
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Mira este video para conocer más sobre nuestra fundación y el impacto de nuestras acciones en las comunidades.
          </p>
        </div>
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl border border-primary/10">
          <iframe
            src="https://www.youtube.com/embed/LH2n0kPPEww?rel=0&modestbranding=1"
            title="Video de la Fundación Halü"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
