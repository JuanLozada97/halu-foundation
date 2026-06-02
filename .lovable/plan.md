## Cambio en sección "Líneas estratégicas de acción"

Archivo: `src/pages/NuestrasAcciones.tsx`, bloque `#lineas`.

### Comportamiento nuevo

1. **Primera card (Agua, Saneamiento e Higiene)**: se queda igual que ahora — título + contenido completo siempre visibles. Sirve como "card guía" que muestra al usuario qué información hay detrás de las demás.

2. **Resto de cards** (Salud, Protección, Medios de Vida, Soberanía Alimentaria, etc.): por defecto muestran únicamente el **título centrado** (vertical y horizontalmente) sobre un fondo limpio. Al pasar el mouse, la card hace un **flip 3D horizontal** (rotateY 180°) y revela en el reverso el mismo contenido completo que tiene hoy (título + descripción), con el mismo estilo visual que la primera card para mantener coherencia.

### Detalles técnicos

- Implementar el flip con Tailwind puro usando `perspective`, `transform-style-preserve-3d`, `backface-hidden` y `group-hover:rotate-y-180`. Añadir las utilidades necesarias en `tailwind.config.ts` si no existen (`perspective-1000`, `transform-style-3d`, `backface-hidden`, `rotate-y-180`) o usar estilos inline para esas propiedades 3D que Tailwind no incluye por defecto.
- Estructura por card flip:
  ```
  <div class="group [perspective:1000px] h-full">
    <div class="relative h-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
      <div class="absolute inset-0 [backface-visibility:hidden] flex items-center justify-center text-center p-6">
        <h3>Título</h3>
      </div>
      <div class="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] p-6 overflow-auto">
        <h3>Título</h3>
        <p>Contenido completo</p>
      </div>
    </div>
  </div>
  ```
- En mobile / touch (`md:` breakpoint), el flip por hover no funciona bien: el reverso también se activará con `focus-within` o tap (toggle con estado) — propongo usar `group-hover` + `group-focus-within` y hacer las cards `tabIndex={0}` para accesibilidad. En pantallas pequeñas mostrar siempre el contenido completo (sin flip) para no obligar a tap.

### Sin cambios

- Datos y textos de las líneas (mismo array).
- Primera card (`index === 0`) mantiene su render actual sin flip.
- Resto de secciones de la página, navbar, footer.
