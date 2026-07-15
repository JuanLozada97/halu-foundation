## Mantener la imagen original y agregar toggle al diagrama interactivo

En la subsección "Áreas programáticas" de `src/pages/NuestrasAcciones.tsx`, la vista por defecto vuelve a ser la imagen `areas-programaticas.jpeg` (como estaba). Se agrega un botón "Explorar diagrama interactivo" que alterna hacia el `AreasProgramaticasInteractivo` construido en el paso anterior, y otro "Ver diagrama original" para volver.

### Cambios

**`src/pages/NuestrasAcciones.tsx`**
- Importar `useState` y `AreasProgramaticasDiagram` (además del interactivo, que ya está importado).
- Estado local `modoInteractivo` (boolean, inicial `false`).
- Bajo el header "03 / Áreas programáticas":
  - Botón toggle alineado a la derecha, estilo pill con ícono de "flip/rotate" (lucide `RefreshCw` o `Repeat`), texto dinámico:
    - `false` → "Explorar diagrama interactivo"
    - `true` → "Ver diagrama original"
  - Contenedor `.acc-areas-diagram` que renderiza condicionalmente `<AreasProgramaticasDiagram />` o `<AreasProgramaticasInteractivo />`.
- Transición suave (fade) entre ambos usando `key={modoInteractivo}` + `animate-fade-in`.
- No se toca ninguna otra subsección.

### Diagrama de estado

```text
[Imagen original]  --(click "Explorar diagrama interactivo")-->  [Diagrama interactivo SVG]
       ^                                                                    |
       └──────────(click "Ver diagrama original")─────────────────────────┘
```

### Notas técnicas
- El componente `AreasProgramaticasDiagram.tsx` ya existe con la imagen; no requiere cambios.
- El componente `AreasProgramaticasInteractivo.tsx` ya está listo; solo cambia cómo se monta.
- Accesibilidad: el botón lleva `aria-pressed` para reflejar el modo activo.
