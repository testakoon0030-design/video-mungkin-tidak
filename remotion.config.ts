import { Config } from "@remotion/cli/config";

// GitHub Actions runners have no GPU, so the workflow uses SwiftShader on
// ANGLE ("swangle"). On a machine with a GPU you can set REMOTION_GL=angle.
const gl = (process.env.REMOTION_GL ?? "swangle") as
  | "angle"
  | "egl"
  | "swiftshader"
  | "swangle"
  | "vulkan"
  | "angle-egl";

Config.setChromiumOpenGlRenderer(gl);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");
Config.setCrf(16);
