## Objetivo

Hacer la sección "Cooperantes" (`PartnersStrip`) más llamativa y aumentar su tamaño para que las marcas se vean correctamente, sin alterar la lista de aliados ni el comportamiento de scroll.

## Cambios en `src/components/PartnersStrip.tsx`

1. **Sección más grande y con contraste**
   - Reemplazar `bg-background py-6` por un fondo con gradiente sutil de la paleta: `bg-gradient-to-b from-background via-primary/5 to-background`, con `py-16 md:py-20`.
   - Añadir un encabezado centrado dentro del `container`:
     - Eyebrow: línea + texto "Aliados y cooperantes" en `text-primary` con `tracking-[0.2em]` (Montserrat).
     - Título h2: "Trabajamos de la mano con" en `font-heading font-bold text-3xl md:text-4xl text-halu-dark-blue`.
     - Subrayado amarillo (acento `#FACC15`) corto bajo el título.
   - Padding inferior de aire antes del carrusel (`mt-10 md:mt-12`).

2. **Carrusel más alto y legible**
   - Cambiar el contenedor del item:
     - `w-48 md:w-56 h-16` → `w-56 md:w-72 h-28 md:h-32`.
     - Logos: `h-10 md:h-14` → `h-16 md:h-20`.
   - Aumentar gap del track: `gap-12` → `gap-10 md:gap-16`.
   - Envolver cada item en una "tarjeta" sutil: `rounded-2xl bg-white/70 backdrop-blur border border-border/60 shadow-sm` con hover `shadow-lg border-primary/40 -translate-y-1`.
   - Logos en escala de grises atenuada por defecto (`grayscale opacity-80`) y a color en hover (`group-hover:grayscale-0 group-hover:opacity-100`) para un efecto "wow" coherente con sitios NGO modernos.
   - Para los partners sin logo (PAHNAL, Observatorio): badge con tipografía más grande (`text-base md:text-lg`), borde `border-primary/30`, fondo `bg-primary/5`, hover `bg-primary text-primary-foreground`.

3. **Acento visual**
   - Añadir dos blobs decorativos absolutos detrás del carrusel:
     - Izquierda: círculo `bg-primary/10 blur-3xl`.
     - Derecha: círculo `bg-halu-yellow/20 blur-3xl`.
   - La sección pasa a `relative overflow-hidden` para contenerlos.
   - Mantener las máscaras laterales (`maskImage`) del track.

4. **Mantener intacto**
   - Lista de `partners` y enlaces.
   - Lógica de `framer-motion`, `DURATION`, pausa en hover, soporte `prefers-reduced-motion`.
   - En modo reducido: mostrar `partners` (todos, no solo los 3 primeros) en grid centrado `flex flex-wrap justify-center gap-10`.

## Detalles técnicos

- Todos los colores vía tokens de Tailwind ya definidos (`primary`, `halu-dark-blue`, `halu-yellow`, `border`, `muted-foreground`). Sin colores hardcodeados.
- No se tocan otros archivos ni el `index.css`.
- Accesibilidad: se conserva `aria-label="Cooperantes"`, `alt` de imágenes y `title` en los enlaces; el nuevo h2 mejora la jerarquía semántica de la home.

```text
┌──────────────────────────────────────────────┐
│  ─── Aliados y cooperantes                   │
│  Trabajamos de la mano con                   │
│  ▂▂▂  (acento amarillo)                      │
│                                              │
│  [logo] [logo] [logo] [logo] [PAHNAL] [Obs] →│  ← tarjetas más altas
└──────────────────────────────────────────────┘
```
