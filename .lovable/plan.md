
# Sistema de texturas decorativas — Fundación Halü

Crear un sistema reutilizable de texturas y patrones decorativos, alineado con la identidad visual actual (azul #00339B + amarillo #FACC15 + beige neutro), aplicado de forma sutil en las secciones principales del Home.

## Alcance

- **Mantener** la paleta institucional vigente (azul/amarillo). No introducir terracota ni verde oliva.
- **Aplicar** texturas únicamente al Home: `HeroSection`, `AboutSection`, `HaluEsSectionGrid`, `VideoSection`, `ProgramsSection`, `ContactSection`.
- **No tocar** páginas internas en esta iteración.
- **No rediseñar** ningún componente: solo añadir capas decorativas detrás del contenido.

## Componente reutilizable

Nuevo: `src/components/decor/TextureLayer.tsx`

```ts
type Variant =
  | "paper"           // textura base de papel, ruido SVG sutil
  | "dots"            // halftone de puntos (radial-gradient CSS)
  | "spiral"          // círculo grande parcial inspirado en el símbolo Halü
  | "diagonal-circle" // círculo con líneas diagonales internas
  | "organic-shape"   // blob suave con formas curvas
  | "section-divider";// separador orgánico ondulado top/bottom

type Position =
  | "top-left" | "top-right" | "top-center"
  | "bottom-left" | "bottom-right" | "bottom-center"
  | "center-left" | "center-right" | "center"
  | "full";           // cubre toda la sección (paper)

interface Props {
  variant: Variant;
  position?: Position;          // default "top-right"
  color?: "primary" | "secondary" | "muted" | "neutral"; // mapea a tokens HSL
  opacity?: number;             // 0–1, default 0.08–0.15 según variante
  size?: "sm" | "md" | "lg" | "xl"; // default "md"
  className?: string;
}
```

Reglas técnicas:
- Render como `<div aria-hidden className="pointer-events-none absolute ... -z-0">` con SVG inline.
- Padre de la sección recibe `relative overflow-hidden isolate`; contenido sube a `relative z-10`.
- 100% SVG/CSS, sin imágenes binarias.
- Responsive (usa `%`, `vw`, `rem`).
- Respeta `prefers-reduced-motion` (sin animaciones obligatorias).

### Variantes — detalle visual

1. **paper** — `<feTurbulence baseFrequency="0.9" numOctaves="2">` + `<feColorMatrix>` muy desaturado, mezclado a `mix-blend-multiply` con opacidad 4-6%. Aplicable como fondo de sección o del body.
2. **dots** — Cuadrícula de puntos con `radial-gradient(currentColor 1px, transparent 1.5px) 0 0 / 14px 14px`, recortada con `mask-image` en forma de arco o bloque. Variantes `sm` (8px) y `lg` (20px).
3. **spiral** — Círculo grande SVG (480-720px) con anillos concéntricos abiertos, inspirado en la curvatura del símbolo Halü. Visible parcialmente (50% fuera del borde).
4. **diagonal-circle** — Círculo recortado con `<pattern>` SVG de líneas a 45° (stroke 1px, gap 6px). Tonos `--halu-blue-light` o gris claro.
5. **organic-shape** — Blob SVG (curvas Bézier) abstracto, evocando manos/comunidad sin copiar el logo. 120-240px, acento puntual.
6. **section-divider** — SVG ondulado de borde superior o inferior (110% width, h~80px), con textura paper opcional encima.

### Tokens y paleta

Reutilizar tokens existentes en `index.css`:
- Primario: `hsl(var(--primary))` — azul institucional.
- Secundario: `hsl(var(--secondary))` — amarillo.
- Neutro: `hsl(var(--halu-gray-light))` y `hsl(var(--halu-blue-light))`.
- Sin colores hardcodeados en componentes.

## Aplicación en el Home

| Sección              | Texturas aplicadas |
| -------------------- | ------------------ |
| `HeroSection`        | `spiral` top-right (azul, opacity 0.10) + `dots` bottom-left (amarillo, opacity 0.15) — detrás del overlay, encima de la imagen |
| `AboutSection`       | `paper` full (opacity 0.05) + `organic-shape` cerca del título |
| `HaluEsSectionGrid`  | Mantiene blobs actuales; añadir `dots` `sm` en top-right como acento |
| `VideoSection`       | `diagonal-circle` bottom-left detrás del marco del iframe |
| `ProgramsSection`    | `section-divider` superior + `spiral` decorativo en el intro |
| `ContactSection`     | `dots` `lg` top-right (amarillo) + `organic-shape` bottom-left (azul) |

Todas las texturas con `opacity ≤ 0.18`, detrás del contenido (`-z-0`), sin afectar legibilidad ni interacciones (`pointer-events-none`).

## Archivos a crear/modificar

**Nuevos**
- `src/components/decor/TextureLayer.tsx` — componente principal con switch por variante.
- `src/components/decor/patterns.tsx` — sub-componentes SVG (`PaperNoise`, `DotsHalftone`, `SpiralRings`, `DiagonalCircle`, `OrganicBlob`, `WaveDivider`).
- `src/components/decor/README.md` — guía corta de uso y props.

**Modificados** (solo añadir `<TextureLayer />` y asegurar `relative overflow-hidden` donde falte)
- `src/components/HeroSection.tsx`
- `src/components/AboutSection.tsx`
- `src/components/HaluEsSectionGrid.tsx`
- `src/components/VideoSection.tsx`
- `src/components/ProgramsSection.tsx`
- `src/components/ContactSection.tsx`

## Validación

- Verificar build sin errores de tipos.
- Captura Playwright del Home en 1280×1800 para confirmar que las texturas se ven sutiles y no compiten con el contenido.
- Confirmar contraste de textos sobre las nuevas capas (debe permanecer WCAG AA).

## Fuera de alcance

- No se modifica el logo ni los tokens de marca.
- No se aplican texturas en páginas internas ni en Navbar/Footer.
- No se introducen colores nuevos (terracota/oliva) — queda como posible iteración futura.
