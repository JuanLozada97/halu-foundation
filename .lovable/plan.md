# Mejorar contraste visual en /mision-vision

Objetivo: romper el exceso de blanco usando acentos de la paleta Halü (azul `#01359d`, azul claro `halu-blue-light`, amarillo `halu-yellow`, naranja `halu-orange`) sin tocar el contenido ni la estructura.

## Cambios propuestos (solo `src/pages/MisionVision.tsx`)

### 1. Fondo general de la página
- Cambiar `bg-background` del wrapper raíz por un fondo suave tintado: degradado vertical `from-halu-blue-light/15 via-background to-halu-blue-light/10` para dar continuidad cálida-fría en toda la página.

### 2. Sección "Misión y Visión" (cards)
- Reforzar el fondo de la sección con una banda tintada `bg-halu-blue-light/20` y un patrón de puntos sutil (SVG) en `opacity-[0.05]` para textura.
- **Card Misión** (azul): añadir un acento amarillo en la esquina (badge/línea decorativa `bg-halu-yellow`) y un borde interno `ring-1 ring-white/15` para profundidad.
- **Card Visión** (blanca): cambiar el fondo plano blanco por `bg-gradient-to-br from-white to-halu-blue-light/40`, reforzar el borde a `border-2 border-[#01359d]/15`, y añadir una línea decorativa superior `bg-halu-orange` para equilibrar el azul de la otra card.
- Aumentar contraste del párrafo de Visión usando `text-[#01359d]/90` (mantener color, mejor jerarquía) y `font-medium`.

### 3. Sección del Collage
- Sustituir `bg-muted/30` por una banda con más identidad: `bg-[#01359d]` (azul profundo) con decoración de blobs suaves (amarillo/azul claro) ya usados en el header.
- Agregar título/eyebrow visual con borde decorativo no aplica (no cambiar contenido) — solo aplicar a las imágenes un `ring-2 ring-white/20` y un `shadow-lg` para que destaquen sobre el azul.
- Hover: mantener `scale-110` y añadir `ring-halu-yellow` en focus/hover para acento.

### 4. Encabezado (hero)
- Ya tiene gradiente, pero se ve plano. Intensificar los blobs existentes (subir `opacity` de 50→65 y 40→55) y añadir un tercer blob `halu-orange/30` pequeño para acento cálido.
- Subrayar el divisor amarillo: cambiar `bg-secondary` → mantener pero hacer `w-20 h-1.5` para más presencia.

## Notas
- Cero cambios de copy, estructura DOM, animaciones GSAP ni rutas.
- Mantengo los tokens del design system y colores ya declarados en Tailwind (`halu-blue`, `halu-blue-light`, `halu-blue-dark`, `halu-yellow`, `halu-orange`, `secondary`).
- Contraste AA preservado: texto blanco sobre `#01359d`, y `#01359d` sobre fondos claros tintados.
