# Plan: Unificar slider e info en un solo contenedor

## Problema
Hoy el slider y el texto viven en columnas separadas de un `grid grid-cols-2`. Las imágenes están posicionadas con `left: 50%` **dentro de la columna izquierda** (que ya mide 50vw), entonces aparecen desplazadas hacia el centro de la pantalla y, con la perspectiva 3D, se desbordan visualmente. Además el espacio queda mal repartido porque cada columna se gestiona por separado.

## Solución
Pasar a **un único contenedor flex** que aloja ambos: la pila de slides y el bloque de texto, lado a lado dentro del mismo plano. Esto permite controlar el espacio con `gap`, `padding` y anchos relativos sin que la perspectiva 3D dependa del ancho de una columna grid.

### Nueva estructura

```
<div ref=containerRef sticky top-0 h-screen overflow-hidden>
  <div className="h-full w-full flex items-center justify-center gap-12 lg:gap-20 px-8 lg:px-16">
    {/* Pila de imágenes (izquierda) */}
    <div ref=sliderRef
         className="relative shrink-0 w-[42%] max-w-[640px] h-[70vh]"
         style={{ perspective: 250, perspectiveOrigin: '50% 50%' }} />

    {/* Texto (derecha) */}
    <div ref=textRef key={activeIndex}
         className="flex-1 max-w-lg space-y-5">
      …
    </div>
  </div>
</div>
```

Cambios clave:
- **Mismo div padre flex**: el `gap` y `px` controlan la separación; ya no hay grid de 50/50.
- **Slider con ancho propio (~42% del viewport, máx 640px) y altura 70vh**: ya no ocupa toda la columna, así la pila 3D queda contenida y centrada.
- **Slides**: mantener `absolute top-1/2 left-1/2 translate(-50%,-50%)`, pero ahora `left: 50%` se calcula respecto al sliderRef (que mide ~42vw), por lo que los slides quedan centrados dentro de su propio caja, no desplazados al centro de la pantalla.
- Reducir el ancho del slide a `w-full` del sliderRef y `aspect-[5/4]`.
- En mobile (<768px): cambiar a `flex-col` con slider arriba (50vh) y texto abajo, mismo gap reducido.

### Lógica JS
Sin cambios estructurales: `containerRef` sigue siendo el wrapper sticky, hover/wheel/touch handlers se mantienen igual. Solo cambia el JSX y el tamaño del slider.

## Archivos
- `src/components/AboutSection.tsx` — reemplazar el bloque grid por flex unificado y ajustar dimensiones del slider.
