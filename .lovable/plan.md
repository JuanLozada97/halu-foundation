Mover hacia arriba el bloque de identidad (Quiénes somos / logo / "Halü es" / frase) y el arco de cards en la vista desktop de `src/components/HaluEsSection.tsx`, para aprovechar mejor el espacio vertical y dejar respiración con el panel inferior (que se queda como está).

Cambios concretos:

- Identidad centrada: `top-[42%]` → `top-[26%]` (con `-translate-y-1/2` se mantiene el anclaje por el centro del bloque, quedando aproximadamente en el primer tercio superior, como en el dibujo).
- Arco de cards: `top: "14%"` → `top: "0%"` (las cards suben para encuadrar mejor con el título y no quedar tan abajo cerca del panel compacto).
- No tocar el panel compacto inferior (`bottom-6`), que el usuario confirmó que está bien.
- Sin cambios en mobile / reduced-motion fallback.
- Sin cambios en otros componentes ni en la lógica de ScrollTrigger.
