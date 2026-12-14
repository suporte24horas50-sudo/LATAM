import { useEffect, useState } from "react";
import { Check } from "lucide-react";

export interface PurchaseNotice {
  name: string;
  plan: string;
  payment: string;
  purchasedAt: Date;
}

/**
 * Avisos de actividad. La lista queda VACÍA a propósito hasta recibir compras
 * LATAM reales: con la lista vacía el componente no muestra nada.
 */
const PURCHASES: PurchaseNotice[] = [];

function timeAgo(d: Date) {
  const m = Math.max(0, Math.floor((Date.now() - d.getTime()) / 60000));
  if (m < 1) return "ahora";
  if (m < 60) return `hace ${m} min`;
  const h = Math.floor(m / 60);
  if (h < 24) return `hace ${h} h`;
  const days = Math.floor(h / 24);
  return `hace ${days} ${days === 1 ? "día" : "días"}`;
}

export function OfferNotice() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (PURCHASES.length === 0) return;
    if (open) {
      const t = window.setTimeout(() => setOpen(false), 8000);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(
      () => {
        setIndex((i) => (i + 1) % PURCHASES.length);
        setOpen(true);
      },
      60000 + Math.floor(Math.random() * 120001),
    );
    return () => window.clearTimeout(t);
  }, [open]);

  const item = PURCHASES[index];
  if (!open || !item) return null;

  return (
    <aside
      className="fixed bottom-4 left-4 z-[80] w-[min(calc(100vw-2rem),340px)] rounded-xl border border-border bg-notice p-4 text-foreground shadow-2xl"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary">
          <Check size={18} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-primary">PACK 2D VIRAL</p>
          <p className="mt-1 text-sm font-bold">{item.name} compró</p>
          <p className="mt-1 text-xs leading-relaxed text-foreground/90">{item.plan}</p>
          <p className="mt-1 text-[11px] text-foreground/65">
            {item.payment} · {timeAgo(item.purchasedAt)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar aviso"
          className="rounded p-1 text-foreground/60 hover:bg-foreground/10 hover:text-foreground"
        >
          ×
        </button>
      </div>
    </aside>
  );
}
