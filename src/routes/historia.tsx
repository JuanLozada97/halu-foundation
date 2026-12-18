import { createFileRoute } from "@tanstack/react-router";
import Historia from "@/pages/Historia";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/historia")({
  head: () =>
    seoHead({
      title: "Sueños y Aspiraciones | Fundación Halü",
      description:
        "Conoce la trayectoria de la Fundación Halü desde 2009: presencia en más de 20 departamentos y certificación HQAI 2025 en Suramérica.",
      path: "/historia",
    }),
  component: Historia,
});
