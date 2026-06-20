/**
 * Tiny, dependency-free user-agent parser.
 * Good enough for analytics device/browser/OS buckets — not a full UA database.
 */

export type ParsedUA = {
  device: "Mobile" | "Tablet" | "Desktop" | "Bot" | "Unknown";
  browser: string;
  os: string;
};

export function parseUserAgent(uaRaw: string | null | undefined): ParsedUA {
  const ua = (uaRaw || "").trim();
  if (!ua) return { device: "Unknown", browser: "Unknown", os: "Unknown" };

  const lower = ua.toLowerCase();

  // --- Bots / crawlers ---
  if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|preview|monitor|curl|wget|python-requests|headless/i.test(ua)) {
    return { device: "Bot", browser: detectBrowser(ua, lower), os: detectOS(ua, lower) };
  }

  return {
    device: detectDevice(lower),
    browser: detectBrowser(ua, lower),
    os: detectOS(ua, lower),
  };
}

function detectDevice(lower: string): ParsedUA["device"] {
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(lower)) return "Tablet";
  if (/mobi|iphone|ipod|android.*mobile|windows phone|blackberry|bb10/i.test(lower)) return "Mobile";
  return "Desktop";
}

function detectBrowser(ua: string, lower: string): string {
  // Order matters: more specific first.
  if (lower.includes("edg/") || lower.includes("edga/") || lower.includes("edgios/")) return "Edge";
  if (lower.includes("opr/") || lower.includes("opera")) return "Opera";
  if (lower.includes("samsungbrowser")) return "Samsung Internet";
  if (lower.includes("firefox") || lower.includes("fxios")) return "Firefox";
  if (lower.includes("chrome") || lower.includes("crios") || lower.includes("chromium")) return "Chrome";
  if (lower.includes("safari") && lower.includes("version/")) return "Safari";
  if (lower.includes("msie") || lower.includes("trident")) return "Internet Explorer";
  return "Unknown";
}

function detectOS(ua: string, lower: string): string {
  if (/windows nt 10/i.test(lower)) return "Windows 10/11";
  if (/windows/i.test(lower)) return "Windows";
  if (/iphone|ipad|ipod/i.test(lower)) return "iOS";
  if (/mac os x|macintosh/i.test(lower)) return "macOS";
  if (/android/i.test(lower)) return "Android";
  if (/cros/i.test(lower)) return "ChromeOS";
  if (/linux/i.test(lower)) return "Linux";
  return "Unknown";
}
