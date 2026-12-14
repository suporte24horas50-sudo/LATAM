import { OFFER, isConfigured } from "@/config/offer";
import { fbTrack } from "./pixel";
import { withTrackingParams } from "./utm";

let lockedUntil = 0;

export interface CheckoutTarget {
  url: string;
  contentName: string;
  value: number | null;
}

/**
 * Click real en un checkout configurado: InitiateCheckout (con anti doble clic)
 * y redirección preservando UTMs. Devuelve false si el checkout no está configurado.
 */
export function goToCheckout(target: CheckoutTarget): boolean {
  if (!isConfigured(target.url)) return false;
  const now = Date.now();
  if (now < lockedUntil) return true;
  lockedUntil = now + 2500;
  const params: Record<string, unknown> = { content_name: target.contentName };
  // value/currency solo cuando estén definidos en la configuración.
  if (target.value !== null && OFFER.currency) {
    params["value"] = target.value;
    params["currency"] = OFFER.currency;
  }
  fbTrack("InitiateCheckout", params);
  window.location.href = withTrackingParams(target.url);
  return true;
}
