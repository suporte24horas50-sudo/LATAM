const KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid", "src"] as const;
const STORAGE = "latam_tracking_params";

/** Guarda los parámetros de campaña de la URL actual (se llama una vez al cargar). */
export function captureTrackingParams(): void {
  if (typeof window === "undefined") return;
  const url = new URLSearchParams(window.location.search);
  const stored = readStored();
  let changed = false;
  for (const k of KEYS) {
    const v = url.get(k);
    if (v) {
      stored[k] = v;
      changed = true;
    }
  }
  if (changed) {
    try {
      sessionStorage.setItem(STORAGE, JSON.stringify(stored));
    } catch {
      /* almacenamiento no disponible */
    }
  }
}

function readStored(): Record<string, string> {
  try {
    const raw = sessionStorage.getItem(STORAGE);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}

/** Devuelve la URL de checkout con los UTMs / fbclid / src preservados. */
export function withTrackingParams(checkoutUrl: string): string {
  if (typeof window === "undefined") return checkoutUrl;
  const target = new URL(checkoutUrl);
  const current = new URLSearchParams(window.location.search);
  const stored = readStored();
  for (const k of KEYS) {
    const v = current.get(k) ?? stored[k];
    if (v && !target.searchParams.has(k)) target.searchParams.set(k, v);
  }
  return target.toString();
}
