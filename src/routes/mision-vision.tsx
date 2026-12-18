import { createFileRoute } from "@tanstack/react-router";
import MisionVision from "@/pages/MisionVision";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/mision-vision")({
  head: () =>
    seoHead({
      title: "Misión y Visión | Fundación Halü",
      description:
        "Misión y visión de la Fundación Halü: promover el bienestar humano, la dignidad y el desarrollo comunitario con enfoque intercultural en Colombia.",
      path: "/mision-vision",
    }),
  component: MisionVision,
});
