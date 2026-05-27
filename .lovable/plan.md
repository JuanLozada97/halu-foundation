# Plan: Declaraciones de Renta en Transparencia

## Objetivo
Poblar la sección "Declaraciones de Renta" del acordeón en `/transparencia` con los años 2017 a 2024, enlazando cada uno a su PDF correspondiente.

## Pasos

1. **Recibir los PDFs**: el usuario subirá los 8 archivos (uno por año, 2017–2024) al chat en el siguiente mensaje.

2. **Colocar archivos** en `public/docs/declaraciones-renta/` con nombres normalizados:
   - `Declaracion_Renta_2024.pdf`, `Declaracion_Renta_2023.pdf`, … `Declaracion_Renta_2017.pdf`

3. **Actualizar `src/pages/Transparencia.tsx`**:
   - Reemplazar el placeholder "Próximamente — documentos por año." dentro del `AccordionItem value="renta"`.
   - Renderizar la lista de años en orden descendente (2024 → 2017) usando el helper existente `docLink(label, href)`, con la etiqueta siendo solo el año (ej: `"2024"`).
   - Mantener consistencia visual con los demás items (mismo estilo de enlace, icono `FileText`, `ExternalLink` al hover).

## Detalles técnicos

- No requiere cambios de diseño ni nuevos componentes; se reutiliza `docLink`.
- Los PDFs van en `public/docs/declaraciones-renta/` para que sean servidos estáticamente por Vite.
- `target="_blank"` ya está aplicado en `docLink` por defecto.

## Fuera de alcance
- No se modifican otras secciones del acordeón.
- No se agrupan por año con sub-headings (a diferencia de "Certificaciones de Cumplimiento") porque solo hay un documento por año.
