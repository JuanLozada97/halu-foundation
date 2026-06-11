import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import logoFull from "@/assets/logo-footer-white.webp";

const Footer = () => (
  <footer className="text-primary-foreground py-12" style={{ backgroundColor: "#00339B" }}>
    <div className="container grid md:grid-cols-3 gap-8">
      <div className="flex flex-col items-start gap-3">
        <img src={logoFull} alt="Fundación Halü Bienestar Humano" className="h-20 w-auto" />
        <p className="text-sm opacity-70 max-w-xs text-justify">
          Fundación Halü — Bienestar Humano. Acciones que potencian el desarrollo y las capacidades humanas
        </p>
      </div>
      <div>
        <h4 className="font-heading font-bold mb-3 text-secondary">Enlaces</h4>
        <ul className="space-y-2 text-sm opacity-80">
          <li><a href="/" className="hover:text-secondary transition-colors">Inicio</a></li>
          <li><a href="/historia" className="hover:text-secondary transition-colors">Sueños y Aspiraciones</a></li>
          <li><a href="/nuestras-acciones" className="hover:text-secondary transition-colors">Nuestras Acciones</a></li>
          <li><a href="/transparencia" className="hover:text-secondary transition-colors">Transparencia</a></li>
          <li><a href="/contacto" className="hover:text-secondary transition-colors">Contacto</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-heading font-bold mb-3 text-secondary">Síguenos</h4>
        <div className="flex gap-4">
          <a href="https://www.facebook.com/FundacionHalu" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-secondary transition-colors"><Facebook size={22} /></a>
          <a href="https://www.instagram.com/fundacionhalu/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-secondary transition-colors"><Instagram size={22} /></a>
          <a href="#" aria-label="Twitter" className="hover:text-secondary transition-colors"><Twitter size={22} /></a>
          <a href="https://www.youtube.com/@FundacionHalu" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-secondary transition-colors"><Youtube size={22} /></a>
        </div>
      </div>
    </div>
    <div className="container mt-8 pt-6 border-t border-white/20 text-center text-xs opacity-60">
      © {new Date().getFullYear()} Fundación Halü. Todos los derechos reservados.
    </div>
  </footer>
);

export default Footer;
