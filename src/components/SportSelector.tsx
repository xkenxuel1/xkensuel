"use client";

import {
  Activity,
  CircleDot,
  Dumbbell,
  Goal,
  Hexagon,
  Trophy,
  Volleyball,
} from "lucide-react";
import { sports } from "@/data/mock";
import { useUserStore } from "@/store/userStore";
import type { SportId } from "@/types";

const icons = {
  football: Goal,
  basketball: CircleDot,
  baseball: Hexagon,
  "american-football": Trophy,
  boxing: Dumbbell,
  hockey: Activity,
  tennis: Volleyball,
} as const;

type SportSelectorProps = {
  value?: string;
  onChange?: (sportId: SportId) => void;
};

export function SportSelector({ value, onChange }: SportSelectorProps) {
  const selectedSport = useUserStore((state) => state.selectedSport);
  const setSelectedSport = useUserStore((state) => state.setSelectedSport);
  const current = value ?? selectedSport;

  return (
    <div
      className="scrollbar-thin -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      role="tablist"
      aria-label="Selector de deportes"
    >
      {sports.map((sport) => {
        const Icon = icons[sport.id];
        const active = current === sport.id;
        return (
          <button
            key={sport.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              setSelectedSport(sport.id);
              onChange?.(sport.id);
            }}
            className={[
              "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-2xl border px-4 text-sm font-medium transition duration-200",
              active
                ? "border-cream bg-cream text-carbon"
                : "border-[#2c2c2c] bg-[#171717] text-soft hover:border-[#3a3a3a] hover:text-cream",
            ].join(" ")}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {sport.name}
          </button>
        );
      })}
    </div>
  );
}
