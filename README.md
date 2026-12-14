# oxfmt: `jsdoc` breaks fenced code in `@example`

```bash
pnpm install
pnpm format
git diff index.ts
```

> [!NOTE]
>
> Upstream issue: [github.com/oxc-project/oxc/issues/21549](https://github.com/oxc-project/oxc/issues/21549).

The first run indents the block. The second adds a `;` after the closing fence, so it no longer closes:

````diff
diff --git a/index.ts b/index.ts
index 2768c78..4fe5d3b 100644
--- a/index.ts
+++ b/index.ts
@@ -1,17 +1,17 @@
 /**
  * @example
- * ```json
- * { "foo": "bar" }
- * ```
+ *   ```json
+ *   { "foo": "bar" }
+ *   ```
  */
 export const foo = "bar";
 /**
  * @example
- * ```json
- * {
+ *   ```json
+ *   {
  *   "./debris.painter.ts": { painter: { kind: "debris", paint } },
  *   "./blast.painter.ts": { painter: { kind: "blast", paint } },
- * }
- * ```
+ *   }
+ *   ```
  */
 const modules = {};
````

## The Issue in IDE

After formatting the code:

![](./post-format.png)

### Before formatting the Code

![](./mine.png)
