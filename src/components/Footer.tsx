import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-halu-blue-dark text-primary-foreground py-12">
    <div className="container grid md:grid-cols-3 gap-8">
      <div className="flex flex-col items-start gap-3">
        <img src={logo} alt="Halü" className="h-12 w-auto brightness-200" />
        <p className="text-sm opacity-70 max-w-xs">
          Fundación Halü — Bienestar Humano. Trabajando por comunidades más fuertes y un futuro mejor.
        </p>
      </div>
      <div>
        <h4 className="font-heading font-bold mb-3">Enlaces</h4>
        <ul className="space-y-2 text-sm opacity-80">
          <li><a href="#inicio" className="hover:text-secondary transition-colors">Inicio</a></li>
          <li><a href="#nosotros" className="hover:text-secondary transition-colors">Nosotros</a></li>
          <li><a href="#impacto" className="hover:text-secondary transition-colors">Impacto</a></li>
          <li><a href="#programas" className="hover:text-secondary transition-colors">Programas</a></li>
          <li><a href="#contacto" className="hover:text-secondary transition-colors">Contacto</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-heading font-bold mb-3">Síguenos</h4>
        <div className="flex gap-4">
          <a href="#" aria-label="Facebook" className="hover:text-secondary transition-colors"><Facebook size={22} /></a>
          <a href="#" aria-label="Instagram" className="hover:text-secondary transition-colors"><Instagram size={22} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-secondary transition-colors"><Twitter size={22} /></a>
          <a href="#" aria-label="YouTube" className="hover:text-secondary transition-colors"><Youtube size={22} /></a>
        </div>
      </div>
    </div>
    <div className="container mt-8 pt-6 border-t border-primary-foreground/20 text-center text-xs opacity-60">
      © {new Date().getFullYear()} Fundación Halü. Todos los derechos reservados.
    </div>
  </footer>
);

export default Footer;
