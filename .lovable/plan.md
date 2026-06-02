## Ajustes a la sección "Horizonte ético"

1. **Bajar el arco de cards para que no tape el texto central**
   - En `src/components/nuestras-acciones/EnfoquesArc.tsx`, en el contenedor del arco desktop:
     - Cambiar `style={{ top: "0%", width: "150vw", height: "600px" }}` → `style={{ top: "22%", width: "150vw", height: "600px" }}`.
   - El bloque `Identity` se mantiene en `top-[28%]` para que quede claramente por encima de la cresta del arco.

2. **Restaurar la imagen `enfoques.jpeg` arriba del componente de arco**
   - En `src/pages/NuestrasAcciones.tsx`, dentro de la sección `#horizonte`, justo después del `<header>` y antes de `<EnfoquesArc />`, agregar de nuevo el bloque visual con `enfoquesImage`:
     ```tsx
     <div className="container max-w-4xl pb-12">
       <div className="rounded-3xl overflow-hidden border border-border shadow-sm bg-card">
         <img
           src={enfoquesImage}
           alt="Diagrama de los enfoques de la Fundación Halü"
           className="w-full h-auto object-contain"
           loading="lazy"
         />
       </div>
     </div>
     ```
   - Importar `enfoquesImage from "@/assets/enfoques.jpeg"` en `NuestrasAcciones.tsx`.

### Sin cambios

- Resto del `EnfoquesArc` (datos, panel central, mobile fallback, scroll-pin).
- `EnfoquesGraph.tsx` permanece como archivo respaldo.
- Otras secciones (02–05), navbar, footer, home.
