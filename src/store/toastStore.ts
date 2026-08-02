"use client";

import { create } from "zustand";

export type ToastTone = "success" | "error" | "info";

type ToastState = {
  message: string | null;
  tone: ToastTone;
  show: (message: string, tone?: ToastTone) => void;
  hide: () => void;
};

export const useToastStore = create<ToastState>((set) => ({
  message: null,
  tone: "info",
  show: (message, tone = "info") => set({ message, tone }),
  hide: () => set({ message: null }),
}));
