
## Stack
- The app runs on TanStack Start (file routes in `src/routes/`, Tailwind v4 config in `src/styles.css`); page components stay in `src/pages/` and each route file sets its own `head()` via `seoHead` — why: pages are server-rendered, so titles and descriptions must come from the route, not a client-side helmet.
- Colour tokens are full colour values: use `var(--token)` or `color-mix(...)`, never `hsl(var(--token))` — why: tokens are no longer bare HSL channels.
