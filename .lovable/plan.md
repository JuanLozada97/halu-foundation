## Objetivo
Hacer el espaciado entre secciones consistente y responsive en la home, sin tocar contenido ni estilos visuales.

## Diagnóstico actual

| Sección | Padding actual | Problema |
|---|---|---|
| `PartnersStrip` | `py-16 md:py-20` | OK (referencia) |
| `HaluEsSection` (dentro de `AboutSection`) | `py-20 md:py-28` | OK |
| `AboutSection` intro ("Creemos en…") | `pt-24 md:pt-32 pb-4 md:pb-6` | Top excesivo tras Halü; bottom muy corto antes del slider |
| `AboutSection` slider 3D | `h-screen` sin padding | OK (full-bleed) |
| `ImpactSection` | `h-screen` full-bleed | OK |
| `ProgramsSection` intro | `pt-6 pb-3 md:pt-8 md:pb-5` | Demasiado apretado; rompe el ritmo respecto al resto |
| `ProgramsSection` sticky cards | `h-screen` | OK |
| `ContactSection` | `py-28` | Sin variante responsive (muy alto en móvil) |

## Escala unificada (tokens implícitos)

- Secciones de contenido estándar: `py-16 md:py-24`
- Secciones de énfasis / con mucho aire (hero secundario, contacto): `py-20 md:py-28`
- Bloques "intro" (eyebrow + título + bajada) antes de un módulo full-bleed: `pt-20 md:pt-28 pb-10 md:pb-14`

## Cambios

1. **`src/components/ContactSection.tsx`** — `py-28` → `py-20 md:py-28`.
2. **`src/components/ProgramsSection.tsx`** (intro, línea 134) — `pt-6 pb-3 md:pt-8 md:pb-5` → `pt-20 md:pt-28 pb-10 md:pb-14` para igualar el aire del intro de "Nosotros".
3. **`src/components/AboutSection.tsx`** (intro, línea 289) — `pt-24 md:pt-32 pb-4 md:pb-6` → `pt-20 md:pt-28 pb-10 md:pb-14` (reduce el salto tras Halü y abre respiro antes del slider).
4. No se tocan `HeroSection`, `PartnersStrip`, `HaluEsSection`, `ImpactSection` ni los bloques `h-screen` (ya están correctos).

## Verificación
Revisar el preview en móvil (375), tablet (768) y desktop (1440) confirmando transiciones suaves entre Partners → Nosotros → Slider → Impact → Programas → Contacto → Footer.
