import { FileText, ExternalLink } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import SEO from "@/components/SEO";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
      <SEO
        title="Transparencia | Fundación Halü"
        description="Documentos públicos de la Fundación Halü: actas, certificados legales, estados financieros e informes de gestión disponibles para consulta."
        path="/transparencia"
      />
      <Navbar />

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
              {docLink("Acta de Constitución", "/docs/Acta_de_Constitucion.pdf")}
            </AccordionContent>
          </AccordionItem>

          {/* Documentos Legales */}
          <AccordionItem value="legales" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Documentos Legales
            </AccordionTrigger>
            <AccordionContent>
              {docLink("RUT", "/docs/RUT.pdf")}
              {docLink("Cámara de Comercio", "/docs/Camara_de_Comercio.pdf")}
            </AccordionContent>
          </AccordionItem>

          {/* Informes Anuales */}
          <AccordionItem value="informes" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Informes Anuales
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col">
                {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map((y) => (
                  <div key={y}>{docLink(String(y), `/docs/informes-anuales/Informe_Anual_${y}.pdf`)}</div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Estados Financieros */}
          <AccordionItem value="financieros" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Estados Financieros
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col">
                {[2025, 2024, 2023, 2022, 2020, 2019, 2018, 2017, 2016, 2015].map((y) => (
                  <div key={y}>{docLink(String(y), `/docs/estados-financieros/Estados_Financieros_${y}.pdf`)}</div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Dictámenes */}
          <AccordionItem value="dictamenes" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Dictámenes
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col">
                {[2025, 2024, 2023, 2022, 2021, 2020, 2019, 2017, 2016, 2015].map((y) => (
                  <div key={y}>{docLink(String(y), `/docs/dictamenes/Dictamen_${y}.pdf`)}</div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Declaraciones de Renta */}
          <AccordionItem value="renta" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Declaraciones de Renta
            </AccordionTrigger>
            <AccordionContent>
              <div className="flex flex-col">
                {[2025,2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017].map((y) => (
                  <div key={y}>{docLink(String(y), `/docs/declaraciones-renta/Declaracion_Renta_${y}.pdf`)}</div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Certificaciones de Cumplimiento */}
          <AccordionItem value="certificaciones" className="border rounded-xl px-4 bg-card shadow-sm">
            <AccordionTrigger className="font-heading font-semibold text-lg hover:no-underline">
              Certificaciones de Cumplimiento
            </AccordionTrigger>
            <AccordionContent>
              <div className="mb-4 last:mb-0">
                <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">2025</h4>
                <div className="flex flex-col">
                  {docLink("Acta 030", "/docs/certificaciones/2025/Acta_030.pdf")}
                  {docLink("Art. 364 – 3", "/docs/certificaciones/2025/Articulo_364-3.pdf")}
                  {docLink("Art. 364 – 5", "/docs/certificaciones/2025/Articulo_364-5.pdf")}
                  {docLink("Cert. EEFF", "/docs/certificaciones/2025/Cert_EEFF.pdf")}
                  {docLink("Cert. Exist y RL", "/docs/certificaciones/2025/Cert_Exist_RL.pdf")}
                </div>
              </div>
              <div className="mb-4 last:mb-0">
                <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">2024</h4>
                <div className="flex flex-col">
                  {docLink("Acta 028", "/docs/certificaciones/2024/Acta_028.pdf")}
                  {docLink("Art. 364 – 3", "/docs/certificaciones/2024/Articulo_364-3.pdf")}
                  {docLink("Art. 364 – 5", "/docs/certificaciones/2024/Articulo_364-5.pdf")}
                  {docLink("Cert. EEFF", "/docs/certificaciones/2024/Cert_EEFF.pdf")}
                  {docLink("Cert. Exist y RL", "/docs/certificaciones/2024/Cert_Exist_RL.pdf")}
                </div>
              </div>
              <div className="mb-4 last:mb-0">
                <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">2023</h4>
                <div className="flex flex-col">
                  {docLink("Acta 025", "/docs/certificaciones/2023/Acta_025.pdf")}
                  {docLink("Art. 364 – 3", "/docs/certificaciones/2023/Articulo_364-3.pdf")}
                  {docLink("Art. 364 – 5", "/docs/certificaciones/2023/Articulo_364-5.pdf")}
                  {docLink("Cert. EEFF", "/docs/certificaciones/2023/Cert_EEFF.pdf")}
                  {docLink("Cert. Exist y RL", "/docs/certificaciones/2023/Cert_Exist_RL.pdf")}
                </div>
              </div>
              <div className="mb-4 last:mb-0">
                <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">2022</h4>
                <div className="flex flex-col">
                  {docLink("Acta 023", "/docs/certificaciones/2022/Acta_023.pdf")}
                  {docLink("Art. 364 – 3", "/docs/certificaciones/2022/Articulo_364-3.pdf")}
                  {docLink("Art. 364 – 5", "/docs/certificaciones/2022/Articulo_364-5.pdf")}
                  {docLink("Cert. Honorarios", "/docs/certificaciones/2022/Cert_Honorarios.pdf")}
                  {docLink("Cert. Exist y RL", "/docs/certificaciones/2022/Cert_Exist_RL.pdf")}
                </div>
              </div>
              <div className="mb-4 last:mb-0">
                <h4 className="font-heading font-semibold text-sm text-muted-foreground mb-1 px-3">2017</h4>
                <div className="flex flex-col">
                  {docLink("Art. 364 – 5", "/docs/certificaciones/2017/Articulo_364-5.pdf")}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </main>

      <Footer />
    </div>
  );
};

export default Transparencia;
