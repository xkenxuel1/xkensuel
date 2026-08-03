"use client";

import { useState } from "react";
import { Ticket, Trash2, X } from "lucide-react";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { EmptyState } from "@/components/EmptyState";
import { formatMoney, formatOdds } from "@/lib/format";
import { useBetSlipStore } from "@/store/betSlipStore";
import { useToastStore } from "@/store/toastStore";
import { useUserStore } from "@/store/userStore";

type BetSlipProps = {
  compact?: boolean;
  onClose?: () => void;
};

export function BetSlip({ compact = false, onClose }: BetSlipProps) {
  const selections = useBetSlipStore((state) => state.selections);
  const stake = useBetSlipStore((state) => state.stake);
  const setStake = useBetSlipStore((state) => state.setStake);
  const removeSelection = useBetSlipStore((state) => state.removeSelection);
  const clear = useBetSlipStore((state) => state.clear);
  const totalOdds = useBetSlipStore((state) => state.totalOdds());
  const potentialWin = useBetSlipStore((state) => state.potentialWin());
  const placeBet = useUserStore((state) => state.placeBet);
  const balance = useUserStore((state) => state.user.balance);
  const showToast = useToastStore((state) => state.show);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    if (!selections.length) {
      setError("No hay selecciones en el boleto.");
      return false;
    }
    if (stake <= 0) {
      setError("Ingresa un monto de apuesta válido.");
      return false;
    }
    if (stake > balance) {
      setError("El monto supera tu saldo disponible.");
      return false;
    }
    setError(null);
    return true;
  };

  const handlePlaceClick = () => {
    if (!validate()) return;
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    const result = placeBet(selections, stake, totalOdds);
    setConfirmOpen(false);
    if (!result.ok) {
      setError(result.error ?? "No se pudo procesar la apuesta.");
      showToast(result.error ?? "Error al apostar", "error");
      return;
    }
    clear();
    showToast(`Apuesta ${result.bet?.id} registrada en Mis apuestas`, "success");
    onClose?.();
  };

  return (
    <div className={`flex h-full flex-col ${compact ? "" : "surface"}`}>
      <div className="flex items-center justify-between border-b border-[#262626] px-4 py-4">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-muted">Boleto</p>
          <h2 className="text-lg font-semibold text-cream">
            {selections.length}{" "}
            {selections.length === 1 ? "selección" : "selecciones"}
          </h2>
        </div>
        <div className="flex items-center gap-1">
          {selections.length ? (
            <button
              type="button"
              onClick={() => {
                clear();
                showToast("Boleto vaciado", "info");
              }}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm text-muted transition duration-200 hover:text-cream"
              aria-label="Borrar todo"
            >
              <Trash2 className="h-4 w-4" />
              Borrar todo
            </button>
          ) : null}
          {onClose ? (
            <button
              type="button"
              onClick={onClose}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-muted transition duration-200 hover:text-cream lg:hidden"
              aria-label="Cerrar boleto"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {!selections.length ? (
          <EmptyState
            icon={Ticket}
            title="Tu boleto está vacío"
            description="Toca una cuota en cualquier partido para agregarla aquí."
          />
        ) : (
          selections.map((selection) => (
            <div
              key={selection.id}
              className="rounded-2xl border border-[#2a2a2a] bg-[#171717] p-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-cream">
                    {selection.selectionName}
                  </p>
                  <p className="mt-1 text-xs text-muted">{selection.marketName}</p>
                  <p className="mt-1 text-xs text-soft">{selection.eventLabel}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeSelection(selection.id);
                    showToast("Selección eliminada", "info");
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-muted transition duration-200 hover:text-cream"
                  aria-label={`Eliminar ${selection.selectionName}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-2 text-sm font-semibold tabular-nums text-cream">
                Cuota {formatOdds(selection.odds)}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="space-y-3 border-t border-[#262626] px-4 py-4">
        <label className="block">
          <span className="mb-2 block text-xs uppercase tracking-[0.12em] text-muted">
            Monto de apuesta
          </span>
          <input
            type="number"
            min={0}
            step="0.01"
            value={stake || ""}
            onChange={(event) => setStake(Number(event.target.value))}
            placeholder="0.00"
            className="min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#141414] px-4 text-sm text-cream outline-none transition duration-200 focus:border-[#4a4a4a]"
            aria-label="Monto de apuesta"
          />
        </label>

        <div className="space-y-2 rounded-2xl border border-[#2a2a2a] bg-[#151515] p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted">Cuota total</span>
            <span className="font-semibold tabular-nums text-cream">
              {selections.length ? formatOdds(totalOdds) : "—"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Ganancia potencial</span>
            <span className="font-semibold tabular-nums text-cream">
              {selections.length && stake > 0 ? formatMoney(potentialWin) : "—"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Saldo</span>
            <span className="tabular-nums text-soft">{formatMoney(balance)}</span>
          </div>
        </div>

        {error ? (
          <p className="text-sm text-soft" role="alert">
            {error}
          </p>
        ) : null}

        <button
          type="button"
          onClick={handlePlaceClick}
          className="min-h-12 w-full rounded-2xl bg-cream px-4 text-sm font-bold tracking-[0.08em] text-carbon transition duration-200 hover:bg-white"
        >
          REALIZAR APUESTA
        </button>
        <p className="text-center text-[11px] text-muted">
          Debes ser mayor de edad para participar · Dinero ficticio
        </p>
      </div>

      <ConfirmationModal
        open={confirmOpen}
        title="Confirmar apuesta"
        description={`¿Confirmas apostar ${formatMoney(stake)} con cuota ${formatOdds(totalOdds)}? Ganancia potencial: ${formatMoney(potentialWin)}. Esta es una simulación.`}
        confirmLabel="Confirmar apuesta"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
