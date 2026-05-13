# Nueva sección "Nuestras Acciones"

Renombramos la sección "Impacto" actual a **NUESTRAS ACCIONES** y la convertimos en una página/sección con **5 sub-secciones navegables**.

## Decisión previa: ¿página o sección del home?

Propongo crear una **página dedicada `/nuestras-acciones`** (en el navbar) con las 5 sub-secciones como bloques anclados (tabs sticky o scroll-snap). Razón: el contenido es extenso (textos largos por enfoque, áreas, líneas) y abrumaría el home. La sección actual "Impacto" del home se mantiene como contador de cifras pero renombrada o se elimina — lo confirmamos contigo.

> Si prefieres todo dentro del home, lo hacemos. Dímelo antes de implementar.

## Las 5 sub-secciones

### 1. Horizonte ético (Enfoques)
- Fondo en **marca de agua** (opacidad ~10–15%) con collage/imágenes de diversidad poblacional. Necesitamos imágenes — opciones:
  - (a) Generar un collage con IA (gratis, rápido, control total).
  - (b) Tú nos subes 4–6 fotos.
- Sobre el fondo: gráfico central que dice **ENFOQUES**, con **7 botones radiales** conectados por líneas SVG.
- Al pulsar un botón se **despliega** (acordeón / modal lateral) el contenido del enfoque.
- 7 enfoques con los textos exactos que enviaste:
  Derechos · Étnico-territorial · Género · Inclusión social · Acción sin daño · Ambiental · Ocupación humana.

### 2. Enfoque pedagógico
- *No nos enviaste contenido.* Dejamos un placeholder o nos lo pasas ahora.

### 3. Áreas programáticas
- Reproducimos la **gráfica que enviaste** (4 pétalos azules + etiquetas de colores alrededor: Agua/Saneamiento, Seguridad alimentaria, Salud, Protección, Medios de vida, Transferencias monetarias + Participación, Incidencia, Organización, Cooperación + barra Cooperación humanitaria ↔ desarrollo).
- Construida en **SVG nativo** para que sea responsive y nítida (no usamos la imagen tal cual).
- Debajo, los 3 bloques de texto que enviaste: Culturas/Desarrollo/Paz · Respuesta rápida a emergencias · Vejez y envejecimiento digno.
- *Faltan los otros 2 (Gestión de saberes, otra)* — usamos placeholder o nos los pasas.

### 4. Líneas estratégicas de acción
- *No nos enviaste contenido.* Placeholder.

### 5. Participación e incidencia
- *No nos enviaste contenido.* Placeholder.

## Navegación interna
- Barra **sticky** debajo del hero con las 5 sub-secciones como tabs/anclas.
- Scroll suave entre bloques. Cada bloque arranca con título grande + número (01–05).

## Cambios en el sitio
- **Navbar**: añadir entrada "Nuestras Acciones" → `/nuestras-acciones`.
- **Home**: la `ImpactSection` actual (cifras) → renombrarla visualmente o quitarla (pendiente de tu decisión).
- **Nueva ruta**: `/nuestras-acciones` registrada en `App.tsx`.

## Detalles técnicos
- Página: `src/pages/NuestrasAcciones.tsx`.
- Componentes nuevos: `EnfoquesGraph.tsx` (SVG con 7 botones radiales + acordeón), `AreasProgramaticasDiagram.tsx` (SVG del diagrama de pétalos).
- Estilos con tokens existentes (`halu-blue`, `halu-yellow`, etc.). Sin colores hard-coded.
- GSAP ya instalado para animaciones de entrada de cada sub-sección.
- Responsive: en móvil, el gráfico radial de enfoques colapsa a lista vertical de botones; el diagrama de áreas se reordena a columna.

## Lo que necesitamos de ti antes de construir
1. ¿**Página dedicada** `/nuestras-acciones` o todo dentro del home?
2. ¿Mantenemos la sección de **cifras de impacto** actual del home, la quitamos, o la movemos dentro de la nueva página?
3. **Imágenes de marca de agua** del Horizonte ético: ¿generamos con IA o subes tú?
4. Texto de las sub-secciones faltantes: **Enfoque pedagógico**, **Líneas estratégicas**, **Participación e incidencia**, y los 2 textos restantes de Áreas programáticas (Gestión de saberes y la 5ª). ¿Los pasas ahora o construimos con placeholder y luego rellenamos?
