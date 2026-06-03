# Mejorar contraste en página Nuestro Equipo

La página actualmente se ve casi totalmente blanca, sin separación visual entre secciones. Voy a darle más profundidad y jerarquía usando los tokens del sistema (sin colores arbitrarios).

## Cambios en `src/pages/NuestroEquipo.tsx`

1. **Fondo general de la página**
   - Cambiar `bg-background` del wrapper por `bg-halu-gray-light` (gris muy suave de marca) para que las secciones blancas resalten.

2. **Sección de texto introductorio**
   - Envolver el párrafo en una **card** con:
     - `bg-card` / fondo blanco real
     - Borde sutil `border border-border`
     - `rounded-3xl`, `shadow-sm`, padding generoso (`p-8 md:p-12`)
     - Una pequeña **barra decorativa** arriba (`bg-secondary` amarillo o `bg-primary` azul) para anclar visualmente
   - Texto en `text-foreground` con peso medio para mejor legibilidad.

3. **Sección de imagen del equipo**
   - Añadir un **marco/contenedor** con fondo degradado suave usando tokens (`from-halu-blue-light/30 via-background to-halu-yellow/20`) y padding, de modo que la imagen quede enmarcada y no flote sobre blanco puro.
   - Mantener `rounded-3xl` y añadir `shadow-lg` y `ring-1 ring-border` a la imagen.

4. **Hero**
   - Reforzar el contraste del subtítulo: cambiar `text-muted-foreground` por `text-halu-gray-dark` para que "Diversidad, saberes y territorio." se lea con más fuerza.
   - Mantener los blobs animados existentes.

5. **Separadores visuales**
   - Añadir más espaciado vertical entre secciones ya está bien; agregar un divisor sutil opcional (línea con gradiente) entre el hero y el contenido principal.

## Tokens utilizados (todos ya existen en `index.css`)
- `--background`, `--card`, `--border`, `--foreground`
- `--halu-gray-light`, `--halu-gray-dark`
- `--halu-blue-light`, `--halu-yellow`, `--primary`, `--secondary`

## Lo que NO cambia
- Estructura de secciones y contenido textual
- Animaciones GSAP existentes
- Navbar y Footer
- Imagen del equipo

¿Apruebas que aplique estos cambios?
