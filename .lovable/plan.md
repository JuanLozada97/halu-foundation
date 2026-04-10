

# Rediseño de la página "Nuestra Historia"

Transformar la página actual (bloque de texto largo) en una experiencia visual por secciones con imágenes alternadas, cifras destacadas e iconos.

## Archivos

- **Copiar** las 3 imágenes subidas a `src/assets/`:
  - `comunidad-piedra-tonina-2.jpg`
  - `mujer-filtro-rancho.jpg`
  - `filtro-casa-teresa.jpg`
- **Reescribir** `src/pages/Historia.tsx`

## Estructura de la nueva página

### Hero con imagen de fondo
- Imagen: `comunidad-piedra-tonina-2.jpg` (la foto grupal junto al río)
- Overlay oscuro para contraste
- Título: "Nuestra Historia"
- Subtítulo: "Más de 15 años caminando junto a las comunidades de Colombia"
- Altura ~60vh, centrado

### Bloque 1 — Origen (imagen izquierda + texto derecha)
- Imagen: `comunidad-piedra-tonina.jpg` (ya existente en assets)
- Año destacado: **2009**
- Título: "Donde todo comenzó"
- Texto (2-3 líneas): nacimiento de la fundación, inspirada por la justicia social y la vida digna

### Bloque 2 — Impacto (texto izquierda + imagen derecha)
- Imagen: `mujer-filtro-rancho.jpg`
- Cifra destacada grande: **+20 departamentos**
- Título: "Presentes donde más se necesita"
- Texto breve: presencia en territorios rurales, zonas de frontera y regiones de conflicto

### Bloque 3 — Enfoque (3 mini-bloques con iconos)
- Fondo azul oscuro para contraste
- 3 columnas con iconos (lucide-react): capacidades y saberes, diversidad cultural, biodiversidad
- Título de sección: "Lo que nos mueve"
- Cada bloque: icono + título corto + 1 línea de texto

### Bloque 4 — Certificación HQAI (imagen izquierda + texto derecha)
- Imagen: `filtro-casa-teresa.jpg`
- Icono Award + badge "2025"
- Título: "Un reconocimiento que nos impulsa"
- Texto breve sobre la certificación HQAI, una de las 4 organizaciones en Sudamérica

### Frase emocional (cierre)
- Fondo azul oscuro, texto centrado grande
- Cita: "El cambio real nace del encuentro, la solidaridad y la acción colectiva."

## Estilo visual
- Secciones alternadas fondo claro / oscuro para ritmo visual
- Espaciado amplio (py-20 a py-28)
- Imágenes con `rounded-2xl` y formas orgánicas (como AboutSection)
- Tipografía: `font-heading` para títulos, tamaños grandes
- Responsive: columnas se apilan en móvil
- Reutiliza patrones existentes del proyecto (colores halu, clases Tailwind)

