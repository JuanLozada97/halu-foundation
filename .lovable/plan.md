## Mover el componente arco interactivo a "Horizonte ético" (Enfoques)

Trasladar el patrón visual del nuevo `HaluEsSection` (arco de cards con scroll-pin GSAP + panel central reactivo) a la sección **01 — Horizonte ético** de `/nuestras-acciones`, donde están los 7 enfoques. Y restaurar el home a la versión previa.

### 1. Restaurar el home a su estado original

En `src/components/AboutSection.tsx`:
- Reemplazar el import y uso de `HaluEsSection` por `HaluEsSectionLegacy`.

Así el home vuelve al diseño inicial (grid clásica con modal/expand), sin el arco con scroll-pin ni la autorotación que añadimos recientemente. El componente nuevo `HaluEsSection.tsx` queda intacto (no se borra) por si se quiere recuperar.

### 2. Crear `EnfoquesArc.tsx` reutilizando el patrón del arco

Nuevo archivo `src/components/nuestras-acciones/EnfoquesArc.tsx` basado en el `HaluEsSection` actual, pero adaptado a los 7 enfoques:

- **Datos:** los 7 enfoques existentes en `EnfoquesGraph.tsx` (Derechos, Étnico-territorial, Género, Inclusión social, Acción sin daño, Ambiental, Ocupación humana). Cada uno mantiene su `label` y `content`. Se añade un color de chip basado en los colores del diagrama original (azules, verdes, amarillo) usando tokens semánticos del design system.
- **Card del arco:** versión simplificada de `PilarCard` — número, nombre del enfoque, barra de progreso. Sin icono lucide (los enfoques no tienen iconos definidos).
- **Panel central (Identity):** muestra el título "Enfoques", número activo (01/07) y el contenido completo del enfoque seleccionado en lugar del `supporting`. Sin logo Halü ni chip "Quiénes somos" — en su lugar un chip "Horizonte ético".
- **Animación GSAP:** copia exacta de la lógica del arco (ScrollTrigger pin + scrub, `positionCards`, ángulo y radio). Con 7 cards el `cardSpacing` se ajusta a `0.14` para que el arco no se sature.
- **Mobile / reduced motion:** fallback con scroll horizontal de cards + panel debajo, igual que en `HaluEsSection`.
- **Sin auto-rotación.** Aquí la interacción es por scroll/click, no por timer.

### 3. Integrar en `NuestrasAcciones.tsx`

En la sección `#horizonte`:
- Reemplazar `<EnfoquesGraph />` por `<EnfoquesArc />`.
- Mantener el `header` con "01 / Horizonte ético" arriba como contexto.
- `EnfoquesGraph.tsx` queda como archivo en el repo (no se borra) por si se necesita el grid de cards como fallback.

### Detalles técnicos

- El arco usa `h-screen` + `ScrollTrigger.pin`, por lo que la sección `#horizonte` perderá su `py-20 md:py-24` y se convertirá en una sección a pantalla completa anclada. El `scroll-mt-44` del tab sticky se mantiene en el wrapper externo para que el deeplink siga funcionando.
- Los colores de chip activo seguirán usando `--secondary` (amarillo Halü) para mantener consistencia con el resto del sitio, no los colores individuales del diagrama original.
- En desktop, al terminar el scroll del arco (último enfoque), el pin se libera y la página continúa con normalidad a la sección 02 — mismo comportamiento que ya validamos en el home.

### Sin cambios

- `HaluEsSection.tsx`, `HaluEsSectionLegacy.tsx` y `EnfoquesGraph.tsx` permanecen en el repo.
- Resto de secciones de `/nuestras-acciones` (02–05) intactas.
- Navbar, footer, rutas, SEO, sin cambios.
