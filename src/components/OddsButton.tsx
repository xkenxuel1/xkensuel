"use client";

import { useState } from "react";
import { formatOdds } from "@/lib/format";
import { useBetSlipStore } from "@/store/betSlipStore";
import { useToastStore } from "@/store/toastStore";
import type { Market, SportEvent } from "@/types";

type OddsButtonProps = {
  event: SportEvent;
  market: Market;
  optionId: string;
  label: string;
  value: number;
  compact?: boolean;
};

export function OddsButton({
  event,
  market,
  optionId,
  label,
  value,
  compact = false,
}: OddsButtonProps) {
  const selected = useBetSlipStore((state) => state.hasSelection(optionId));
  const toggleSelection = useBetSlipStore((state) => state.toggleSelection);
  const showToast = useToastStore((state) => state.show);
  const [pop, setPop] = useState(false);

  const handleClick = () => {
    const result = toggleSelection(event, market, optionId);
    setPop(true);
    window.setTimeout(() => setPop(false), 200);
    if (!result.selectionName) return;
    showToast(
      result.added
        ? `${result.selectionName} agregado al boleto`
        : `${result.selectionName} eliminado del boleto`,
      result.added ? "success" : "info",
    );
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={selected}
      aria-label={`Cuota ${label} ${formatOdds(value)}`}
      className={[
        "min-h-11 flex-1 rounded-xl border px-2 transition duration-200",
        compact ? "py-2" : "py-2.5",
        selected
          ? "border-cream bg-cream text-carbon"
          : "border-[#2e2e2e] bg-[#1a1a1a] text-cream hover:border-[#444] hover:bg-[#202020]",
        pop ? "odds-pop" : "",
      ].join(" ")}
    >
      <span
        className={`block text-[11px] font-medium ${
          selected ? "text-carbon/70" : "text-muted"
        }`}
      >
        {label}
      </span>
      <span className="block text-sm font-semibold tabular-nums">
        {formatOdds(value)}
      </span>
    </button>
  );
}
