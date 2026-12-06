# Kenney kit props

The bridge scene loads GLB props from `public/bridge/kenney/` via
`staticFile("bridge/kenney/<name>.glb")`.

This folder already contains the props used by the scene:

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

Trees, bushes and hedges are drawn procedurally by `build.ts` (`VEG`), so the
scene still renders if a GLB file is removed; missing props are skipped. The
assets are CC0 from [Kenney](https://kenney.nl/). Keep the names above and see
`License.txt` for the license text.
