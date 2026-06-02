## Auto-rotación del slider 3D en AboutSection

Agregar rotación automática del stack de imágenes (1→2→3→1) cada 2 segundos, con pausa al hacer hover.

### Cambios en `src/components/AboutSection.tsx`

1. **Auto-play interval**
   - Dentro del `useEffect` existente, añadir un `setInterval` que cada 2000ms llame a `handleSlideChange("down")`.
   - Como `handleScrollDown` ya usa módulo (`% blocks.length`), el ciclo 3→1 funciona sin cambios.
   - Respeta `prefers-reduced-motion` (el efecto ya retorna temprano en ese caso).

2. **Pausa con hover**
   - Reutilizar los listeners `onMouseEnter` / `onMouseLeave` ya existentes.
   - Guardar el interval en una ref (`autoplayRef`); en `mouseenter` hacer `clearInterval`, en `mouseleave` reiniciarlo.
   - También pausar mientras una animación está en curso no es necesario: `handleSlideChange` ya hace early-return si `animatingRef.current` es true.

3. **Pausa también durante interacción manual (wheel/touch)**
   - Tras un `handleSlideChange` manual, reiniciar el timer para que el próximo auto-avance ocurra 2s después de la última interacción (evita saltos abruptos).

4. **Cleanup**
   - En el `return` del `useEffect`, limpiar el interval.

### Sin cambios

- Marcado JSX, estilos, textos, `HaluEsSection`, ni el resto del componente.
- Lógica de stack, transiciones GSAP, y sincronización del texto permanecen idénticas.