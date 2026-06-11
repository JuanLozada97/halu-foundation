## Refactor: Sección "Halü es"

Reemplazar el componente actual `src/components/HaluEsSectionGrid.tsx` por un layout radial centrado en el símbolo de Halü, eliminando toda la lógica e interactividad de pilares (selección, panel de detalle, imágenes, descripciones largas, estado activo).

### Estructura visual

```text
            ◦ Acción colaborativa
                 y solidaria
       ◦                              ◦
  Incidencia                      Compromiso
  local en la                       social
  agenda global
                  ┌────────┐
                  │  LOGO  │
                  │ Halü   │
                  │  es:   │
                  └────────┘
       ◦                              ◦
  Acción                          Educación y
  intersectorial,                 comunicación
  intercultural                   para el cambio
  e inclusiva
            ◦ Apuestas alternativas
                 al desarrollo
```

- Centro: símbolo `haluSymbol` (existente, `@/assets/halu-symbol.png`) dentro de un círculo con halo suave (reutilizando estilo actual del `Identity`: glow `bg-secondary/40 blur-2xl` + `rounded-full bg-background shadow-xl`). Debajo del logo, el texto destacado `Halü es:` en `font-heading` tamaño grande.
- Alrededor: 6 viñetas, cada una con un punto/ícono pequeño + el texto del concepto, posicionadas radialmente alrededor del centro en desktop (md+) mediante coordenadas absolutas. En mobile, fallback a lista vertical centrada (grid o flex column) para legibilidad.
- Líneas guía sutiles opcionales (SVG `stroke-primary/10`) conectando el centro con cada viñeta para reforzar la metáfora radial. Decoración de fondo (`BackgroundDecor` actual con blobs + grid) se mantiene.

### Contenido (al pie de la letra)

Las 6 viñetas, en este orden:

1. Acción colaborativa y solidaria
2. Compromiso social
3. Educación y comunicación para el cambio
4. Apuestas alternativas al desarrollo
5. Acción intersectorial, intercultural e inclusiva
6. Incidencia local en la agenda global

### Cambios técnicos

- Reescribir `src/components/HaluEsSectionGrid.tsx`:
  - Eliminar: `useState`, array `items` con `icon/description/supporting/image/details`, componentes `Identity`, `PilarCard`, `DetailPanel`, imports de íconos Lucide y `ArrowRight/ArrowUpRight`.
  - Mantener: import de `haluSymbol`, `BackgroundDecor`, `<section>` wrapper con `bg-halu-blue-light/20` y padding.
  - Nuevo array simple `const concepts: string[]` con los 6 textos.
  - Nuevo render: contenedor cuadrado relativo (ej. `aspect-square max-w-3xl mx-auto`) con el centro absolutamente posicionado y las 6 viñetas distribuidas en 6 ángulos (0°, 60°, 120°, 180°, 240°, 300°) usando `top/left` con `transform: translate(-50%,-50%)`.
  - Mobile (`< md`): renderizar viñetas como lista en columna debajo del logo central; ocultar la versión absoluta.
- No tocar `AboutSection.tsx` ni otros archivos: el componente se sigue invocando igual en línea 287.
- Sin nuevas dependencias.

### Accesibilidad

- `<h2>` con "Halü es" sigue presente para jerarquía semántica.
- Las viñetas como `<ul><li>` para que lectores de pantalla las anuncien como lista; el posicionamiento radial es puramente visual.
- `alt` del logo: "Símbolo de la Fundación Halü".
