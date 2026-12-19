# useEffect runs too late to fix your state

```bash
pnpm install
pnpm dev
pnpm lint
```

1. Click "Eggs" to select it, then press `Delete "Eggs"`: the page crashes with `TypeError: can't access property "text", notes.find(...) is undefined`.
2. `selectedId` still points to the deleted note. The effect that resets it runs after the render that crashed.

## The linter does not prevent the crash

`pnpm lint` reports `react/set-state-in-effect` on the effect. It is static analysis: it flags the pattern behind the bug (an effect that only sets state, which always runs one render too late), not the crash itself. The crash happens with or without the linter.

## Fix

Do not store what you can derive. Keep only the id and look the note up during render:

```jsx
const [selectedId, setSelectedId] = useState(null);
const selected = notes.find((note) => note.id === selectedId);

// ...
return (
  <>
    {/* ... */}
    {selected && <p>Selected: {selected.text}</p>}
  </>
);
```
