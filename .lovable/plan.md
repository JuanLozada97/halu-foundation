# Plan: Fondo dinámico + scroll local en la rueda de Impacto

Ajustar `src/components/ImpactSection.tsx` para que:
1. El fondo de la sección muestre la imagen del segmento por el que pasa el indicador naranja (con fade suave, estilo demo).
2. El scroll de la página no se pinee ni se vea afectado por la sección. La rueda solo gira cuando el cursor está sobre el círculo (wheel local) o por auto-spin sutil.

## Cambios

### 1. Fondo dinámico
- Añadir un contenedor absoluto `bg-image-layer` detrás del SVG con las imágenes apiladas.
- Al cambiar `activeIndex` del segmento (no solo de stat), inyectar un `<img>` correspondiente con `opacity: 0` y animar a `1` con GSAP (~0.4s ease-out).
- Mantener un máximo de 3 imágenes apiladas (eliminar las viejas), igual que el demo.
- Aplicar overlay oscuro encima (`bg-gradient-to-br from-[hsl(var(--halu-blue-dark))]/85 via-[#0a1e4a]/80 to-[hsl(var(--halu-blue))]/85` + `backdrop-blur-sm`) para preservar contraste WCAG AA con texto blanco y la tarjeta central glassmorphism.
- Las imágenes de fondo: `object-cover w-full h-full filter saturate-[0.7]`.
- Tracking: usar el índice de segmento actual (0..9), no `% stats.length`, para que cada uno de los 10 segmentos cambie la imagen de fondo.

### 2. Scroll local en lugar de ScrollTrigger pin
- Eliminar el `ScrollTrigger.create({ pin: true, ... })`. La sección vuelve a tener altura natural (`h-screen` se mantiene) y no afecta el scroll de la página.
- Añadir listener `wheel` en el contenedor del SVG (`containerRef`) con `{ passive: false }`:
  - Solo activo cuando el cursor está dentro (flag `isHover`).
  - `e.preventDefault()` solo si `isHover` es true → la página no hace scroll mientras se gira la rueda.
  - `targetIndicator += e.deltaY * 0.05`, `targetSpinner -= e.deltaY * 0.05 * 0.25`.
- Mantener el auto-spin lento como antes (12 deg/s) para que se sienta vivo cuando no hay interacción.
- Cursor: `cursor-grab` en hover del círculo para señalizar interactividad.
- Mobile: como no hay wheel, mantener auto-spin; añadir gesto opcional touch (drag vertical) en una segunda iteración si el usuario lo pide.

### 3. Estructura del DOM (orden z-index)
```
<section h-screen>
  <div bg-image-layer absolute inset-0 z-0 />     // fade images
  <div overlay absolute inset-0 z-10 />            // dark gradient + blur
  <div header z-20 />
  <div svg-container z-10 onMouseEnter/Leave />   // wheel target
  <div center-info z-30 />
  <div footer-hint z-20 />
</section>
```

## Archivos
- `src/components/ImpactSection.tsx` — edición puntual (no rewrite completo): añadir bg layer + listeners locales, quitar ScrollTrigger.
