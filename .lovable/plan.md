## Objetivo
Crear una página dedicada de **Contacto** (`/contacto`) con dirección, mapa y redes sociales de la Fundación Halü, y limpiar la barra de navegación quitando el enlace "Programas".

## Cambios

### 1. Nueva página `src/pages/Contacto.tsx`
Estructura:
- **Navbar + Footer** (consistente con el resto del sitio).
- **Hero corto** con título "Contacto" y subtítulo breve ("Conversemos. Estamos cerca.").
- **Bloque de información de contacto** (3 tarjetas redondeadas estilo `ContactSection`):
  - 📍 Dirección: Bogotá, Colombia (texto exacto pendiente de confirmar — ver pregunta).
  - 📞 Teléfono: +57 (1) 234 5678 (pendiente de confirmar).
  - ✉️ Email: contacto@fundacionhalu.org.
- **Mapa embebido** de Google Maps (iframe `<iframe src="https://www.google.com/maps/embed?...">`) con la ubicación de la sede, ancho completo, `rounded-2xl`, altura ~420px. Sin requerir API key.
- **Redes sociales**: fila centrada con iconos grandes (Instagram, Facebook, YouTube) enlazando a las URLs ya usadas en el `Footer`, `target="_blank"`.
- Botón CTA "Escríbenos" → `mailto:contacto@fundacionhalu.org`.

Respeta los tokens del design system (`bg-background`, `text-foreground`, `primary`, `secondary`, `rounded-2xl`, `font-heading`) y la estética NGO moderna ya establecida.

### 2. `src/App.tsx`
Agregar ruta:
```tsx
<Route path="/contacto" element={<Contacto />} />
```

### 3. `src/components/Navbar.tsx`
- Eliminar la entrada `{ label: "Programas", href: "#programas" }` del array `navLinks`.
- Cambiar la entrada `Contacto` de `href: "#contacto"` a `href: "/contacto"` (usar `<Link>` para navegación SPA y disparar scroll-to-top).

### 4. `src/components/Footer.tsx` (ajuste menor)
- Quitar el enlace "Programas" de la lista de enlaces para coherencia con la navbar.
- Cambiar enlace "Contacto" del footer de `#contacto` a `/contacto`.

### 5. Página de inicio (`Index.tsx`)
Mantener `<ContactSection />` en la home **sin cambios** (sigue siendo un teaser ancla `#contacto`). No se elimina para no romper la experiencia actual de scroll en la home. *(Confirmar si prefieres quitarla — ver pregunta.)*

## Notas técnicas
- El mapa se implementa con `<iframe>` embed de Google Maps (no requiere conector ni API key). Si más adelante quieres mapa interactivo con marcador personalizado, se puede migrar al conector Google Maps Platform.
- `ScrollToTop` ya existe globalmente, así que la navegación a `/contacto` hará scroll al inicio automáticamente.
- SEO: H1 único "Contacto", `<title>` y `<meta description>` específicos vía `document.title` en `useEffect` (patrón ya usado en otras páginas).

## Preguntas abiertas
1. ¿Cuál es la **dirección física exacta** de la sede (calle, número, ciudad) para el mapa y la tarjeta?
2. ¿El teléfono `+57 (1) 234 5678` es real o placeholder? ¿Quieres reemplazarlo o quitarlo?
3. ¿Mantengo el `<ContactSection />` resumido en la home, o lo elimino ahora que existe página propia?
