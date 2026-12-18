import { createFileRoute } from "@tanstack/react-router";
import NuestrasAcciones from "@/pages/NuestrasAcciones";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/nuestras-acciones")({
  head: () =>
    seoHead({
      title: "Nuestras Acciones | Fundación Halü",
      description:
        "Áreas programáticas y líneas estratégicas de la Fundación Halü: agua, salud, protección, educación, medios de vida y respuesta a emergencias.",
      path: "/nuestras-acciones",
    }),
  component: NuestrasAcciones,
});
