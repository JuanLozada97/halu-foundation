import { Link } from "react-router-dom";
import { FileText, ExternalLink } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Footer from "@/components/Footer";
import logo from "@/assets/logo-navbar.png";

const docLink = (label: string, href = "#") => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 py-2 px-3 rounded-lg text-foreground hover:bg-primary/5 hover:text-primary transition-colors group"
  >
    <FileText size={18} className="text-primary shrink-0" />
    <span className="text-sm font-medium">{label}</span>
    <ExternalLink size={14} className="ml-auto opacity-0 group-hover:opacity-60 transition-opacity shrink-0" />
  </a>
);

const yearBlock = (year: string, docs: string[]) => (
  <div key={year} className="mb-4 last:mb-0">
    <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">{year}</h4>
    <div className="flex flex-col">{docs.map((d) => <div key={d}>{docLink(d)}</div>)}</div>
  </div>
);

const Transparencia = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Navbar simplificado */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border shadow-sm">
        <div className="container flex h-20 items-center">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="Fundación Halü Bienestar Humano" className="h-16 w-auto" />
          </Link>
        </div>
      </nav>

      {/* Contenido */}
      <main className="flex-1 container py-12 md:py-16 max-w-3xl">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-2">
          Acciones de Transparencia
        </h1>
        <p className="text-muted-foreground mb-10">
          Documentos públicos de la Fundación Halü — Bienestar Humano.
        </p>

        <Accordion type="multiple" className="space-y-3">
          {/* Actas */}
          <AccordionItem value="actas" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Actas
            </AccordionTrigger>
            <AccordionContent>
              {docLink("Acta de Constitución")}
            </AccordionContent>
          </AccordionItem>

          {/* Documentos Legales */}
          <AccordionItem value="legales" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Documentos Legales
            </AccordionTrigger>
            <AccordionContent>
              {docLink("RUT")}
              {docLink("Cámara de Comercio")}
            </AccordionContent>
          </AccordionItem>

          {/* Informes Anuales */}
          <AccordionItem value="informes" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Informes Anuales
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground px-3 py-2">Próximamente — documentos por año.</p>
            </AccordionContent>
          </AccordionItem>

          {/* Estados Financieros */}
          <AccordionItem value="financieros" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Estados Financieros
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground px-3 py-2">Próximamente — documentos por año.</p>
            </AccordionContent>
          </AccordionItem>

          {/* Dictámenes */}
          <AccordionItem value="dictamenes" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Dictámenes
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground px-3 py-2">Próximamente — documentos por año.</p>
            </AccordionContent>
          </AccordionItem>

          {/* Declaraciones de Renta */}
          <AccordionItem value="renta" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Declaraciones de Renta
            </AccordionTrigger>
            <AccordionContent>
              <p className="text-sm text-muted-foreground px-3 py-2">Próximamente — documentos por año.</p>
            </AccordionContent>
          </AccordionItem>

          {/* Certificaciones de Cumplimiento */}
          <AccordionItem value="certificaciones" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Certificaciones de Cumplimiento
            </AccordionTrigger>
            <AccordionContent>
              {yearBlock("2024", ["Acta 028", "Art. 364 – 3", "Art. 364 – 5", "Cert. EEFF", "Cert. Exist y RL"])}
              {yearBlock("2023", ["Acta 025", "Art. 364 – 3", "Art. 364 – 5", "Cert. EEFF", "Cert. Exist y RL"])}
              {yearBlock("2022", ["Acta 023", "Art. 364 – 3", "Art. 364 – 5", "Cert. Honorarios", "Cert. Exist y RL"])}
              {yearBlock("2017", ["Art. 364"])}
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </main>

      <Footer />
    </div>
  );
};

export default Transparencia;
