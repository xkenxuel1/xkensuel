"use client";

import { Ticket } from "lucide-react";
import { BetSlip } from "@/components/BetSlip";
import { useBetSlipStore } from "@/store/betSlipStore";

export function MobileBetSlipDrawer() {
  const selections = useBetSlipStore((state) => state.selections);
  const isOpen = useBetSlipStore((state) => state.isOpen);
  const setOpen = useBetSlipStore((state) => state.setOpen);
  const count = selections.length;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed z-[60] flex min-h-12 items-center gap-2 rounded-full border border-[#333] bg-cream px-4 text-sm font-semibold text-carbon shadow-2xl transition duration-200 hover:bg-white lg:hidden"
        style={{
          right: 16,
          bottom: "calc(var(--bottom-nav-h) + var(--safe-bottom) + 16px)",
        }}
        aria-label={`Abrir boleto con ${count} selecciones`}
      >
        <Ticket className="h-4 w-4" />
        Boleto
        <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-carbon px-1.5 text-xs text-cream">
          {count}
        </span>
      </button>

      {isOpen ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/70"
            aria-label="Cerrar fondo del boleto"
            onClick={() => setOpen(false)}
          />
          <div
            className="drawer-enter absolute inset-x-0 bottom-0 max-h-[88dvh] overflow-hidden rounded-t-[22px] border border-[#2a2a2a] bg-[#121212] shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Boleto de apuestas"
          >
            <div className="mx-auto mt-3 h-1.5 w-12 rounded-full bg-[#333]" />
            <div className="h-[min(88dvh,720px)]">
              <BetSlip compact onClose={() => setOpen(false)} />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
