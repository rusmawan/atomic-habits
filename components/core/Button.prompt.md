Action button — the primary way to trigger an action; use `build`/`break` variants to color actions by habit type.

```jsx
<Button variant="build" icon={<Plus size={16} />}>Add habit</Button>
<Button variant="secondary" size="sm">Skip</Button>
```

Variants: `primary` (cobalt), `build` (green), `break` (clay), `secondary` (outline), `ghost`, `danger`. Sizes: `sm` / `md` / `lg`. Pass `fullWidth` for forms, `as="a"` for links, and `icon` / `iconRight` for Lucide icons.
