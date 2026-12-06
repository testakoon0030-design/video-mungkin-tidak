// usage: node scripts/bridge-stills.mjs <outPrefix> <frame,frame,...> [scale]
// scale 1 = 1080x1920 (the composition size). Use 0.5 for quick look checks.
// BRIDGE_ENTRY=src/sandboxes/<name>/index.tsx renders a sandbox copy instead.
// REMOTION_GL=angle on a GPU machine; the default "swangle" works on GitHub Actions.
import fs from "node:fs";
import path from "node:path";

// Every Remotion bundle copies public/ into the temp folder. Point it at a
// big drive if needed.
if (process.env.REMOTION_TMP) {
  fs.mkdirSync(process.env.REMOTION_TMP, { recursive: true });
  process.env.TEMP = process.env.TMP = process.env.REMOTION_TMP;
}

const { bundle } = await import("@remotion/bundler");
const { renderStill, selectComposition } = await import("@remotion/renderer");

const [prefix, frames, scale = "1"] = process.argv.slice(2);
if (!prefix || !frames) {
  console.error("usage: node scripts/bridge-stills.mjs <outPrefix> <frame,frame,...> [scale]");
  process.exit(1);
}
fs.mkdirSync(path.dirname(prefix), { recursive: true });

const entryPoint = path.resolve(process.env.BRIDGE_ENTRY || "src/index.ts");
const publicDir = path.resolve("public");
const compositionId = process.env.REMOTION_COMPOSITION || "BridgeShort";
const chromiumOptions = { gl: process.env.REMOTION_GL || "swangle" };
const browserExecutable = process.env.REMOTION_BROWSER || undefined;

const serveUrl = await bundle({ entryPoint, publicDir });
const composition = await selectComposition({
  serveUrl,
  id: compositionId,
  browserExecutable,
  chromiumOptions,
});
const onBrowserLog = (l) => {
  if (l.type === "error" || l.type === "warning") {
    console.log(`[${l.type}]`, l.text.slice(0, 300));
  }
};

for (const f of frames.split(",").map(Number)) {
  const t0 = Date.now();
  await renderStill({
    composition,
    serveUrl,
    frame: f,
    output: `${prefix}${f}.jpg`,
    imageFormat: "jpeg",
    jpegQuality: 88,
    scale: Number(scale),
    browserExecutable,
    chromiumOptions,
    timeoutInMilliseconds: 180000,
    onBrowserLog,
  });
  console.log("still", f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
