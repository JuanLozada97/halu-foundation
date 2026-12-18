import { createFileRoute } from "@tanstack/react-router";
import NuestroEquipo from "@/pages/NuestroEquipo";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/nuestro-equipo")({
  head: () =>
    seoHead({
      title: "Nuestro Equipo | Fundación Halü",
      description:
        "Conoce al equipo de la Fundación Halü: profesionales y comunidades con saberes diversos desde más de 25 territorios de Colombia.",
      path: "/nuestro-equipo",
    }),
  component: NuestroEquipo,
});
