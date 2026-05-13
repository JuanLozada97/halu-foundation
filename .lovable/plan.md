# Plan: Sticky Cards animados para Nuestros Programas

Reemplazar la actual `ProgramsSection` por una sección de tarjetas apiladas con efecto sticky-scroll usando GSAP ScrollTrigger (sin Lenis), manteniendo los 5 programas y la paleta Halü.

## Alcance

- Solo `src/components/ProgramsSection.tsx` (reescritura completa).
- Sin tocar `Index.tsx`, navbar, ni otras secciones.
- Sin nuevas dependencias (gsap ya está instalado).
- Sin nuevas fuentes.

## Estructura visual

- Sección intro corta (encabezado "Lo que hacemos / Nuestros Programas" + bajada).
- Bloque sticky-cards: 5 tarjetas apiladas centradas, cada una con:
  - Columna izquierda: eyebrow corto (ej. "01 · Acción humanitaria") + título grande del programa + descripción breve.
  - Columna derecha: imagen del programa (ya existentes en `src/assets/programs/`).
- Salida (outro) sutil: una línea de cierre tipo "5 frentes, una sola misión" para que el unpinning se sienta natural.

## Animación (GSAP ScrollTrigger)

- Pin sobre `.sticky-cards` con `end: +=window.innerHeight * (totalCards * 1.6)` para 5 tarjetas.
- Cada tarjeta inicia apilada con `yPercent` incremental y `scale` decreciente (mismo modelo que el demo: offset 5, scaleStep 0.075).
- Por segmento de progreso: la tarjeta activa sale hacia arriba con `rotationX: 35`, las traseras suben y escalan a 1.
- `perspective: 1000px` en el contenedor sticky, `transform-origin: center bottom` en cada card, `will-change: transform`.
- Cleanup de ScrollTriggers en el `useEffect` return.

## Paleta Halü (5 tarjetas)

Usando tokens existentes (HSL desde `index.css`):

1. `--primary` (azul Halü #1E3A8A)
2. `--halu-blue-dark` (#0F2A5A)
3. `--halu-orange` (acción cálida)
4. Variante con accent `--secondary` (#FACC15) sobre azul oscuro
5. Mezcla azul + naranja (gradient suave) para cierre

Texto siempre en blanco con buen contraste WCAG AA.

## Responsive

- ≥1000px: tarjeta 65% ancho × 60% alto, 2 columnas.
- <1000px: tarjeta full-width con padding, columnas en stack vertical (texto arriba, imagen abajo). El pin se mantiene; reducir `end` proporcionalmente en mobile para evitar scroll excesivo.

## Detalles técnicos

- Estilos: clases Tailwind + un bloque `<style>` scoped solo para reglas que Tailwind no expresa bien (perspective, transform-origin, posicionamiento absoluto centrado de las cards).
- Datos: reusar el array `programs` actual (id, title, description, image) sin cambios.
- Accesibilidad: `<section aria-label="Nuestros Programas">`, headings semánticos (h2 sección, h3 por tarjeta), `prefers-reduced-motion` → si está activo, render estático en grid (fallback simple).
- No tocar `mem://features/programs` (ya menciona "GSAP animated cards" — sigue siendo válido).

## Archivos

- `src/components/ProgramsSection.tsx` — reescritura completa.
