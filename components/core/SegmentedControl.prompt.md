Pill segmented control for 2–3 exclusive options — e.g. the Good / Bad habit type toggle in the add form.

```jsx
<SegmentedControl
  value={type}
  onChange={setType}
  options={[
    { value: "build", label: "Good habit", tone: "build" },
    { value: "break", label: "Bad habit", tone: "break" },
  ]}
/>
```

Per-option `tone` colors the active segment; falls back to the control-level `tone`.
