# Plan: Fix background overlay + scope wheel hijack to the ring only

Dos ajustes puntuales en `src/components/ImpactSection.tsx`.

## 1. Imagen de fondo más sutil (no por delante)
- Reducir opacidad inicial del `<img>` inyectado a `0.55` (no `1`) → siempre detrás del overlay.
- Subir la opacidad del overlay oscuro de `/85-/80-/85` a `/90-/88-/90` y mantener `backdrop-blur-sm`, para garantizar contraste WCAG AA y que la imagen no compita visualmente con el wheel.
- Confirmar `pointer-events-none` explícito en `bgLayer` (no captura mouse).

## 2. Hijack del wheel solo cuando el cursor está sobre el anillo (ring)
Hoy el `containerRef` cubre toda la sección, así que el wheel se bloquea en todo el background → el usuario queda atrapado.

Cambios:
- Eliminar `onMouseEnter` / `onMouseLeave` con flag global.
- En cada evento `wheel`, calcular la distancia del cursor al centro:
  ```ts
  const dx = e.clientX - (rect.left + centerX);
  const dy = e.clientY - (rect.top + centerY);
  const dist = Math.hypot(dx, dy);
  const overRing = dist >= innerRadius && dist <= outerRadius;
  ```
  - Si `overRing` → `e.preventDefault()` y ajustar `targetIndicator/Spinner`.
  - Si NO → no hacer nada → la página hace scroll normal y se sale de la sección.
- Añadir `mousemove` que toggla una clase `cursor-grab` solo cuando el cursor está sobre el anillo; fuera, cursor por defecto.
- Capturar `innerRadius` en una variable de scope del effect (hoy es local a `build`); guardarla en una ref/let externa para usarla en el handler.

## Resultado esperado
- Mouse encima del anillo giratorio → wheel acelera la rueda, scroll de página se bloquea.
- Mouse fuera del anillo (header, footer, centro o esquinas) → scroll normal, se puede pasar a la siguiente sección.
- La imagen de fondo se ve detrás de un overlay más fuerte, nunca tapando la rueda ni el centro.

## Archivos
- `src/components/ImpactSection.tsx` — edición puntual.
