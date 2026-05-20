## Objetivo
Agregar una nueva sección en la home, justo **antes** del bloque "Creemos en el poder de las comunidades" (en `src/components/AboutSection.tsx`), que presenta el símbolo de Halü al centro con la frase "Halü es:" y 6 viñetas distribuidas a su alrededor.

## Cambios

### 1. Asset del logo
- Copiar `user-uploads://Logo-2.png` → `src/assets/halu-symbol.png`.

### 2. Nuevo componente `src/components/HaluEsSection.tsx`
- Sección con fondo claro (`bg-background` o `bg-halu-blue-light/30`) y padding generoso (`py-20 md:py-28`).
- Título superior pequeño opcional ("Quiénes somos") + frase visual fuerte.
- **Composición desktop (md+)**: layout circular real. Contenedor cuadrado responsivo (`max-w-3xl aspect-square mx-auto relative`):
  - Símbolo Halü centrado (~180px) con la etiqueta **"Halü es:"** debajo o sobreimpresa en una tarjeta redondeada.
  - 6 viñetas posicionadas con `absolute` usando ángulos cada 60° (top, top-right, bottom-right, bottom, bottom-left, top-left). Cada viñeta = tarjeta `rounded-2xl` con ícono lucide-react + texto corto, sombra suave y borde fino `border-primary/20`.
  - Líneas/puntos decorativos opcionales (SVG sutil) conectando el centro con cada viñeta.
- **Composición mobile (<md)**: símbolo arriba con "Halü es:" y grid `grid-cols-1 sm:grid-cols-2 gap-4` de las 6 viñetas debajo (sin posicionamiento absoluto).
- Animaciones: `animate-fade-in-up` con `animationDelay` escalonado para cada viñeta.

### 3. Contenido de las 6 viñetas (íconos sugeridos)
1. Acción colaborativa y solidaria — `Handshake`
2. Compromiso social — `HeartHandshake`
3. Educación y comunicación para el cambio — `GraduationCap`
4. Apuestas alternativas al desarrollo — `Sprout`
5. Acción intersectorial, intercultural e inclusiva — `Users`
6. Incidencia local en la agenda global — `Globe`

### 4. Integración en `AboutSection.tsx`
- Importar y renderizar `<HaluEsSection />` dentro de la `<section id="nosotros">`, **antes** del `div` con el encabezado "Creemos en el poder de las comunidades" (línea ~253).
- Mantener todo lo demás intacto.

## Notas técnicas
- Usa tokens del design system: `primary`, `secondary`, `halu-blue-dark`, `halu-blue-light`, `rounded-2xl`, `font-heading`. Sin colores hardcoded.
- El símbolo central se muestra sobre un círculo blanco con sombra para que destaque incluso si el fondo de la sección es claro (el logo ya viene con fondo azul circular).
- Sin cambios de navegación, rutas ni lógica.

## Pregunta abierta
¿Prefieres el layout circular real (viñetas posicionadas radialmente alrededor del símbolo) en desktop, o un layout más simple tipo grid 3x2 con el símbolo arriba en todos los tamaños? El primero es más impactante visualmente pero ocupa más espacio.
