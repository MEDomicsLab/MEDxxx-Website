function detectMacChip() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const gpu = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : "";
    return /intel|amd|radeon|nvidia/i.test(gpu) ? "mac-x64" : "mac-arm64";
  } catch {
    return "mac-arm64";
  }
}

export function detectOs() {
  if (typeof navigator === "undefined") return null;
  const source = [navigator.userAgentData?.platform, navigator.platform, navigator.userAgent]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  if (/iphone|ipad|ipod|android|mobile/.test(source)) return null;
  if (/mac/.test(source)) return detectMacChip();
  if (/win/.test(source)) return "windows";
  if (/linux|x11|cros/.test(source)) return "linux";
  return null;
}

export const runsOn = (target, os) =>
  !!os && (target === os || (target === "mac" && os.startsWith("mac-")));
