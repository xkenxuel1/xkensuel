"use client";

import Link from "next/link";
import { ChevronRight, Wallet } from "lucide-react";
import { formatMoney } from "@/lib/format";
import { useUserStore } from "@/store/userStore";

export function BalanceCard() {
  const user = useUserStore((state) => state.user);

  return (
    <Link
      href="/wallet"
      className="surface group relative block overflow-hidden p-5 transition duration-200 hover:border-[#353535]"
      aria-label="Abrir detalles de billetera"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,245,240,0.08),transparent_40%)]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            Saldo disponible
          </p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-cream">
            {formatMoney(user.balance)}
          </p>
          <div className="mt-4 flex items-center gap-2 text-sm">
            <span className="text-muted">Bono disponible</span>
            <span className="font-medium text-soft">{formatMoney(user.bonus)}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#333] bg-[#1a1a1a]">
            <Wallet className="h-5 w-5 text-cream" aria-hidden />
          </div>
          <ChevronRight className="h-5 w-5 text-muted transition duration-200 group-hover:text-cream" />
        </div>
      </div>
    </Link>
  );
}
