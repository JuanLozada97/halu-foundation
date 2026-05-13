# Plan: PartnersStrip — marquee circular continuo

## Objetivo
Reemplazar el carrusel actual (saltos discretos cada 3.5s con `AnimatePresence`) por un **marquee infinito y continuo** que mueve los logos de derecha a izquierda sin pausa. Siempre se ven ~3 logos centrados, y los que entran/salen lo hacen por los bordes con un fade suave (mask gradient), simulando un círculo.

## Comportamiento
- Movimiento **continuo** (no por pasos): translateX animado linealmente, sin detenciones.
- Velocidad constante (~30–40s por vuelta completa). Pausa al `mouseenter`, reanuda al `mouseleave`.
- Loop infinito real: duplicar el array `partners` (`[...partners, ...partners]`) y animar `x` desde `0` hasta `-50%` del track. Al terminar reinicia instantáneamente sin salto visible.
- Centrado: contenedor con `max-w` que muestre ~3 items completos + recortes laterales del 4º y del anterior.
- Fade lateral mediante CSS `mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)` para que entrada/salida se vean desvanecidas.

## Implementación técnica
- `src/components/PartnersStrip.tsx`: reescritura.
  - Usar `framer-motion` `motion.div` con `animate={{ x: [0, '-50%'] }}` y `transition={{ duration: 40, ease: 'linear', repeat: Infinity }}`.
  - Estado `paused` controla `animationPlayState` o se logra con un wrapper que use `useAnimationControls` (`controls.stop()` / `controls.start(...)`).
  - Track: `flex` (no grid) con `gap-12` o similar; cada item tiene ancho fijo (`w-40` o `min-w-[10rem]`) para movimiento uniforme.
  - Renderizar `partners` duplicado dos veces dentro del track.
  - Contenedor exterior: `overflow-hidden` + `mask-image` (con prefijo `-webkit-mask-image`).
- `prefers-reduced-motion`: mostrar 3 logos estáticos sin animación.
- Mantener `PartnerItem` actual (logos `<img>` o pill, hover effects, enlaces).

## Accesibilidad
- `aria-label="Cooperantes"` en la sección.
- Motion reducido respetado.
- Enlaces siguen siendo navegables (tab funciona aunque la animación esté corriendo).

## Archivos
- `src/components/PartnersStrip.tsx` — reescritura.
