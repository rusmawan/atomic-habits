On/off switch with a spring toggle; used for "Safe today" on bad habits and for settings.

```jsx
<Switch checked={safe} onChange={setSafe} tone="break" label="Safe today" />
```

`tone`: `brand` / `build` / `break`. Provide `onChange(next: boolean)`.
