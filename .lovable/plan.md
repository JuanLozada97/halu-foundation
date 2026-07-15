## Diagrama interactivo más grande + toggle rediseñado + botones simétricos

### 1. Diagrama interactivo mucho más grande y legible (`AreasProgramaticasInteractivo.tsx`)

**Layout de dos columnas → una columna ancha**
- Cambiar `grid lg:grid-cols-12` (7/5) por layout apilado: el diagrama ocupa **todo el ancho** del contenedor (`max-w-6xl mx-auto`) y el panel informativo se muestra debajo en formato ancho (`grid md:grid-cols-[1fr_2fr]`: contador + título grande a la izquierda, texto a la derecha).
- Esto libera casi el doble de ancho horizontal para el SVG.

**SVG**
- Ampliar viewBox de `900×700` a `1200×760`.
- Reubicar las 4 elipses centrales con más espacio y aumentar tamaño:
  - Culturas: (460, 300) · Emergencias: (740, 300)
  - Vejez: (460, 470) · Saberes: (740, 470)
  - `rx=170`, `ry=110` (antes 145×95).
- Texto interior de las áreas: subir a `18px` bold uppercase, con mejor line-height.
- Etiqueta central "ÁREAS PROGRAMÁTICAS": `14px`.
- Textos perimetrales: `15px` con headings "LÍNEAS ESTRATÉGICAS / PILARES TRANSVERSALES" a `13px` bold.
- Reposicionar líneas estratégicas, pilares y cooperación en los nuevos márgenes (x≈80 izq, x≈1120 der, y≈50 arriba, y≈720 abajo).
- Ajustar líneas conectoras para que salgan del borde más cercano de cada elipse (no todas al centro) para reducir el "spaghetti"; subir opacidad de `0.18` a `0.28`.
- Añadir halo exterior en la elipse activa (segunda elipse translúcida detrás) para reforzar el estado seleccionado.

**Contenedor**
- Card con `min-h-[560px] md:min-h-[680px]`, padding más generoso y fondo con gradiente muy sutil (`from-card via-card to-primary/[0.03]`).

### 2. Rediseñar el toggle "cambiar vista" (`NuestrasAcciones.tsx`)

Reemplazar el botón único "Explorar diagrama interactivo / Ver diagrama original" por un **switch segmentado tipo pill** más atractivo:

```text
CAMBIAR VISTA
┌─────────────────────────────────────┐
│ [ 🖼  Diagrama ] [ ✨ Interactivo ] │
└─────────────────────────────────────┘
```

- Micro-header arriba: **"Cambiar vista"** en `text-xs uppercase tracking-widest text-muted-foreground`.
- Contenedor `rounded-full bg-muted/60 border border-border p-1 inline-flex` con dos `<button>` internos.
- Segmento activo: `bg-primary text-primary-foreground shadow-md` con transición suave.
- Segmento inactivo: `text-muted-foreground hover:text-primary`.
- Iconos lucide: `Image` (diagrama original) y `Sparkles` (interactivo). Etiquetas cortas: **"Diagrama"** y **"Interactivo"**.
- Alineado a la derecha en desktop (junto al header "03 / Áreas programáticas"), centrado en móvil.
- Accesibilidad: `role="tablist"` + `aria-pressed` por segmento.

### 3. Botones de área simétricos (`AreasProgramaticasInteractivo.tsx`)

La fila actual usa `flex-wrap` + `flex-1 min-w-[160px]`, y el título largo de "Gestión de Saberes y Conocimientos" hace que ese card sea más alto y el "04 / 04" quede en línea larga.

- Cambiar a `grid grid-cols-2 md:grid-cols-4 gap-3` — cuatro columnas exactas del mismo ancho.
- Fijar altura mínima uniforme: `min-h-[110px]` y `flex flex-col justify-between`.
- El contador `01/04 … 04/04` en la parte superior, el título en la inferior, con `text-sm` y `leading-tight` para que quepan las dos líneas sin desbordarse; permitir 2–3 líneas con `line-clamp-3`.
- Mantener el color de fondo del activo y bordes; solo cambia la grilla y la altura uniforme.

### Archivos a modificar
- `src/components/nuestras-acciones/AreasProgramaticasInteractivo.tsx` — SVG ampliado, layout apilado, grilla simétrica de tabs.
- `src/pages/NuestrasAcciones.tsx` — reemplazar el botón `RefreshCw` por el switch segmentado con `Image` y `Sparkles`.

### Validación
Playwright a 1280 y 390 px: capturas del diagrama interactivo (áreas legibles, sin recortes), del switch en ambos estados, y de la fila de 4 tabs (misma altura y ancho, contadores en una sola línea).
