"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { BetSelection, Market, MarketKey, SportEvent } from "@/types";
import { roundMoney } from "@/lib/format";

type BetSlipState = {
  selections: BetSelection[];
  stake: number;
  isOpen: boolean;
  toggleSelection: (
    event: SportEvent,
    market: Market,
    optionId: string,
  ) => { added: boolean; selectionName: string };
  removeSelection: (id: string) => void;
  clear: () => void;
  setStake: (stake: number) => void;
  setOpen: (open: boolean) => void;
  hasSelection: (optionId: string) => boolean;
  totalOdds: () => number;
  potentialWin: () => number;
};

function buildSelection(
  event: SportEvent,
  market: Market,
  optionId: string,
): BetSelection | null {
  const option = market.options.find((item) => item.id === optionId);
  if (!option) return null;
  return {
    id: option.id,
    eventId: event.id,
    marketKey: market.key as MarketKey,
    marketName: market.name,
    optionId: option.id,
    selectionName: option.selectionName,
    eventLabel: `${event.homeTeam.name} vs ${event.awayTeam.name}`,
    odds: option.value,
  };
}

export const useBetSlipStore = create<BetSlipState>()(
  persist(
    (set, get) => ({
      selections: [],
      stake: 0,
      isOpen: false,
      toggleSelection: (event, market, optionId) => {
        const existing = get().selections.find((item) => item.optionId === optionId);
        if (existing) {
          set({
            selections: get().selections.filter((item) => item.optionId !== optionId),
          });
          return { added: false, selectionName: existing.selectionName };
        }

        const selection = buildSelection(event, market, optionId);
        if (!selection) {
          return { added: false, selectionName: "" };
        }

        // Una selección por mercado/evento
        const filtered = get().selections.filter(
          (item) =>
            !(item.eventId === event.id && item.marketKey === market.key),
        );
        set({ selections: [...filtered, selection], isOpen: true });
        return { added: true, selectionName: selection.selectionName };
      },
      removeSelection: (id) =>
        set({ selections: get().selections.filter((item) => item.id !== id) }),
      clear: () => set({ selections: [], stake: 0 }),
      setStake: (stake) => {
        if (Number.isNaN(stake) || stake < 0) {
          set({ stake: 0 });
          return;
        }
        set({ stake: roundMoney(stake) });
      },
      setOpen: (open) => set({ isOpen: open }),
      hasSelection: (optionId) =>
        get().selections.some((item) => item.optionId === optionId),
      totalOdds: () => {
        const { selections } = get();
        if (!selections.length) return 0;
        return roundMoney(
          selections.reduce((acc, item) => acc * item.odds, 1),
        );
      },
      potentialWin: () => roundMoney(get().stake * get().totalOdds()),
    }),
    {
      name: "oddscrown-betslip",
      partialize: (state) => ({
        selections: state.selections,
        stake: state.stake,
      }),
    },
  ),
);
