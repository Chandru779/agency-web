type AnalyticsProps = Record<string, string>;

declare global {
  interface Window {
    plausible?: (
      event: string,
      options?: { props?: AnalyticsProps },
    ) => void;
  }
}

export function analyticsDomain() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() ?? "";
  if (!/^[a-z0-9.-]+$/i.test(domain) || !domain.includes(".")) return "";
  return domain;
}

export function analyticsScriptSrc() {
  const fallback = "https://plausible.io/js/script.js";
  const raw = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC?.trim();
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return fallback;
    return url.toString();
  } catch {
    return fallback;
  }
}

/** Records a named event when analytics is configured. Never throws. */
export function track(event: string, props?: AnalyticsProps) {
  if (typeof window === "undefined" || !analyticsDomain()) return;
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {
    // A blocked or missing script must not affect the page.
  }
}
