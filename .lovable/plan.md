## Restaurar el "Halü es" del home a la versión grid editorial (pre-arco)

El usuario quiere que la sección del home vuelva al layout que tenía justo **antes** de la adaptación al concepto de arco con scroll-pin. Esa versión intermedia (mensajes #390 / #392) era un split editorial:

- **Izquierda:** logo Halü, chip "Quiénes somos", título "Halü es", frase dinámica del pilar activo, contador "01 / 06" + "Pilar activo".
- **Derecha:** grid uniforme 2 columnas con las 6 cards de pilares (chip de ícono, número "01"–"06", título, footer "VER PILAR ↗" o "SELECCIONADO ↗" con la card activa marcada en amarillo).
- **Abajo (a todo el ancho del split):** panel grande de detalle con imagen a la izquierda y título + descripción + lista "Cómo lo vivimos" + CTA "Conoce más".
- **Fondo:** `bg-halu-blue-light/20` + blobs suaves + grid pattern SVG sutil.

Esa versión **no** existe actualmente como archivo (`HaluEsSection.tsx` tiene el arco; `HaluEsSectionLegacy.tsx` tiene el layout circular original con flip cards). Hay que reconstruirla.

### Cambios

1. **Nuevo archivo `src/components/HaluEsSectionGrid.tsx`**
   - Mismo array `items` (6 pilares con `icon`, `text`, `description`, `supporting`, `image`, `details`).
   - Estado `activeIndex` con `useState(0)` y `toggle` que cambia entre pilares.
   - Render: `<section className="relative overflow-hidden bg-halu-blue-light/20 py-20 md:py-28">` con `BackgroundDecor` (blobs + grid SVG).
   - Container con `grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-10 lg:gap-16`:
     - **Columna izquierda (sticky en desktop):** bloque Identity reutilizando el patrón que ya tiene `HaluEsSection.tsx` (`align="left"` con borde lateral amarillo en la frase dinámica), incluye el `haluSymbol`, título "Halü es", contador `XX / 06` + "Pilar activo".
     - **Columna derecha:** `<div className="grid grid-cols-1 sm:grid-cols-2 gap-4 auto-rows-fr">` con `PilarCardGrid` (versión editorial: chip de ícono cuadrado arriba-izquierda, número monoespaciado arriba-derecha, título, footer con barra + "VER PILAR ↗" / "SELECCIONADO ↗"). Card activa con `ring-2 ring-secondary` y fondo del chip amarillo.
   - **Detalle abajo:** `<div className="mt-12 max-w-5xl mx-auto">` con `DetailPanel` (`grid md:grid-cols-[320px_1fr]`, imagen del pilar activo a la izquierda con gradiente, contenido a la derecha con título + descripción + lista "Cómo lo vivimos" + CTA "Conoce más"). `animate-fade-in` con `key={activeIndex}`.
   - **Mobile:** la grid pasa a 1 columna y el sticky se desactiva; orden natural: identidad → cards → detalle.

2. **`src/components/AboutSection.tsx`**
   - Cambiar el import:
     ```ts
     import HaluEsSection from "./HaluEsSectionGrid";
     ```
     (Reemplaza el actual `./HaluEsSectionLegacy` que puse en el revert anterior.)

### Sin cambios

- `HaluEsSection.tsx` (versión arco) y `HaluEsSectionLegacy.tsx` (versión circular original) se conservan en el repo como fallback. No se borran.
- La sección "Horizonte ético" de `/nuestras-acciones` (con `EnfoquesArc`) se queda exactamente como está — el cambio es solo en el home.
- Resto de `AboutSection.tsx`, navegación, footer, etc.: intactos.

### Resultado visual esperado

Igual a la captura que adjuntaste: split editorial con identidad a la izquierda, grid de 6 cards a la derecha (la 01 "Acción colaborativa y solidaria" marcada en amarillo como activa con "SELECCIONADO ↗"), y abajo el panel grande con imagen del pilar + "Pilar 01" + título + descripción + CTA.
