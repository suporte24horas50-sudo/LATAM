import type { MouseEvent, ReactNode } from "react";
import { OFFER, isConfigured, type PlanId } from "@/config/offer";
import { goToCheckout } from "@/lib/tracking/checkout";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 bg-cta text-cta-foreground font-bold uppercase tracking-wide shadow-cta hover:bg-cta-hover active:translate-y-px whitespace-normal text-center min-h-14 rounded-xl px-6 py-3 text-base [&_svg]:size-5 w-full";

interface Props {
  planId: PlanId;
  className?: string;
  /** Acción alternativa (p. ej. abrir el popup de upgrade) en lugar del checkout. */
  onClick?: () => void;
  children: ReactNode;
}

export function CheckoutButton({ planId, className, onClick, children }: Props) {
  const plan = OFFER.plans[planId];
  const ready = isConfigured(plan.checkoutUrl);

  if (onClick) {
    return (
      <button type="button" data-plan={planId} className={cn(base, className)} onClick={onClick}>
        {children}
      </button>
    );
  }

  if (!ready) {
    return (
      <button
        type="button"
        data-plan={planId}
        disabled
        aria-disabled="true"
        title="Checkout aún no disponible"
        className={cn(base, className)}
      >
        {children}
      </button>
    );
  }

  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    goToCheckout({ url: plan.checkoutUrl, contentName: plan.name, value: plan.value });
  };

  return (
    <a href={plan.checkoutUrl} data-plan={planId} className={cn(base, className)} onClick={handle}>
      {children}
    </a>
  );
}
