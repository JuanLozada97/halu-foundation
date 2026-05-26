## Cambio
En `src/components/HaluEsSection.tsx`, agregar a cada tarjeta del layout circular un offset de `margin-left: -40px` y `margin-top: -20px` via inline style. Esto desplaza las 6 tarjetas en conjunto sin alterar sus posiciones porcentuales ni el centro del símbolo Halü.

## Detalle técnico
- Archivo: `src/components/HaluEsSection.tsx`
- Líneas: dentro del `.map()` de las tarjetas desktop (~línea 91)
- Añadir `marginLeft: '-40px'` y `marginTop: '-20px'` al objeto `style` del contenedor `absolute` de cada tarjeta.

Sin impacto en mobile ni en otros componentes.