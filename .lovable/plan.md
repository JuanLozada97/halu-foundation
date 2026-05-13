# Plan: Nuestro Impacto como rueda circular animada

Reemplazar `src/components/ImpactSection.tsx` por una sección de pantalla completa con una rueda SVG segmentada que rota, mostrando en el centro la cifra activa.

## Alcance
- Solo `src/components/ImpactSection.tsx` (reescritura completa).
- Copiar las 5 imágenes subidas a `src/assets/impact/`.
- Sin nuevas dependencias (GSAP ya instalado).
- Mantener el id `#impacto` y el orden en `Index.tsx`.

## Estructura visual
- Sección `h-screen` con fondo Halü dark (`--halu-blue-dark` → `--halu-blue` gradient).
- SVG centrado con 10 segmentos en anillo (radio externo 40% del viewport, interno 25%).
- Indicador (línea vertical) fijo arriba que apunta al segmento activo.
- Centro del anillo: tarjeta glassmorphism con
  - icono de la estadística activa
  - número grande animado (counter al cambiar)
  - label de la estadística
  - micro-texto "0X / 05"
- Encabezado superior: eyebrow "Cifras y resultados" + h2 "Nuestro Impacto".
- Pie inferior: hint "Desplázate para girar".

## Datos
Reusar las 5 stats actuales (Beneficiarios, Familias, Comunidades, Departamentos, Proyectos). 10 segmentos = 5 stats × 2 imágenes cada una, alternando:
- 5 imágenes nuevas: `alexander-grey`, `shelby-murphy`, `dang-truong`, `andrew-moca`, `hunt-han` (copiadas a `src/assets/impact/`).
- 5 imágenes de relleno tomadas de `src/assets/programs/` ya existentes.
Mapping segmento → stat = `i % 5`.

## Animación (GSAP + ScrollTrigger, sin hijack de wheel)
- `ScrollTrigger` pinea la sección durante `+=200%` de scroll.
- `progress` impulsa `targetIndicatorRotation` (1 vuelta completa) y `targetSpinnerRotation` (¼ de vuelta opuesta), igual que el demo.
- `requestAnimationFrame` con lerp suave (0.1) para currentRotation.
- Cuando no hay scroll, ligero auto-spin (18 deg/s) para sentir vida; se pausa fuera de viewport.
- Al cambiar de segmento activo, animar opacidad/blur del centro y arrancar el counter (mismo enfoque actual con easing cúbico, duración 800ms).
- `prefers-reduced-motion`: render estático con grid de 5 stats fallback.

## Detalles técnicos
- SVG creado en `useEffect` con refs; cleanup en return (kill ScrollTrigger, cancel rAF, remove listeners).
- Resize: recalcular radios y reconstruir SVG.
- Color paleta Halü: stroke del indicador en `--halu-orange`, segmentos con leve filtro saturate(0.6) y overlay azul para cohesión visual.
- Texto siempre blanco; centro con `bg-white/10 backdrop-blur-xl border border-white/20`.
- Accesibilidad: `aria-live="polite"` en el bloque del centro para anunciar la cifra activa; `<section aria-label="Nuestro Impacto">`.

## Archivos
- `src/components/ImpactSection.tsx` — reescritura completa.
- `src/assets/impact/*.webp` — 5 imágenes nuevas (copia desde uploads).
