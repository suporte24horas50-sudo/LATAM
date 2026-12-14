/**
 * Configuración central de la oferta LATAM.
 * Los checkouts, precios y moneda aún NO están definidos: deja cadenas vacías / null
 * hasta recibir los datos reales. Con URL vacía el botón queda desactivado y no se
 * dispara InitiateCheckout.
 */
export type PlanId = "essencial" | "completo";

export interface PlanConfig {
  id: PlanId;
  name: string;
  summary: string;
  features: string[];
  /** URL de checkout LATAM. Vacía = pago desactivado. */
  checkoutUrl: string;
  /** Texto de precio visible, p. ej. "9,90". Vacío = "Precio por definir". */
  priceLabel: string;
  /** Importe numérico para el Pixel. null = no se envía value. */
  value: number | null;
}

export const OFFER = {
  brand: "Pack 2D Viral — +5.000 vídeos Stickman",
  guaranteeDays: 7,
  /** Código de moneda ISO (p. ej. "USD"). Vacío = no se envía currency. */
  currency: "",
  /** Símbolo visible junto al precio (p. ej. "US$"). */
  currencySymbol: "",
  pricePending: "Precio por definir",
  upsellTimerSeconds: 13 * 60,
  plans: {
    essencial: {
      id: "essencial",
      name: "Para descargar y publicar",
      summary: "Para empezar con 200 videos Stickman listos para descargar y publicar.",
      features: [
        "200 videos Stickman listos",
        "Biblioteca organizada por tema",
        "Videos para descargar y publicar",
        "Contenido vertical para Reels, TikTok y YouTube Shorts",
        "Acceso digital",
        "Pago único",
      ],
      checkoutUrl: "",
      priceLabel: "",
      value: null,
    },
    completo: {
      id: "completo",
      name: "Acceso completo + materiales extra",
      summary:
        "La biblioteca completa de +5.000 videos con materiales extra para aprender a planificar videos con IA.",
      features: [
        "Todo lo del plan básico, con acceso ampliado a +5.000 videos",
        "Acceso completo + materiales extra",
        "Guía de apoyo para crear videos con IA",
        "Ideas, escenas y estructuras de guion",
        "Orientaciones para planificar nuevos contenidos",
        "Pago único",
      ],
      checkoutUrl: "",
      priceLabel: "",
      value: null,
    },
  } satisfies Record<PlanId, PlanConfig>,
  /** Oferta de upgrade del popup del plan básico. */
  upsell: {
    checkoutUrl: "",
    priceLabel: "",
    originalPriceLabel: "",
    extraLabel: "",
    value: null as number | null,
  },
};

export function isConfigured(url: string): boolean {
  return /^https:\/\//.test(url.trim());
}
