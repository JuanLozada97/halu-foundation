

# Crear Página /transparencia

## Resumen

Crear una nueva página de "Acciones de Transparencia" con navegación simplificada (solo logo), título principal y secciones colapsables con los documentos públicos organizados por categoría y año.

## Archivos a crear/modificar

### 1. Crear `src/pages/Transparencia.tsx`
- Navbar simplificado: solo el logo (enlazando a `/`) sin links de navegación
- Título "Acciones de Transparencia" destacado
- Secciones de documentos usando Accordion (ya existe en el proyecto):
  - **Actas** — Acta de Constitución
  - **Documentos Legales** — RUT, Cámara de Comercio
  - **Informes Anuales** — placeholder por año
  - **Estados Financieros** — placeholder por año
  - **Dictámenes** — placeholder por año
  - **Declaraciones de Renta** — placeholder por año
  - **Certificaciones de Cumplimiento** — subsecciones por año (2024, 2023, 2022, 2017) con sus documentos listados como hipervínculos
- Footer reutilizado del componente existente

### 2. Modificar `src/App.tsx`
- Agregar ruta `/transparencia` apuntando al nuevo componente

## Diseño visual
- Fondo limpio, tipografía Montserrat para encabezados
- Cada categoría como un Accordion desplegable con estilo coherente con el resto del sitio
- Los documentos se muestran como enlaces (por ahora con `href="#"` hasta que se suban los PDFs)
- Colores primarios de la marca Halü para acentos

