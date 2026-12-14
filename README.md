# oxfmt: `jsdoc` breaks fenced code in `@example`

```bash
pnpm install
pnpm format
pnpm format
git diff index.ts
```

The first run indents the block. The second adds a `;` after the closing fence, so it no longer closes:

```diff
  * @example
- * ```json
- * { "foo": "bar" }
- * ```
+ *   ```json
+ *   { "foo": "bar" }
+ *   ```;
```

Upstream issue: https://github.com/oxc-project/oxc/issues/21549
