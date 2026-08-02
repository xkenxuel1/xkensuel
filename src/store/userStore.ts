"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  initialBets,
  initialTransactions,
  initialUser,
} from "@/data/mock";
import { roundMoney } from "@/lib/format";
import type { BetSelection, PlacedBet, Transaction, UserProfile } from "@/types";

type UserState = {
  user: UserProfile;
  bets: PlacedBet[];
  transactions: Transaction[];
  selectedSport: string;
  hydrated: boolean;
  setHydrated: (value: boolean) => void;
  setSelectedSport: (sportId: string) => void;
  placeBet: (selections: BetSelection[], stake: number, totalOdds: number) => {
    ok: boolean;
    error?: string;
    bet?: PlacedBet;
  };
  simulateDeposit: (amount: number, method: string) => { ok: boolean; error?: string };
  simulateWithdraw: (amount: number, method: string) => { ok: boolean; error?: string };
  claimBonus: (amount: number, label: string) => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: initialUser,
      bets: initialBets,
      transactions: initialTransactions,
      selectedSport: "football",
      hydrated: false,
      setHydrated: (value) => set({ hydrated: value }),
      setSelectedSport: (sportId) => set({ selectedSport: sportId }),
      placeBet: (selections, stake, totalOdds) => {
        const { user } = get();
        if (!selections.length) {
          return { ok: false, error: "Agrega al menos una selección al boleto." };
        }
        if (stake <= 0) {
          return { ok: false, error: "Ingresa un monto válido para apostar." };
        }
        if (stake > user.balance) {
          return { ok: false, error: "No puedes apostar más que tu saldo disponible." };
        }
        if (stake > user.responsibleGamingLimit) {
          return {
            ok: false,
            error: `Límite de juego responsable: máximo ${user.responsibleGamingLimit} por apuesta.`,
          };
        }

        const bet: PlacedBet = {
          id: `OC-${Math.floor(1000 + Math.random() * 9000)}`,
          createdAt: new Date().toISOString(),
          selections,
          stake,
          totalOdds,
          potentialWin: roundMoney(stake * totalOdds),
          status: "open",
        };

        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          type: "bet",
          amount: -stake,
          label: `Apuesta simulada ${bet.id}`,
          createdAt: new Date().toISOString(),
          status: "completed",
        };

        set({
          user: { ...user, balance: roundMoney(user.balance - stake) },
          bets: [bet, ...get().bets],
          transactions: [tx, ...get().transactions],
        });

        return { ok: true, bet };
      },
      simulateDeposit: (amount, method) => {
        if (amount <= 0) {
          return { ok: false, error: "El monto debe ser mayor a cero." };
        }
        const { user } = get();
        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          type: "deposit",
          amount,
          label: `Depósito simulado · ${method}`,
          createdAt: new Date().toISOString(),
          status: "completed",
        };
        set({
          user: { ...user, balance: roundMoney(user.balance + amount) },
          transactions: [tx, ...get().transactions],
        });
        return { ok: true };
      },
      simulateWithdraw: (amount, method) => {
        const { user } = get();
        if (amount <= 0) {
          return { ok: false, error: "El monto debe ser mayor a cero." };
        }
        if (amount > user.balance) {
          return { ok: false, error: "Saldo insuficiente para retirar." };
        }
        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          type: "withdrawal",
          amount: -amount,
          label: `Retiro simulado · ${method}`,
          createdAt: new Date().toISOString(),
          status: "pending",
        };
        set({
          user: { ...user, balance: roundMoney(user.balance - amount) },
          transactions: [tx, ...get().transactions],
        });
        return { ok: true };
      },
      claimBonus: (amount, label) => {
        const { user } = get();
        const tx: Transaction = {
          id: `tx-${Date.now()}`,
          type: "bonus",
          amount,
          label,
          createdAt: new Date().toISOString(),
          status: "completed",
        };
        set({
          user: { ...user, bonus: roundMoney(user.bonus + amount) },
          transactions: [tx, ...get().transactions],
        });
      },
    }),
    {
      name: "oddscrown-user",
      partialize: (state) => ({
        user: state.user,
        bets: state.bets,
        transactions: state.transactions,
        selectedSport: state.selectedSport,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);
