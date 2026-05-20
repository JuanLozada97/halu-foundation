## Problema
En el layout circular de `HaluEsSection.tsx`, las tarjetas no se distribuyen visualmente de forma pareja alrededor del logo:
- Las tarjetas laterales (Compromiso social, Incidencia) aparecen casi a la altura del centro del logo, no claramente arriba/abajo como debería ocurrir con ángulos de ±30°/±150°.
- La causa raíz: con ángulos a 30° de la horizontal, la separación vertical es pequeña (~19% del contenedor) y, al ser el contenedor muy alto (`aspect-square` ~896px de alto), el ojo lee esas tarjetas como "a media altura". Además las tarjetas tienen alturas distintas (2 vs 3 líneas), lo que rompe el ritmo radial.

## Solución

### Cambios en `src/components/HaluEsSection.tsx`

1. **Cambiar a hexágono "flat-top"** (lados planos arriba y abajo, vértices a izquierda y derecha):
   - Ángulos: `[-60, 0, 60, 120, 180, 240]` en lugar de `[-90, -30, 30, 90, 150, 210]`.
   - Resultado: 2 tarjetas claramente arriba (superior-izq y superior-der), 1 tarjeta a la derecha, 2 abajo, 1 a la izquierda. Distribución visualmente más obvia y separada.
   - Reasignar el orden de los items para que la lectura sea coherente (arriba-izq → arriba-der → derecha → abajo-der → abajo-izq → izquierda).

2. **Reemplazar `aspect-square` por una altura fija explícita**:
   - Usar `h-[640px] lg:h-[720px]` con `max-w-5xl` para un contenedor más ancho que alto. Eso da espacio horizontal para las tarjetas laterales sin estirar la altura.
   - Subir el radio a `44%` para que las tarjetas se separen claramente del logo central.

3. **Uniformar tarjetas**:
   - Aplicar `min-h-[120px]` (o `h-32`) a la tarjeta interna para que todas tengan la misma altura visual independiente del largo del texto.
   - Mantener ancho fijo `w-48 lg:w-52`.

4. **Mantener** el círculo guía punteado, el símbolo central, la etiqueta "Halü es:", las animaciones escalonadas y el layout móvil (grid 2 columnas) sin cambios.

## Notas
- Solo se modifica `src/components/HaluEsSection.tsx`. Sin tocar lógica ni otros componentes.
- Sin nuevos assets ni dependencias.
