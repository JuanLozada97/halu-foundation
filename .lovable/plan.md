# Plan: Reemplazar AboutSection (Nosotros) por slider 3D con texto sincronizado

Reemplazar el contenido actual de `#nosotros` por una sección a pantalla completa con un slider 3D apilado (estilo Codegrid), pero con dos columnas:
- **Izquierda (50%)**: el slider de imágenes apiladas en perspectiva 3D.
- **Derecha (50%)**: bloque de texto (título + párrafo) que cambia en sincronía con la imagen activa.

Conservar el encabezado emocional ("Creemos en el poder de las comunidades") arriba como intro tradicional, y debajo poner el slider full-height.

## Alcance
- `src/components/AboutSection.tsx` — reescritura.
- Sin nuevas dependencias. **No usar SplitText** (es plugin premium de GSAP no disponible). Animar título/párrafo con fade + slide simple.
- Sin tocar `Index.tsx`.

## Datos
Reusar los 3 `blocks` actuales (title, text, image, alt) — no aumentar a 5; el demo solo usa stack visual.

## Estructura
```
<section id="nosotros">
  <div intro py-24 md:py-32 text-center>… encabezado emocional actual …</div>

  <div container ref=containerRef relative h-screen overflow-hidden bg-background grid md:grid-cols-2>
    <div sliderRef relative w-full h-full perspective-[250px]>
      <!-- slides apilados con transform 3D, manipulados imperativamente -->
    </div>

    <div textRef flex items-center px-8 md:px-16>
      <div key={frontIndex} eyebrow + h3 + p (fade-in al cambiar)>…</div>
    </div>
  </div>
</section>
```

## Animación slider (GSAP, sin SplitText)
- Mantener la lógica del demo: stack 3D con `y = -15 + 15*i %`, `z = 15*i`, `opacity` 0/1.
- Wheel / touch handlers idénticos al demo (`wheelThreshold = 100`, `touchThreshold = 50`, lockout 1200ms), pero sólo `e.preventDefault()` cuando el evento ocurre dentro del `containerRef`. Fuera (encabezado intro, secciones siguientes) → scroll normal.
- En `handleScrollDown` / `handleScrollUp`, después de mover slides, actualizar el state `activeIndex` (React) → la columna derecha re-renderiza con `key={activeIndex}` y aplica una animación CSS `animate-fade-in` (definida en tailwind.config) o un `gsap.from(textRef, {opacity:0, y:20, duration:0.6})`.
- Cleanup de listeners y nodos en el `useEffect` return.

## Layout responsive
- ≥768px: dos columnas 50/50, slider izquierda, texto derecha.
- <768px: una columna; slider arriba (60vh), texto abajo (40vh).

## Estilo visual (paleta Halü, no copiar la del demo)
- Fondo del slider: `bg-background` (no negro).
- Slides: `rounded-2xl`, sombra suave, ratio 4/3, ancho 70% del slider container (no del viewport).
- Tipografía: `font-heading` para títulos (no Inter especial); el título de la imagen NO se pinta sobre la imagen — el texto vive en la columna derecha. La imagen queda limpia.
- Eyebrow pequeño "0X / 0Y" en mono, color `text-halu-orange`.

## Accesibilidad
- `aria-live="polite"` en la columna de texto para anunciar el cambio.
- Botones invisibles de avance opcionales en una segunda iteración (ahora solo wheel/touch).
- `prefers-reduced-motion` → render estático en grid (3 bloques uno tras otro como ahora).

## Archivos
- `src/components/AboutSection.tsx` — reescritura completa.
