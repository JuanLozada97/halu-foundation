
# Rediseño interactivo — Horizonte ético

## Objetivo
Reemplazar el arco animado de tarjetas (`EnfoquesArc`) y la imagen estática del diagrama por un componente único donde el gráfico de los 7 enfoques es el punto principal de interacción: al hacer clic sobre un sector, el contenido correspondiente aparece en un panel elegante, sin modales ni tarjetas duplicadas.

## Alcance
- **Sí se toca:** subsección `#horizonte` de `src/pages/NuestrasAcciones.tsx` y creación de un nuevo componente `EnfoquesInteractivo`.
- **No se toca:** hero, tabs sticky, y las subsecciones 02, 03, 04 y 05.

## Estructura visual

```text
Desktop (≥ lg)                          Tablet / Mobile
┌──────────────────────────────┐        ┌──────────────────────────┐
│  Gráfico SVG interactivo     │        │  Gráfico SVG interactivo │
│  (7 sectores clickeables)    │        │  (o lista de 7 botones)  │
│                              │        ├──────────────────────────┤
│         ⇢ activo             │        │  Panel del enfoque       │
├──────────────────────────────┤        │  seleccionado            │
│  Panel del enfoque activo    │        │                          │
│  (título + descripción)      │        │                          │
└──────────────────────────────┘        └──────────────────────────┘
        Split 5 / 7                            Stack vertical
```

## Nuevo componente `src/components/nuestras-acciones/EnfoquesInteractivo.tsx`

1. **Gráfico interactivo (SVG inline)**
   - SVG circular replicando el diagrama actual: 7 sectores dispuestos radialmente alrededor de un círculo central azul institucional con la palabra **ENFOQUES**.
   - Cada sector es un `<button>` (o `<g role="button" tabIndex={0}>`) con:
     - `aria-label` = "Enfoque de derechos", etc.
     - `aria-pressed` según selección.
     - Estados: hover (elevación suave + saturación), focus visible (anillo `--halu-yellow`), active (fill `--halu-blue`, texto blanco), inactivos (opacidad ~0.55, sin desaparecer).
   - Transición `fill`/`opacity` 250 ms `ease-out`. Se respeta `prefers-reduced-motion`: la transición se reduce a 0 ms.
   - El SVG usa `viewBox` para no deformarse; `max-w` acotado en cada breakpoint.

2. **Panel informativo**
   - `role="region"` con `aria-live="polite"` para anunciar el cambio.
   - Contiene: badge "Enfoque activo", `h3` con el nombre, párrafos con el texto **exacto** provisto por el usuario (incluida la variante extendida del enfoque de ocupación humana con sus tres párrafos).
   - Cambio de contenido con `fade-in` suave (opacity 0 → 1 en 200 ms) sin desplazamientos bruscos.
   - Fondo semiopaco (`bg-card/90 backdrop-blur`) para asegurar contraste sobre la marca de agua.

3. **Fallback accesible**
   - Debajo del gráfico, siempre visible en móvil y como respaldo en desktop: lista de 7 `<button>` con los nombres de los enfoques (chips). Sincronizados con el estado del gráfico.
   - Permiten navegar entre enfoques con teclado (Tab + Enter/Space) y con flechas dentro del grupo (`role="radiogroup"` opcional).

4. **Estado inicial**
   - `activeId = "derechos"` (Enfoque de derechos seleccionado por defecto).
   - Encima del panel se muestra la instrucción: *"Selecciona uno de los enfoques para conocer su contenido."* (visible solo hasta la primera interacción del usuario, luego se atenúa).

5. **Marca de agua**
   - Capa de fondo `absolute inset-0 -z-10 pointer-events-none` con `opacity: 0.06–0.09`.
   - Patrón SVG generado inline compuesto por siluetas iconográficas que representan diversidad poblacional/territorial: figuras afrodescendientes, campesinas, personas mayores con bastón, silla de ruedas, persona gestante, siluetas urbanas y rurales (montañas + edificios), diversidades de género (símbolos ⚧).
   - Se coloca detrás del gráfico y del panel; los textos siempre sobre superficie con backdrop-blur para conservar legibilidad (WCAG AA).

## Cambios en `src/pages/NuestrasAcciones.tsx`

1. Eliminar el import y uso de `EnfoquesArc`.
2. Eliminar el bloque `<div className="container max-w-4xl pb-12 md:pb-16">` que muestra la imagen estática `enfoquesImage` (queda reemplazado por el gráfico interactivo).
3. Eliminar el import ahora sin uso: `enfoquesImage`.
4. Insertar `<EnfoquesInteractivo />` dentro de la sección `#horizonte`, después del `<header className="acc-header">`.
5. No modificar el título, la introducción ni las tabs sticky.

## Contenido (textos exactos que se usarán en el nuevo componente)

Se incorporan literales, respetando la versión completa del enfoque de ocupación humana con sus tres párrafos y las correcciones menores de puntuación indicadas en el mensaje. No se resume ni se reescribe.

## Accesibilidad
- Botones semánticos (`<button>` reales dentro del SVG o wrappers).
- Teclado: Tab entre sectores, Enter/Space selecciona, flechas ← → opcionales para recorrer.
- `focus-visible` con anillo amarillo `--halu-yellow` sobre azul institucional.
- Contraste ≥ 4.5:1 en textos, ≥ 3:1 en bordes de sectores.
- `prefers-reduced-motion`: se anulan las transiciones (`transition-none`).
- Panel con `aria-live="polite"` y `aria-atomic="true"`.

## Responsividad
- **≥ 1024 px:** grid `lg:grid-cols-12` — gráfico `col-span-5`, panel `col-span-7`, ambos sticky-alineados.
- **768–1023 px:** stack vertical, gráfico centrado (`max-w-md`), panel debajo.
- **< 768 px:** gráfico reducido (`max-w-xs`); si es demasiado pequeño para tocar cómodamente, se oculta con `sr-only` alternativo y quedan los 7 botones-lista como control principal. Panel a ancho completo.

## Validación
- Revisar en escritorio (1440), tablet (834) y móvil (390) con Playwright.
- Verificar que ningún texto se corta y que el panel crece con contenido largo (enfoque de ocupación humana).
- Confirmar que las tabs sticky y las secciones 02–05 no cambian.

## Archivos afectados
- **Nuevo:** `src/components/nuestras-acciones/EnfoquesInteractivo.tsx`
- **Modificado:** `src/pages/NuestrasAcciones.tsx` (imports + sección #horizonte)
- **Sin cambios pero queda huérfano:** `src/components/nuestras-acciones/EnfoquesArc.tsx` y `EnfoquesGraph.tsx` — se pueden dejar en el repo por seguridad o eliminar. Propongo **eliminarlos** para mantener el código limpio.
