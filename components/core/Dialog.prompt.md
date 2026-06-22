Centered modal with scrim, spring entrance, and Esc/scrim-click to close. Render it always; it returns null when `open` is false.

```jsx
<Dialog open={open} onClose={()=>setOpen(false)} title="New habit"
  footer={<><Button variant="ghost" onClick={close}>Cancel</Button><Button variant="build">Add habit</Button></>}>
  <Input label="Habit name" />
</Dialog>
```
