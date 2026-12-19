# useEffect runs too late to fix your state

```bash
pnpm install
pnpm dev
pnpm lint
```

1. Press "Delete "Eggs" on your phone": the page crashes with `TypeError: can't access property "text", notes.find(...) is undefined`.
2. `order` still has the deleted note, but `notes` does not. The effect that resets `order` runs after the render that crashed.

> [!IMPORTANT]
>
> The linter does not prevent the crash
>
> `pnpm lint` reports `react/set-state-in-effect` on the effect. It is static analysis: it flags the pattern behind the bug (syncing state with props in an effect, which always runs one render too late), **not** the crash itself. The crash happens with or without the linter.
>
> Fixing the lint error by resetting `order` during render avoids the crash though.
>
> ![lint issue](./lint-report.png)
