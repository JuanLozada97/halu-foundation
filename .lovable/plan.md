# Hacer la página Misión-Visión más dinámica

## Enfoque
Implementamos **una opción a la vez** sobre `/mision-vision`. Tú la pruebas en preview y me dices "me gusta" o "siguiente". Así descartamos sin acumular código.

Toda la animación se hace con Tailwind + CSS + GSAP (ya instalado). No tocamos contenido ni estructura, solo capa visual.

## Opciones a probar (en orden)

### Opción A — Fondo con gradiente animado + blobs
- Fondo del hero y del bloque Misión/Visión: gradiente azul que se desplaza lentamente (`background-position` animada).
- Dos "blobs" suaves (círculos borrosos con `filter: blur(80px)`) en `--halu-blue` y `--halu-yellow`, flotando con `@keyframes` (translate + scale, 18-25s).
- Tarjetas Misión/Visión: entrada con `fade-in` + leve `translateY` al hacer scroll (Intersection Observer o GSAP ScrollTrigger).
- Collage: cada imagen aparece con stagger (50ms entre una y otra).

Sensación: calmada, institucional, con "respiración".

### Opción B — Parallax + reveal por scroll
- Imágenes del collage con efecto parallax sutil (se mueven 10-15% más lento que el scroll).
- Tarjetas Misión y Visión entran desde lados opuestos (Misión desde la izquierda, Visión desde la derecha) con GSAP.
- Línea decorativa amarilla bajo el título que se "dibuja" al entrar (scaleX de 0 a 1).
- Hero con imagen de fondo (foto de territorio) con zoom muy lento (Ken Burns, 20s).

Sensación: editorial, cinematográfica.

### Opción C — Fondo SVG con ondas + microinteracciones
- Fondo del hero con ondas SVG animadas (azul sobre azul oscuro) que se mueven horizontalmente.
- Iconos de Misión (Target) y Visión (Eye) con animación al cargar (scale + rotate sutil) y pulso al hover.
- Tarjetas con "tilt" al pasar el mouse (rotación 3D leve, 2-3 grados).
- Collage: hover de cada foto revela el caption con `slide-up` desde abajo en franja semitransparente.

Sensación: moderna, interactiva, más juvenil.

## Detalles técnicos

- **Sin librerías nuevas**: usamos GSAP + ScrollTrigger ya instalado, Tailwind keyframes existentes (`fade-in`, `scale-in`) y nuevos en `tailwind.config.ts` cuando haga falta.
- **Performance**: `will-change: transform`, animaciones solo con `transform`/`opacity`, `prefers-reduced-motion` respetado.
- **Reversibilidad**: cada opción se aplica solo a `src/pages/MisionVision.tsx` (más, si hace falta, un par de keyframes en `tailwind.config.ts` o `index.css`). Descartar = revertir ese archivo.
- **Sin cambios** en navbar, footer, otras páginas, contenido o paleta.

## Flujo

1. Empezamos con **Opción A** (la más segura y acorde a la estética NGO).
2. Si no convence → revertimos y probamos **B**.
3. Si tampoco → **C**.
4. También podemos mezclar (ej: fondo de A + parallax de B).
