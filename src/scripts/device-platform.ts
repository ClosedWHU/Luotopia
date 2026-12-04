export type DevicePlatform = "android" | "ios" | "macos" | "windows" | "linux" | "harmony";

export function detectDevicePlatform(): DevicePlatform | null {
  const userAgent = navigator.userAgent || "";
  const userAgentData = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData;
  const platform = userAgentData?.platform || navigator.platform || "";
  // HarmonyOS 5+ can still advertise Android for browser compatibility.
  const harmony = /\b(?:OpenHarmony|HarmonyOS)\b(?:[\s/]+(\d+)\b)?/i.exec(userAgent);
  if (harmony) return Number(harmony[1]) >= 5 ? "harmony" : "android";
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Mac/i.test(platform) || /Macintosh/i.test(userAgent)) return "macos";
  if (/Win/i.test(platform) || /Windows/i.test(userAgent)) return "windows";
  if (/Linux|X11|CrOS/i.test(userAgent) || /Linux/i.test(platform)) return "linux";
  return null;
}
