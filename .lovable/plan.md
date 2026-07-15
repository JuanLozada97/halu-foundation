## Ajustes al diagrama interactivo de "Áreas programáticas"

Modificaciones puntuales sobre `src/components/nuestras-acciones/AreasProgramaticasInteractivo.tsx`:

### 1. Quitar el texto central "ÁREAS PROGRAMÁTICAS"
El label central que actualmente aparece detrás de las elipses (y se ve borroso/cortado) se eliminará. Solo quedarán las 4 elipses de colores en el centro.

### 2. Resaltar líneas conectoras al seleccionar un círculo
Cada área programática está relacionada con un subconjunto de ítems del entorno (Líneas estratégicas, Pilares transversales, Cooperación humanitaria, Cooperación al desarrollo). Al hacer clic o hover sobre una elipse:

- Las líneas conectoras que unen esa área con sus ítems relacionados pasarán de opacidad tenue (~0.2) y trazo delgado (1px) a **opacidad plena (1.0) y trazo grueso (2.5px)** en el color del área activa.
- Las líneas no relacionadas se atenúan aún más (opacity 0.08) para dirigir la mirada.
- Se añade una transición suave (`transition: all 0.4s ease`).

### 3. Resaltar los "Pilares transversales" relacionados
Los ítems del entorno (labels de texto) vinculados al área seleccionada tendrán un tratamiento visual distinto:

- **Pilares transversales relacionados**: fondo tipo "pill" con el color del área activa a baja opacidad + texto en color primario más oscuro + un pequeño glow (drop-shadow con el color del área) para que "brillen".
- **Líneas estratégicas / cooperación relacionadas**: se resaltan con negrita y color del área activa.
- Los no relacionados se mantienen en gris tenue (muted-foreground/60).

### 4. Mapeo de relaciones
Cada área tendrá un array `relatedLabels` que enumera qué ítems del entorno se resaltan al activarla. Por ejemplo:

```text
Culturas, Desarrollo y Paz  → Protección, Participación, Incidencia, Cooperación al desarrollo
Respuesta Rápida a Emergencias → Agua/saneamiento, Salud, Cooperación humanitaria, Organización
Vejez y Envejecimiento Digno → Salud, Medios de vida, Transferencias monetarias, Participación
Gestión de Saberes y Conocimientos → Soberanía alimentaria, Cooperación, Incidencia, Organización
```

(Ajustable — se confirma el mapeo exacto al implementar según el texto oficial de cada área.)

### Notas técnicas
- Todo se resuelve con estado ya existente (`activeArea`) + clases condicionales / atributos SVG dinámicos.
- No se toca la lógica del panel informativo ni los botones inferiores; solo estilos y el label central se retira.
- Sin cambios en otras páginas ni componentes.