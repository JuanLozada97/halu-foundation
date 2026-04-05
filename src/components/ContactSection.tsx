import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "¡Mensaje enviado!", description: "Nos pondremos en contacto contigo pronto." });
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contacto" className="py-24 bg-halu-blue-dark text-primary-foreground">
      <div className="container grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-secondary mb-4">Contáctanos</h2>
          <p className="text-primary-foreground/80 mb-8">
            ¿Quieres ser parte del cambio? Escríbenos y te responderemos lo antes posible.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <MapPin size={20} className="text-halu-blue-light shrink-0" />
              <span>Bogotá, Colombia</span>
            </div>
            <div className="flex items-center gap-3 text-primary-foreground">
              <Phone size={20} className="text-halu-blue-light shrink-0" />
              <span>+57 (1) 234 5678</span>
            </div>
            <div className="flex items-center gap-3 text-primary-foreground">
              <Mail size={20} className="text-halu-blue-light shrink-0" />
              <span>contacto@fundacionhalu.org</span>
            </div>
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Tu nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            type="email"
            placeholder="Tu correo electrónico"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <Textarea
            placeholder="Escribe tu mensaje..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            rows={5}
            required
          />
          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-semibold">
            Enviar mensaje
          </Button>
        </form>
      </div>
    </section>
  );
};

export default ContactSection;
