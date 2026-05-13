# Plan: PartnersStrip auto-rotativo (3 visibles, fade in/out)

## Objetivo
Mostrar siempre 3 logos a la vez en la franja de cooperantes y rotarlos automáticamente de derecha → izquierda. El que sale lo hace con fade-out, el que entra con fade-in.

## Comportamiento
- Convertir el componente en cliente (`useState` + `useEffect`).
- Mantener el array `partners` de 6 elementos.
- Estado `startIndex` que avanza +1 cada **3.5s** mediante `setInterval`. Pausa el intervalo en `mouseenter` del contenedor y lo reanuda en `mouseleave` (+ `prefers-reduced-motion` lo deshabilita).
- Visibles = `[partners[i], partners[i+1], partners[i+2]]` con módulo sobre `partners.length`.
- Cada slot mantiene `key` por nombre del cooperante y se anima con `AnimatePresence` de `framer-motion`:
  - **enter**: `opacity 0 → 1`, `x: 24 → 0`, `duration 0.7`, `ease: easeOut`
  - **exit**: `opacity 1 → 0`, `x: 0 → -24`, `duration 0.7`, `ease: easeIn`
- Layout: contenedor `relative` con 3 columnas en desktop (`grid grid-cols-3`) o 1 en mobile (`grid-cols-1`). Cada slot mantiene altura fija (`h-16`) para evitar saltos durante la transición.
- Conservar el estilo actual de cada item (logo `<img>` o pill con borde) y los hover effects.

## Accesibilidad
- `aria-live="polite"` en el contenedor de logos.
- `prefers-reduced-motion`: omitir intervalo y mostrar los 3 primeros estáticos (sin animación).
- Mantener los enlaces `<a href>` funcionales.

## Archivos
- `src/components/PartnersStrip.tsx` — reescritura usando hooks + `framer-motion` (ya está en el proyecto si se usa en otros componentes; si no, instalarlo).
- Verificar si `framer-motion` ya está instalado; si no, agregarlo con `bun add framer-motion`.
