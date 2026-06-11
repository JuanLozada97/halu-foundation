# Rediseño de la página Sueños y Aspiraciones

Aplico la dirección **Editorial asimétrico** al archivo `src/pages/Historia.tsx`, preservando **palabra por palabra** todo el copy existente (párrafos, captions de imágenes, título y cuerpo del bloque HQAI). Solo cambia el layout, los colores de marca y el movimiento de entrada.

## Estructura nueva (mismo contenido, nueva composición)

1. **Hero asimétrico**
   - H1 "Sueños y Aspiraciones" en Montserrat extrabold gigante con el `<br/>` partiendo "Sueños y" / "Aspiraciones".
   - Subrayado amarillo translúcido detrás de "Aspiraciones".
   - Blob amarillo difuso decorativo.

2. **Bloque 2009 (zig-zag izq. texto / der. imagen)**
   - Texto: párrafo 1 íntegro ("La Fundación Halü Bienestar Humano…").
   - Imagen `historia1` con marco azul desplazado `-top-6 -left-6`, "2009" gigante en azul translúcido detrás.
   - Caption original "Agua segura para comunidades rurales…" debajo, conservada.

3. **Pull-quote band azul oscuro**
   - Fondo `#0F2A5A`, rounded `[4rem]`.
   - Reutiliza el párrafo 2 íntegro ("Como organización, nuestra apuesta está situada…") tipografiado grande en blanco, con la coma amarilla "‟" decorativa.
   - Sin agregar texto nuevo.

4. **Grid visual (zig-zag inverso)**
   - Lado derecho: dos imágenes (`historia2` borde blanco, `historia3` borde amarillo) en cuadrado, una con offset vertical.
   - Lado izquierdo: párrafo 3 íntegro ("Desde su creación…").
   - Captions originales debajo de cada imagen, conservadas.

5. **Tarjeta HQAI 2025 rediseñada**
   - Card blanca con borde azul `#1E3A8A`, franja amarilla derecha.
   - Columna izquierda: "2025" Montserrat black + badge amarillo (texto del badge tomado del título existente "Certificación HQAI 2025" para no inventar copy → uso "Certificación HQAI 2025" en el título de la card, y dejo el `<h2>` existente "Certificación HQAI 2025" intacto arriba).
   - Columna derecha: `<h2>` "Certificación HQAI 2025" y párrafo HQAI íntegros, junto al logo `hqaiLogo`.

6. **Footer accent**: tres barras (azul / amarillo / azul oscuro) como cierre visual.

## Movimiento

- Reemplazo el IntersectionObserver actual por la misma técnica pero soportando **clases direccionales**: `hist-reveal`, `hist-reveal-left`, `hist-reveal-right`. Cada bloque entra desde su lado correspondiente; las imágenes desde el opuesto al texto para crear el zig-zag animado.
- Reduzco-motion: respetado (sin transición, contenido visible).

## Cambios técnicos

- `src/index.css`: sustituyo el bloque `.hist-block / .hist-hqai` por `.hist-reveal` + variantes `-left` / `-right` con transición.
- `src/pages/Historia.tsx`: reescritura del JSX manteniendo SEO, Navbar, Footer, imports de imágenes y todo el texto literal. El `useEffect` con IntersectionObserver pasa a observar `.hist-reveal`.
- No se tocan otras páginas, ni se añaden dependencias.

## Texto preservado (verificación)

- Párrafo 1: "La Fundación Halü Bienestar Humano…desigualdades sociales." ✓
- Caption 1: "Agua segura para comunidades rurales. La instalación…" ✓
- Párrafo 2: "Como organización, nuestra apuesta…biodiversidad." ✓
- Caption 2: "Espacios construidos con la gente…" ✓
- Caption 3: "Jornadas que tejen confianza…" ✓
- Párrafo 3: "Desde su creación…desarrollo." ✓
- HQAI título: "Certificación HQAI 2025" ✓
- HQAI cuerpo: "En 2025 celebramos…prestigiosa distinción." ✓
