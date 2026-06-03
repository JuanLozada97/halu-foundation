## Objetivo

Que las tarjetas de Misión y Visión tengan colores distintos y los textos contrasten correctamente. Actualmente ambas comparten las mismas clases (`text-[#01359d] bg-slate-50` + ícono `bg-[#01359d]`), por eso cualquier cambio visual se ve en las dos.

## Propuesta

En `src/pages/MisionVision.tsx`, asignar clases independientes a cada `<article>`:

**Tarjeta Misión (azul):**
- Fondo: `bg-[#01359d]`
- Texto (título + párrafo): `text-white`
- Caja del ícono: `bg-white/15`
- Ícono `<Target>`: `text-white`

**Tarjeta Visión (blanca):**
- Fondo: `bg-white` (con `border border-slate-200` para que no se pierda sobre el fondo claro de la sección)
- Texto (título + párrafo): `text-[#01359d]`
- Caja del ícono: `bg-[#01359d]`
- Ícono `<Eye>`: `text-white`

Se mantienen intactos: el `rounded-3xl`, sombras, padding, animación de entrada GSAP (`mv-card`), animación de intercambio en hover (`misionTransform` / `visionTransform`), tipografías y tamaños.

## Resultado esperado

- Misión = card azul #01359d con texto blanco.
- Visión = card blanca con texto azul #01359d.
- Cada tarjeta tiene sus propias clases, así que editar una ya no afecta a la otra.
- Contraste AA cumplido en ambos sentidos (blanco sobre #01359d y #01359d sobre blanco).

## Alcance

Solo `src/pages/MisionVision.tsx`, líneas ~157–189. Sin cambios en otras páginas, ni en lógica, ni en el resto del layout.
