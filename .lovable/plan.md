

# Rediseño de la sección "Nosotros" — Narrativa humana y emocional

## Resumen
Reemplazar la sección actual de viñetas/tarjetas rígidas por un diseño narrativo, cálido y visual que comunique el propósito de Halü con storytelling y cercanía.

## Cambios en `src/components/AboutSection.tsx`

Reescribir completamente el componente con esta estructura:

### Bloque 1 — Encabezado emocional
- Título grande y humano: **"Creemos en el poder de las comunidades"**
- Subtítulo/párrafo introductorio breve que explique el propósito de Halü en lenguaje simple y cercano (2-3 líneas)
- Centrado, con amplio espaciado vertical (`py-24` o más), fondo blanco (`bg-background`)
- Acento decorativo sutil: una línea o forma orgánica en `secondary` (amarillo) debajo del título

### Bloque 2 — Tres bloques visuales narrativos (alternados)
Tres secciones con layout **imagen + texto alternado** (imagen izquierda/derecha), no tarjetas con bordes:

1. **"Acompañamos vidas y territorios"**
   - Imagen placeholder (Unsplash: comunidad/personas) con `rounded-2xl` y formas orgánicas (clip-path o blob shape sutil)
   - Texto descriptivo enfocado en impacto: presencia en +20 departamentos, acompañamiento a miles de personas

2. **"Fortalecemos saberes locales"**
   - Layout invertido (texto izquierda, imagen derecha)
   - Texto sobre desarrollo de capacidades, inclusión de saberes, diversidad étnica

3. **"Transformamos realidades juntos"**
   - Texto sobre construcción colaborativa, modelos flexibles, comunidades como protagonistas

- En móvil: todos apilan verticalmente (imagen arriba, texto abajo)
- Sin bordes ni sombras de tarjeta; separación visual con espaciado generoso
- Imágenes desde Unsplash (URLs directas de temática humanitaria/comunidad) como placeholders

### Estilo visual
- Fondo limpio (`bg-background`) sin `bg-muted` para evitar rigidez
- Formas orgánicas sutiles: `rounded-2xl` / `rounded-3xl` en imágenes, decoraciones con blobs CSS o círculos difusos en `secondary/20`
- Tipografía: `font-heading` para títulos de bloque, `font-sans` para párrafos
- Colores cálidos: títulos en `text-primary`, párrafos en `text-muted-foreground`, acentos en `secondary`
- Espaciado amplio entre bloques (`gap-16 md:gap-24`)

## Archivos afectados
- **`src/components/AboutSection.tsx`** — reescritura completa (único archivo modificado)

