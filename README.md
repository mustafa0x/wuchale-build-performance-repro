# wuchale build performance repro

This is a reduced Vite/Svelte app for isolating a build-time regression introduced by:

- `wuchale@0.24.1`
- `@wuchale/svelte@0.20.0`

The repro is intentionally checked in with the bad pair. In the original app-shaped
repro the new pair stayed at Vite `transforming...` past a 45s timeout. After
reducing to one Svelte file and five dependencies, the new pair finishes but still
spends about 11-12s in `wuchale`; the old pair builds in about 0.1s.

Run:

```sh
pnpm i
pnpm good
pnpm bad
```

Expected behavior:

- `pnpm good` switches to `wuchale@0.23.3` and `@wuchale/svelte@0.19.4`, then builds quickly.
- `pnpm bad` switches only the wuchale pair and should exceed the 10s timeout on the reduced file.

This no longer includes Tailwind, Lightning CSS, the app service layer, full PO
catalogs, generated `.wuchale` output, the original `data.json`, or UI library
components. `main.svelte.js` mounts `App.svelte`; the remaining structure is three
trivial branches followed by the reduced branch that triggers the slowdown.
