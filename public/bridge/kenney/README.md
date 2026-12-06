# Kenney kit props (optional)

The bridge scene loads GLB props from `public/bridge/kenney/` via
`staticFile("bridge/kenney/<name>.glb")`.

Trees, bushes and hedges are drawn procedurally by `build.ts` (`VEG`), so the
scene still renders without any GLB files. The following props are loaded from
this folder and are simply skipped when a file is missing:

```
flower_redA.glb
flower_yellowA.glb
flower_purpleA.glb
lily_large.glb
lantern.glb
cart.glb
stall-red.glb
stall-green.glb
stall-bench.glb
windmill.glb
canoe.glb
```

The assets are CC0 from [Kenney](https://kenney.nl/). Put the `.glb` files in
this folder, keeping the names above. `public/bridge/kenney/License.txt` can
hold the Kenney license text.
