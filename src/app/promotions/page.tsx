"use client";

import { Gift } from "lucide-react";
import { promotions } from "@/data/mock";
import { formatDateTime } from "@/lib/format";
import { useToastStore } from "@/store/toastStore";
import { useUserStore } from "@/store/userStore";

export default function PromotionsPage() {
  const claimBonus = useUserStore((state) => state.claimBonus);
  const showToast = useToastStore((state) => state.show);

  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Ofertas</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">
          Bonos y promociones
        </h1>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {promotions.map((promo) => (
          <article key={promo.id} className="surface p-5">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#333] bg-[#1a1a1a]">
              <Gift className="h-5 w-5 text-cream" />
            </div>
            <h2 className="text-lg font-semibold text-cream">{promo.title}</h2>
            <p className="mt-2 text-sm text-muted">{promo.description}</p>
            {promo.code ? (
              <p className="mt-3 text-sm text-soft">
                Código: <span className="font-semibold text-cream">{promo.code}</span>
              </p>
            ) : null}
            <p className="mt-2 text-xs text-muted">
              Vence {formatDateTime(promo.expiresAt)}
            </p>
            <button
              type="button"
              onClick={() => {
                claimBonus(25, `Promo simulada · ${promo.title}`);
                showToast("Bono de demostración acreditado (+$25.00)", "success");
              }}
              className="mt-4 min-h-11 rounded-2xl bg-cream px-4 text-sm font-semibold text-carbon transition duration-200 hover:bg-white"
            >
              Activar (simulado)
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
