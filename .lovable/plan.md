## Problema

En `EnfoquesArc.tsx`, la primera card aparece demasiado abajo al inicio del scroll. Esto ocurre porque `initialOffset = -cardSpacing * (totalCards - 1)` (≈ -0.84) coloca la primera card en un ángulo muy bajo del arco al `progress = 0`.

## Cambio

En `src/components/nuestras-acciones/EnfoquesArc.tsx`, dentro de `positionCards`:

- Reducir el desplazamiento inicial para que la primera card entre más cerca de la cresta del arco, no desde la parte inferior.
- Cambiar:
  ```ts
  const cardSpacing = 0.14;
  const initialOffset = -cardSpacing * (totalCards - 1);
  ```
  a algo como:
  ```ts
  const cardSpacing = 0.14;
  const initialOffset = -cardSpacing * (totalCards - 1) * 0.5;
  ```
  (o ajustar `cardSpacing` a ~0.11) para que la primera card empiece visible cerca del centro-derecha del arco en vez de hundida abajo.

- Recalcular `totalTravel = 1 - initialOffset` se mantiene igual para que la última card siga llegando al final del recorrido.

## Sin cambios

- Lógica de `ScrollTrigger`, pin, scrub.
- Estructura JSX, panel central, fallback mobile.
- Datos de enfoques.
