/**
 * Configuración central de la oferta LATAM.
 * Los importes se muestran como fueron informados; la moneda no fue especificada.
 */
export type PlanId = "essencial" | "completo";

export interface PlanConfig {
  id: PlanId;
  name: string;
  summary: string;
  features: string[];
  checkoutUrl: string;
  priceLabel: string;
  /** Importe numérico para Pixel; currency permanece vacía hasta definir la moneda. */
  value: number | null;
}

export const OFFER = {
  brand: "Pack 2D Viral — +5.000 vídeos Stickman",
  guaranteeDays: 7,
  /** Definir solo cuando se confirme la moneda del checkout LATAM. */
  currency: "",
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
      checkoutUrl: "https://pay.cakto.com.br/cihoksn",
      priceLabel: "14,70",
      value: 14.7,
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
      checkoutUrl: "https://pay.cakto.com.br/kgmtypx_1465050",
      priceLabel: "27,70",
      value: 27.7,
    },
  } satisfies Record<PlanId, PlanConfig>,
  /** Oferta de upgrade mostrada al elegir el plan básico. */
  upsell: {
    checkoutUrl: "https://pay.cakto.com.br/rnv7api",
    priceLabel: "19,90",
    originalPriceLabel: "27,70",
    extraLabel: "19,90",
    value: 19.9 as number | null,
  },
};

export function isConfigured(url: string): boolean {
  return /^https:\/\//.test(url.trim());
}
