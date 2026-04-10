

# Scroll to top en navegación + Botón "Volver arriba"

## Cambios

### 1. Componente `ScrollToTop` (nuevo: `src/components/ScrollToTop.tsx`)
- Usa `useLocation` de react-router-dom para detectar cambios de ruta
- En cada cambio ejecuta `window.scrollTo(0, 0)`
- Se coloca dentro del `BrowserRouter` en `App.tsx`

### 2. Componente `BackToTopButton` (nuevo: `src/components/BackToTopButton.tsx`)
- Botón circular fijo en esquina inferior derecha (`fixed bottom-6 right-6`)
- Icono `ChevronUp` de lucide-react
- Aparece solo cuando el scroll supera ~300px (con transición suave de opacidad/escala)
- Click ejecuta `window.scrollTo({ top: 0, behavior: 'smooth' })`
- Estilo discreto: fondo `primary` semi-transparente, tamaño pequeño (~40px), sombra sutil, `rounded-full`

### 3. `src/App.tsx`
- Agregar `<ScrollToTop />` dentro del `BrowserRouter`

### 4. Páginas (`Index.tsx`, `Historia.tsx`, `Transparencia.tsx`)
- Agregar `<BackToTopButton />` en cada página (o alternativamente colocarlo una sola vez en `App.tsx` fuera de Routes)

## Archivos
- **Crear**: `src/components/ScrollToTop.tsx`, `src/components/BackToTopButton.tsx`
- **Editar**: `src/App.tsx` (agregar ambos componentes)

