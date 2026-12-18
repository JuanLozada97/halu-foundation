import { createFileRoute } from "@tanstack/react-router";
import Contacto from "@/pages/Contacto";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () =>
    seoHead({
      title: "Contacto | Fundación Halü",
      description:
        "Contáctanos: correo y redes sociales de la Fundación Halü Bienestar Humano.",
      path: "/contacto",
    }),
  component: Contacto,
});
