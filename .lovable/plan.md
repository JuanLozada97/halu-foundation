## Fix: liberar el scroll y empalmar con el siguiente componente

El problema actual es que añadí una **segunda `<section>` con su propio fondo `bg-halu-blue-light/20`** justo después del bloque pinneado para mostrar el panel de detalle. Esto provoca dos cosas indeseadas:

1. Al terminar el pin, el usuario aterriza en una sección "extra" que no existía antes → sensación de salto / componente nuevo.
2. El empalme con `ImpactSection` (el siguiente componente original) ya no es directo, por lo que se ve "diferente" al terminar.

### Cambios en `src/components/HaluEsSection.tsx`

- **Eliminar** la segunda `<section>` que envuelve a `<DetailPanel>`. La sección Halü es debe volver a ser **un único bloque** (igual que antes del rediseño), de modo que al liberar el pin el flujo continúe directo hacia `ImpactSection`.
- **Mover el panel de detalle dentro del bloque pinneado**, como una tarjeta compacta anclada en la parte inferior del viewport (`absolute bottom-6 left-1/2 -translate-x-1/2`, ancho `max-w-3xl`). Así el usuario ve el detalle del pilar activo en tiempo real mientras hace scroll, sin necesidad de una sección adicional.
  - Versión compacta del panel: imagen pequeña a la izquierda (80–96px), título, 1 línea de descripción y CTA "Conoce más". Sin la lista de "detalles" (para que quepa).
  - Animación: `animate-fade-in` con `key={activeIndex}` en el panel para refrescar suavemente al cambiar de pilar.
- **Mantener `pinSpacing: true`** (ya está) para que ScrollTrigger reserve el espacio correcto y al terminar el pin la página continúe naturalmente con `ImpactSection`.
- **Asegurar `ScrollTrigger.refresh()`** después del primer render y en cambios de viewport/imagen, para que no queden offsets fantasma que generen "saltos" al liberar el pin.
- **Quitar el `BackgroundDecor` duplicado** del bloque eliminado (queda sólo el del bloque pinneado).
- **Mover el hint "Scroll"** un poco más arriba para no chocar con el nuevo panel inferior compacto.

### Fallback (móvil / reduced-motion)

Sin cambios respecto a lo actual: identidad + carrusel snap + `DetailPanel` completo debajo. Esto se renderiza como una sola `<section>`, así que el empalme con `ImpactSection` ya es correcto en esa rama.

### Validación

- Verificar en preview (1783px) que al hacer scroll dentro del pin las cards se mueven en arco, el panel compacto inferior se actualiza, y al llegar al final el pin se libera de forma directa sobre `ImpactSection` sin gap ni segunda sección visible.
- Verificar que al hacer scroll inverso el panel desaparece junto con el pin sin parpadeos.
- Verificar `prefers-reduced-motion` y mobile (<768px): se mantiene el carrusel + DetailPanel grande tal como están.

No se tocan otros componentes (`AboutSection`, `ImpactSection`, etc.).
