

# Rediseño editorial de la sección "Nuestros Programas"

## Estructura visual

```text
┌─────────────────────────────────────────────────────┐
│  DESKTOP                                            │
│  ┌──────────────┐  ┌──────────┬──────────┐          │
│  │  Nuestros    │  │ 01       │ 02       │          │
│  │  Programas   │  │ [img]    │ [img]    │          │
│  │              │  │ Título   │ Título   │          │
│  │  Texto de    │  │ Desc     │ Desc     │          │
│  │  apoyo       │  ├──────────┼──────────┤          │
│  │              │  │ 03       │ 04       │          │
│  │  [img feat]  │  │ [img]    │ [img]    │          │
│  │              │  │ Título   │ Título   │          │
│  └──────────────┘  │ Desc     │ Desc     │          │
│                    ├──────────┴──────────┤          │
│                    │ 05  [img] Título    │          │
│                    │ Desc (full width)   │          │
│                    └────────────────────-┘          │
└─────────────────────────────────────────────────────┘
```

## Cambios

### 1. Instalar GSAP
- `npm install gsap` para las animaciones scroll-triggered

### 2. Reescribir `src/components/ProgramsSection.tsx`
- Layout de dos columnas (`lg:grid-cols-[1fr_2fr]`)
- **Columna izquierda (sticky)**: título grande, párrafo de apoyo, imagen destacada pequeña del primer programa
- **Columna derecha**: grid 2 columnas con las 5 tarjetas (4 en grid 2x2 + 1 a ancho completo)
- Cada tarjeta: número (`01`-`05`), imagen con `aspect-[4/3]` y `object-cover`, título, descripción corta
- Tarjetas con `rounded-xl`, `shadow-sm`, hover con `shadow-md` y ligero translate
- Mantener las mismas imágenes reales de `@/assets/programs/`
- GSAP ScrollTrigger: fade-in + translateY staggered en las tarjetas
- Responsive: en mobile, columna izquierda arriba, grid 1 columna

### 3. Sin cambios en otros archivos
- No se toca el navbar, footer ni otras secciones

## Archivos
- **Instalar**: `gsap`
- **Reescribir**: `src/components/ProgramsSection.tsx`

