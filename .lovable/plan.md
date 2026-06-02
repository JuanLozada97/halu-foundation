## Animación de intercambio en hover — Misión y Visión

En `src/pages/MisionVision.tsx`, sección de las dos cards (Misión a la izquierda, Visión a la derecha):

### Comportamiento
- Al pasar el mouse sobre **cualquiera** de las dos cards, ambas se deslizan horizontalmente intercambiando posiciones: la izquierda viaja a la derecha y la derecha a la izquierda.
- Al sacar el mouse, vuelven suavemente a su posición original.
- En mobile (`md:` y abajo) el efecto se desactiva (las cards quedan apiladas como ahora, sin movimiento) para no romper la usabilidad táctil.
- Respeta `prefers-reduced-motion`: si está activo, no hay desplazamiento.

### Implementación técnica
- Envolver las dos `<article>` en un contenedor `group` que detecta el hover global.
- A cada card aplicar `transition-transform duration-700 ease-in-out`.
- Card Misión (izquierda): `md:group-hover:translate-x-[calc(100%+2.5rem)]` (el `2.5rem` corresponde al `gap-10` del grid).
- Card Visión (derecha): `md:group-hover:-translate-x-[calc(100%+2.5rem)]`.
- Mantener `z-index` neutro para que no se solapen visualmente durante el viaje (se cruzan en el centro, lo cual aporta el dinamismo deseado); opcionalmente añadir un ligero `scale-[0.98]` durante el cruce para suavizar.
- Conservar los colores, tipografías, tamaños, sombras y el `mv-card` con su animación de entrada GSAP existente.

### Alcance
- Solo cambios visuales/CSS en `src/pages/MisionVision.tsx`.
- No se toca contenido, estructura de íconos, ni el resto de la página (hero, collage).
