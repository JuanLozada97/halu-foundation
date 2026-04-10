

# Carrusel animado en el Hero de la página de inicio

## Resumen

Reemplazar la imagen estática del hero por un carrusel de fondo con transición automática tipo "cinta de cine", mostrando fotografías de las acciones de la Fundación. El texto y botón "Conoce más" se mantienen superpuestos.

## Archivos a modificar

### 1. Copiar las 4 imágenes subidas a `src/assets/`
- `Banner_007-2.jpg` — Actividad con niños
- `proyectos_002.jpg` — Niña pintando piedras
- `Comunidad-Piedra-Tonina-en-Cazuarito-Vichada-e1752666044384.jpg` — Día Mundial del Agua
- `Ninas-Tres-de-Abril-scaled.jpg` — Talleres con comunidad

### 2. Modificar `src/components/HeroSection.tsx`
- Reemplazar la imagen estática por un array de imágenes del carrusel
- Implementar transición automática con `useEffect` + `setInterval` (cada ~4 segundos)
- Efecto de crossfade suave entre imágenes (opacity transition CSS)
- Todas las imágenes se renderizan como `<img>` absolutas apiladas; solo la activa tiene `opacity-100`
- Mantener el overlay oscuro semitransparente y el contenido de texto/botón sin cambios
- Agregar indicadores (dots) opcionales en la parte inferior para mostrar la imagen actual

### 3. Agregar keyframe en `tailwind.config.ts` (si necesario)
- Posiblemente no sea necesario si se usa transición CSS inline con `transition-opacity duration-1000`

## Diseño visual
- Transición crossfade suave (1s) entre imágenes
- Rotación automática cada 4 segundos, loop infinito
- Overlay `bg-halu-blue-dark/70` se mantiene para legibilidad del texto
- Las imágenes usan `object-cover` para llenar toda la sección hero
- Responsive: funciona igual en móvil y escritorio

## Nota
Las 4 imágenes subidas se usarán como inicio. Más adelante se pueden agregar más fotografías al array simplemente importándolas.

