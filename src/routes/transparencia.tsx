import { createFileRoute } from "@tanstack/react-router";
import Transparencia from "@/pages/Transparencia";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/transparencia")({
  head: () =>
    seoHead({
      title: "Transparencia | Fundación Halü",
      description:
        "Documentos públicos de la Fundación Halü: actas, certificados legales, estados financieros e informes de gestión disponibles para consulta.",
      path: "/transparencia",
    }),
  component: Transparencia,
});
