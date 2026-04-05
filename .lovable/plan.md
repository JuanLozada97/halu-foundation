
# Rediseño — Sección "Nuestros Programas"

Actualizar de 3 programas con iconos a 5 programas con imágenes fotográficas, mejorando la apariencia visual.

## Los 5 programas

1. **Respuesta Rápida a Emergencias**
2. **Culturas, Desarrollo y Paz**
3. **Envejecimiento Digno**
4. **Gestión del Conocimiento**
5. **Respuesta Localizada de la Ayuda Humanitaria**

## Cambios en `src/components/ProgramsSection.tsx`

- Reemplazar los 3 programas actuales (con iconos Lucide) por los 5 nuevos programas
- Cada tarjeta tendrá una **imagen fotográfica** en la parte superior (aspect-ratio 16/9, rounded-t-2xl) seguida del título y descripción
- Layout: grid de 3 columnas en desktop, 2 en tablet, 1 en móvil — la fila inferior con 2 tarjetas centradas
- Estilo de tarjetas: fondo blanco, sombra suave, bordes redondeados, hover con elevación sutil
- Descripciones breves y representativas de cada programa
- Se copiarán las 5 imágenes subidas a `src/assets/programs/`

## Assets necesarios

El usuario subirá 5 imágenes, una por programa. Se guardarán en `src/assets/programs/` con nombres descriptivos.

## Resultado esperado

Sección visualmente más rica y representativa, con fotografías reales que comunican el impacto de cada programa.
