

# Agregar imágenes a la página Historia

## Objetivo
Intercalar las 3 fotos subidas entre los párrafos de texto para dar vida visual a la página.

## Cambios

### 1. Copiar imágenes a `public/images/`
- `Comunidad-Piedra-Tonina-en-Cazuarito-Vichada-e1752666044384-2.jpg`
- `Mujer-y-Filtro-en-rancho--scaled.jpg`
- `Filrtro-casa-Teresa-scaled.jpg`

### 2. Editar `src/pages/Historia.tsx`
- Después del primer párrafo: imagen de la comunidad (foto grupal del Día Mundial del Agua) a ancho completo con bordes redondeados
- Después del segundo párrafo: dos imágenes lado a lado (mujer en hamaca + mujer cocinando) en grid de 2 columnas (1 en móvil)
- Todas las imágenes con `rounded-xl`, `shadow-md`, `object-cover` y un alto fijo para consistencia
- Ampliar `max-w` del contenedor de `3xl` a `4xl` para dar más espacio a las imágenes

