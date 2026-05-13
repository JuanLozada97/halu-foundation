# Plan: Arreglar slider Nosotros (pin + sincronía + hover scroll)

## Problemas
1. **El texto no cambia con la imagen**: la sección no está pinneada, así que el chequeo `inView` casi nunca pasa y el wheel no se hijackea.
2. **Layout desfasado**: imágenes se ven cortadas/por fuera (perspectiva tira hacia abajo) y la columna derecha tiene mucho aire.
3. **Falta**: avanzar también cuando el mouse está encima del slider y se hace scroll, sin necesidad de tener la sección pinneada.

## Solución

### 1. Pin con `sticky`
Envolver el grid en un wrapper de `100vh` con un hijo `sticky top-0 h-screen overflow-hidden`. Así la sección queda fija mientras se navegan los slides y el `wheel` se intercepta de forma confiable.

```
<section id="nosotros">
  <intro/>
  <div className="relative h-screen">
    <div ref=containerRef className="sticky top-0 h-screen grid md:grid-cols-2 overflow-hidden">
      <slider izquierda />
      <texto derecha />
    </div>
  </div>
</section>
```

### 2. Hover-driven scroll (nuevo)
Añadir un flag `isHoveringRef` (mouseenter/mouseleave en `containerRef`). En `onWheel`:
- Hijackear si `isHoveringRef.current === true` **o** si la sección está pinneada (rect.top ≤ 1 && rect.bottom ≥ vh − 1).
- Mantener la liberación al alcanzar primer/último slide para que el scroll continúe a la siguiente sección.

### 3. Layout
- `perspectiveOrigin: "50% 50%"` (no `100%`) para centrar el stack 3D verticalmente.
- Slides: `width 88%` del contenedor, `aspect-[5/4]` (mejor encuadre).
- Columna derecha: `flex items-center justify-center`, contenido en `max-w-md lg:max-w-lg`, padding `px-8 lg:px-12`. Divisor sutil `border-l border-border/40` en `md+`.

### 4. Texto sincronizado
Ya está cableado vía `setActiveIndex` + `key={activeIndex}` con fade-in. Con el pin arreglado y el hover scroll, se actualizará en cada paso.

### 5. Mobile (<768px)
Una columna; sticker se mantiene con slider 55vh y texto 45vh. Touch handlers ya cubren el caso.

## Archivos
- `src/components/AboutSection.tsx` — wrapper sticky, hover handlers, ajustes de perspectiva/layout.
