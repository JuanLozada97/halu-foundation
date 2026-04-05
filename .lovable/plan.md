

# Rediseño Visual — Home Fundación Halü

Modernización de la paleta, tipografía y espaciado para lograr un diseño más limpio, profesional y accesible.

## Archivos a modificar

### 1. `src/index.css` — Nueva paleta de colores CSS
Reemplazar las variables CSS con los nuevos valores:
- `--primary`: azul #1E3A8A (menos saturado)
- `--foreground`: gris oscuro #334155
- `--secondary`: amarillo suave #FACC15
- `--accent`: beige/gris claro #F5F5F4 (en vez de naranja fuerte)
- `--muted-foreground`: gris medio #64748B
- `--halu-blue-dark`: #0F2A5A
- `--halu-orange`: #F97316 (más suave)
- `--halu-gray-light`: #F8FAFC
- Fondo general: #FFFFFF

### 2. `src/components/HeroSection.tsx`
- Overlay con el nuevo azul `#0F2A5A` a ~70% opacidad
- Botón CTA: fondo `#1E3A8A`, texto blanco
- Aumentar padding vertical (py-24 o más)

### 3. `src/components/AboutSection.tsx`
- Fondo blanco o `#F8FAFC`
- Título en `#0F2A5A`, texto en `#334155`, subtexto `#64748B`
- Botón: borde azul, fondo transparente, hover suave
- Aumentar padding (py-24)

### 4. `src/components/ImpactSection.tsx`
- Fondo: `#0F2A5A` (azul profundo pero no agresivo)
- Números: blanco `#FFFFFF` en vez de amarillo
- Iconos: blanco o azul claro `#8DBAED`
- Aumentar padding (py-24)

### 5. `src/components/ProgramsSection.tsx`
- Fondo: `#F8FAFC` (gris muy claro) en vez de naranja
- Texto de títulos: `#0F2A5A`
- Cards: fondo blanco, sombra suave, bordes redondeados (rounded-2xl)
- Iconos: fondo azul claro suave, icono en azul `#1E3A8A`

### 6. `src/components/ContactSection.tsx`
- Fondo: `#0F2A5A` (coherente con impacto)
- Título: amarillo suave `#FACC15`
- Botón envío: `#1E3A8A` con texto blanco
- Aumentar padding (py-24)

### 7. `src/components/Navbar.tsx`
- Sin cambios estructurales, solo heredará los nuevos colores vía variables CSS

### 8. `src/components/Footer.tsx`
- Sin cambios estructurales, heredará nuevos colores

### 9. `tailwind.config.ts`
- Actualizar valores de `halu` colors para coincidir con la nueva paleta

## Resultado esperado
Transición de un diseño con colores saturados y contrastes fuertes a un diseño limpio estilo ONG/SaaS profesional, con jerarquía visual clara y cumplimiento WCAG AA.

