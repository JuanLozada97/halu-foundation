import { createFileRoute } from "@tanstack/react-router";
import NuestrosValores from "@/pages/NuestrosValores";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/nuestros-valores")({
  head: () =>
    seoHead({
      title: "Nuestros Valores | Fundación Halü",
      description:
        "Los valores que guían a la Fundación Halü: inclusión, empatía, gratitud, excelencia, pulcritud y rendición de cuentas.",
      path: "/nuestros-valores",
    }),
  component: NuestrosValores,
});
