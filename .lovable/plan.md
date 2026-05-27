# Animaciones consistentes en Historia, Nuestro Equipo y Nuestras Acciones

Objetivo: aplicar el mismo lenguaje de animación que tiene `MisionVision.tsx` a las páginas Historia, Nuestro Equipo y Nuestras Acciones, manteniendo el contenido y estructura actuales.

## Lenguaje de animación a replicar (de Misión y Visión)

1. **Hero animado** con fondo en gradiente (`gradient-shift`) y dos blobs flotantes (`blob-float`) detrás del título.
2. **Título, divisor y subtítulo** con `animate-fade-in-up` y delays escalonados (0s / 0.15s / 0.3s).
3. **Bloques de contenido** (tarjetas / imágenes / secciones) con GSAP + ScrollTrigger: `opacity 0 → 1`, `y: 30-40 → 0`, `stagger` y `ease: power2/3.out` al entrar en el viewport.
4. **Respeto a `prefers-reduced-motion`**: si está activo, no se ejecuta GSAP.
5. **Hover suave** en imágenes/tarjetas: `transition-shadow duration-500` y `group-hover:scale-110` en imágenes.

## Cambios por página

### 1. `src/pages/Historia.tsx`
- Reemplazar el hero plano `bg-halu-blue-dark` por el mismo patrón animado (gradiente + 2 blobs + título con fade-in-up escalonado). Mantener los textos actuales ("Nuestra Historia" / "Sueños y Aspiraciones").
- Envolver los párrafos y las 3 imágenes (`historia1`, `historia2`, `historia3`) en un `ref` y animarlos con GSAP (`.hist-block` con stagger al hacer scroll).
- Animar el recuadro HQAI con el mismo fade+slide al entrar al viewport.
- Añadir `group` + `group-hover:scale-110` con `overflow-hidden rounded-xl` a las imágenes para el hover suave.

### 2. `src/pages/NuestroEquipo.tsx`
- Reemplazar el hero plano por el mismo hero animado (gradiente + blobs + título fade-in-up escalonado).
- Animar con GSAP:
  - Párrafo introductorio: fade-in-up al scroll.
  - Imagen del equipo: fade + ligero scale (igual que collage de MV).
  - Tarjeta gradiente de "características": fade-up del contenedor, y `stagger` en cada `<li>` (`.equipo-item`).
- Quitar el `useEffect` manual que escribe `document.title` y `meta description` (ya lo hace `<SEO />`), reemplazándolo por el `useEffect` de GSAP con `gsap.context` y cleanup.

### 3. `src/pages/NuestrasAcciones.tsx`
- Reemplazar el hero actual (`bg-gradient-to-b from-primary/5 ...`) por el mismo hero animado de MV (gradiente animado + blobs + título/divisor/subtítulo con `animate-fade-in-up` escalonado). Conservar el texto actual.
- Añadir GSAP + ScrollTrigger para animar al entrar al viewport:
  - Encabezados de cada sección (01–05): fade-up.
  - Tarjetas de Áreas programáticas (`article` dentro de `#areas`): stagger fade-up (`.acc-area-card`).
  - Tarjetas de Líneas estratégicas (`article` dentro de `#lineas`): stagger fade-up (`.acc-linea-card`).
  - Bloque del enfoque pedagógico y bloque de participación: fade-up.
- Conservar la barra sticky de tabs y los diagramas existentes sin cambios.

## Detalles técnicos

- Importar en cada página:
  ```ts
  import { useEffect, useRef } from "react";
  import { gsap } from "gsap";
  import { ScrollTrigger } from "gsap/ScrollTrigger";
  gsap.registerPlugin(ScrollTrigger);
  ```
- Patrón GSAP idéntico al de MV: usar `gsap.context(() => { ... }, rootRef)` y `return () => ctx.revert()` para cleanup.
- Comprobar `prefers-reduced-motion` y salir temprano si aplica.
- No tocar lógica de datos, rutas, SEO ni los componentes `EnfoquesGraph` / `AreasProgramaticasDiagram`.
- No introducir nuevas dependencias (GSAP y ScrollTrigger ya se usan en MV).
- Mantener tokens semánticos (`primary`, `secondary`, `halu-blue`, etc.) — no colores hardcodeados.

## Fuera de alcance
- Cambios de copy.
- Rediseño de secciones o nueva estructura.
- Animaciones en Contacto, Valores, Transparencia o Home.
