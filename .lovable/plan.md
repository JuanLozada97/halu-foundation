## Rediseño dinámico — Horizonte ético (v2)

### Objetivo
Modernizar el componente `EnfoquesInteractivo` para que se vea más dinámico y editorial, con sectores del donut que muestren imágenes (como el diagrama original), quitando la marca de agua actual pero dejando la capa reservada para un fondo futuro.

### Cambios en `src/components/nuestras-acciones/EnfoquesInteractivo.tsx`

1. **Marca de agua**
   - Eliminar el patrón SVG de siluetas (`DiversityWatermark`).
   - Dejar en su lugar un contenedor vacío `<div data-slot="enfoques-bg" className="absolute inset-0 -z-10 pointer-events-none" />` como placeholder para insertar en el futuro un fondo (imagen, gradiente o textura) sin refactorizar.

2. **Sectores con imágenes**
   - Cada uno de los 7 enfoques tendrá una imagen asociada (array configurable al inicio del archivo, tipo `image: string`). Se usarán 7 imágenes existentes del proyecto (revisaré `src/assets/`) o placeholders temporales fácilmente reemplazables mediante un solo cambio de string por enfoque, como pidió el usuario.
   - Dentro del SVG, cada sector recibirá un `<clipPath>` con la forma del donut slice y una `<image>` recortada por ese clip. El texto del enfoque quedará superpuesto sobre la imagen con una capa de color semitransparente (color de marca por sector para diferenciar, o un overlay azul uniforme).
   - Sector activo: overlay más oscuro + saturación 1.1 + ligera escala (1.04). Sectores inactivos: overlay más claro/desaturado (`filter: grayscale(0.4) brightness(0.9)`).

3. **Dinamismo visual**
   - Anillo giratorio sutil detrás del donut (`<g>` con `animate-spin-slow`, 60s), decorativo, que se pausa en `prefers-reduced-motion`.
   - Al seleccionar un sector: transición coordinada — el sector activo se eleva (scale 1.04), el resto reduce opacidad a 0.7 y desatura, con `transition` de 350ms `cubic-bezier(.22,1,.36,1)`.
   - Panel de contenido: al cambiar de enfoque, animación combinada `fade-in` + `translate-y-2 → 0` (200ms), aprovechando el keyframe `fade-in` ya definido en Tailwind.
   - Barra superior del panel con un pequeño indicador de color que corresponde al enfoque activo (chip de color) y un contador "0X / 07" tipo editorial.
   - Botón central "ENFOQUES" con un pulso muy tenue (ring animado con `ping` a baja opacidad).

4. **Accesibilidad (se mantiene)**
   - Botones semánticos, `aria-pressed`, navegación con flechas, `aria-live="polite"`, `focus-visible` con anillo amarillo.
   - `prefers-reduced-motion`: se anulan spin, ping y transforms.
   - Alt en imágenes decorativas: `alt=""` (el texto del sector ya nombra el enfoque).

5. **Responsividad**
   - Igual a la versión previa: split 5/7 en desktop; stack en tablet/mobile; en móviles muy pequeños se prioriza la lista de chips.

### Detalles técnicos

- Estructura del SVG por sector:
  ```text
  <defs>
    <clipPath id="clip-derechos"><path d={slicePath} /></clipPath>
  </defs>
  <g>
    <image href={img} clipPath="url(#clip-derechos)" preserveAspectRatio="xMidYMid slice" />
    <path d={slicePath} fill="hsl(var(--halu-blue)/opacity)" />  {/* overlay */}
    <text>...</text>
    <path d={slicePath} fill="transparent" role="button" ... />  {/* hit area */}
  </g>
  ```
- Añadir keyframe `spin-slow` en `tailwind.config.ts` (`animation: 'spin 60s linear infinite'`) sólo si no existe; si ya hay `animate-spin` basta con estilo `animationDuration: '60s'`.
- No se toca `NuestrasAcciones.tsx` ni otros componentes.

### Archivos afectados
- Modificado: `src/components/nuestras-acciones/EnfoquesInteractivo.tsx`
- Posible ajuste menor: `tailwind.config.ts` (solo si se agrega `spin-slow`).

### Validación
- Playwright a 1440/834/390: verificar imágenes recortadas correctamente por sector, sin deformarse, texto legible con contraste AA sobre el overlay, y transiciones fluidas al cambiar sectores.
