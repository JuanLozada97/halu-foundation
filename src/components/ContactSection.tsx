import { Mail, Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import TextureLayer from "@/components/decor/TextureLayer";

const ContactSection = () => {
  return (
    <section id="contacto" className="relative isolate overflow-hidden py-20 md:py-28 bg-background">
      <TextureLayer variant="dots" position="top-right" color="secondary" size="lg" opacity={0.18} />
      <TextureLayer variant="organic-shape" position="bottom-left" color="primary" size="lg" opacity={0.1} />
      <TextureLayer variant="paper" position="full" color="primary" opacity={0.04} />
      <div className="container max-w-4xl text-center relative z-10">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
          ¿Hablamos?
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
          Nos encantaría conocerte. Si quieres sumarte, contarnos tu historia o saber más de lo que hacemos, escríbenos. Aquí estamos.
        </p>

        <a
          href="mailto:contacto@fundacionhalu.org"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-primary/10 hover:bg-primary/20 transition-colors mb-10"
        >
          <Mail size={22} className="text-primary" />
          <span className="font-heading font-semibold text-foreground">contacto@fundacionhalu.org</span>
        </a>

        <div className="flex justify-center gap-6">
          <a
            href="https://www.facebook.com/FundacionHalu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
          >
            <Facebook size={22} />
          </a>
          <a
            href="https://www.instagram.com/fundacionhalu/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
          >
            <Instagram size={22} />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
          >
            <Twitter size={22} />
          </a>
          <a
            href="https://www.youtube.com/@FundacionHalu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
          >
            <Youtube size={22} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
