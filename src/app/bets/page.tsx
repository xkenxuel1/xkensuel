"use client";

import { useMemo, useState } from "react";
import { Ticket } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { formatDateTime, formatMoney, formatOdds } from "@/lib/format";
import { useUserStore } from "@/store/userStore";
import type { BetStatus } from "@/types";

const tabs: Array<{ id: "all" | BetStatus; label: string }> = [
  { id: "open", label: "Abiertas" },
  { id: "won", label: "Ganadas" },
  { id: "lost", label: "Perdidas" },
  { id: "all", label: "Todas" },
];

const statusLabel: Record<BetStatus, string> = {
  open: "Abierta",
  won: "Ganada",
  lost: "Perdida",
};

export default function BetsPage() {
  const bets = useUserStore((state) => state.bets);
  const [tab, setTab] = useState<"all" | BetStatus>("open");

  const filtered = useMemo(() => {
    if (tab === "all") return bets;
    return bets.filter((bet) => bet.status === tab);
  }, [bets, tab]);

  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Historial</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Mis apuestas</h1>
      </div>

      <div className="scrollbar-thin flex gap-2 overflow-x-auto pb-1">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={[
              "min-h-11 shrink-0 rounded-2xl border px-4 text-sm font-medium transition duration-200",
              tab === item.id
                ? "border-cream bg-cream text-carbon"
                : "border-[#2c2c2c] bg-[#171717] text-soft",
            ].join(" ")}
          >
            {item.label}
          </button>
        ))}
      </div>

      {!filtered.length ? (
        <EmptyState
          icon={Ticket}
          title="No hay apuestas en esta pestaña"
          description="Cuando realices una apuesta desde el boleto, aparecerá aquí al instante."
        />
      ) : (
        <div className="space-y-3">
          {filtered.map((bet) => (
            <article key={bet.id} className="surface-soft p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold text-cream">{bet.id}</p>
                  <p className="text-xs text-muted">
                    {formatDateTime(bet.createdAt)}
                  </p>
                </div>
                <span className="rounded-full border border-[#333] px-3 py-1 text-xs text-soft">
                  {statusLabel[bet.status]}
                </span>
              </div>

              <div className="space-y-2">
                {bet.selections.map((selection) => (
                  <div
                    key={selection.id}
                    className="rounded-xl border border-[#2a2a2a] bg-[#151515] px-3 py-2"
                  >
                    <p className="text-sm font-medium text-cream">
                      {selection.selectionName}
                    </p>
                    <p className="text-xs text-muted">
                      {selection.marketName} · {selection.eventLabel}
                    </p>
                    <p className="mt-1 text-xs text-soft">
                      Cuota {formatOdds(selection.odds)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
                <div>
                  <p className="text-muted">Monto</p>
                  <p className="font-medium text-cream">{formatMoney(bet.stake)}</p>
                </div>
                <div>
                  <p className="text-muted">Cuota</p>
                  <p className="font-medium text-cream">
                    {formatOdds(bet.totalOdds)}
                  </p>
                </div>
                <div>
                  <p className="text-muted">Ganancia</p>
                  <p className="font-medium text-cream">
                    {formatMoney(bet.potentialWin)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
