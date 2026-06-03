## Objetivo

Transformar la sección de valores en `src/pages/NuestrosValores.tsx` en una experiencia más interactiva, reemplazando los iconos genéricos de Lucide por imágenes evocadoras generadas con IA, manteniendo el mismo contenido textual.

## Patrón de interacción: Acordeón con imagen lateral

```text
┌─────────────────────────────────────────────────┐
│ [thumb] Igualdad de derechos e inclusión    [v] │  ← cerrado
└─────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────┐
│ [thumb] Sensibilidad y empatía              [^] │  ← abierto
├──────────────────────┬──────────────────────────┤
│                      │ Somos sensibles a las    │
│   [imagen grande]    │ necesidades y aspira-    │
│                      │ ciones de las comuni-    │
│                      │ dades; reconocemos...    │
└──────────────────────┴──────────────────────────┘
```

- Al hacer clic sobre una tarjeta cerrada, se expande mostrando la imagen grande a la izquierda y el texto descriptivo a la derecha (en móvil se apila: imagen arriba, texto abajo).
- La miniatura circular del encabezado siempre visible reemplaza al icono actual.
- Sólo un valor abierto a la vez (comportamiento actual preservado).
- Transición suave (altura + opacidad + ligero `scale` de la imagen al abrir).
- Hover sutil en tarjetas cerradas: leve elevación + zoom de la miniatura.
- Indicador visual del valor activo: borde izquierdo en amarillo `halu-yellow` y fondo `halu-blue-light/20`.

## Imágenes

Se generarán 6 imágenes con IA, coherentes con la identidad Halü (azul/amarillo, calidez humana, comunidades, territorio rural colombiano), guardadas en `src/assets/valores/`:

| Valor | Concepto visual |
|---|---|
| Igualdad de derechos e inclusión | Manos diversas (distintos tonos de piel, edades) unidas en círculo sobre suelo de tierra |
| Sensibilidad y empatía | Mujer rural escuchando atentamente a una persona mayor indígena, luz cálida |
| Gratitud | Niños y adultos de una comunidad sonriendo durante un intercambio cultural, paisaje verde |
| Excelencia en el servicio | Equipo Halü trabajando con dedicación en terreno (campo), enfoque en las manos en acción |
| Pulcritud en el manejo de recursos | Materiales/recursos organizados con cuidado (cuadernos, herramientas, agua limpia) |
| Rendición de Cuentas | Reunión comunitaria al aire libre con documentos visibles, transparencia y diálogo |

Estilo común: fotografía cálida, naturalidad documental, paleta tierra + azules, sin texto en la imagen, aspect ratio 4:3.

## Cambios técnicos

**Archivo único:** `src/pages/NuestrosValores.tsx`

1. Eliminar imports de iconos Lucide (`Heart`, `HandHeart`, `Sparkles`, `Award`, `ShieldCheck`, `FileCheck2`). Mantener `ChevronDown`.
2. Importar las 6 imágenes nuevas desde `@/assets/valores/`.
3. Cambiar el campo `icon` del array `valores` por `image` (ruta importada) y añadir `alt`.
4. Reestructurar el `<li>`:
   - Header: miniatura circular (`w-14 h-14 rounded-full object-cover ring-2 ring-halu-blue-light`) + título + chevron.
   - Panel expandido: grid `md:grid-cols-[40%_1fr]` con `<img>` (rounded-xl, shadow-md, aspect-[4/3]) y `<p>` descripción.
   - En móvil: `grid-cols-1`, imagen primero.
5. Estado activo: clase condicional con borde izquierdo amarillo y fondo `halu-blue-light/20`.
6. Animación: mantener el patrón actual `grid-rows-[1fr]/[0fr]` + añadir `transition-transform` a la imagen para un pequeño `scale-[1.02]` al abrir.

## Lo que NO cambia

- Hero, SEO, Navbar, Footer.
- Textos de los 6 valores (título y descripción exactos).
- Estructura general de la página y rutas.
- Comportamiento de "sólo uno abierto" con primer valor abierto por defecto.

## Accesibilidad

- `aria-expanded` y `aria-controls` en cada botón.
- `alt` descriptivo en cada imagen (no decorativo).
- Contraste mantenido con tokens del design system.
- Navegable por teclado (botón nativo, foco visible).
