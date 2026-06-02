## Rediseño "Halü es" — Pilares en arco con scroll

Adaptaremos el concepto del componente `Team` (arco de cartas animado con GSAP + ScrollTrigger pin) a la sección **"Halü es"**, manteniendo el contenido actual (6 pilares, Halü logo, paleta azul/amarillo) e integrándolo con la identidad de la fundación.

### Concepto visual

```text
       ╭───────────────────────────────╮
       │   QUIÉNES SOMOS · Halü es     │
       │                               │
       │     [ logo Halü centrado ]    │
       │   "Halü es {frase activa}"    │
       │                               │
       │   ◜ ◜ ◜ [card] ◝ ◝ ◝         │  ← arco de 6 cards
       │       que rota con scroll     │
       ╰───────────────────────────────╯
   01 / 06 · Pilar activo        scroll ↓
```

- Sección con `position: relative`, altura `100svh`, fondo `bg-halu-blue-light/20` + blobs y grid sutil (se reutilizan los actuales).
- Logo Halü + título "Halü es" + frase dinámica (`active.supporting`) **centrados** en el medio de la sección.
- Las 6 cards de pilares se distribuyen en un arco inferior y se deslizan horizontalmente a medida que el usuario hace scroll (sección "pinneada" durante ~5–7 viewports).
- Cada card mantiene el estilo institucional actual: fondo blanco, borde sutil, número monoespaciado, ícono Lucide en chip azul, título del pilar. Hover: leve saturación de imagen + lift.
- La card más cercana al centro del arco se considera "activa": se resalta con `ring-secondary` + chip amarillo, y actualiza la frase dinámica y un panel de detalle debajo (descripción + lista "Cómo lo vivimos" + CTA "Conoce más").

### Comportamiento de scroll (desktop)

1. Al llegar la sección al top, se hace `pin` con `ScrollTrigger` por `window.innerHeight * 6`.
2. `scrub: true` mapea el progreso (0 → 1) a la posición angular de las cards en el arco (mismo cálculo que el ejemplo: `arcAngle = Math.PI * 0.4`, `radius` dependiente del ancho).
3. En cada `onUpdate` se calcula qué card está más cerca del centro del arco y se setea `activeIndex` (con throttle por igualdad para no re-renderizar de más).
4. El panel inferior de detalle hace `animate-fade-in` cuando cambia `activeIndex`.

### Comportamiento responsive (mobile, <900px)

- Se desactiva el pin/arco. En su lugar:
  - Logo + título + intro arriba.
  - Carrusel horizontal con `snap-x snap-mandatory` y las 6 cards (misma estética).
  - Al hacer tap en una card, se selecciona y se muestra el detalle debajo (igual que hoy).
- Se usa `useIsMobile()` para condicionar el efecto GSAP.

### Accesibilidad y motion

- Respetar `prefers-reduced-motion`: si el usuario lo prefiere, se renderiza el layout actual (grid 2 columnas + detalle centrado) sin pin ni animación de arco.
- Cards son `<button>` con `aria-pressed` y foco visible (`focus-visible:ring-primary`).
- Imágenes con `alt` descriptivo y `loading="lazy"`.

### Cambios de archivos

- **Editar** `src/components/HaluEsSection.tsx`:
  - Mantener el array `items` (sin cambios de contenido).
  - Reemplazar el layout actual (grid sticky + panel) por la nueva estructura: header centrado + contenedor de arco + panel de detalle.
  - Añadir `useLayoutEffect` con `gsap.registerPlugin(ScrollTrigger)` y `positionCards(progress)` adaptado (origen del arco en la parte inferior para que las cards "asomen" desde abajo hacia el centro).
  - Cleanup correcto (`trigger.kill()`, `removeEventListener`).
- **No tocar** ningún otro componente ni `AboutSection.tsx` (`HaluEsSection` ya está montado dentro de él).
- `HaluEsSectionLegacy.tsx` se conserva como fallback (ya existe).
- `gsap` ya es dependencia del proyecto (usada en `NuestroEquipo.tsx`), no se instala nada nuevo.

### Detalles técnicos (resumen)

- Hook: `useIsMobile()` para bifurcar la rama móvil/desktop.
- Estado: `const [activeIndex, setActiveIndex] = useState(0)` actualizado tanto por scroll (desktop) como por tap (mobile).
- GSAP: `ScrollTrigger.create({ trigger, start: "top top", end: "+=600%", pin: true, scrub: true, onUpdate })`.
- Cálculo del activo: `Math.round(progress * (items.length - 1))`.
- Tokens del design system: `text-primary`, `bg-secondary`, `border-primary/10`, `bg-halu-blue-light/20`, `font-heading`, `font-mono` (sin colores hardcoded).
- Tipografías y estilo de chips/numeración se mantienen iguales al diseño actual para preservar identidad.

### Validación

- Verificar en preview a 1783px (actual) que el pin funciona y las cards recorren el arco suavemente.
- Verificar en <900px que aparece el carrusel y desaparece el pin.
- Verificar que `prefers-reduced-motion` cae al fallback estático.
