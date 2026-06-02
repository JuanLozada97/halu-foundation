## Arreglar animación de intercambio Misión ↔ Visión

**Problema actual:** Las clases `motion-safe:md:group-hover:translate-x-[calc(100%+2.5rem)]` no están funcionando: Tailwind JIT no compila bien el `calc()` con `+` dentro de un arbitrary value combinado con varios variants apilados (`motion-safe:md:group-hover:`), por lo que el efecto no se aplica (o se ve raro).

**Solución:** Reemplazar el approach 100% Tailwind por uno con estado React + `style` inline, que es más robusto y predecible.

### Cambios en `src/pages/MisionVision.tsx`

1. Añadir `useState` para `isHovered` en el componente.
2. El contenedor del grid (`div.container...grid`) recibe `onMouseEnter` / `onMouseLeave` que actualizan el estado. Se elimina `group`.
3. Detectar `prefers-reduced-motion` y desktop (`md` ≥ 768px) con un pequeño hook/efecto, para no animar en mobile ni si el usuario lo desactiva.
4. Cada `<article>` recibe:
   - `className`: se quitan las clases `motion-safe:md:group-hover:translate-x-...`. Se deja `transition-transform duration-700 ease-in-out` (junto con shadow/colors).
   - `style={{ transform: shouldAnimate && isHovered ? 'translateX(<sign>calc(100% + 2.5rem))' : 'translateX(0)' }}`
     - Misión: signo `+`
     - Visión: signo `-`

### Resultado esperado
- En desktop, al pasar el mouse por cualquiera de las dos cards (o por el contenedor), Misión se desliza a la derecha y Visión a la izquierda, cruzándose suavemente en 700ms.
- Al sacar el mouse vuelven a su sitio.
- En mobile y con `prefers-reduced-motion`, no hay desplazamiento.
- Se conservan colores, tipografías, sombras, íconos y la animación de entrada GSAP (`mv-card`).

### Alcance
Solo `src/pages/MisionVision.tsx`. No se toca el resto de la página ni otros componentes.