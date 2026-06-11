import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const ContactSection = () => {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-background">
      <div className="container max-w-4xl text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
          ¿Hablamos?
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-12">
          Nos encantaría conocerte. Si quieres sumarte, contarnos tu historia o saber más de lo que hacemos, escríbenos. Aquí estamos.
        </p>

        <div className="grid sm:grid-cols-3 gap-8 mb-12">
          <a
            href="https://maps.google.com/?q=Bogotá,Colombia"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <MapPin size={22} className="text-primary" />
            </div>
            <span className="font-heading font-semibold text-foreground">Bogotá, Colombia</span>
          </a>

          <a
            href="tel:+5712345678"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Phone size={22} className="text-primary" />
            </div>
            <span className="font-heading font-semibold text-foreground">+57 (1) 234 5678</span>
          </a>

          <a
            href="mailto:contacto@fundacionhalu.org"
            className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <Mail size={22} className="text-primary" />
            </div>
            <span className="font-heading font-semibold text-foreground">contacto@fundacionhalu.org</span>
          </a>
        </div>

        <Button size="lg" className="rounded-full px-10 text-base font-semibold" asChild>
          <a href="mailto:contacto@fundacionhalu.org">Escríbenos</a>
        </Button>
      </div>
    </section>
  );
};

export default ContactSection;
