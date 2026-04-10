
# Página de Historia de la Fundación Halü

## Resumen
Crear la página `/historia` con el contenido institucional proporcionado, siguiendo el mismo patrón de layout usado en `/transparencia` (Navbar + contenido + Footer).

## Archivos a crear/modificar

### 1. Crear `src/pages/Historia.tsx`
- Layout: Navbar + main + Footer (mismo patrón que Transparencia)
- **Hero de sección**: Banner con título "Nuestra Historia" y subtítulo breve, fondo `bg-halu-blue-dark` con texto blanco
- **Bloque narrativo**: Contenido dividido en párrafos con tipografía legible (`max-w-3xl`, centrado)
  - Párrafo 1: Origen en 2009, inspiración y presencia en +20 departamentos
  - Párrafo 2: Apuesta organizacional (capacidades, transformación, inclusión, biodiversidad)
  - Párrafo 3: Trayectoria y consolidación técnica/operativa
- **Recuadro destacado (callout)**: Tarjeta visualmente distinta (`bg-secondary/10` con borde `border-secondary`) para el logro HQAI 2025, con icono de certificación/premio
- Tipografía: `font-heading` para títulos, `font-sans` para cuerpo

### 2. Modificar `src/App.tsx`
- Importar `Historia` y agregar ruta `<Route path="/historia" element={<Historia />} />`

### 3. Verificar `src/components/Navbar.tsx`
- Ya tiene el enlace a `/historia` en el dropdown de "Nosotros" — no requiere cambios

## Diseño visual
- Hero oscuro (`bg-halu-blue-dark`) con texto blanco para coherencia con la marca
- Cuerpo sobre fondo `bg-background` (blanco) con texto `text-foreground`
- Recuadro HQAI con acento amarillo (`secondary`) para destacar el logro
- Responsive: texto y recuadro se adaptan a móvil
