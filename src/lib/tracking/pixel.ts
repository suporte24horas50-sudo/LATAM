export const META_PIXEL_ID = "1696434565234298";

/** Código base oficial del Meta Pixel + PageView (se inserta una sola vez en el head). */
export const META_PIXEL_SCRIPT = `if(!window.__pcmPixelLoaded){window.__pcmPixelLoaded=true;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');}`;

type Fbq = (...args: unknown[]) => void;

export function fbTrack(event: string, params?: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  if (params) fbq("track", event, params);
  else fbq("track", event);
}

let viewContentSent = false;
/** ViewContent una sola vez por carga de la landing. */
export function trackViewContent(): void {
  if (viewContentSent) return;
  viewContentSent = true;
  fbTrack("ViewContent", { content_name: "Pack 2D Viral LATAM" });
}
