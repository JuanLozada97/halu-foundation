## Ajuste de altura en cards de líneas estratégicas

En `src/pages/NuestrasAcciones.tsx`, sección `#lineas`:

- Aumentar `min-h-[260px]` a `min-h-[380px]` (o similar) tanto en la primera card como en el contenedor flip de las demás, para que el texto del reverso (que es largo en algunas líneas como Soberanía Alimentaria) quepa cómodamente sin recortarse.
- Mantener el resto de la lógica intacta (flip, colores, estructura).
