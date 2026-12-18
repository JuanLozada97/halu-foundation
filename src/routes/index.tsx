import { createFileRoute } from "@tanstack/react-router";
import Index from "@/pages/Index";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seoHead({
      title: "Fundación Halü — Bienestar Humano en Colombia",
      description:
        "Organización colombiana sin ánimo de lucro que promueve educación, salud y desarrollo comunitario en más de 20 departamentos del país.",
      path: "/",
    }),
  component: Index,
});
