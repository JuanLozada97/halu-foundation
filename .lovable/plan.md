## Agrandar el donut de enfoques y arreglar labels cortados

### Objetivo
En `EnfoquesInteractivo.tsx` el círculo se ve pequeño y textos largos como "Étnico-territorial", "Acción sin daño", "Inclusión social" y "Ocupación humana" se salen del sector.

### Cambios

1. **Escala del gráfico** (`src/components/nuestras-acciones/EnfoquesInteractivo.tsx`)
   - Subir `max-w-[440px]` → `max-w-[560px]` en desktop, con `lg:max-w-[620px]`.
   - Ampliar el reparto de columnas: `lg:col-span-5 / lg:col-span-7` → `lg:col-span-6 / lg:col-span-6` para dar más aire al donut sin apretar el panel.

2. **Ajuste de labels dentro del SVG**
   - Reducir levemente `fontSize` de 15 → 13.5 para textos multipalabra.
   - Aumentar el `viewBox` y anillo: `rOut` 235 → 240 (mismo `size=500`) para que el arco disponible por sector sea mayor.
   - Partir en dos líneas SIEMPRE los nombres compuestos: definir `short` como array (`["ÉTNICO","TERRITORIAL"]`, `["ACCIÓN","SIN DAÑO"]`, `["INCLUSIÓN","SOCIAL"]`, `["OCUPACIÓN","HUMANA"]`); los de una palabra quedan en una sola línea.
   - Interlineado del `tspan` de 16 → 15 y centrado vertical recalculado con `dy` inicial `-((n-1)*7.5)`.
   - Añadir `lengthAdjust="spacingAndGlyphs"` con `textLength` opcional para no desbordar en pantallas chicas.

3. **Panel**
   - Al pasar a `col-span-6`, revisar que en 1024–1279 px el panel siga cómodo; el contenido ya es fluido, no requiere cambios adicionales.

### Sin cambios
- Marca de agua placeholder, anillo giratorio, pulso central, chips, accesibilidad y textos de los enfoques permanecen igual.

### Validación
- Playwright a 1440, 1024 y 390 px: verificar que ninguna label queda cortada y que el donut se percibe protagonista.
