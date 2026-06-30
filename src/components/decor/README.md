# TextureLayer

Reusable decorative texture system for Fundación Halü.

## Usage

```tsx
import TextureLayer from "@/components/decor/TextureLayer";

<section className="relative overflow-hidden isolate">
  <TextureLayer variant="spiral" position="top-right" color="primary" />
  <TextureLayer variant="dots" position="bottom-left" color="secondary" size="lg" />
  <div className="relative z-10">{/* content */}</div>
</section>
```

## Rules

- The parent section MUST be `relative overflow-hidden` (add `isolate` to create a stacking context).
- Real content must sit at `relative z-10` so it stays above the texture (which renders at `-z-0`).
- Textures are `pointer-events-none` and `aria-hidden`.
- Opacities are intentionally low; override only when needed and never above ~0.2.

## Props

| Prop       | Values |
| ---------- | ------ |
| `variant`  | `paper` · `dots` · `spiral` · `diagonal-circle` · `organic-shape` · `section-divider` |
| `position` | `top-left` · `top-right` · `top-center` · `bottom-left` · `bottom-right` · `bottom-center` · `center-left` · `center-right` · `center` · `full` |
| `color`    | `primary` (azul) · `secondary` (amarillo) · `muted` (gris claro) · `neutral` (azul claro) |
| `opacity`  | `0–1`, defaults vary per variant |
| `size`     | `sm` · `md` · `lg` · `xl` |
| `edge`     | `top` · `bottom` (only `section-divider`) |
