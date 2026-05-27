## Hallazgos en `src/pages/MisionVision.tsx`

### 1. Imágenes placeholder (3)
Líneas 11-13 usan `https://placehold.co/600x400`:
- `bannerHero`
- `mujerFiltroGuajira`
- `yonnaGuajira`

Estas aparecen en el collage "Misión y Visión".

### 2. Imports rotos de assets (3)
Líneas 8-10 referencian assets con rutas tipo string:
```
"/src/assets/mision-vision/comunidad-piedra.webp"
"/src/assets/mision-vision/ninas-tres-abril.webp"
"/src/assets/mision-vision/equipo-territorio.webp"
```
Estos archivos sí existen en `src/assets/mision-vision/`, pero esa sintaxis no funciona en build de producción de Vite — deben ser imports ES6 (`import x from "@/assets/..."`), igual que hicimos en `Historia.tsx`.

### 3. TODO pendiente
Línea 152 tiene un comentario `// TODO: Reemplazar con la definición del Cuaderno 2025 de ECHO` en la tarjeta de Visión.

---

## Plan propuesto

1. **Convertir los 3 imports existentes a sintaxis ES6** para que las imágenes funcionen en producción.
2. **Reemplazar los 3 placeholders.** Necesito que me subas las imágenes para:
   - Banner/Niños y niñas acompañados por la Fundación
   - Mujer y filtro de agua en La Guajira
   - Danza tradicional Yonna en La Guajira
3. **Decisión sobre el TODO de Visión:** confirmar si dejamos el texto actual (y quitamos el comentario) o si tienes el texto del Cuaderno 2025 de ECHO para reemplazarlo.

## Otras revisiones hechas
- No hay más placeholders (`placehold.co`, `via.placeholder`, Lorem Ipsum) en el resto del proyecto.
- No hay otros TODO/FIXME en páginas.
- Historia, NuestroEquipo, NuestrasAcciones, Transparencia y Contacto ya usan imágenes reales.

¿Subes las 3 imágenes y me confirmas qué hacer con el texto de Visión?
