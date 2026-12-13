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
