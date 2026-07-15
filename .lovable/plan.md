## Rediseño de "Áreas programáticas" (Nuestras acciones)

Convertir la sección en una experiencia interactiva donde el diagrama es el protagonista y las 4 áreas programáticas abren su contenido en un panel lateral (desktop) o inferior (tablet/móvil), sin desplegar todo el texto al mismo tiempo.

### Archivos a modificar
- `src/components/nuestras-acciones/AreasProgramaticasDiagram.tsx` — reemplazar la imagen estática por un componente interactivo.
- `src/pages/NuestrasAcciones.tsx` — eliminar la grilla de 4 tarjetas siempre abiertas (`areasTextos.map(...)`), dejar solo el nuevo componente bajo el título/intro (que se conservan tal cual).

### Nuevo componente: `AreasProgramaticasInteractivo.tsx`

Estructura visual (grid `lg:grid-cols-12`):
- Columna izquierda (`lg:col-span-7`): diagrama.
- Columna derecha (`lg:col-span-5`): panel informativo sticky en desktop.
- En `<lg`: diagrama arriba, panel debajo.

```text
┌─────────────────────────┬────────────────────┐
│                         │  01 / 04           │
│   [ Diagrama SVG ]      │  CULTURAS,         │
│   4 formas centrales    │  DESARROLLO Y PAZ  │
│   + textos perimetrales │  ─────────         │
│                         │  Texto completo    │
├─────────────────────────┴────────────────────┤
│ [Culturas] [Emergencias] [Vejez] [Saberes]   │  ← fila de botones sincronizada
└──────────────────────────────────────────────┘
```

### Diagrama
- SVG construido en código (no imagen), viewBox fijo (~900×700) con `preserveAspectRatio`, para que sea nítido y responsive sin deformarse.
- Núcleo: 4 formas orgánicas/ovaladas superpuestas ligeramente (una por área) con los colores institucionales (azul Halü + variantes) y etiqueta corta encima.
- Alrededor, textos no interactivos ya listados por el usuario, agrupados así:
  - Líneas estratégicas (agua/saneamiento, salud, protección, medios de vida, transferencias monetarias, soberanía alimentaria).
  - Pilares transversales (participación, incidencia, organización, cooperación).
  - Tipos de cooperación (humanitaria, al desarrollo).
- Cada texto perimetral se conecta con líneas/arcos punteados sutiles al núcleo.

### Interacción
- Las 4 formas centrales son `<button>` (o `<g role="button" tabIndex={0}>`) con `aria-pressed`, `aria-controls`, foco visible.
- Estado `activeArea` en React; por defecto `"culturas"`.
- Al seleccionar:
  - La forma activa se escala ~1.04, gana borde blanco + sombra; las otras 3 se desaturan (`opacity 0.55`, `filter: saturate(0.6)`).
  - El panel derecho actualiza título + texto con transición corta (fade+slide 200–250ms).
- Fila de botones bajo el diagrama (siempre visible, no solo móvil) con los 4 nombres, `aria-pressed`, sincronizados con el diagrama — resuelve el punto de "si el clic sobre las formas no es confiable".
- Navegación por teclado: Tab entre áreas, Enter/Space activa, ← / → mueve entre áreas dentro del grupo.
- `prefers-reduced-motion`: desactiva escalados y transiciones, solo cambio instantáneo.

### Panel informativo
- Contenedor `rounded-2xl` blanco con borde sutil, barra de acento en el color del área activa a la izquierda.
- Contador `01 / 04`, título en mayúsculas (`font-heading`), párrafos con los textos exactos provistos (respetando saltos de línea del contenido de "Emergencias", "Vejez" y "Saberes").
- `aria-live="polite"` para lectores de pantalla.
- Altura mínima estable para evitar saltos entre áreas.

### Datos
Array `AREAS` con `{ id, titulo, color, texto }` usando exactamente los cuatro textos entregados (solo puntuación mínima si hace falta).

### Estilo institucional
- Azul `hsl(var(--halu-blue))` como color dominante; variantes para cada área (azul profundo, azul medio, dorado `halu-yellow` como acento del área destacada, gris azulado para vejez, verde/tierra sutil para saberes — todos derivados de tokens del `index.css`, sin colores hardcoded fuera de tokens ya usados en la página).
- Bordes suaves (`rounded-2xl` / `rounded-3xl`), sombras discretas, tipografía existente.

### Limpieza en `NuestrasAcciones.tsx`
- Se elimina el bloque `<div className="grid md:grid-cols-2 gap-6">{areasTextos.map(...)}</div>` y su animación GSAP asociada (`.acc-area-card`) porque ese contenido ahora vive dentro del panel.
- Se conserva el `<header>` con "03 / Áreas programáticas / Las interrelaciones…".
- Se conserva la animación de entrada del contenedor del diagrama (`.acc-areas-diagram`).
- No se toca ninguna otra subsección (Horizonte ético, Enfoque pedagógico, Líneas estratégicas, Participación).

### Validación
- Desktop ≥1280, tablet ~834, móvil ~390: capturar screenshots con Playwright y verificar que el SVG mantiene proporciones, los textos perimetrales no se solapan y el panel muestra el texto completo sin recortes.
- Verificar foco visible al tabular, `aria-pressed` correcto, y que ← / → cicla entre áreas.
