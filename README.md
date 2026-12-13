# useEffect: a new array is not a new value

```bash
pnpm install
pnpm dev
pnpm lint
```

Try these in `src/NoteList.jsx`:

1. As is: it works, but lint reports the dependency list.
2. Use `[savedKeys]` as the dependency list, then press "down": infinite loop.
3. Remove the effect, then press "Reorder on your phone": the list is out of date.
4. Fix it.

## Fix

Replace what we have in `src/NoteList.jsx` with:

```ts
const savedKeys = notes.map((note) => note.id);
const savedOrder = savedKeys.join("|");

// what you see, up and down buttons change it
const [order, setOrder] = useState(savedKeys);
// which saved order your copy was made from
const [copiedFrom, setCopiedFrom] = useState(savedOrder);

// did the server send a different order since then?
if (copiedFrom !== savedOrder) {
  setCopiedFrom(savedOrder);
  setOrder(savedKeys); // throw away the old copy
}

// function move and what you were returning stays the same.
```
